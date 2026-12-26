// Convenience gate only: a static client cannot enforce authentication.
export function validCreatorPin(value){return value==='000000';}
export function initCreatorDiagnostics(doc=document){
 const get=id=>doc.getElementById(id),dialog=get('creator-dialog'),form=get('creator-pin-form'),pin=get('creator-pin'),error=get('creator-pin-error'),stats=get('creator-stats');
 function lock(){pin.value='';error.hidden=true;form.hidden=false;stats.hidden=true;}
 function open(){if(dialog.open)return;lock();dialog.showModal();pin.focus();}
 for(const trigger of doc.querySelectorAll('[data-creator-trigger]'))trigger.addEventListener('click',open);
 form.addEventListener('submit',e=>{e.preventDefault();if(!validCreatorPin(pin.value)){error.hidden=false;pin.value='';pin.focus();return;}pin.value='';error.hidden=true;form.hidden=true;stats.hidden=false;get('creator-close').focus();});
 get('creator-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',lock);
}
