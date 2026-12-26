export function stationCode(value){return String(value??'').trim().toUpperCase();}
export function flightStations(loading,unloading){loading=stationCode(loading);unloading=stationCode(unloading);if(!/^[A-Z]{3}$/.test(loading)||!/^[A-Z]{3}$/.test(unloading)||loading===unloading)return null;return {loading,unloading,source:'user-confirmed'};}

// Check only the selected NOTOC sheet, not the DGD or another worksheet.
// Read real merged cells; never fill down an unmerged blank station.
const text=v=>String(v??'').trim();
const heading=v=>text(v).toLowerCase().replace(/\s+/g,' ').replace(/\s*[:：]\s*$/,'');
const loadingLabels=new Set(['station of loading','loading station','airport of loading','装载站','装货站','装机站']);
const unloadingLabels=new Set(['station of unloading','unloading station','airport of unloading','卸载站','卸货站','卸机站']);
const metadataLabels=new Set(['flight number','flight no','flight no.','date','aircraft registration no','aircraft registration no.','aircraft registration number','prepared by','航班号','日期','飞机注册号','制表人']);
const sectionLabel=v=>/^(?:dangerous goods|other special loads?|special loads?|special load - notification to captain|危险品|其他特殊货物)$/i.test(heading(v));
const placeholder=v=>/^(?:[-–—]+|N\/?A|NOT APPLICABLE|NIL)$/i.test(text(v));
const numericGroup=v=>/^\d+(?:\.\d+)?\s*(?:(?:KG\s*[GN]?)|L)?$/i.test(text(v));
const dgNumber=v=>/^(?:(?:UN|ID)\s*)?\d{4}$/i.test(text(v));
const waybill=v=>/^\d{11}$/.test(text(v).replace(/[\s-]/g,''));
function address(r,c){let s='';for(let x=c+1;x>0;x=Math.floor((x-1)/26))s=String.fromCharCode(65+(x-1)%26)+s;return s+(r+1);}
function cellReader(config){
 const offset=config.offset??0,raw=config.raw??[],merges=config.merges??[];
 const direct=(r,c)=>text(raw[r-offset]?.[c]);
 const read=(r,c)=>{
  const m=merges.find(x=>x.s.r<=r&&x.e.r>=r&&x.s.c<=c&&x.e.c>=c);
  const a=m?.s??{r,c};
  return {value:direct(a.r,a.c),cell:address(r,c),sourceCell:address(a.r,a.c),anchor:a,merge:m};
 };
 return {direct,read,offset};
}
function makeCheck({field,expected,sheet,row=null,awb=null,cell=null,sourceCell=null,actual=null,reason=null}){
 let result;
 if(reason){result='unknown';}
 else if(!text(actual)||placeholder(actual)){result='missing';reason='missing';}
 else if(!/^[A-Z]{3}$/.test(stationCode(actual))){result='unknown';reason='not-a-code';}
 else if(stationCode(actual)===expected){result='correct';reason='matches';}
 else{result='incorrect';reason='different';}
 return {field,expected,actual,result,reason,sheet,row,awb,cell,sourceCell,comparison:'user-confirmed-station-vs-notoc'};
}
function loadingCheck(config,flight,reader){
 const {raw,header,sheet}=config,{direct,read,offset}=reader;
 const found=[];
 for(let i=0;i<header;i++)for(let c=0;c<(raw[i]?.length??0);c++){
  const v=direct(offset+i,c),split=v.match(/^(.+?)\s*[:：]\s*(.*)$/s);
  if(loadingLabels.has(heading(v)))found.push({r:offset+i,c,inline:null});
  else if(split&&loadingLabels.has(heading(split[1])))found.push({r:offset+i,c,inline:split[2]});
 }
 const base={field:'loading',expected:flight.loading,sheet};
 if(!found.length)return makeCheck({...base,reason:'loading-field-not-found'});
 if(found.length!==1)return makeCheck({...base,reason:'loading-field-ambiguous'});
 const {r,c,inline}=found[0],label=read(r,c);
 if(inline!==null)return makeCheck({...base,actual:inline,cell:label.cell,sourceCell:label.sourceCell});
 const nextRow=(label.merge?.e.r??r)+1,nextCol=(label.merge?.e.c??c)+1;
 const below=nextRow<offset+header?read(nextRow,c):null;
 const belowUsable=below&&below.anchor.r===nextRow&&below.anchor.c===c&&!sectionLabel(below.value)&&!metadataLabels.has(heading(below.value))&&!loadingLabels.has(heading(below.value))&&!unloadingLabels.has(heading(below.value));
 const siblingHeaders=(raw[r-offset]??[]).some((v,j)=>j!==c&&metadataLabels.has(heading(v)));
 const right=nextCol<(raw[r-offset]?.length??0)?read(r,nextCol):null;
 const rightUsable=right&&right.anchor.r===r&&right.anchor.c===nextCol&&!sectionLabel(right.value)&&!metadataLabels.has(heading(right.value))&&!loadingLabels.has(heading(right.value))&&!unloadingLabels.has(heading(right.value));
 let value=null;
 if(siblingHeaders){if(belowUsable)value=below;}
 else if(belowUsable&&below.value&&rightUsable&&right.value){return makeCheck({...base,cell:label.cell,sourceCell:label.sourceCell,reason:'loading-field-ambiguous'});}
 else if(rightUsable&&right.value)value=right;
 else if(belowUsable)value=below;
 else if(rightUsable)value=right;
 if(!value)return makeCheck({...base,cell:label.cell,sourceCell:label.sourceCell,reason:'loading-value-not-found'});
 return makeCheck({...base,actual:value.value,cell:value.cell,sourceCell:value.sourceCell});
}
function unloadingColumn(config){
 const {raw,header}=config,a=raw[header]??[],b=raw[header+1]??[];
 const hits=[];
 for(let c=0;c<Math.max(a.length,b.length);c++){
  if(unloadingLabels.has(heading(a[c]))||unloadingLabels.has(heading(`${text(a[c])} ${text(b[c])}`)))hits.push(c);
 }
 return hits.length===1?hits[0]:null;
}
function dgRows(config,rows,reader){
 const {raw,header,map}=config,{offset,direct,read}=reader;
 // Stop at the separate non-DG section instead of interpreting its quantity cells as DG identifiers.
 let end=raw.length;
 for(let i=header+1;i<raw.length;i++)if((raw[i]??[]).some(v=>/^(?:other special loads?|其他特殊货物)$/i.test(heading(v)))){end=i;break;}
 const candidates=new Map(rows.filter(x=>x.sheet===config.sheet&&x.row>offset+header+1&&x.row<=offset+end).map(x=>[x.row,x]));
 // A real additional package group may share merged AWB/UN/name cells with another row.
 // Require an explicit numeric package count or quantity on that row; a blank spacer is not a shipment.
 for(let i=header+1;i<end;i++){
  const r=offset+i;if(candidates.has(r+1))continue;
  const ownQty=[map.packages,map.quantity].some(c=>c!==undefined&&numericGroup(direct(r,c)));
  const val=f=>map[f]===undefined?'':read(r,map[f]).value;
  if(ownQty&&dgNumber(val('un'))&&(waybill(val('awb'))||val('name')))candidates.set(r+1,{row:r+1,sheet:config.sheet,awb:val('awb')||null});
 }
 return [...candidates.values()].sort((a,b)=>a.row-b.row);
}
export function checkStations(config,rows,flight){
 if(!config||!flightStations(flight?.loading,flight?.unloading))return [];
 const confirmed=flightStations(flight.loading,flight.unloading),reader=cellReader(config);
 const checks=[loadingCheck(config,confirmed,reader)],column=unloadingColumn(config),relevant=dgRows(config,rows,reader);
 const base={field:'unloading',expected:confirmed.unloading,sheet:config.sheet};
 if(!relevant.length)checks.push(makeCheck({...base,reason:'no-dg-rows'}));
 for(const r of relevant){
  const row=r.row,awbValue=r.awb||(config.map.awb!==undefined?reader.read(row-1,config.map.awb).value:null)||null;
  if(column===null){checks.push(makeCheck({...base,row,awb:awbValue,reason:'unloading-field-not-found'}));continue;}
  const v=reader.read(row-1,column);
  // Do not treat a merge starting in a header or an unrelated column as a shipment station.
  const usable=v.anchor.r>reader.offset+config.header&&v.anchor.c===column;
  checks.push(makeCheck({...base,row,awb:awbValue,cell:v.cell,sourceCell:v.sourceCell,actual:usable?v.value:null,reason:usable?null:'unloading-value-ambiguous'}));
 }
 return checks;
}
