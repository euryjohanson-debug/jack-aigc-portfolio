(() => {
 let modal;
 async function copyText(value,root){
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);return;}}catch{}
  const active=document.activeElement,field=document.createElement('textarea');field.value=value;field.setAttribute('aria-label','待复制的联系方式');field.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';root.append(field);field.focus();field.select();field.setSelectionRange(0,value.length);let copied=false;
  try{copied=document.execCommand('copy');}finally{field.remove();active?.focus({preventScroll:true});}
  if(!copied)throw Error('Clipboard unavailable');
 }
 function createContactModal(){
  const el=document.createElement('dialog');
  el.className='contact-modal';el.setAttribute('aria-labelledby','contact-modal-title');
  const item=(href,text,value,label)=>`<div class="contact-item"><a href="${href}">${text}</a><button type="button" class="contact-copy" data-contact-copy="${value}" data-copy-label="${label}" aria-label="复制${label}">复制</button></div>`;
  el.innerHTML=`<button type="button" class="close" aria-label="关闭联系方式">×</button><span class="chip">LET’S CONNECT</span><h2 id="contact-modal-title">联系裴继豪 · PEI</h2><p class="contact-modal-intro">欢迎交流工作机会与创意项目。</p><div class="contact-row"><span>手机</span><div class="contact-values">${item('tel:+8613930105226','+86 13930105226','13930105226','手机号')}</div></div><div class="contact-row"><span>电子邮箱</span><div class="contact-values">${item('mailto:1650328357@qq.com','1650328357@qq.com','1650328357@qq.com','QQ邮箱')}${item('mailto:peijihao2016@163.com','peijihao2016@163.com','peijihao2016@163.com','163邮箱')}</div></div><div class="contact-row"><span>所在城市</span><span>北京 · 朝阳区</span></div><p class="contact-copy-status" role="status" aria-live="polite"></p>`;
  el.querySelector('.close').onclick=()=>el.close();
  el.addEventListener('click',async e=>{
   const button=e.target.closest('[data-contact-copy]');if(button){button.disabled=true;const status=el.querySelector('.contact-copy-status');status.textContent='';try{await copyText(button.dataset.contactCopy,el);button.textContent='已复制';status.textContent=button.dataset.copyLabel+'已复制';}catch{status.textContent='暂时无法自动复制，请长按或选中联系方式复制。';}finally{button.disabled=false;}return;}
   if(e.target===el){const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close();}
  });
  el.addEventListener('close',()=>{el.querySelectorAll('.contact-copy').forEach(b=>b.textContent='复制');el.querySelector('.contact-copy-status').textContent='';});
  document.body.append(el);return el;
 }
 document.addEventListener('click',e=>{if(!e.target.closest('[data-contact-open]'))return;modal??=createContactModal();if(!modal.open)modal.showModal();});
})();
