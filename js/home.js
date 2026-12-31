(function(){
  /* ---- palettes and icons ---- */
  const PAL = {
    espresso:{name:"Espresso", bg:"#231a15", val:"#f6efe7", lab:"#d2a27a", strip:"linear-gradient(135deg,#4a3628 0%,#2a1f19 55%,#1a120e 100%)", sf:"#e9c9a7", si:"#2a1f19"},
    krijt:   {name:"Ivoor en walnoot", bg:"#fbf7f1", val:"#24170f", lab:"#8a6446", strip:"linear-gradient(135deg,#d9c6b2 0%,#b89a80 55%,#9c7c62 100%)", sf:"#fffaf3", si:"#5c402e"},
    goud:    {name:"Zwart en goud", bg:"#0e0e10", val:"#f4ecdc", lab:"#d4b373", strip:"linear-gradient(135deg,#26231d 0%,#121110 60%,#060606 100%)", sf:"linear", si:"#151412"},
    roze:    {name:"Roze",     bg:"#fff4f7", val:"#4e2333", lab:"#c8476f", strip:"linear-gradient(135deg,#f7b9cf 0%,#ec8fb1 50%,#d9668f 100%)", sf:"#ffffff", si:"#d24a78"},
    salie:   {name:"Salie",    bg:"#f1f3ee", val:"#232c26", lab:"#5d6e58", strip:"linear-gradient(135deg,#b4bfab 0%,#93a189 55%,#76856d 100%)", sf:"#fbfcf9", si:"#46553f"}
  };
  const ICON = {
    ster:  c=>`<path d="M50 24l7.6 15.5 17 2.5-12.3 12 2.9 17L50 63l-15.2 8 2.9-17-12.3-12 17-2.5Z" fill="${c}"/>`,
    hart:  c=>`<path d="M50 74C20 55 25 28 50 40 75 28 80 55 50 74Z" fill="${c}"/>`,
    snor:  c=>`<path d="M50 50C43 40 31 42 26 50 23 55 18 57 15 53 17 62 30 65 40 58 45 56 48 55 50 57 52 55 55 56 60 58 70 65 83 62 85 53 82 57 77 55 74 50 69 42 57 40 50 50Z" fill="${c}"/>`,
    koffie:c=>`<path d="M30 44h34v12a15 15 0 0 1-15 15h-4a15 15 0 0 1-15-15Z" fill="${c}"/><path d="M64 48h4a7 7 0 0 1 0 14h-4" fill="none" stroke="${c}" stroke-width="4.5"/><path d="M41 28c-3.5 4 3.5 6 0 10M50 26c-3.5 4 3.5 6 0 10" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`,
    brood: c=>`<path d="M24 58c0-13 11-22 26-22s26 9 26 22c0 5.5-3.7 9-9 9H33c-5.3 0-9-3.5-9-9Z" fill="${c}"/>`,
    hantel:c=>`<rect x="22" y="38" width="9" height="24" rx="3" fill="${c}"/><rect x="69" y="38" width="9" height="24" rx="3" fill="${c}"/><rect x="31" y="44" width="6" height="12" rx="2" fill="${c}"/><rect x="63" y="44" width="6" height="12" rx="2" fill="${c}"/><rect x="37" y="47" width="26" height="6" fill="${c}"/>`,
    druppel:c=>`<path d="M50 22C42 36 32 46 32 58a18 18 0 0 0 36 0c0-12-10-22-18-36Z" fill="${c}"/>`,
    vink:  c=>`<path d="M33 51l11 11 23-25" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const SECT = {
    beauty:{label:"Beauty", icon:"ster", name:"Studio Lys", treat:"Behandeling", what:"Wimperlift", reward:"7e gratis", count:6, pal:"krijt", modes:true, unit:"behandeling", loc:false},
    barber:{label:"Barber", icon:"snor", name:"North Barbers", treat:"Behandeling", what:"Knipbeurt", reward:"10e gratis", count:10, pal:"espresso", modes:true, unit:"knipbeurt", loc:false},
    koffie:{label:"Koffie", icon:"koffie", name:"Kafee Mokka", treat:"Kaart", what:"Koffie", reward:"10e gratis", count:10, pal:"krijt", modes:false, unit:"koffie", loc:true},
    bakker:{label:"Bakker", icon:"brood", name:"Bakkerij Korrel", treat:"Kaart", what:"Broodjes", reward:"11e gratis", count:10, pal:"krijt", modes:false, unit:"broodje", loc:true},
    fitness:{label:"Fitness & yoga", icon:"hantel", name:"Studio Flow", treat:"Kaart", what:"Yogales", reward:"11e gratis", count:10, pal:"salie", modes:false, unit:"les", loc:true, cardtype:"beurten"},
    carwash:{label:"Carwash", icon:"druppel", name:"Shine Carwash", treat:"Kaart", what:"Wasbeurt", reward:"6e gratis", count:6, pal:"espresso", modes:false, unit:"wasbeurt", loc:true},
    andere:{label:"Andere", icon:"vink", name:"Jouw zaak", treat:"Kaart", what:"Jouw keuze", reward:"Jij beslist", count:8, pal:"salie", modes:false, unit:"aankoop", loc:true}
  };

  function positions(n){
    const top=Math.ceil(n/2), step=72/(top-0.5), out=[];
    for(let i=0;i<n;i++){ const row=i%2, idx=Math.floor(i/2); out.push([14+step*(idx+row*0.5), row===0?30:72]); }
    return out;
  }
  let gid=0;
  function stamp(p, icon, on, size){
    const metal=p.sf==="linear", id='g'+(gid++);
    const fill=metal?`url(#${id})`:p.sf;
    const defs=metal?`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dfa8"/><stop offset=".5" stop-color="#c9a35c"/><stop offset="1" stop-color="#8f6d33"/></linearGradient></defs>`:'';
    if(!on){
      const ring=metal?'#d4b373':p.sf;
      return `<svg class="off" style="width:${size}%" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${ring}" fill-opacity=".10" stroke="${ring}" stroke-opacity=".7" stroke-width="3" stroke-dasharray="7 6"/><g opacity=".28">${ICON[icon](ring)}</g></svg>`;
    }
    return `<svg style="width:${size}%" viewBox="0 0 100 100" aria-hidden="true">${defs}<circle cx="50" cy="50" r="47" fill="${fill}"/><circle cx="50" cy="50" r="40" fill="none" stroke="${p.si}" stroke-opacity=".28" stroke-width="1.6"/><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>${ICON[icon](p.si)}</svg>`;
  }
  function initials(name){ const w=(name||'').trim().split(/\s+/).filter(Boolean); return ((w[0]||'?')[0]+((w[1]||'')[0]||'')).toUpperCase(); }
  function card(o){
    const p=o.p||PAL[o.pal], n=o.count, f=o.filled, size=n>8?12.5:15.5;
    const pos=positions(n).map(([x,y],i)=>stamp(p,o.icon,i<f,size).replace('<svg ',`<svg data-x="${x}" data-y="${y}" `)).join('');
    const cntL=o.cntL!=null?o.cntL:o.gift?"Saldo":o.beurten?"Over":"Stempels", cntV=o.cntV!=null?o.cntV:o.gift?o.gift:o.beurten?`${f}`:`${f}/${n}`;
    const strip=o.big?`<div class="c-gift c-big"><small>${esc(o.big[0])}</small><b>${esc(o.big[1])}</b></div>`:o.gift?`<div class="c-gift"><small>Cadeaukaart</small><b>${esc(o.gift)}</b></div>`:pos;
    const num=String(1000+((esc(o.name).length*7919+n*31+f*7)%9000));
    return `<div class="card" style="--c-bg:${p.bg};--c-val:${p.val};--c-lab:${p.lab};--c-strip:${p.strip}">
      <div class="c-head"><div class="c-logo">${initials(o.name)}</div><span class="c-name">${esc(o.name)}</span><span class="c-cnt"><small>${cntL}</small><b>${cntV}</b></span></div>
      <div class="c-strip">${strip}</div>
      <div class="c-fields"><div class="c-f"><small>${o.treat}</small><span>${esc(o.what)}</span></div><div class="c-f"><small>${o.lab2||(o.beurten?"Pakket":"Beloning")}</small><span>${esc(o.val2||(o.beurten?`${o.count} beurten`:o.reward))}</span></div></div>
      <div class="c-qr"><canvas width="25" height="25"></canvas></div><div class="c-cap">•••• ${num}</div></div>`;
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
  function finish(root){
    root.querySelectorAll('.c-strip svg').forEach(s=>{ s.style.left=s.dataset.x+'%'; s.style.top=s.dataset.y+'%'; });
    root.querySelectorAll('canvas').forEach((cv,k)=>{
      const x=cv.getContext('2d'), N=25; let s=7+k*13;
      const r=()=>{s=(s*9301+49297)%233280; return s/233280};
      x.fillStyle='#fff'; x.fillRect(0,0,N,N); x.fillStyle='#000';
      for(let i=0;i<N;i++)for(let j=0;j<N;j++) if(r()>.52) x.fillRect(i,j,1,1);
      [[0,0],[N-7,0],[0,N-7]].forEach(([a,b])=>{x.fillStyle='#000';x.fillRect(a,b,7,7);x.fillStyle='#fff';x.fillRect(a+1,b+1,5,5);x.fillStyle='#000';x.fillRect(a+2,b+2,3,3);});
    });
  }

  /* ---- hero fan ---- */
  const fan=document.getElementById('fan');
  const heroCard=f=>{ fan.innerHTML=card({...SECT.koffie,filled:f}); finish(fan); };
  window.LAP={hero:heroCard};
  heroCard(9);
  const P=(id,html)=>{const el=document.getElementById(id); if(el){el.innerHTML=html; finish(el);}};
  const T=(name,pal,head,big,f1,f2)=>card({name,pal,icon:"vink",count:0,filled:0,cntL:head[0],cntV:head[1],big,treat:f1[0],what:f1[1],lab2:f2[0],val2:f2[1]});
  P('v-duo', card({...SECT.koffie, filled:7}) + T("Boekhandel Pagina","salie",["",""],["Punten","240"],["Volgende","€ 5 bij 300"],["Sparen","1 pt/€"]));
  P('hw-card', card({...SECT.koffie, filled:0}));
  P('hs-card', card({...SECT.koffie, filled:1}));
  P('v-memb', T("Kafee Mokka","krijt",["",""],["Abonnement","Actief"],["Tot","31/12"],["Voordeel","1 koffie/dag"]));
  P('k-stamp', card({...SECT.barber, filled:6}));
  P('k-points', T("Boekhandel Pagina","salie",["",""],["Punten","240"],["Volgende","€ 5 bij 300"],["Sparen","1 pt/€"]));
  P('k-tier', T("Maison Lumière","goud",["",""],["Niveau","Goud"],["Voordeel","10% korting"],["Nog tot platina","€ 360"]));
  P('k-prepaid', T("Kafee Mokka","krijt",["",""],["Saldo","€ 55,00"],["Extra","€ 50 → 55"],["Naam","Sarah"]));
  P('k-visits', T("Studio Flow","salie",["",""],["Yogalessen","8 over"],["Pakket","10 lessen"],["Naam","Lotte"]));
  P('k-member', T("Shine Carwash","espresso",["",""],["Abonnement","Actief"],["Tot","31/12"],["Wassen","Onbeperkt"]));
  P('k-coupon', T("Bloom Beauty Bar","roze",["",""],["Welkomstkorting","−20%"],["Wanneer","1e bezoek"],["Daarna","Stempels"]));

  /* ---- builder ---- */
  const st={sector:"beauty", name:"", pal:"krijt", custom:false, bg:"#faf6f0", acc:"#5c402e", count:6, rtype:"gratis", reward:"", mode:"bezoek", loc:true, type:"stempel"};
  const $=id=>document.getElementById(id);
  const MODES={bezoek:["Per bezoek","Wat je klant ook laat doen: 1 stempel per bezoek."], behandeling:["Per behandeling","3 behandelingen in één bezoek geeft 3 stempels."], kaart:["Kaart per behandeling","Een aparte kaart per behandeling, elk met een eigen beloning."]};
  const rgb=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16));};
  const lum=h=>{const [r,g,b]=rgb(h).map(v=>v/255);return 0.2126*r+0.7152*g+0.0722*b;};
  const shade=(h,a)=>'#'+rgb(h).map(v=>Math.max(0,Math.min(255,Math.round(v+a*255))).toString(16).padStart(2,'0')).join('');
  function pal(){
    if(!st.custom) return PAL[st.pal];
    const light=lum(st.bg)>.5;
    return {bg:st.bg, val:light?'#1f1a17':'#f6f2ee', lab:st.acc, strip:`linear-gradient(135deg,${shade(st.bg,light?-.1:.1)},${shade(st.bg,light?-.24:-.02)})`, sf:st.acc, si:lum(st.acc)>.5?'#1f1a17':'#ffffff'};
  }
  function rewardText(S){
    if(st.rtype==="gratis") return `${st.count+1}e gratis`;
    if(st.rtype==="korting") return "10% korting";
    if(st.rtype==="product") return "Gratis product";
    return st.reward.trim()||"Jij beslist";
  }
  function seg(el, items, cur, on){
    el.innerHTML=items.map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${String(v)===String(cur)}">${l}</button>`).join('');
    el.onclick=e=>{const b=e.target.closest('button'); if(b) { const v=b.dataset.v; on(v); const n=el.querySelector(`[data-v="${v}"]`); if(n&&!(document.activeElement&&document.activeElement.matches('input'))) n.focus({preventScroll:true}); } };
  }
  function setPreset(k){ st.pal=k; st.custom=false; $('b-bg').value=PAL[k].bg; $('b-acc').value=PAL[k].lab; }
  const TYPES={stempel:["Stempelkaart","Je klant spaart stempels en krijgt een beloning."], punten:["Puntenkaart","Je klant spaart punten per bezoek of per euro en ruilt ze in voor beloningen."], niveau:["Niveaukaart","Brons, zilver, goud: hoe meer je klant besteedt, hoe groter het voordeel."], prepaid:["Prepaidkaart","Je klant laadt vooraf op, met extra bij vaste bedragen. Bijvoorbeeld € 50 wordt € 55."], beurten:["Beurtenkaart","Je klant koopt vooraf een aantal beurten. Bij elk bezoek gaat er een af."], lid:["Lidmaatschap","Een vast bedrag per maand, met een voordeel bij elk bezoek."], coupon:["Coupon","Een eenmalige korting voor nieuwe klanten. Daarna wordt het een stempelkaart."]};
  const SAMPLE={punten:S=>[["Punten","240"],["Volgende","Gratis "+S.unit],["Sparen","10 per bezoek"]], niveau:()=>[["Niveau","Goud"],["Voordeel","10% korting"],["Nog tot platina","€ 360"]], prepaid:()=>[["Saldo","€ 55,00"],["Extra","€ 50 → 55"],["Naam","Sarah"]], lid:()=>[["Abonnement","Actief"],["Tot","31/12"],["Voordeel","10% korting"]], coupon:()=>[["Welkomstkorting","−20%"],["Wanneer","1e bezoek"],["Daarna","Stempels"]]};
  function render(){
    const S=SECT[st.sector], name=st.name.trim()||S.name, reward=rewardText(S), p=pal();
    seg($('b-sector'), Object.entries(SECT).map(([k,v])=>[k,v.label]), st.sector, v=>{ st.sector=v; st.count=SECT[v].count; st.type=SECT[v].cardtype||"stempel"; setPreset(SECT[v].pal); $('b-name').placeholder=SECT[v].name; if(!SECT[v].modes) st.mode="bezoek"; render(); });
    $('b-bg-hex').textContent=$('b-bg').value.toUpperCase(); $('b-acc-hex').textContent=$('b-acc').value.toUpperCase();
    seg($('b-type'), Object.entries(TYPES).map(([k,v])=>[k,v[0]]), st.type, v=>{st.type=v; render();});
    const B=st.type==="beurten", ST=st.type==="stempel", SIMPLE=!B&&!ST;
    $('b-type-hint').textContent = TYPES[st.type][1];
    $('b-count-label').textContent = B ? "Aantal beurten" : "Aantal stempels";
    $('b-count').closest('fieldset').hidden=SIMPLE;
    $('b-reward-wrap').hidden=!ST; $('b-mode-wrap').hidden=!ST;
    seg($('b-count'), [[5,"5"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]], st.count, v=>{st.count=+v; render();});
    seg($('b-rtype'), [["gratis","Gratis "+S.unit],["korting","Korting"],["product","Gratis product"],["eigen","Zelf kiezen"]], st.rtype, v=>{st.rtype=v; render(); if(v==="eigen") $('b-reward').focus();});
    $('b-reward').hidden = st.rtype!=="eigen";
    const modeItems = S.modes ? Object.entries(MODES).map(([k,v])=>[k,v[0]]) : [["bezoek","Per aankoop"],["behandeling","Per product"]];
    seg($('b-mode'), modeItems, st.mode, v=>{st.mode=v; render();});
    $('b-mode-hint').textContent = S.modes ? MODES[st.mode][1] : (st.mode==="bezoek" ? "Eén stempel per aankoop, wat je klant ook koopt." : "Elke koffie of elk broodje telt apart.");
    const filled = B ? Math.max(1, Math.round(st.count*0.7)) : Math.min(st.count-2, Math.max(1, Math.round(st.count*0.4)));
    const box=$('b-card'), X=SAMPLE[st.type]&&SAMPLE[st.type](S);
    box.innerHTML = SIMPLE ? card({icon:S.icon, name, p, count:0, filled:0, cntL:"", cntV:"", big:X[0], treat:X[1][0], what:X[1][1], lab2:X[2][0], val2:X[2][1]}) : card({icon:S.icon, name, treat:S.treat, what:S.what, reward, count:st.count, p, filled, beurten:B}); finish(box);
    const left=st.count-filled, showLoc=S.loc&&st.loc;
    $('b-loc-wrap').hidden=!S.loc;
    $('b-lock-ic').style.background=p.bg; $('b-lock-ic').innerHTML=`<svg viewBox="0 0 100 100" width="26" height="26">${ICON[S.icon](p.lab)}</svg>`;
    $('b-lock-title').textContent=name;
    $('b-lock-text').textContent = SIMPLE ? `Je bent vlakbij. Kom even langs` : B ? `Je bent vlakbij. Nog ${filled} ${filled===1?S.unit:({les:'lessen',wasbeurt:'wasbeurten',behandeling:'behandelingen',knipbeurt:'knipbeurten',koffie:'koffies',broodje:'broodjes',aankoop:'aankopen'}[S.unit]||S.unit)} op je kaart.` : `Je bent vlakbij. Nog ${left} stempels tot ${reward.toLowerCase()}.`;
    $('b-lock').hidden=!showLoc; $('b-lock-note').hidden=!showLoc;
  }
  $('b-name').placeholder=SECT.beauty.name;
  $('b-name').addEventListener('input',e=>{st.name=e.target.value; render();});
  $('b-reward').addEventListener('input',e=>{st.reward=e.target.value; render();});
  $('b-bg').addEventListener('input',e=>{st.custom=true; st.bg=e.target.value; st.acc=$('b-acc').value; render();});
  $('b-acc').addEventListener('input',e=>{st.custom=true; st.acc=e.target.value; st.bg=$('b-bg').value; render();});
  $('b-loc').addEventListener('change',e=>{st.loc=e.target.checked; render();});

  /* ---- examples ---- */
  const LINK="https://app.lapify.be/k/";
  const EX=[
    {f:"beauty", sector:"Beauty", title:"Bloom Beauty Bar", text:"Wimpers, nagels, schoonheid.", slug:"demo-beauty", c:{...SECT.beauty, pal:"roze", icon:"hart", name:"Bloom Beauty Bar", filled:2}},
    {f:"barbers", sector:"Kapper", title:"The Gentlemen's Cut", text:"Kappers en barbershops.", slug:"demo-barber", c:{...SECT.barber, pal:"espresso", name:"Gentlemen's Cut", count:9, filled:3}},
    {f:"horeca", sector:"Koffiebar", title:"Kafee Mokka", text:"10e koffie gratis.", slug:"demo-koffie", c:{...SECT.koffie, pal:"espresso", count:9, filled:4}},
    {f:"horeca", sector:"Bakker", title:"Bakkerij Korrel", text:"11e broodje gratis.", slug:"demo-bakker", c:{...SECT.bakker, filled:3}},
    {f:"fitness", sector:"Fitness", title:"Studio Flow", text:"11e les gratis.", slug:"demo-fitness", c:{...SECT.fitness, count:10, filled:4, cardtype:null}},
    {f:"carwash", sector:"Carwash", title:"Shine Carwash", text:"6e wasbeurt gratis.", slug:"demo-carwash", c:{...SECT.carwash, count:5, filled:3}}
  ];
  function examples(filter){
    const g=$('examples'); if(!g) return;
    g.innerHTML=EX.map(e=>`<article class="ex">${card(e.c)}<span class="sector">${e.sector}</span><h3>${e.title}</h3><p class="muted">${e.text}</p><a class="link" href="${e.slug?LINK+e.slug:'#aanvragen'}"${e.slug?' target="_blank" rel="noopener"':''}>${e.slug?'Probeer':'Vraag aan'} <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4"/></svg></a></article>`).join('');
    finish(g);
  }

  /* ---- hash: #beauty, #barbers, #horeca ---- */
  function fromHash(){
    const h=(location.hash||'').slice(1);
    const map={beauty:["beauty","beauty"], barbers:["barbers","barber"], horeca:["horeca","koffie"], fitness:["fitness","fitness"], carwash:["carwash","carwash"]};
    if(map[h]){ examples(map[h][0]); st.sector=map[h][1]; st.count=SECT[st.sector].count; st.type=SECT[st.sector].cardtype||"stempel"; setPreset(SECT[st.sector].pal); $('b-name').placeholder=SECT[st.sector].name; }
    else examples("alle");
    render();
  }
  /* ---- request ---- */
  const CONTACT={whatsapp:"", email:"info@lapify.be", instagram:"lapify.be"}; /* whatsapp: internationaal zonder + (bv. 32470123456) */
  function cardSummary(){
    const S=SECT[st.sector], B=st.type==="beurten", p=pal();
    const kleur = `kaart ${$('b-bg').value.toUpperCase()}, accent ${$('b-acc').value.toUpperCase()}`;
    const ST=st.type==="stempel";
    const nm=st.name.trim()||($('r-biz')&&$('r-biz').value.trim()); const rows=[["Sector",S.label]].concat(nm?[["Naam op de kaart",nm]]:[]).concat([["Soort",TYPES[st.type][0]]]);
    if(B||ST) rows.push([B?"Beurten":"Stempels",String(st.count)]);
    if(ST) rows.push(["Beloning",rewardText(S)]);
    rows.push(["Kleuren",kleur]);
    if(S.loc) rows.push(["Melding in de buurt",st.loc?"Ja":"Nee"]);
    return rows;
  }
  const PAKKETTEN={start:"Start (€ 29 per maand)",groei:"Groei (€ 59 per maand)",pro:"Pro (€ 99 per maand)"};
  let PAKKET=null; try{ const q=new URLSearchParams(location.search).get('pakket'); if(PAKKETTEN[q]) PAKKET=q; }catch(e){}
  document.querySelectorAll('[data-pakket]').forEach(a=>a.addEventListener('click',()=>{ PAKKET=a.dataset.pakket; renderSummary(); }));
  function renderSummary(){
    $('r-summary').innerHTML=(PAKKET?[["Pakket",PAKKETTEN[PAKKET]]]:[]).concat(cardSummary()).map(([k,v])=>`<dt>${k}</dt><dd>${k==='Kleuren'?v.match(/#[0-9A-F]{6}/gi).map(c=>`<i class="sw" style="background:${c}" title="${c}"></i>`).join(''):esc(v)}</dd>`).join('');
  }
  const LEAD_URL="https://app.lapify.be/lead";
  const F=['r-name','r-biz','r-email'];
  const okMail=v=>/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(v);
  function message(){
    const v=id=>$(id).value.trim();
    const lines=["Hallo Lapify, ik wil graag een kaart.","",
      `Naam: ${v('r-name')}`,`Zaak: ${v('r-biz')}`,`E-mail: ${v('r-email')}`].concat(PAKKET?[`Pakket: ${PAKKETTEN[PAKKET]}`]:[]).concat(["","Mijn kaart:"])
      .concat(cardSummary().map(([k,x])=>`- ${k}: ${x}`));
    if(v('r-msg')) lines.push("",v('r-msg'));
    return lines.join("\n");
  }
  function check(){
    const miss=F.filter(id=>!$(id).value.trim());
    if(!miss.includes('r-email') && !okMail($('r-email').value.trim())) miss.push('r-email');
    F.forEach(id=>miss.includes(id)?$(id).setAttribute('aria-invalid','true'):$(id).removeAttribute('aria-invalid'));
    if(miss.length){ $(miss[0]).focus(); $('r-note').textContent="Vul je naam, je zaak en een geldig e-mailadres in."; return false; }
    return true;
  }
  const NOTE="Je krijgt meteen een bevestiging. We antwoorden vandaag nog.";
  $('r-sends').innerHTML=`<button type="submit" class="btn" id="r-send">Verstuur mijn aanvraag</button>`;
  $('r-note').textContent=NOTE;
  function links(){}
  $('r-form').addEventListener('input',()=>{ renderSummary(); if($('r-note').textContent!==NOTE && F.every(id=>$(id).value.trim())) $('r-note').textContent=NOTE; });
  $('r-form').addEventListener('submit',async e=>{
    e.preventDefault(); if(!check()) return;
    const btn=$('r-send'); btn.disabled=true; btn.textContent="Bezig met versturen…";
    const card={}; cardSummary().forEach(([k,x])=>card[k]=x);
    const body={name:$('r-name').value.trim(),business:$('r-biz').value.trim(),email:$('r-email').value.trim(),plan:PAKKET||'',message:$('r-msg').value.trim(),card,design:{bg:$('b-bg').value,acc:$('b-acc').value,count:st.count,reward:rewardText(SECT[st.sector]),sector:st.sector,type:st.type},website:($('r-web')||{}).value||''};
    try{
      const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.ok) throw new Error(j.error||'');
      const pv=/^https:\/\/(app\.lapify\.be|lapify-app-production\.up\.railway\.app)\/k\/vb-[a-f0-9]+$/.test(j.preview||'')?j.preview:'';
      $('r-form').innerHTML=pv
        ?`<div class="sent" role="status"><h3>Bedankt, ${esc(body.name)}!</h3><p class="muted">Je voorbeeldkaart voor <b>${esc(body.business)}</b> staat al klaar. Open hem op je gsm en zet hem in je Wallet.</p><p><a class="btn" href="${pv}" target="_blank" rel="noopener">Open mijn voorbeeldkaart</a></p><p class="muted fine">${j.mailed?`Op je computer? We stuurden de link ook naar <b>${esc(body.email)}</b>. `:`Op je computer? Open deze link later op je gsm: <span class="pvl">${pv}</span> `}Vandaag nog nemen we contact op om hem op maat te maken.</p></div>`
        :`<div class="sent" role="status"><h3>Bedankt, ${esc(body.name)}!</h3><p class="muted">We hebben je aanvraag voor <b>${esc(body.business)}</b> goed ontvangen. We nemen vandaag nog contact op. Daarna krijg je van ons een link naar je gratis voorbeeldkaart op <b>${esc(body.email)}</b>.</p></div>`;
    }catch(err){
      btn.disabled=false; btn.textContent="Verstuur mijn aanvraag";
      const m=encodeURIComponent(message());
      $('r-note').innerHTML=`${esc(err.message||'Versturen lukte niet.')} Probeer opnieuw, of <a href="mailto:${CONTACT.email}?subject=${encodeURIComponent('Aanvraag Lapify')}&body=${m}">stuur het via je eigen mail</a> naar ${CONTACT.email}.`;
    }
  });
  const cl=[];
  if(CONTACT.instagram) cl.push(`<li><span class="muted">Instagram</span><a href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener">@${CONTACT.instagram}</a></li>`);
  if(CONTACT.email) cl.push(`<li><span class="muted">E-mail</span><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>`);
  $('r-contact').innerHTML=cl.join(''); $('r-contact').hidden=!cl.length;
  const _render=render; render=function(){ _render(); renderSummary(); links(); };

  window.addEventListener('hashchange', fromHash);
  fromHash();
})();

