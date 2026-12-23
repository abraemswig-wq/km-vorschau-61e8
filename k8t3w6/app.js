(()=>{
const d=document,$=(s,e=d)=>e.querySelector(s),$$=(s,e=d)=>[...e.querySelectorAll(s)];
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
d.documentElement.classList.add('js');

// Kopf und Leiste
const kopf=$('.kopf'),leiste=$('.leiste'),fuss=$('.fuss');let alt=scrollY;
const lauf=()=>{const y=scrollY,h=innerHeight;
  kopf.classList.toggle('fest',y>h*.95);
  if(Math.abs(y-alt)>6){kopf.classList.toggle('weg',y>alt&&y>h*.3);alt=y}
  leiste.classList.toggle('da',y>h*.5&&fuss.getBoundingClientRect().top>h*.55)};
addEventListener('scroll',lauf,{passive:true});lauf();

// Menü
const menue=$('.menue');
const auf=z=>{d.documentElement.classList.toggle('offen',z);menue.setAttribute('aria-expanded',z);menue.textContent=z?'Schließen':'Menü'};
menue.onclick=()=>auf(!d.documentElement.classList.contains('offen'));
$$('.kopf a').forEach(a=>a.addEventListener('click',()=>auf(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')auf(false)});

// Slider
$$('[data-slider]').forEach(s=>{
  const spur=$('.spur',s),[z,v]=$$('.pfeile button',s),k=[...spur.children],mitte=s.classList.contains('reihe');
  const pos=e=>mitte?e.offsetLeft+e.offsetWidth/2-spur.clientWidth/2:e.offsetLeft-parseFloat(getComputedStyle(spur).paddingLeft);
  const jetzt=()=>k.reduce((b,e,i)=>Math.abs(pos(e)-spur.scrollLeft)<Math.abs(pos(k[b])-spur.scrollLeft)?i:b,0);
  const geh=i=>spur.scrollTo({left:pos(k[Math.max(0,Math.min(k.length-1,i))]),behavior:ruhig?'auto':'smooth'});
  const stand=()=>{const i=jetzt();if(mitte)k.forEach((e,n)=>e.classList.toggle('an',n===i));
    z.disabled=spur.scrollLeft<4;v.disabled=spur.scrollLeft>spur.scrollWidth-spur.clientWidth-4};
  z.onclick=()=>geh(jetzt()-1);v.onclick=()=>geh(jetzt()+1);
  spur.addEventListener('scroll',stand,{passive:true});addEventListener('resize',stand);
  if(mitte)spur.scrollLeft=pos(k[2]);stand();
});

// Stimmen
const st=$$('.zettel figure'),[sz,sv]=$$('.zettel .pfeile button');let n=0;
const zeig=i=>{st[n].classList.remove('an');n=(i+st.length)%st.length;st[n].classList.add('an')};
sz.onclick=()=>zeig(n-1);sv.onclick=()=>zeig(n+1);

// Videos laden erst nach Klick von YouTube
$$('.buehne').forEach(b=>b.addEventListener('click',()=>{
  const f=d.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0';
  f.title=b.dataset.t;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin';
  const w=d.createElement('div');w.className='buehne';w.append(f);b.replaceWith(w);f.focus()}));

// Hero-Film nur, wenn Bewegung erwünscht ist
const film=$('video.film');if(film){if(ruhig)film.removeAttribute('autoplay'),film.pause();else film.play().catch(()=>{})}

// Auftauchen
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sicht');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.auf').forEach(e=>io.observe(e));
})();
