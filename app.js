const box=document.getElementById('detail');
const id=new URLSearchParams(location.search).get('id');
fetch('apps.json?t='+Date.now()).then(r=>r.json()).then(list=>{
  const a=list.find(x=>x.id===id);
  if(!a){box.innerHTML='<p class="notfound">অ্যাপটি পাওয়া যায়নি। <a href="index.html">সব অ্যাপ দেখুন</a></p>';return;}
  document.title=a.name+' | '+SITE.name;
  const meta=[['ভার্সন',a.version],['সাইজ',a.size],['সর্বশেষ আপডেট',a.updated]].filter(m=>m[1]).map(m=>`<div><b>${esc(m[1])}</b><span>${m[0]}</span></div>`).join('');
  const feats=(a.features||[]).map(f=>`<li>${esc(f)}</li>`).join('');
  const shots=(a.screenshots||[]).map(s=>`<img src="${esc(s)}" alt="স্ক্রিনশট" loading="lazy">`).join('');
  box.innerHTML=`<a class="back" href="index.html">← সব অ্যাপ</a>
  <div class="det">${iconHtml(a,'ico big')}<div><h1>${esc(a.name)}</h1><p class="tag">${esc(a.category)}</p><div class="meta">${meta}</div>
  <a class="btn" href="${esc(a.downloadUrl||'#')}" target="_blank" rel="noopener">ডাউনলোড করুন</a></div></div>
  ${shots?`<div class="shots">${shots}</div>`:''}
  <h2>বিবরণ</h2><p class="desc">${esc(a.description)}</p>
  ${feats?`<h2>যা যা আছে</h2><ul class="feats">${feats}</ul>`:''}`;
}).catch(()=>{box.innerHTML='<p class="notfound">তথ্য লোড করা যায়নি।</p>';});
