// Resource policy never changes extraction prompts, image fidelity or verification rules.
export const resourceModes={saver:{keepAlive:0},balanced:{keepAlive:'90s'}};
export class SafePause extends Error{constructor(message){super(message);this.name='SafePause';this.safePause=true;}}
export const resourceFailure=e=>/out of memory|not enough (?:memory|ram)|insufficient memory|requires more.*memory|not enough.*memory|memory allocation|allocat(?:e|ion).*fail|runner.*(?:terminated|crash|exit|stopped)|failed to fetch|networkerror|network request|load failed|timeout|timed out|aborted|ollama http (?:429|500|502|503|504)\b/i.test(String(e?.message??e))||['TimeoutError','AbortError','QuotaExceededError'].includes(e?.name);
export async function guardedRequest(request,release,onRetry=()=>{},sleep=ms=>new Promise(r=>setTimeout(r,ms))){
 try{return await request();}catch(e){if(!resourceFailure(e))throw e;onRetry(e);try{await release();}catch(err){throw new SafePause('Local AI did not confirm model release. Restart Ollama before resuming. '+err.message);}await sleep(1200);try{return await request();}catch(err){if(!resourceFailure(err))throw err;throw new SafePause('Local AI failed again after one controlled retry. Free memory or restart Ollama, then resume. '+err.message);}}
}
// SHA-256 of the exact selected bytes, in order. No filename-only resume.
export async function jobKey(files,layout){const fingerprints=[];for(const f of files){const digest=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());fingerprints.push([f.name,f.size,Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')]);}return JSON.stringify({version:1,files:fingerprints,layout:{...layout,map:Object.fromEntries(Object.entries(layout.map??{}).sort(([a],[b])=>a.localeCompare(b)))}});}
export function pageKey(index,page,session=''){return `page:${session}:${index}:${page}`;}
export function restorePage(saved,entries,makeURL=blob=>URL.createObjectURL(blob)){const {preview,...record}=saved;record.image=preview?makeURL(preview):null;record.entries=record.entries.map(e=>{const item={...e,id:entries.length};entries.push(item);return item;});return record;}
