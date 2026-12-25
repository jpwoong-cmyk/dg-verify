import {awb,un} from './verify.js';
// PDF.js coordinates preserve row boundaries rather than flattening the page.
export function layout(items){const lines=[];for(const t of items){if(!t.str?.trim())continue;const y=t.transform[5],x=t.transform[4];let l=lines.find(l=>Math.abs(l.y-y)<2.5);if(!l){l={y,parts:[]};lines.push(l);}l.parts.push({x,s:t.str});}return lines.sort((a,b)=>b.y-a.y).map(l=>l.parts.sort((a,b)=>a.x-b.x).map(t=>t.s).join(' ')).join('\n');}
export function nativeEntries(text){
 if(!/SHIPPER.{0,4}S DECLARATION FOR DANGEROUS GOODS/i.test(text))return null;
 const body=text.split(/NATURE AND QUANTITY OF DANGEROUS GOODS/i)[1]?.split(/Additional Handling Information/i)[0];if(!body)return null;
 const starts=[...body.matchAll(/\b(ID|UN)(?:\s*(\d{4})\b|(?=\s+Consumer Commodity))/gi)];if(!starts.length)return null;
 const a=text.match(/Air Waybill No\.?[ \t]*[: ]*([0-9]{3}[- ]?[0-9]{8})\b/i),out=[];
 for(let i=0;i<starts.length;i++){
  const m=starts[i],b=body.slice(m.index,starts[i+1]?.index??body.length);
  if(m[1].toUpperCase()!=='ID'||(m[2]??b.match(/(?:^|\n)\s*(8000)\b/)?.[1])!=='8000'||!/Consumer Commodity\s+9\b/i.test(b))return null;
  const groups=[...b.matchAll(/\b(\d+)\s+Fibreboard Box(?:es)?\b([\s\S]*?)(?=\b\d+\s+Fibreboard Box(?:es)?\b|$)/gi)];if(!groups.length)return null;
  for(const group of groups){const gq=[...group[2].matchAll(/(?:×|\bx\b|per box\s*=)\s*(\d+(?:\.\d+)?)\s*KgG\b/gi)];if(gq.length!==1)return null;
   const total=group[2].match(/Total Qty\s*:\s*(\d+(?:\.\d+)?)\s*KgG/i);if(total&&Math.abs(Number(total[1])-Number(group[1])*Number(gq[0][1]))>0.011)return null;
   if(Number(group[1])<=0||Number(gq[0][1])<=0)return null;
   out.push({awb:awb(a?.[1]),un:'ID8000',name:'Consumer Commodity',class:'9',packages:group[1],quantity:gq[0][1],unit:'KG',basis:'Gross',overpack:group[2].match(/Overpack Used\s*#\s*([\w-]+)/i)?.[1]??(/Overpack Used/i.test(group[2])?'Used':null),total:total?.[1]??null,evidence:group[0].trim(),method:'Native text',unverified:false});
  }
 }
 if((body.match(/\b\d+\s+Fibreboard Box(?:es)?\b/gi)??[]).length!==out.length)return null;
 return out;
}
export function validateAI(e,text){const x={...e,unverified:true,method:'AI vision / text'};x.awb=awb(e.awb);x.un=un(e.un);if(!x.un)x.extractionWarning='Invalid or missing UN/ID; review source.';const q=String(e.evidence??'').match(/(?:×|\bx\b|per box\s*=)\s*(\d+(?:\.\d+)?)\s*kg\s*([gn])\b/i);if(q&&(Number(e.quantity)!==Number(q[1])||String(e.unit).toUpperCase()!=='KG'||String(e.basis).toLowerCase()!==(q[2].toLowerCase()==='g'?'gross':'net')))x.extractionWarning='Quantity conflicts with quoted evidence.';return x;}
