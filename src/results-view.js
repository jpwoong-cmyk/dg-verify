// Presentation only: never change verification outcomes or original source values.
import {translate} from './language.js';
const labels={awb:'Air Waybill',destination:'Destination',name:'Proper Shipping Name',technicalName:'Technical Name',un:'UN / ID',class:'Class / Division',subsidiary:'Subsidiary Hazard',packingGroup:'Packing Group',packages:'Number of Packages',quantity:'Quantity',unit:'Unit',basis:'Net / Gross',overpack:'Overpack',radioactive:'Radioactive Category',cao:'Cargo Aircraft Only',imp:'DG / IMP Code',erg:'ERG Drill Code',uld:'ULD ID',position:'Loading Position'};
export function organiseFindings(report,stations,failures=[]){
 const groups=new Map();
 function add(key,bucket,record){const k=bucket+'|'+key;if(!groups.has(k))groups.set(k,{bucket,items:[]});groups.get(k).items.push(record);}
 for(const r of report){
  if(r.result==='correct'&&!(r.sourceReview||r.association&&r.association!=='confirmed-awb'))continue;
  const key=r.row!=null?`${r.sheet}:${r.row}`:r.entry!=null?`entry:${r.entry}`:`${r.file}:${r.page}:${r.awb}`;
  const mismatch=['incorrect','difference'].includes(r.result);
  const bucket=r.sourceStatus==='missing'?'missing':mismatch&&r.association==='confirmed-awb'&&!r.sourceReview?'correction': 'review';
  add(key,bucket,{kind:'dg',...r});
 }
 for(const s of stations){if(s.result==='correct')continue;add(`${s.sheet}:${s.row??'header'}:${s.field}`,s.result==='unknown'?'review':'correction',{kind:'station',...s});}
 failures.forEach((message,i)=>add('failure:'+i,'review',{kind:'failure',message}));
 return [...groups.values()].sort((a,b)=>['correction','missing','review'].indexOf(a.bucket)-['correction','missing','review'].indexOf(b.bucket));
}
const el=(tag,value,cls,original=false)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=String(value);if(cls)n.className=cls;if(original)n.dataset.original='';return n;};
const tr=s=>translate(s,document.getElementById('language')?.value??'en');
const ui=(tag,s,cls)=>el(tag,tr(s),cls);
function value(v){return v==null||v===''?ui('span','Not stated','rv-muted'):el('span',v,undefined,true);}
function location(r){return [r.sheet,r.cell??(r.row!=null?'row '+r.row:null)].filter(Boolean).join(' · ');}
export function renderFindings(root,{report,stations,failures,flight,rows,entries,onSource,onWorkbook}){
 const groups=organiseFindings(report,stations,failures);root.replaceChildren();
 const hero=el('div',undefined,'rv-hero');const heading=el('div');heading.append(ui('small','Confirmed flight stations'),el('h3',`${flight.loading}  →  ${flight.unloading}`,undefined,true));hero.append(heading,ui('p','Review findings before using the NOTOC.','rv-muted'));root.append(hero);
 const counts=el('div',undefined,'rv-counts');for(const [n,title,cls] of [[groups.filter(g=>g.bucket==='correction').length,'NOTOC corrections','rv-red'],[groups.filter(g=>g.bucket==='missing').length,'Missing DG groups','rv-red'],[groups.filter(g=>g.bucket==='review').length,'Items to review','rv-amber'],[rows.length,'DG rows checked','']]){const card=el('div',undefined,'rv-count '+cls);card.append(el('strong',n,undefined,true),ui('span',title));counts.append(card);}root.append(counts);
 const stationOK=stations.filter(s=>s.result==='correct').length;const stats=el('p',undefined,'rv-meta');stats.append(el('b',`${stationOK} / ${stations.length}`,undefined,true),' ',ui('span','station checks match your input'),' · ',el('b',entries.length,undefined,true),' ',ui('span','DG groups read'));root.append(stats);
 if(!groups.length)root.append(ui('p','No differences found in completed checks. Original document review is still required.','rv-note'));
 for(const [bucket,title,description] of [['correction','Corrections needed','Check these NOTOC values against the reference shown.'],['missing','Missing dangerous goods entries','Check the original declaration and add the missing entry only after confirmation.'],['review','Manual review required','These items could not be fully verified. They are not confirmed NOTOC errors.']]){
  const subset=groups.filter(g=>g.bucket===bucket);if(!subset.length)continue;
  const area=el(bucket==='review'?'details':'div',undefined,'rv-area');if(bucket==='review')area.append(ui('summary',title));else area.append(ui('h3',title));area.append(ui('p',description,'rv-muted'));
  for(const g of subset){const r=g.items[0],card=el('article',undefined,'rv-finding '+(bucket==='review'?'rv-review':'rv-action'));const top=el('div',undefined,'rv-finding-head');const name=r.kind==='station'?(r.field==='loading'?'Station of Loading':'Station of Unloading'):r.kind==='failure'?'Source document unreadable':bucket==='missing'?'Missing NOTOC entry':bucket==='review'?'Shipment details to review':'DG details differ';top.append(ui('strong',name));if(r.awb)top.append(el('span',r.awb,'rv-awb',true));card.append(top);
   if(r.kind==='failure'){card.append(el('p',r.message,undefined,true));area.append(card);continue;}
   if(r.kind==='station'){const line=el('div',undefined,'rv-values');for(const [label,v] of [['Entered station',r.expected],['NOTOC',r.actual]]){const col=el('div');col.append(ui('small',label),value(v));line.append(col);}card.append(line,ui('p',r.result==='missing'?'Station is missing in NOTOC.':r.result==='incorrect'?'Station differs from your input.':'Station cannot be confirmed.'));}
   else if(bucket==='missing'){card.append(el('p',r.dgd,undefined,true));}
   else {const important=g.items.filter(x=>x.result==='incorrect'||x.result==='difference');const rest=g.items.filter(x=>!important.includes(x));if(important.length){const table=el('table',undefined,'rv-table'),header=el('tr');for(const h of ['Field','DGD / AWB','NOTOC'])header.append(ui('th',h));table.append(header);for(const x of important){const row=el('tr');row.append(ui('td',labels[x.field]??x.field));for(const v of [x.dgd,x.notoc]){const cell=el('td');cell.append(value(v));row.append(cell);}table.append(row);}card.append(table);}
    if(rest.length){const d=el('details',undefined,'rv-field-details');d.append(ui('summary','Fields requiring confirmation'));for(const x of rest){const line=el('p');line.append(ui('strong',labels[x.field]??x.field),': ',ui('span',x.result==='correct'?'Value agrees; source link needs confirmation.':'Cannot verify from supplied source.'));d.append(line);}card.append(d);}
    if(g.items.some(x=>x.association&&x.association!=='confirmed-awb'||x.sourceReview))card.append(ui('p','Confirm the shipment match and original source before making changes.','rv-muted'));
   }
   const foot=el('div',undefined,'rv-foot');const loc=[r.file?`${r.file}${r.page?' · page '+r.page:''}`:null,location(r)].filter(Boolean).join('  |  ');if(loc)foot.append(el('small',loc,undefined,true));if(r.file&&r.page){const b=ui('button','View original document');b.type='button';b.onclick=()=>onSource(r);foot.append(b);}if(r.sheet){const b=ui('button','View NOTOC');b.type='button';b.onclick=onWorkbook;foot.append(b);}card.append(foot);area.append(card);
  }root.append(area);
 }
 root.append(ui('p','Station checks use your entered codes. DG checks use the original DGD / AWB. Results are not regulatory approval.','rv-note'));
}