/* prijzen per maand of jaar */
(function(){
  const bs=document.querySelectorAll('.bill button'); if(!bs.length) return;
  const perDay=(v,days)=>{const d=v/days; const r=Math.round(d*10)/10; return '± € '+(r%1===0?String(r):r.toFixed(2).replace('.',','))+' per dag';};
  /* online starten via Stripe, zelfde links als prijzen.html */
  const BUY={start:{m:'https://buy.stripe.com/9B63cxgkyf0A1Ma9Za77O00',j:'https://buy.stripe.com/14A8wR9WacSs8ay4EQ77O04'},groei:{m:'https://buy.stripe.com/00w9AVecq3hS1Mab3e77O01',j:'https://buy.stripe.com/8x2eVf8S6cSscqOgny77O06'},pro:{m:'https://buy.stripe.com/00waEZecqf0AeyWdbm77O02',j:'https://buy.stripe.com/7sY3cxc4i3hScqO9Za77O05'}};
  function set(b){
    document.querySelectorAll('.plan [data-buy]').forEach(a=>{const u=(BUY[a.dataset.buy]||{})[b]; if(u) a.href=u;});
    bs.forEach(x=>x.setAttribute('aria-pressed', x.dataset.b===b?'true':'false'));
    document.querySelectorAll('.plan').forEach(pl=>{
      const el=pl.querySelector('[data-m]'), m=+el.dataset.m, j=+el.dataset.j;
      el.textContent='€ '+(b==='j'?j:m);
      pl.querySelector('[data-per]').textContent=(b==='j'?'per jaar':'per maand');
      pl.querySelector('[data-yr]').textContent=(b==='j'?('Je bespaart € '+(m*12-j)+' per jaar'):('Of € '+j+' per jaar'));
    });
  }
  bs.forEach(x=>x.addEventListener('click',()=>set(x.dataset.b))); set('m');
})();

