(() => {
  'use strict';
  const link=document.getElementById('aos-intro-link');
  if(!link||!window.HTMLDialogElement||typeof HTMLDialogElement.prototype.showModal!=='function')return;
  const key='aos-intro-v6-seen';
  const stores=[];
  for(const type of ['localStorage','sessionStorage']){
    try{const store=window[type];store.setItem(key+'-test','1');store.removeItem(key+'-test');stores.push(store)}catch(e){}
  }
  const seen=stores.some(store=>{try{return store.getItem(key)==='1'}catch(e){return false}});
  const remember=()=>stores.forEach(store=>{try{store.setItem(key,'1')}catch(e){}});
  const dialog=document.createElement('dialog');
  dialog.className='aos-intro-dialog';
  dialog.setAttribute('aria-label','Art on Stamps introduction');
  document.body.appendChild(dialog);
  let frame=null;
  function openIntroduction(){
    if(dialog.open)return;
    frame=document.createElement('iframe');
    frame.title='Art on Stamps introduction';
    frame.allow='autoplay; fullscreen';
    frame.src=new URL('introduction.html?embedded=1',document.baseURI).href;
    dialog.appendChild(frame);
    try{dialog.showModal();remember()}catch(e){frame.remove();frame=null;location.href=link.href}
  }
  dialog.addEventListener('close',()=>{if(frame){frame.remove();frame=null}link.focus({preventScroll:true})});
  window.addEventListener('message',event=>{
    if(frame&&event.source===frame.contentWindow&&event.origin===location.origin&&event.data==='aos-intro-close'&&dialog.open)dialog.close();
  });
  link.addEventListener('click',event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    event.preventDefault();openIntroduction();
  });
  if(stores.length&&!seen&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)openIntroduction();
})();
