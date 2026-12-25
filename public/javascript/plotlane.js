document.addEventListener('click',async e=>{
  const copy=e.target.closest('[data-copy]');if(copy){try{await navigator.clipboard.writeText(copy.dataset.copy);copy.textContent='Copied'}catch{window.prompt('Copy workspace code',copy.dataset.copy)}}
  const share=e.target.closest('[data-share]');if(share){try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);share.textContent='Link copied'}}catch{}}
});
const assistant=document.querySelector('#assistant-form');
if(assistant){assistant.addEventListener('submit',async e=>{e.preventDefault();const input=assistant.elements.message,body=input.value.trim(),view=document.querySelector('#assistant-messages');if(!body)return;const add=(text,mine)=>{let el=document.createElement('div');el.className='bubble'+(mine?' mine':'');el.textContent=text;view.append(el);view.scrollTop=view.scrollHeight};add(body,true);input.value='';const btn=assistant.querySelector('button');btn.disabled=true;try{const r=await fetch('/api/v1/assistant/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:body,_csrf:assistant.dataset.csrf})});const data=await r.json();add(data.data?.answer||data.error?.message||'Please contact support.',false)}catch{add('Assistant unavailable. Contact customer support.',false)}finally{btn.disabled=false;input.focus()}})}
document.querySelectorAll('.slimfilters select').forEach(select=>select.addEventListener('change',()=>select.form.requestSubmit()));
document.querySelectorAll('.sample-upload').forEach(form=>form.addEventListener('submit',async event=>{
  if(form.dataset.ready==='true')return;
  event.preventDefault();const file=form.querySelector('[data-sample-file]').files[0];if(!file||file.size>20000||!file.name.toLowerCase().endsWith('.txt')){alert('Choose a fictional .txt file of 20 KB or less.');return}
  form.elements.fileName.value=file.name;form.elements.content.value=await file.text();form.dataset.ready='true';form.requestSubmit();
}));
if(window.L)document.querySelectorAll('[data-map]').forEach(el=>{
  try{
    const data=JSON.parse(el.dataset.map),target=el.querySelector('.mapart'),fallback=target.innerHTML;
    target.replaceChildren();
    const map=L.map(target,{scrollWheelZoom:false}).setView([26.9124,75.7873],12);
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
    let failures=0;tiles.on('tileerror',()=>{if(++failures===5){map.remove();target.innerHTML=fallback}});
    const bounds=[];
    for(const p of data){if(!Array.isArray(p.geo))continue;const label=L.divIcon({className:'price-map-icon',html:p.price,iconSize:[76,28],iconAnchor:[38,14]});const marker=L.marker(p.geo,{icon:label,title:p.locality+' '+p.price}).addTo(map);const popup=document.createElement('a');popup.href='/land/'+encodeURIComponent(p.id);popup.textContent=p.locality+' · '+p.price;marker.bindPopup(popup);marker.on('click',()=>{document.querySelectorAll('.mini-card').forEach(c=>c.classList.toggle('active',c.dataset.plotId===p.id));document.querySelector('.mini-card.active')?.scrollIntoView({block:'nearest',behavior:'smooth'})});bounds.push(p.geo)}
    if(bounds.length>1)map.fitBounds(bounds,{padding:[24,24],maxZoom:13});
    else if(bounds.length===1)map.setView(bounds[0],13); const search=el.querySelector('[data-map-search]');if(search)search.onclick=()=>{const b=map.getBounds(),q=new URLSearchParams(location.search);q.set('bbox',[b.getWest(),b.getSouth(),b.getEast(),b.getNorth()].join(','));location.search=q.toString()};
  }catch{}
});
document.querySelectorAll('[data-gallery]').forEach(view=>{
  const slides=[...view.querySelectorAll('.gallery-slide')], thumbs=[...view.querySelectorAll('[data-gallery-index]')];let i=0,start=0;
  const show=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,j)=>{s.hidden=i!==j;s.classList.remove('zoomed')});thumbs.forEach((s,j)=>{s.classList.toggle('active',j===i);s.setAttribute('aria-pressed',String(j===i))});view.querySelector('[data-gallery-count]').textContent=(i+1)+' / '+slides.length};
  view.querySelector('[data-gallery-prev]').onclick=()=>show(i-1);view.querySelector('[data-gallery-next]').onclick=()=>show(i+1);view.querySelector('[data-gallery-zoom]').onclick=()=>slides[i].classList.toggle('zoomed');thumbs.forEach((b,j)=>b.onclick=()=>show(j));document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);if(e.key==='Escape')location.href=location.pathname.replace(/\/photos$/,'')});
  view.addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true});view.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>45)show(i+(d<0?1:-1))},{passive:true});show(0);
});
document.querySelectorAll('[data-select-photo]').forEach(btn=>btn.addEventListener('click',()=>{const n=Number(btn.dataset.selectPhoto),select=document.querySelector('select[name=image]'),preview=document.querySelector('.selected-preview');if(select)select.value=n;if(preview){preview.style.setProperty('--photo-x',(n%4)*100/3+'%');preview.style.setProperty('--photo-y',Math.floor(n/4)*50+'%')}document.querySelectorAll('[data-select-photo]').forEach(x=>x.classList.toggle('active',x===btn));}));
document.querySelectorAll('input[type=password]').forEach(input=>{const b=document.createElement('button');b.type='button';b.className='password-toggle';b.textContent='Show';b.setAttribute('aria-label','Show password');b.onclick=()=>{const show=input.type==='password';input.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-label',show?'Hide password':'Show password')};input.parentNode.append(b)});
document.querySelectorAll('.heart').forEach(b=>b.setAttribute('aria-label',b.querySelector('.fa-solid')?'Remove saved plot':'Save plot'));
document.querySelectorAll('.mobile-nav a').forEach(a=>{if(a.getAttribute('href')===location.pathname)a.classList.add('active')});


document.querySelectorAll('[data-compare]').forEach(form=>{const boxes=[...form.querySelectorAll('input[type=checkbox]')];const update=()=>{const chosen=boxes.filter(x=>x.checked);boxes.forEach(x=>{x.disabled=chosen.length>=3&&!x.checked});form.elements.ids.value=chosen.map(x=>x.value).join(',')};boxes.forEach(x=>x.addEventListener('change',update));update()})