/* interactie: hero, stappen, kaartkiezer, dashboard, probeer zelf */
(function(){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $=id=>document.getElementById(id), all=(s,r)=>[...(r||document).querySelectorAll(s)], clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

  /* hero: elke stempel is één lap */
  const path=$('hl-trail'), dot=$('hl-dot'), glow=$('hl-glow'), L=path.getTotalLength(), TAIL=.16, REST=.09;
  let filled=9, busy=false;
  function place(p,t){
    p=p%1; const a=path.getPointAtLength(L*p);
    [dot,glow].forEach(c=>{ c.setAttribute('cx',a.x); c.setAttribute('cy',a.y); });
    path.style.strokeDasharray=(L*t)+' '+(L*(1-t)); path.style.strokeDashoffset=-L*((p-t+1)%1);
  }
  place(REST,TAIL);
  function lap(done){
    if(still){ done(); return; }
    const t0=performance.now(), D=900;
    (function f(t){
      const k=clamp((t-t0)/D,0,1), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
      place(REST+(k<1?e:0),TAIL+Math.sin(k*Math.PI)*.34);
      if(k<1) requestAnimationFrame(f); else done();
    })(t0);
  }
  const msg=$('h-msg'), note=$('h-note');
  $('h-stamp').addEventListener('click',()=>{
    if(busy) return; busy=true;
    lap(()=>{
      filled=filled>=10?1:filled+1; window.LAP.hero(filled);
      const st=all('#fan .c-strip > svg')[filled-1]; if(st) st.classList.add('land');
      const left=10-filled; if(!left) $('fan').querySelector('.card').classList.add('full');
      msg.textContent=left?`Nog ${left} ${left===1?'stempel':'stempels'} tot je gratis koffie`:'Je gratis koffie staat klaar';
      note.classList.remove('ping'); void note.offsetWidth; note.classList.add('ping'); busy=false;
    });
  });
  /* stappen */
  const hs=$('howstage'), li=all('.steps li');
  function steps(){
    if(!hs) return;
    const mid=innerWidth<=860?innerHeight*.74:innerHeight*.5; let k=0;
    li.forEach((x,i)=>{ if(x.getBoundingClientRect().top<mid) k=i; });
    if(hs.dataset.step!==String(k)){ hs.dataset.step=k; li.forEach((x,i)=>x.classList.toggle('on',i===k)); }
  }

  let q=false; const tick=()=>{ q=false; steps(); };
  addEventListener('scroll',()=>{ if(!q){ q=true; requestAnimationFrame(tick); } },{passive:true}); addEventListener('resize',tick); tick();

  /* kaartkiezer */
  const kc=all('.kcard'), kb=all('#kt-list button'); let cur=0;
  function pick(i){
    const n=kc.length; cur=(i+n)%n;
    kc.forEach((c,k)=>{ let o=k-cur; if(o>n/2) o-=n; if(o<-n/2) o+=n; c.style.setProperty('--o',o); c.style.setProperty('--a',Math.abs(o)); c.style.setProperty('--v',Math.abs(o)>2?0:1); });
    kb.forEach((b,k)=>{ b.setAttribute('aria-expanded',String(k===cur)); b.closest('article').classList.toggle('open',k===cur); });
  }
  kb.forEach((b,k)=>b.addEventListener('click',()=>pick(k))); pick(0);
  const ks=$('kt-stage'); let sx=null;
  ks.addEventListener('pointerdown',e=>{ sx=e.clientX; });
  addEventListener('pointerup',e=>{ if(sx===null) return; const d=e.clientX-sx; sx=null; if(Math.abs(d)>36) pick(cur+(d<0?1:-1)); else if(ks.contains(e.target)) pick(cur+1); });
  addEventListener('pointercancel',()=>{ sx=null; });

  /* tabs, ook met pijltjestoetsen */
  const sel=(list,b)=>list.forEach(x=>{ x.setAttribute('aria-selected',String(x===b)); x.tabIndex=x===b?0:-1; });
  function tabs(list,on){
    list.forEach((b,i)=>{
      b.tabIndex=b.getAttribute('aria-selected')==='true'?0:-1;
      b.addEventListener('click',()=>on(b));
      b.addEventListener('keydown',e=>{ const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(d){ e.preventDefault(); const n=list[(i+d+list.length)%list.length]; on(n); n.focus(); } });
    });
  }
  const dt=all('.dtabs button');
  function dash(b){
    sel(dt,b);
    const fr=document.getElementById('dash-live'); if(fr){ const u='https://app.lapify.be/zaak/demo-koffie?sector=koffie&tab='+b.dataset.d; if(!$('shot').hidden&&fr.dataset.u&&fr.dataset.u!==u) fr.src=u; fr.dataset.u=u; }
    all('.ticks li').forEach(x=>x.classList.toggle('on',x.dataset.d===b.dataset.d));
  }
  if(dt.length){ tabs(dt,dash); dash(dt[0]); }
  const dbtn=$('dbtn'); if(dbtn) dbtn.addEventListener('click',()=>{ const fr=$('dash-live'); fr.src=fr.dataset.u||fr.dataset.src; $('shot').hidden=false; $('dcta').remove(); });
  const ct=all('.choice button');
  function probeer(b){ sel(ct,b); all('.ppanel').forEach(x=>x.hidden=x.id!==b.dataset.p); }
  tabs(ct,probeer);
  const fromHash=first=>{
    const h=location.hash.slice(1), b=ct.find(x=>x.dataset.p===h), t=b?$('probeer'):first===true&&h&&$(h);
    if(b) probeer(b);
    if(t) t.scrollIntoView(first===true?{behavior:'instant'}:undefined);
  };
  addEventListener('hashchange',fromHash); fromHash(true); addEventListener('load',()=>setTimeout(()=>{ if(location.hash&&scrollY<200) fromHash(true); },60));

  /* voorbeelden slepen met de muis */
  const row=$('examples'); let down=false,x0=0,s0=0,moved=0;
  if(fine&&row){
    row.addEventListener('pointerdown',e=>{ if(e.button) return; down=true; moved=0; x0=e.clientX; s0=row.scrollLeft; });
    addEventListener('pointermove',e=>{ if(!down) return; moved=Math.abs(e.clientX-x0); if(moved>4){ row.classList.add('drag'); row.scrollLeft=s0-(e.clientX-x0); } });
    addEventListener('pointerup',()=>{ down=false; row.classList.remove('drag'); });
    row.addEventListener('click',e=>{ if(moved>6) e.preventDefault(); },true);
    row.addEventListener('dragstart',e=>e.preventDefault());
  }

})();

