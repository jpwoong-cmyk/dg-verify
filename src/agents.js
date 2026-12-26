import {fields,un,awb} from './verify.js';
import {nativeEntries,validateAI} from './extract.js';
import {ocrPrompt} from './router.js';
const clean=v=>typeof v==='string'?v.trim()||null:typeof v==='number'&&Number.isFinite(v)?String(v):null;
export function decodeEntries(response){if(response?.done_reason==='length')throw Error('Model output truncated');const raw=response?.message?.content;if(typeof raw!=='string'||!raw.trim())throw Error('Empty model response');const data=JSON.parse(raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));const entries=Array.isArray(data?.entries)?data.entries:Array.isArray(data)?data:data&&typeof data==='object'&&Object.hasOwn(data,'un')&&Object.hasOwn(data,'evidence')?[data]:null;if(!entries)throw Error('Missing entries array');return entries.filter(e=>e&&typeof e==='object'&&!Array.isArray(e)).map(e=>Object.fromEntries([...fields,'evidence'].map(k=>[k,clean(e[k])])));}
const valid=e=>!!(!e.extractionWarning&&un(e.un)&&e.name&&/^\d+$/.test(e.packages??'')&&Number(e.packages)>0&&/^\d+(?:\.\d+)?$/.test(e.quantity??'')&&Number(e.quantity)>0&&/^(KG|L)$/i.test(e.unit??'')&&e.class&&e.evidence);
export const quality=es=>es.length>0&&es.every(valid)&&!hasRepeats(es);
const sig=e=>[un(e.un),String(e.packages),String(Number(e.quantity)),String(e.unit).toUpperCase(),String(e.basis??'').toUpperCase(),String(e.overpack??'').toUpperCase()].join('|');
const repeatKey=e=>sig(e)+'|'+String(e.evidence??'').trim().replace(/\s+/g,' ').toUpperCase();
function hasRepeats(es){const keys=es.filter(e=>e.evidence).map(repeatKey);return new Set(keys).size!==keys.length;}
const compareSets=(a,b)=>a.map(sig).sort().join('\n')===b.map(sig).sort().join('\n');
const score=es=>es.reduce((n,e)=>n+(valid(e)?10:0)+['un','name','packages','quantity','unit','evidence'].filter(k=>e[k]).length,0);
export async function processPage({text='',image,crop,route,ask,onStage=()=>{}}){
 const diagnostics=[],attempts=[],transcripts=[];const native=nativeEntries(text);if(native)return {entries:native,complete:true,diagnostics,transcripts,method:'Native PDF text'};
 let working=text;let calls=0;const maxCalls=5;
 async function invoke(p){if(calls>=maxCalls||!p.model)return null;calls++;await onStage(`${p.role} · ${p.model}`);try{const result=await ask(p);if(p.kind==='ocr'){const raw=result?.message?.content;if(!raw?.trim())throw Error('Empty OCR output');if(result.done_reason==='length')throw Error('OCR output truncated');if(raw.length>60000)throw Error('OCR output exceeds safety limit');transcripts.push({model:p.model,text:raw});return raw;}const es=decodeEntries(result).map(e=>({...validateAI(e,working),model:p.model,method:p.role,unverified:true}));if(!es.length)throw Error('No DG entries returned');attempts.push(es);if(!quality(es))diagnostics.push(`${p.role}: missing or invalid core fields`);return es;}catch(e){if(e.safePause)throw e;diagnostics.push(`${p.role} (${p.model}): ${e.message}`);return null;}}
 // OCR uses its own model-specific prompt, never the DG JSON schema.
 if(route.ocr.length&&image){for(const model of route.ocr.slice(0,2)){const raw=await invoke({kind:'ocr',role:'OCR specialist',model,image,prompt:ocrPrompt(model)});if(raw){working=[text.trim(),raw].filter(Boolean).join('\n\n');const parsed=nativeEntries(raw);if(parsed){attempts.push(parsed.map(e=>({...e,method:'OCR + rule parser',model,unverified:true})));}break;}}}
 const reason=route.reason[0],vision=route.vision[0];
 if(reason&&working.trim())await invoke({kind:'text',role:'DG interpretation',model:reason,text:working});
 // Scans and unsupported native layouts receive independent full-page vision, never a fixed crop alone.
 if(vision)await invoke({kind:'vision',role:'Full-page vision review',model:vision,image,text:''});
 const complete=attempts.filter(quality);let conflict=complete.length>1&&!complete.every(x=>compareSets(x,complete[0]));
 if((!complete.length||conflict)&&calls<maxCalls&&vision){const alternate=route.vision.find(m=>m!==vision)??vision;await invoke({kind:'vision',role:'Automatic independent recovery',model:alternate,image,crop,text:'',recovery:true,focused:!!crop});}
 const good=attempts.filter(quality);conflict=good.length>1&&!good.every(x=>compareSets(x,good[0]));
 const selected=[...(good.length?good:attempts)].sort((a,b)=>score(b)-score(a))[0]??[];
 const seen=new Set();let repeats=false;const best=selected.filter(e=>{const key=sig(e)+'|'+String(e.evidence??'').trim().replace(/\s+/g,' ').toUpperCase();if(e.evidence&&seen.has(key)){repeats=true;return false;}seen.add(key);return true;});
 if(repeats)diagnostics.push('Repeated identical AI candidate with identical evidence; shown once as unresolved. Check whether the original declares separate identical groups. All raw candidates retained.');
 // Do not silently resolve competing group sets or hide discarded extra rows.
 const inconsistent=attempts.some(a=>a.length!==best.length);if(conflict||inconsistent)diagnostics.push('Extraction attempts disagree on package groups or quantity/basis. Inspect original page and all candidates.');
 if(!best.length)diagnostics.push('No usable extraction. Install/configure a compatible local vision model or inspect original page.');
 const settled=quality(best)&&!repeats&&!conflict&&!inconsistent&&!best.some(e=>e.extractionWarning);
 return {entries:best.map(e=>({...e,unverified:true,extractionWarning:[e.extractionWarning,!settled?'Automatic extraction unresolved; inspect source and candidates.':null].filter(Boolean).join(' ')})),complete:settled,diagnostics,transcripts,candidates:attempts,method:'Local agent pipeline'};
}
