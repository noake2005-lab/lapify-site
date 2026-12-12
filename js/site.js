/* Gedeeld: menu, scrollvoortgang in het logo, lichtspoor, binnenkomen. */
(function(){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav=document.querySelector('.nav');
  /* De stip in het logo loopt één lap terwijl je de pagina doorscrolt. */
  const path=document.getElementById('lap-path'), dot=document.getElementById('lap-dot'), trail=document.getElementById('lap-trail');
  const len=path?path.getTotalLength():0;
  if(trail){ trail.style.strokeDasharray='0 '+len; }
  let q=false;
  function onScroll(){
    q=false;
    const y=scrollY, max=Math.max(1,document.documentElement.scrollHeight-innerHeight), p=Math.min(1,Math.max(0,y/max));
    if(nav) nav.classList.toggle('stuck',y>24);
    if(path&&!still){ const pt=path.getPointAtLength(len*p); dot.setAttribute('cx',pt.x); dot.setAttribute('cy',pt.y); trail.style.strokeDasharray=(len*p)+' '+len; }
  }
  addEventListener('scroll',()=>{ if(!q){ q=true; requestAnimationFrame(onScroll); } },{passive:true});
  addEventListener('resize',onScroll); onScroll();

  document.querySelectorAll('.nav details').forEach(d=>d.addEventListener('click',e=>{ if(e.target.closest('.menu a')) d.open=false; }));
  document.addEventListener('click',e=>document.querySelectorAll('.nav details[open]').forEach(d=>{ if(!d.contains(e.target)) d.open=false; }));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.querySelectorAll('.nav details[open]').forEach(d=>{ d.open=false; d.querySelector('summary').focus(); }); });

  document.addEventListener('pointermove',e=>{
    const s=e.target.closest&&e.target.closest('.spot'); if(!s) return;
    const r=s.getBoundingClientRect(); s.style.setProperty('--mx',(e.clientX-r.left)+'px'); s.style.setProperty('--my',(e.clientY-r.top)+'px');
  },{passive:true});

  const els=document.querySelectorAll('.rv');
  if(still||!('IntersectionObserver' in window)) els.forEach(x=>x.classList.add('in'));
  else{
    const io=new IntersectionObserver(a=>a.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }),{rootMargin:'0px 0px -8% 0px'});
    els.forEach(x=>io.observe(x));
  }
})();