/* 3D-beelden pas tonen als ze er zijn (geen kapot icoon) */
document.querySelectorAll('img[src^="img/3d-"]').forEach(i=>{ const ok=()=>i.setAttribute('data-ok',''); if(i.complete&&i.naturalWidth) ok(); else i.addEventListener('load',ok); });

/* rekenblok: verdient het zichzelf terug? */
(function(){
  const v=document.getElementById('roi-v'), e=document.getElementById('roi-e'); if(!v) return;
  const eur=n=>'€ '+Math.round(n).toLocaleString('nl-BE');
  const fill=i=>i.style.setProperty('--p',((i.value-i.min)/(i.max-i.min)*100)+'%');
  const X=document.getElementById('roi-x');
  const upd=()=>{ const extra=Math.round(v.value*0.7*0.10); document.getElementById('roi-v-o').textContent=(+v.value).toLocaleString('nl-BE'); document.getElementById('roi-e-o').textContent=eur(+e.value); if(X) X.textContent=extra.toLocaleString('nl-BE'); document.getElementById('roi-r').textContent=eur(extra*e.value); fill(v); fill(e); };
  v.addEventListener('input',upd); e.addEventListener('input',upd); upd();
})();

/* probeer: stappen volgen wat je doet, kaart wisselt zichtbaar van sector */
(function(){
  const panel=document.querySelector('.demo-panel'); if(!panel) return;
  const steps=[...document.querySelectorAll('#d-steps li')], card=document.getElementById('b-card'), cta=document.getElementById('d-cta');
  const set=n=>steps.forEach((li,i)=>{ li.classList.toggle('done',i<n); li.classList.toggle('on',i===n); });
  let stage=0; const go=n=>{ if(n>stage){ stage=n; set(n); if(n===2){ cta.classList.remove('ready'); void cta.offsetWidth; cta.classList.add('ready'); } } };
  document.getElementById('b-name').addEventListener('input',()=>go(1));
  document.getElementById('b-sector').addEventListener('click',e=>{ if(!e.target.closest('button')) return; go(1); card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); const l=document.getElementById('b-lock'); l.classList.remove('again'); void l.offsetWidth; l.classList.add('again'); });
  document.getElementById('d-opts').addEventListener('toggle',e=>{ if(e.target.open) go(2); });
  document.querySelector('#d-opts .opts-in').addEventListener('click',()=>go(2));
  const io=new IntersectionObserver(a=>{ if(a[0].isIntersecting){ panel.classList.add('intro'); setTimeout(()=>panel.classList.remove('intro'),1200); io.disconnect(); } },{threshold:.3});
  io.observe(panel);
})();

