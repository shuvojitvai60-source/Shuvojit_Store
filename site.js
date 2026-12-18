function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function iconHtml(a,cls){
  const letter=esc((a.name||'?').trim().charAt(0));
  return a.icon?`<img class="${cls}" src="${esc(a.icon)}" alt="" loading="lazy" onerror="this.outerHTML='<span class=&quot;${cls} ph&quot;>${letter}</span>'">`:`<span class="${cls} ph">${letter}</span>`;
}
document.addEventListener('DOMContentLoaded',()=>{
  const h=document.getElementById('site-header'),f=document.getElementById('site-footer');
  if(h)h.innerHTML=`<header class="hdr"><div class="wrap"><a class="brand" href="index.html"><img src="images/logo.png" alt="" onerror="this.remove()"><span>${esc(SITE.name).replace(/(\S+)$/,'<b>$1</b>')}</span></a><nav><a href="index.html#apps">অ্যাপসমূহ</a><a href="index.html#about">আমার সম্পর্কে</a><a href="#contact">যোগাযোগ</a></nav></div></header>`;
  if(f)f.innerHTML=`<footer class="ftr" id="contact"><div class="wrap"><h2>যোগাযোগ</h2><p>অ্যাপ নিয়ে প্রশ্ন বা পরামর্শ থাকলে জানান।</p><ul><li>ইমেইল: <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li><li>ফোন: <a href="tel:${esc(SITE.phone.replace(/\s/g,''))}">${esc(SITE.phone)}</a></li>${SITE.facebook?`<li>ফেসবুক: <a href="${esc(SITE.facebook)}" target="_blank" rel="noopener">${esc(SITE.facebook)}</a></li>`:''}</ul><small>© ${new Date().getFullYear()} ${esc(SITE.name)}</small></div></footer>`;
});
