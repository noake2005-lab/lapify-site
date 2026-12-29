(function(){
  const $=id=>document.getElementById(id);
  const eur=(n,d)=>'€ '+(d?n.toLocaleString('nl-BE',{minimumFractionDigits:2,maximumFractionDigits:2}):Math.round(n).toLocaleString('nl-BE'));
  const dec=n=>n.toLocaleString('nl-BE',{maximumFractionDigits:1});

  /* sector presets: realistic, cautious */
  const S={
    kapper:{name:"Kapper",m:60,k:150,t:40,f:0.7,n:10,r:12,ex:"Kapsalon Mila, Zottegem"},
    koffie:{name:"Koffiebar",m:65,k:300,t:6.5,f:3,n:10,r:0.8,ex:"Koffiebar Bonne, Oudenaarde",unit:"koffie",cmp:"één cappuccino"},
    beauty:{name:"Wimpers & nagels",m:60,k:90,t:55,f:1,n:8,r:15,ex:"Studio Lys, Zwalm"},
    bakker:{name:"Bakker",m:45,k:250,t:9,f:4,n:10,r:1.5,ex:"Bakkerij Ter Linde, Zwalm",unit:"klant",cmp:"een brood"},
    andere:{name:"Andere",m:50,k:120,t:25,f:1,n:10,r:5}
  };
  let sector='kapper', price=59, had=true;

  function calc(k,t,f,u,n,r,p,m){
    const base=k*f, extra=base*u/100, rev=extra*t, mar=rev*m/100;
    const rewards=(had?extra:base+extra)/n, rewCost=rewards*r, net=mar-rewCost-p, per=t*m/100;
    return {base,extra,rev,mar,rewards,rewCost,net,roi:p>0?net/p:0,be:per>0?Math.ceil((p+rewCost)/per):0};
  }

  const ids=['k','t','u','f','n','r','m'];
  function fill(el){ const p=(el.value-el.min)/(el.max-el.min)*100; el.style.setProperty('--p',p+'%'); }
  function setInputs(o){ $('m').value=o.m; $('k').value=o.k; $('t').value=o.t; $('f').value=o.f; $('n').value=o.n; $('r').value=o.r; }

  function upd(){
    const v={}; ids.forEach(i=>v[i]=parseFloat($(i).value));
    ids.forEach(i=>fill($(i)));
    $('k-o').textContent=v.k; $('t-o').textContent=eur(v.t,v.t%1!==0); $('u-o').textContent='+'+v.u+'%';
    $('m-o').textContent=v.m+'%'; $('f-o').textContent=dec(v.f); $('n-o').textContent=v.n; $('r-o').textContent=eur(v.r,v.r%1!==0);
    const c=calc(v.k,v.t,v.f,v.u,v.n,v.r,price,v.m);
    $('o-net').textContent=eur(c.net); $('o-net2').textContent=eur(c.net);
    $('o-year').textContent=eur(c.net*12)+' per jaar';
    $('o-ext').textContent=dec(c.extra);
    $('o-ext-s').textContent=`${dec(c.base)} bezoeken nu, ${v.u}% meer`;
    $('o-rev').textContent=eur(c.rev); $('o-mar').textContent=eur(c.mar); $('o-mar-s').textContent=`${v.m}% van ${eur(c.rev)}`;
    $('o-rew').textContent='− '+eur(c.rewCost);
    $('o-rew-s').textContent=`± ${dec(c.rewards)} ${had?'extra ':''}beloningen à ${eur(v.r,v.r%1!==0)}`;
    $('o-sub').textContent='− '+eur(price);
    $('o-sub-s').textContent=price===29?'Start':price===59?'Groei':'Pro';
    $('o-roi').innerHTML=c.net>0?`Elke euro aan Lapify brengt <b>${dec(Math.max(0,c.roi+1))}×</b> terug`:`Met deze cijfers verdien je het <b>niet</b> terug`;
    $('o-be').innerHTML=`Terugverdiend vanaf <b>${c.be}</b> extra ${c.be===1?'bezoek':'bezoeken'} per maand`;
    const mx=Math.max(c.mar,c.rewCost+price,1);
    $('b-rev').style.width=(c.mar/mx*100)+'%'; $('b-cost').style.width=((c.rewCost+price)/mx*100)+'%';
    $('o-net').style.color=c.net>0?'':'var(--minus)';
  }

  /* papieren kaart ja/nee */
  $('had').addEventListener('click',e=>{const bt=e.target.closest('button'); if(!bt)return; had=bt.dataset.h==='1';
    $('had').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===bt));
    $('had-s').textContent=had?'Dan geef je die beloningen nu al. We rekenen alleen de beloningen op de extra bezoeken.':'Dan zijn alle beloningen nieuw. We rekenen ze allemaal mee.'; upd(); });

  /* sector buttons */
  $('sector').innerHTML=Object.entries(S).map(([key,o])=>`<button type="button" data-s="${key}" aria-pressed="${key===sector}">${o.name}</button>`).join('');
  function pickSector(key){ sector=key; setInputs(S[key]); $('u').value=10; $('sector').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===key)); upd(); }
  $('sector').addEventListener('click',e=>{const b=e.target.closest('button'); if(b) pickSector(b.dataset.s);});
  $('plan').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; price=+b.dataset.p; $('plan').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b)); upd();});
  ids.forEach(i=>$(i).addEventListener('input',upd));

  /* plans: monthly / yearly */
  const perDay=(v,days)=>{const d=v/days; const r=Math.round(d*10)/10; return '± € '+(r%1===0?String(r):r.toFixed(2).replace('.',','))+' per dag';};
  const bs=document.querySelectorAll('.bill button');
  /* online starten via Stripe (maand of jaar); zonder jaarlink valt de knop terug op de aanvraag */
  const BUY={start:{m:'https://buy.stripe.com/9B63cxgkyf0A1Ma9Za77O00',j:'https://buy.stripe.com/14A8wR9WacSs8ay4EQ77O04'},groei:{m:'https://buy.stripe.com/00w9AVecq3hS1Mab3e77O01',j:'https://buy.stripe.com/8x2eVf8S6cSscqOgny77O06'},pro:{m:'https://buy.stripe.com/00waEZecqf0AeyWdbm77O02',j:'https://buy.stripe.com/7sY3cxc4i3hScqO9Za77O05'}};
  function buyLinks(mode){ document.querySelectorAll('[data-buy]').forEach(a=>{ const u=(BUY[a.dataset.buy]||{})[mode]; if(u){a.href=u; a.rel='noopener';} else {a.href='index.html?pakket='+a.dataset.buy+'#aanvragen'; a.removeAttribute('rel');} }); }
  function bill(mode){
    buyLinks(mode);
    bs.forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===mode));
    document.querySelectorAll('.ptable thead th[data-m]').forEach(pl=>{
      const m=+pl.dataset.m, y=m*10, o=+pl.dataset.o, os=o?`+ ${eur(o)} opstart`:'opstart gratis';
      pl.querySelector('[data-price]').textContent=mode==='j'?eur(y):eur(m);
      pl.querySelector('[data-per]').textContent=mode==='j'?'per jaar':'per maand';
      pl.querySelector('[data-yr]').innerHTML=(mode==='j'?`± ${eur(y/12,true)} per maand · je bespaart ${eur(m*2)}`:`of ${eur(y)} per jaar`);
      pl.querySelector('[data-pay]').innerHTML=mode==='j'?`30 dagen <b>gratis</b>, daarna ${eur(y+o)} per jaar (${os})`:`30 dagen <b>gratis</b>, daarna ${eur(m+o)} per maand (${os})`;
    });
  }
  function syncM(){ const t=document.querySelector('.ptable'), mh=document.querySelector('.mhead'); if(!t||!mh) return;
    mh.innerHTML=[...t.querySelectorAll('thead th.ph')].map((th,i)=>`<div class="${th.className}" data-c="${['start','groei','pro'][i]}">${th.innerHTML}</div>`).join(''); mh.dataset.show=t.dataset.show; }
  bs.forEach(x=>x.addEventListener('click',()=>{ bill(x.dataset.b); syncM(); }));
  const pk=document.querySelectorAll('.pick button');
  pk.forEach(x=>x.addEventListener('click',()=>{ pk.forEach(y=>y.setAttribute('aria-pressed',y===x)); document.querySelector('.ptable').dataset.show=x.dataset.c; syncM(); }));
  bill('m'); syncM();
  pickSector('kapper');
})();
