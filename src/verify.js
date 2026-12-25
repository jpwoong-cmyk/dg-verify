export const fields=['awb','destination','name','technicalName','un','class','subsidiary','packingGroup','packages','quantity','unit','basis','overpack','radioactive','cao','imp','erg','uld','position'];
export const norm=v=>String(v??'').trim().replace(/\s+/g,' ').toUpperCase();
export const awb=v=>{const s=norm(v).replace(/[\s-]/g,'');return /^\d{11}$/.test(s)?s:null};
export const un=v=>{const s=norm(v).replace(/\s/g,'');return /^(UN|ID)\d{4}$/.test(s)?s:null};
export const missing=v=>v==null||String(v).trim()==='';
const numeric=v=>/^\d+(?:\.\d+)?$/.test(String(v??''));
export const equal=(f,a,b)=>!missing(a)&&!missing(b)&&(f==='awb'?!!awb(a)&&awb(a)===awb(b):f==='un'?!!un(a)&&un(a)===un(b):['packages','quantity','class'].includes(f)&&numeric(a)&&numeric(b)?Number(a)===Number(b):norm(a)===norm(b));
const signature=(s,r)=>['un','packages','quantity','unit'].every(f=>equal(f,s[f],r[f]));
const fileAWB=s=>awb(String(s.file??'').match(/(?:^|[^0-9])(\d{3}[- ]?\d{8})(?!\d)/)?.[1]);
const hasCore=s=>!!(un(s.un)&&s.name&&s.class&&numeric(s.packages)&&Number(s.packages)>0&&Number.isInteger(Number(s.packages))&&numeric(s.quantity)&&Number(s.quantity)>0&&/^(KG|L)$/i.test(s.unit??''));
const noFlag=v=>/^(?:-|NO|NONE|N\/A|NOT APPLICABLE|NON-RADIOACTIVE)$/i.test(String(v??'').trim());
const opSuffix=/\s*\(?OVERPACK\s+USED\)?\s*$/i;
const hasOverpack=v=>!missing(v)&&!noFlag(v);
const psn=v=>norm(v).replace(opSuffix,'').replace(/\s*,\s*/g,', ').replace(/\s+/g,' ').trim();
const sameName=(s,r)=>psn(s.name)===psn(r.name)||(un(s.un)==='UN1845'&&un(r.un)==='UN1845'&&['CARBON DIOXIDE SOLID','DRY ICE'].includes(psn(s.name).replace(/,/g,''))&&['CARBON DIOXIDE SOLID','DRY ICE'].includes(psn(r.name).replace(/,/g,'')));
const scope=(s,r)=>awb(s.awb)?awb(s.awb)===awb(r.awb):fileAWB(s)?fileAWB(s)===awb(r.awb):true;
function association(s,r){return awb(s.awb)&&awb(s.awb)===awb(r.awb)?(s.unverified?'extracted-awb-candidate':'confirmed-awb'):fileAWB(s)&&fileAWB(s)===awb(r.awb)?'filename-candidate':'content-candidate';}
// Establish source inventory independently. Each group receives exactly one outcome.
// Strong unique matches are allocated before weak matches. Never select a row solely to hide an omission.
export function reconcile(source,rows){
 const assigned=new Map(),used=new Set();
 const indexed=rows.map((r,i)=>({r,i}));
 const proposals=source.map(s=>{
  const pool=indexed.filter(({r})=>scope(s,r));const exact=pool.filter(({r})=>signature(s,r));
  if(exact.length===1)return {...exact[0],strength:awb(s.awb)?5:fileAWB(s)?4:3};
  if(exact.length>1)return null;
  const same=pool.filter(({r})=>equal('un',s.un,r.un));
  if(awb(s.awb)&&pool.length===1&&source.filter(t=>awb(t.awb)===awb(s.awb)).length===1)return {...pool[0],strength:2};
  if(fileAWB(s)&&pool.length===1&&same.length===1&&source.filter(t=>fileAWB(t)===fileAWB(s)).length===1)return {...pool[0],strength:2};
  if(same.length===1&&source.filter(t=>scope(t,same[0].r)&&un(t.un)===un(s.un)).length===1)return {...same[0],strength:1};
  // Weak partial matches only when another identifying quantity or count agrees.
  const partial=same.filter(({r})=>equal('packages',s.packages,r.packages)||equal('quantity',s.quantity,r.quantity));
  return partial.length===1?{...partial[0],strength:1}:null;
 });
 for(let strength=5;strength>=1;strength--){
  for(let j=0;j<source.length;j++){const p=proposals[j];if(!p||p.strength!==strength||used.has(p.i))continue;
   if(proposals.filter(x=>x?.i===p.i&&x.strength===strength).length!==1)continue;
   assigned.set(j,p);used.add(p.i);
  }
 }
 const inventory=source.map((s,j)=>{
  const p=assigned.get(j);if(p)return {source:s,row:p.r,status:'linked',association:association(s,p.r),sourceReview:!!(s.unverified||s.extractionWarning),strength:p.strength};
  const exact=rows.filter(r=>scope(s,r)&&signature(s,r));
  const possible=indexed.filter(({r,i})=>(!used.has(i)||[...assigned.values()].some(p=>p.i===i&&p.strength<=2))&&scope(s,r)&&(awb(s.awb)||fileAWB(s)||equal('un',s.un,r.un)||!un(r.un)));
  if(!hasCore(s)||s.unverified||s.extractionWarning)return {source:s,status:'unresolved',association:'unconfirmed',reason:'Source extraction incomplete or unconfirmed; inspect original before classifying an omission.'};
  if(exact.length||possible.length)return {source:s,status:'ambiguous',association:'unconfirmed',reason:'Competing or unallocated plausible rows remain; cannot determine whether omitted or mismatched.'};
  // A complete declared group is not represented by any unallocated plausible row.
  // Missing AWB limits shipment association, not the observed absence of these contents.
  return {source:s,status:'missing',association:awb(s.awb)?'confirmed-awb':'unconfirmed',reason:'Declared package group has no corresponding available NOTOC row. '+(!awb(s.awb)?'Confirm shipment AWB before correction.':'Review omission against original declaration.')};
 });
 return {inventory,unsupported:rows.filter((_,i)=>!used.has(i))};
}
export function compare(source,rows){
 const {inventory,unsupported}=reconcile(source,rows),out=[];
 const add=(s,r,f,a,b,result,remarks,meta={})=>out.push({awb:s?.awb||r?.awb||'',field:f,dgd:a??'',notoc:b??'',result,remarks:`${remarks} | ${s?.file??'No source'} ${s?.page?'page '+s.page:''} | ${r?.sheet??''} ${r?.row?'Excel row '+r.row:''}`,file:s?.file??null,page:s?.page??null,row:r?.row??null,sheet:r?.sheet??null,entry:s?.id??null,...meta});
 for(const item of inventory){const s=item.source,r=item.row;const meta={association:item.association,sourceReview:!!item.sourceReview,sourceStatus:item.status};
  if(!r){add(s,null,item.status==='missing'?'Missing NOTOC entry':'Entry reconciliation',`${s.un??'UN/ID unknown'} · ${s.name??''} · ${s.packages??'?'} × ${s.quantity??'?'} ${s.unit??''}${s.basis==='Gross'?' G':s.basis==='Net'?' N':''}${s.overpack?' · '+s.overpack:''}`,null,item.status==='missing'?'incorrect':'unknown',item.reason,meta);continue;}
  for(const f of fields){let a=s[f],b=r[f],result,remark;
   if(f==='overpack'&&missing(b)&&opSuffix.test(norm(r.name)))b='Used';
   if(f==='overpack'&&hasOverpack(a)&&hasOverpack(b)&&(norm(b)==='USED'||norm(b)==='YES')){result='correct';remark='Overpack use agrees; individual reference not confirmed by NOTOC.';}
   else if(f==='name'&&!missing(a)&&!missing(b)&&sameName(s,r)){result='correct';remark=opSuffix.test(norm(b))?'Proper shipping name agrees; overpack annotation is compared separately.':norm(a)!==norm(b)?'Names agree in substance / formatting.':'Source value agrees.';}
   else if(['subsidiary','packingGroup','radioactive','cao','overpack'].includes(f)&&noFlag(a)&&(noFlag(b)||missing(b))){result='correct';remark='Explicit source absence / no marking agrees.';}
   else if(missing(a)){result='unknown';remark='Cannot verify from supplied source.';}
   else if(missing(b)){if(f==='basis'&&noFlag(a)){result='correct';remark='No gross/net designation shown.';}else if(r._mapped&&r._mapped[f]===undefined){result='unknown';remark='NOTOC column not recognised; cannot compare.';}else{result='difference';remark='NOTOC cell blank.';}}
   else if(equal(f,a,b)){result='correct';remark='Source value agrees.';}
   else{result=['basis','unit','name','overpack'].includes(f)?'difference':'incorrect';remark='Values differ; compare against original source.';}
   // Do not hide an agreeing value because identity is uncertain. Keep the two axes independent.
   if(item.association!=='confirmed-awb')remark+=' Conditional on candidate shipment association.';
   if(item.sourceReview)remark+=' AI extraction requires original-source confirmation.';
   add(s,r,f,a,b,result,remark,meta);
  }
 }
 for(const r of unsupported)add(null,r,'Unmatched NOTOC entry',null,r.un,'unknown','No unique supporting source association; may reflect an extraction or mapping issue.',{sourceStatus:'unsupported',association:'unconfirmed'});
 return out;
}
// Aggregate only comparable package groups with complete numeric quantities. No inferred AWBs.
export function sourceTotals(source,rows){
 const key=e=>un(e.un)&&numeric(e.packages)&&numeric(e.quantity)&&/^(KG|L)$/.test(norm(e.unit))?[un(e.un),norm(e.unit),norm(e.basis)||'UNSPECIFIED'].join('|'):null;
 const groups=new Map();for(const [side,items] of [['source',source],['notoc',rows]])for(const e of items){const k=key(e);if(!k)continue;if(!groups.has(k))groups.set(k,{key:k,un:un(e.un),unit:norm(e.unit),basis:norm(e.basis)||'UNSPECIFIED',sourceGroups:0,notocGroups:0,sourcePackages:0,notocPackages:0,sourceWeight:0,notocWeight:0,uncertain:false});const g=groups.get(k);g[side+'Groups']++;g[side+'Packages']+=Number(e.packages);g[side+'Weight']+=Number(e.packages)*Number(e.quantity);if(side==='source'&&(e.unverified||e.extractionWarning))g.uncertain=true;}
 return [...groups.values()].map(g=>({...g,sourceWeight:Number(g.sourceWeight.toFixed(6)),notocWeight:Number(g.notocWeight.toFixed(6)),packageDifference:g.sourcePackages-g.notocPackages,weightDifference:Number((g.sourceWeight-g.notocWeight).toFixed(6))}));
}