/* "Bekijk in je Wallet": opent de voorbeeldkaart van de gekozen sector */
(function(){
  const a=document.getElementById('d-wallet'), seg=document.getElementById('b-sector'); if(!a||!seg) return;
  const SLUG={beauty:'demo-beauty',barber:'demo-barber',koffie:'demo-koffie',bakker:'demo-bakker',fitness:'demo-fitness',carwash:'demo-carwash'};
  const note=document.getElementById('d-wallet-note');
  const upd=()=>{ const b=seg.querySelector('[aria-pressed="true"]'), s=b&&SLUG[b.dataset.v];
    a.hidden=!s; note.textContent=s?'Opent een voorbeeldkaart voor jouw sector. Je eigen ontwerp sturen we mee met je aanvraag.':'Je ontwerp sturen we mee met je aanvraag.';
    if(s) a.href='https://app.lapify.be/k/'+s; };
  new MutationObserver(upd).observe(seg,{childList:true,subtree:true,attributes:true}); upd();
})();

/* naam uit de ontwerper vult het aanvraagformulier in (zolang je daar zelf niets anders typte) */
(function(){
  const a=document.getElementById('b-name'), b=document.getElementById('r-biz'); if(!a||!b) return;
  let synced=true;
  a.addEventListener('input',()=>{ if(synced||!b.value.trim()){ b.value=a.value; synced=true; b.dispatchEvent(new Event('input',{bubbles:true})); } });
  b.addEventListener('input',e=>{ if(e.isTrusted) synced=b.value===a.value; });
})();
