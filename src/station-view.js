// Only UI labels are translated; the workbook and entered codes remain untouched.
const label={loading:'Station of Loading',unloading:'Station of Unloading'};
const status={correct:'Matches',incorrect:'Wrong station',missing:'Missing station',unknown:'Cannot check station'};
const reason={matches:'',different:'The station does not match your entry.',missing:'The NOTOC station is missing.',
 'not-a-code':'Check the station written in the NOTOC.',
 'loading-field-not-found':'Loading station field not found.',
 'loading-field-ambiguous':'More than one possible loading station. Please check.',
 'loading-value-not-found':'Loading station value not found.',
 'unloading-field-not-found':'Unloading station column not found or unclear.',
 'unloading-value-ambiguous':'Unloading station cell is unclear.',
 'no-dg-rows':'No dangerous goods entries found.'};
function el(tag,value,original=false){const node=document.createElement(tag);if(value!==undefined)node.textContent=value;if(original)node.dataset.original='';return node;}
function table(checks){const wrap=el('div');wrap.className='scroll';const t=el('table');t.className='station-table';const head=el('thead'),hr=el('tr');for(const h of ['Station','AWB','Entered','NOTOC','Result','Cell','Remarks'])hr.append(el('th',h));head.append(hr);t.append(head);const body=el('tbody');for(const c of checks){const tr=el('tr');tr.append(el('td',label[c.field]),el('td',c.awb??'—',true),el('td',c.expected,true),el('td',c.actual===null?'—':c.actual===''?'Blank':c.actual,c.actual!==null&&c.actual!==''));const result=el('td',status[c.result]);result.className=c.result==='missing'?'difference':c.result;tr.append(result,el('td',c.cell?`${c.sheet}!${c.cell}${c.sourceCell&&c.sourceCell!==c.cell?` ← ${c.sourceCell}`:''}`:c.row?`${c.sheet} · ${c.row}`:c.sheet,true),el('td',reason[c.reason]??''));body.append(tr);}t.append(body);wrap.append(t);return wrap;}
export function renderStationChecks(root,flight,checks){
 const ok=checks.filter(x=>x.result==='correct'),issues=checks.filter(x=>x.result!=='correct');
 root.replaceChildren(el('strong',`${flight.loading} → ${flight.unloading}`,true),el('h3','Station checks'),el('p','Compared with the stations you entered, not verified against the DGD.'));
 const stats=el('div');stats.className='station-counts';
 for(const [count,name,cls] of [[ok.length,'Matches','correct'],[issues.length,'Needs attention',issues.length?'difference':'']]){const block=el('div');block.className='station-count '+cls;block.append(el('b',String(count),true),el('span',name));stats.append(block);}root.append(stats);
 if(issues.length){root.append(el('h4','Stations to review'),table(issues));}
 else if(checks.length)root.append(el('p','All checked NOTOC stations match your entries.'));
 if(ok.length){const details=el('details');details.append(el('summary','View matching stations'),table(ok));root.append(details);}
 if(!checks.length)root.append(el('p','Station checks were not completed.'));
}
