const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bg=$('.burger'),nv=$('#nav');
bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',nv.classList.toggle('open')));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>nv.classList.remove('open')));
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('[data-cat]').forEach(i=>i.hidden=!(b.dataset.filter=='all'||i.dataset.cat==b.dataset.filter))}));
$$('form[data-mail]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),ok=$('.ok',f),ep=f.dataset.endpoint;
if(ep){fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(r=>{if(!r.ok)throw 0;ok.hidden=false;f.reset()}).catch(()=>{ok.textContent='Envoi impossible : écrivez-nous sur WhatsApp.';ok.hidden=false})}
else{location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(Object.entries(d).map(([k,v])=>k+' : '+v).join('\n'));ok.hidden=false}}));
$$('.book').forEach(b=>{const d=$('.days',b),h=$('.hours',b),go=$('.go',b),nm=$('.nm',b);let day='',hr='';
const mk=(box,t,set)=>{const x=document.createElement('button');x.type='button';x.className='chip';x.textContent=t;x.onclick=()=>{$$('.chip',box).forEach(e=>e.classList.remove('on'));x.classList.add('on');set(t);up()};box.append(x)};
const F=new Intl.DateTimeFormat('fr-FR',{weekday:'short',day:'numeric',month:'short'});let n=new Date(),c=0;
while(c<6){n.setDate(n.getDate()+1);if(n.getDay()===0)continue;mk(d,F.format(n),v=>day=v);c++}
b.dataset.hours.split(',').forEach(t=>mk(h,t,v=>hr=v));
function up(){const m='Bonjour, je souhaite réserver : '+b.dataset.service+' le '+day+' à '+hr+'. Prénom : '+(nm.value||'—');go.href='https://wa.me/'+b.dataset.wa+'?text='+encodeURIComponent(m);go.classList.toggle('off',!(day&&hr))}
nm.oninput=up;up();go.onclick=e=>{if(!(day&&hr)){e.preventDefault();$('.hint',b).textContent='Choisissez un jour et une heure.'}}});
