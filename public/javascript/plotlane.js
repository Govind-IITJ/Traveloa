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
    for(const p of data){if(!Array.isArray(p.geo))continue;const marker=L.marker(p.geo).addTo(map);const popup=document.createElement('a');popup.href='/land/'+encodeURIComponent(p.id);popup.textContent=p.locality+' · '+p.price;marker.bindPopup(popup);bounds.push(p.geo)}
    if(bounds.length>1)map.fitBounds(bounds,{padding:[24,24],maxZoom:13});
    else if(bounds.length===1)map.setView(bounds[0],13);
  }catch{}
});
