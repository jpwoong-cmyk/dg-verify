// Role routing for known locally installed model families. No network endpoint other than loopback.
export const defaults={ocr:'glm-ocr:q8_0',reason:'gemma3:4b',vision:'gemma3:4b'};
export const known=(name)=>/^(?:glm-ocr(?::[\w.-]+)?|deepseek-ocr(?::[\w.-]+)?|gemma3:(?:4b|12b|27b)(?:-[\w.-]+)?|qwen3-vl:[\w.-]+|qwen2\.5vl:[\w.-]+)$/i.test(name)&&!/cloud|remote|online/i.test(name);
export const specialist=n=>/^(glm-ocr|deepseek-ocr)(:|$)/i.test(n);
export function installedLocal(models){return (models??[]).filter(m=>known(m.name??'')&&Number(m.size)>0&&!m.remote_host&&!m.remote_model).map(m=>m.name);}
export function route(names,settings={}){const local=names.filter(known),ocr=local.filter(specialist),general=local.filter(n=>!specialist(n));const rank=(list,preferred,order)=>[...new Set([preferred,...order,...list])].filter(n=>list.includes(n));return {ocr:rank(ocr,settings.ocr,[defaults.ocr,'glm-ocr:latest','glm-ocr:bf16','deepseek-ocr:latest']),reason:rank(general,settings.reason,[defaults.reason,'qwen2.5vl:3b','qwen3-vl:8b']),vision:rank(general,settings.vision,[defaults.vision,'qwen2.5vl:3b','qwen3-vl:8b'])};}
export function ocrPrompt(model){return /^deepseek-ocr/i.test(model)?'Convert the document to markdown.':'Text Recognition:';}
