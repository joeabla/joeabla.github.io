/* You make the call */
(function(){
  const root=document.getElementById('call');if(!root)return;
  const J=[
    {name:"Superposition",vanilla:"Create a Tarot card if the poker hand contains an Ace and a Straight.",
     opts:["Create a Tarot card if the poker hand contains a Straight.","If the played hand contains an Ace and a Straight, add a Purple Seal to the Ace.","Create a Spectral card instead of a Tarot card."],ship:1,
     react:"Players went from never picking it to calling it finally worth it."},
    {name:"Throwback",vanilla:"X0.25 Mult for each Blind skipped this run. In the mod you can't skip Blinds any more, so it needed a new job.",
     opts:["X0.25 Mult for each shop skipped this run.","Earn $3 every time you skip a shop.","Once per round, after you skip a Booster Pack, open another of the same type."],ship:2,
     react:"Players liked a Joker that changes how you shop: take something okay now, or skip and see a fresh pack."},
    {name:"Marble Joker",vanilla:"Adds one Stone Card to your deck when a Blind is selected.",
     opts:["On the first hand of each round, turn your 2 lowest ranked cards into Stone Cards.","Adds two Stone Cards to your deck when a Blind is selected.","Stone Cards give +10 more Chips each round."],ship:0,
     react:"Players liked how it slowly turns your worst cards to stone, which cleans up the deck instead of clogging it."}
  ];
  const tabs=root.querySelector('.tabs'),body=root.querySelector('.cbody');
  function show(i){
    tabs.querySelectorAll('button').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
    const j=J[i];
    body.innerHTML=`<div class="vanilla"><span>In the base game</span>${j.vanilla}</div><div class="opts">${j.opts.map((o,k)=>`<button type="button" data-k="${k}">${o}</button>`).join('')}</div><p class="verdict" aria-live="polite"><span class="hand">Pick the version you'd ship.</span></p>`;
    const v=body.querySelector('.verdict');
    body.querySelectorAll('.opts button').forEach(b=>b.addEventListener('click',()=>{
      const k=+b.dataset.k;b.classList.add('picked');
      body.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.k===j.ship)x.classList.add('shipped')});
      v.innerHTML=(k===j.ship?'<b>Same call I made.</b> ':'<b>I shipped the highlighted one.</b> ')+j.react;
    }));
  }
  J.forEach((j,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=j.name;b.addEventListener('click',()=>show(i));tabs.appendChild(b)});
  show(0);
})();

/* Go fishing: same random roll for both rods */
(function(){
  const root=document.getElementById('pond');if(!root)return;
  const P=[.363,.50,.10,.03,.007],COL=['#C9CFC4','#8DD07A','#3D8FE0','#A57BD8','#E6B829'],NAMES=['Common','Uncommon','Rare','Extraordinary','Mythical'];
  let seed=571;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const mk=()=>({log:[],since:0,worst:0,c:[0,0,0,0,0],s:[0,0,0,0,0],i:0});
  const plain=mk(),tide=mk();
  function pick(w,x){let s=w.reduce((a,b)=>a+b);x*=s;let r=0;while(r<4&&x>w[r]){x-=w[r];r++}return r}
  function weights(st){return P.map((p,r)=>{const I=1/p,d=st.s[r];let m=1;
    if(d>.6*I)m+=.6*(Math.min(d,I)-.6*I)/I; if(d>I)m+=(Math.min(d,1.6*I)-I)/I; if(d>1.6*I)m+=2.5*(d-1.6*I)/I; m=Math.min(m,4);
    const over=st.c[r]-st.i*p; if(over>0)m*=Math.exp(-2*over/Math.sqrt(st.i*p+1)); return p*m})}
  function land(st,r){st.c[r]++;for(let k=0;k<5;k++)st.s[k]++;st.s[r]=0;st.i++;st.log.push(r);if(st.log.length>40)st.log.shift();
    if(r>=2)st.since=0;else{st.since++;st.worst=Math.max(st.worst,st.since)}}
  function cast(){const x=rng();land(plain,pick(P,x));land(tide,pick(weights(tide),x))}
  function draw(fresh){
    [['plain',plain],['tide',tide]].forEach(([id,st])=>{
      const el=root.querySelector('#'+id);
      el.querySelector('.catch').innerHTML=st.log.map((r,k)=>`<i style="--f:${COL[r]}" class="${fresh&&k>=st.log.length-fresh?'new':''}" title="${NAMES[r]}"></i>`).join('');
      el.querySelector('.since').textContent=st.since;el.querySelector('.worst').textContent=st.worst;el.querySelector('.n').textContent=st.i;
    });
  }
  for(let k=0;k<30;k++)cast();draw(0);
  root.querySelector('#cast1').addEventListener('click',()=>{cast();draw(1)});
  root.querySelector('#cast10').addEventListener('click',()=>{for(let k=0;k<10;k++)cast();draw(10)});
  root.querySelector('.legend').innerHTML=NAMES.map((n,k)=>`<span><i style="--f:${COL[k]}"></i>${n}</span>`).join('');
})();

/* Torch */
(function(){
  const t=document.getElementById('torch');if(!t)return;
  const move=e=>{const r=t.getBoundingClientRect();t.style.setProperty('--x',(e.clientX-r.left)+'px');t.style.setProperty('--y',(e.clientY-r.top)+'px')};
  t.addEventListener('pointermove',move);t.addEventListener('pointerdown',move);
})();

/* Unfold Escape rooms */
(function(){
  const root=document.getElementById('rooms');if(!root)return;
  const R=[
    {name:"Bedroom",img:"unfold-bedroom",alt:"A small bedroom with the lamp in the foreground and a wall-lamp behind",goal:"Introduce the mechanic",
     pts:["You spawn facing the lamp, so the grab prompt appears before you can look away.","The room is small on purpose. With nowhere to go, your crosshair lands on the wall-lamp.","Moving the fire makes a door appear: instant proof the mechanic matters."],key:"Fire makes things appear and disappear."},
    {name:"Corridor",img:"unfold-corridor1",alt:"A red corridor lined with candles, the lamp held at right",goal:"Reinforce it, and show what doesn't work",
     pts:["One wall-lamp at the far end, identical to the bedroom's.","Candles line the walls. They look like light sources and don't work, which sets the rule by contrast.","A sound plays when the fire lands, so you turn around and find the wall behind you gone."],key:"Only the marked fixtures work. A sound means something changed."},
    {name:"Staircase room",img:"unfold-staircase",alt:"A dark library with a light pot on a central table",goal:"Turn the mechanic into movement",
     pts:["A light pot sits dead centre under the chandelier to pull the eye.","Fire in a lamp raises a staircase. Take fire from a lit lamp and it collapses, so the lamps are linked.","The bridge sequence repeats three times: once to learn it, once to confirm it, once to plan ahead."],key:"Moving fire decides which paths exist."},
    {name:"Second corridor",img:"unfold-corridor2",alt:"A dark corridor with glowing footsteps on the floor",goal:"Make darkness carry information",
     pts:["Leave your light at the end and the corridor goes dark.","Glowing footsteps appear and stop in front of a painting. The painting is the way through.","It plants the idea the final room depends on."],key:"Darkness shows what light hides."},
    {name:"Final room",img:"unfold-room-a",alt:"View through a window into a dark room with glowing footsteps",goal:"Test everything",
     pts:["Three chains, three empty lamps. Two of the lights are hidden in side rooms joined by windows.","Each room's clue only shows from the other room, in the dark: footsteps and BLOW BLOW BLOW in one, STARE in the other.","You look from one room, carry the clue across, and act on it. Twice."],key:"Observe, remember, move, act."}
  ];
  const tabs=root.querySelector('.rtabs'),panel=root.querySelector('.rpanel');
  function show(i){
    tabs.querySelectorAll('button').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
    const r=R[i];
    panel.innerHTML=`<img src="assets/${r.img}.webp" alt="${r.alt}" width="550" height="308"><div><h4>${i+1}. ${r.name}</h4><p class="goal">${r.goal}</p><ul>${r.pts.map(p=>`<li>${p}</li>`).join('')}</ul><p class="key">${r.key}</p></div>`;
  }
  R.forEach((r,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=(i+1)+'. '+r.name;
    b.addEventListener('click',()=>show(i));
    b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();const j=(i+d+R.length)%R.length;show(j);tabs.children[j].focus()}});
    tabs.appendChild(b)});
  show(0);
})();
/* Superposition: base game vs Rebalanced */
(function(){
  const root=document.getElementById('jtoggle');if(!root)return;
  const V=[
    {t:'Create a <span class="hlchg">Tarot card</span> if poker hand contains <span class="kept">an Ace and a Straight</span>.',n:'A Tarot when you play the hand, if you have room for it.'},
    {t:'If played hand contains <span class="kept">an Ace and a Straight</span>, <span class="hlchg">add a Purple Seal to the Ace</span>.',n:'Purple Seal: creates a Tarot card every time the card is discarded.'}
  ];
  const t=root.querySelector('.jt'),n=root.querySelector('.note'),bs=root.querySelectorAll('.jtoggle button');
  function show(i){bs.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===i));t.innerHTML=V[i].t;n.textContent=V[i].n}
  bs.forEach(b=>b.addEventListener('click',()=>show(+b.dataset.v)));show(1);
})();
/* Tidecaller: two anglers, same luck */
(function(){
  const root=document.getElementById('fishgame');if(!root)return;
  const P=[.363,.50,.10,.03,.007],COL=['#C9CFC4','#8DD07A','#3D8FE0','#A57BD8','#E6B829'],NAMES=['Common','Uncommon','Rare','Extraordinary','Mythical'];
  const LOOT=[['Pebbles','Dry Fiber','Crooked Branch','Greek Sole','Stoneback'],['An uncommon fish'],['A rare fish!'],['An extraordinary fish!'],['A mythical fish!']];
  let seed=571;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const mk=id=>({id,el:root.querySelector('#'+id),log:[],since:0,worst:0,c:[0,0,0,0,0],s:[0,0,0,0,0],i:0,last:0,boost:1,item:''});
  const A=[mk('a-plain'),mk('a-tide')];
  function pick(w,x){let s=w.reduce((a,b)=>a+b);x*=s;let r=0;while(r<4&&x>w[r]){x-=w[r];r++}return r}
  function weights(st){return P.map((p,r)=>{const I=1/p,d=st.s[r];let m=1;
    if(d>.6*I)m+=.6*(Math.min(d,I)-.6*I)/I; if(d>I)m+=(Math.min(d,1.6*I)-I)/I; if(d>1.6*I)m+=2.5*(d-1.6*I)/I; m=Math.min(m,4);
    const over=st.c[r]-st.i*p; if(over>0)m*=Math.exp(-2*over/Math.sqrt(st.i*p+1)); return p*m})}
  function land(st,r,x){st.c[r]++;for(let k=0;k<5;k++)st.s[k]++;st.s[r]=0;st.i++;st.last=r;st.log.push(r);if(st.log.length>30)st.log.shift();
    const L=LOOT[r];st.item=L[Math.floor(x*997)%L.length];
    if(r>=2)st.since=0;else{st.since++;st.worst=Math.max(st.worst,st.since)}}
  function cast(){const x=rng();const plain=A[0],tide=A[1];
    land(plain,pick(P,x),x);
    const w=weights(tide);tide.boost=(w[2]+w[3]+w[4])/w.reduce((a,b)=>a+b)/(P[2]+P[3]+P[4]);
    land(tide,pick(w,x),x);
    const w2=weights(tide);tide.boost=(w2[2]+w2[3]+w2[4])/w2.reduce((a,b)=>a+b)/(P[2]+P[3]+P[4]);}
  const fish=c=>`<svg width="40" height="26" viewBox="0 0 40 26" aria-hidden="true"><path d="M4 13c6-9 18-11 26-4l7-6v20l-7-6c-8 7-20 5-26-4z" fill="${c}" stroke="#1C231F" stroke-width="1.5"/><circle cx="11" cy="11" r="1.8" fill="#1C231F"/></svg>`;
  function line(st){
    if(st.id==='a-plain'){ if(st.since>=22)return "I'm quitting."; if(st.since>=14)return 'Is this game rigged?'; if(st.since===0&&st.last>=3)return 'Lucky!'; return ''; }
    if(st.since===0&&st.last>=2&&st.boost<1.05&&st.log.length>1)return 'Finally!';
    return '';
  }
  function draw(anim){
    A.forEach(st=>{
      const e=st.el,r=st.last;
      e.querySelector('.catch').style.setProperty('--f',COL[r]);
      e.querySelector('.catch').innerHTML=fish(COL[r])+`<div><b>${st.item}</b><span>${NAMES[r]}</span></div>`;
      e.querySelector('.drynum').textContent=st.since;
      e.querySelector('.worst').textContent=st.worst;
      const bar=e.querySelector('.drybar i'),pct=Math.min(100,st.since/25*100);
      bar.style.width=pct+'%';bar.className=st.since>=20?'bad':st.since>=12?'warn':'';
      e.querySelector('.haul').innerHTML=st.log.map(k=>`<i style="--f:${COL[k]}" title="${NAMES[k]}"></i>`).join('');
      e.querySelector('.n').textContent=st.i;
      const b=e.querySelector('.boostv');if(b)b.textContent='×'+st.boost.toFixed(1);
      const say=e.querySelector('.say'),t=line(st);say.hidden=!t;say.textContent=t;
      if(anim){e.classList.remove('cast');void e.offsetWidth;e.classList.add('cast')}
    });
  }
  for(let k=0;k<30;k++)cast();draw(false);
  const go=n=>{for(let k=0;k<n;k++)cast();draw(true)};
  root.querySelector('#castbtn').addEventListener('click',()=>go(1));
  root.querySelector('#cast10btn').addEventListener('click',()=>go(10));
  document.addEventListener('keydown',e=>{if(e.code!=='Space')return;const t=e.target;if(t&&(t.closest('button,a,input,textarea,select')))return;
    const r=root.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.preventDefault();go(1)});
  root.querySelector('.legend').innerHTML=NAMES.map((n,k)=>`<span><i style="--f:${COL[k]}"></i>${n}</span>`).join('');
})();

/* Reorder projects for the role in the link: index.html?for=systems|balance|level */
(function(){
  const list=document.getElementById('plist');if(!list)return;
  const f=new URLSearchParams(location.search).get('for');
  const O={systems:['turnabout','tidecaller','balatro','unfold'],balance:['balatro','turnabout','tidecaller','unfold'],level:['unfold','turnabout','tidecaller','balatro']};
  if(!O[f])return;
  O[f].forEach(k=>{const el=list.querySelector('[data-key="'+k+'"]');if(el)list.appendChild(el)});
})();

/* 0 to 5,600 count-up, once, when it comes into view */
(function(){
  const els=document.querySelectorAll('.score .to[data-to]');if(!els.length)return;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still||!('IntersectionObserver' in window))return;
  const fmt=n=>n.toLocaleString('en-US');
  els.forEach(el=>{
    const to=+el.dataset.to;
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;io.disconnect();
      const t0=performance.now(),D=1400;el.textContent='0';
      const step=t=>{const k=Math.min(1,(t-t0)/D),ease=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(to*ease/10)*10);if(k<1)requestAnimationFrame(step)};
      requestAnimationFrame(step)})},{threshold:.6});
    io.observe(el);
  });
})();

/* Carnival Conquest: the popcorn stand's wheel */
(function(){
  const root=document.getElementById('popcorn');if(!root)return;
  const N=8,STAND=6,YOU=4,R=130,C=140;
  const svg=root.querySelector('svg.wheel'),msg=root.querySelector('.popmsg'),spin=root.querySelector('#spinbtn'),reset=root.querySelector('#resetbtn');
  const sp=root.querySelector('.pips .stand'),yp=root.querySelector('.pips .you');
  const pt=(a,r)=>[C+r*Math.sin(a*Math.PI/180),C-r*Math.cos(a*Math.PI/180)];
  let html='';
  for(let k=0;k<N;k++){
    const a0=k*45-22.5,a1=a0+45,[x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R),[cx,cy]=pt(k*45,R*.62);
    html+=`<g class="s" data-k="${k}"><path class="slot" d="M${C} ${C}L${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${k%2?'#FFF3D6':'#FBE3A8'}" stroke="#2A2140" stroke-width="2"/>`+
      `<g class="atkicon" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${k*45})"><path d="M0 -15 L5 -4 L14 -4 L6 3 L9 14 L0 7 L-9 14 L-6 3 L-14 -4 L-5 -4Z" fill="#FFF3D6"/></g>`+
      `<g class="kern" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${k*45})"><path d="M-9 4 C-14 -2 -8 -12 -2 -9 C1 -15 10 -12 9 -5 C15 -2 12 8 5 8 C2 13 -7 12 -9 4Z" fill="#FFFDF5" stroke="#E6B829" stroke-width="2"/></g>`+
      `<circle class="burst" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="14" fill="none" stroke="#E6B829" stroke-width="4"/></g>`;
  }
  html+=`<circle cx="${C}" cy="${C}" r="22" fill="#2A2140"/><circle cx="${C}" cy="${C}" r="8" fill="#E6B829"/>`;
  svg.innerHTML=html;
  let rot=0,busy=false,popped,stand,you;
  const pips=(el,n,max)=>{el.innerHTML='';for(let k=0;k<max;k++){const i=document.createElement('i');if(k>=n)i.className='gone';el.appendChild(i)}};
  function start(){popped=new Array(N).fill(false);stand=STAND;you=YOU;
    svg.querySelectorAll('.s').forEach(g=>{g.classList.remove('atk-on');g.querySelector('.slot').classList.remove('atk');g.querySelector('.kern').style.opacity=1});
    pips(sp,stand,STAND);pips(yp,you,YOU);msg.textContent='Every slot is a kernel. Spin it.';spin.disabled=false;spin.textContent='Spin its wheel'}
  function land(k){
    const g=svg.querySelector(`.s[data-k="${k}"]`);
    if(!popped[k]){popped[k]=true;stand--;
      const b=g.querySelector('.burst');b.classList.remove('go');void b.getBBox();b.classList.add('go');
      g.querySelector('.kern').style.opacity=0;g.querySelector('.slot').classList.add('atk');g.classList.add('atk-on');
      msg.textContent=stand>0?'Pop! It hurts itself, and that slot is a strong attack now.':'';
    }else{you--;msg.textContent=you>0?'It lands on an attack. That one hurt.':''}
    pips(sp,stand,STAND);pips(yp,you,YOU);
    if(stand<=0){msg.textContent='The stand popped itself out of business.';spin.disabled=true}
    else if(you<=0){msg.textContent='Knocked out by its own popcorn.';spin.disabled=true}
    busy=false;
  }
  spin.addEventListener('click',()=>{if(busy)return;busy=true;
    const t=Math.floor(Math.random()*N),cur=((rot%360)+360)%360;
    const want=((360-t*45)%360+360)%360;let d=want-cur;if(d<0)d+=360;
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    rot+=(still?0:720)+d+(Math.random()*24-12);
    svg.style.transform=`rotate(${rot}deg)`;
    setTimeout(()=>land(t),still?60:1550);
  });
  reset.addEventListener('click',()=>{if(!busy)start()});
  start();
})();

/* Turnabout card carousel: native scroll-snap, arrows move one card */
document.querySelectorAll('.ccar').forEach(root=>{
  const track=root.querySelector('.ctrack'),items=[...track.children],count=root.querySelector('.ccount');
  const idx=()=>{const c=track.scrollLeft+track.clientWidth/2;let best=0,bd=1e9;items.forEach((li,i)=>{const m=li.offsetLeft+li.offsetWidth/2,d=Math.abs(m-c);if(d<bd){bd=d;best=i}});return best};
  const go=i=>{i=(i+items.length)%items.length;const li=items[i];track.scrollTo({left:li.offsetLeft-(track.clientWidth-li.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
  root.querySelector('.prev').addEventListener('click',()=>go(idx()-1));
  root.querySelector('.next').addEventListener('click',()=>go(idx()+1));
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});
  let t;track.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{count.textContent=(idx()+1)+' / '+items.length},60)},{passive:true});
});

/* Balatro Rebalanced Joker viewer: every Joker is in the page; arrows switch which one is shown */
(function(){
  document.querySelectorAll('.jview').forEach(root=>{
    const sets=['.jsprite img','.jpanel','.jtag','.jdots i'].map(q=>[...root.querySelectorAll(q)]);
    const n=sets[1].length;let i=0;
    const draw=()=>{sets.forEach(list=>list.forEach((e,k)=>e.classList.toggle('on',k===i)));
      root.classList.remove('swap');void root.offsetWidth;root.classList.add('swap')};
    root.querySelectorAll('.cnav').forEach(b=>b.addEventListener('click',()=>{i=(i+ +b.dataset.d+n)%n;draw()}));
  });
})();

/* Tidecaller as a fishing minigame: luck builds while you miss, rare catches are loud */
(function(){
  const games=document.querySelectorAll('.fmini');if(!games.length)return;
  const P=[.363,.50,.10,.03,.007],COL=['#AEB7B0','#5DBB4F','#2F7FE0','#9A5BD8','#E6B829'],NAMES=['Common','Uncommon','Rare','Extraordinary','Mythical'];
  const SHOUT=['','','Rare!','Extraordinary!','Mythical!!'];
  const LOOT=[['an old boot','a pebble','a crooked branch','a tiny sole','a stoneback'],['a perch','a carp','a trout'],['a moonfin','a blue pike'],['a ghost eel','a violet ray'],['the golden koi']];
  function weights(st){return P.map((p,r)=>{const I=1/p,d=st.s[r];let m=1;
    if(d>.6*I)m+=.6*(Math.min(d,I)-.6*I)/I; if(d>I)m+=(Math.min(d,1.6*I)-I)/I; if(d>1.6*I)m+=2.5*(d-1.6*I)/I; m=Math.min(m,4);
    const over=st.c[r]-st.i*p; if(over>0)m*=Math.exp(-2*over/Math.sqrt(st.i*p+1)); return p*m})}
  const pick=(w,x)=>{let s=w.reduce((a,b)=>a+b);x*=s;let r=0;while(r<4&&x>w[r]){x-=w[r];r++}return r};
  const BASE=P[2]+P[3]+P[4];
  const fishSvg=(c,r)=>`<svg viewBox="0 0 120 70"><path d="M8 35c16-26 52-32 76-12l22-16v56l-22-16c-24 20-60 14-76-12z" fill="${c}" stroke="#1C231F" stroke-width="3"/><circle cx="30" cy="30" r="4.5" fill="#1C231F"/>${r>=2?'<g fill="#fff"><path d="M60 8l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M92 52l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g>':''}</svg>`;
  games.forEach((root,gi)=>{
    let seed=920+gi*13;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
    const st={c:[0,0,0,0,0],s:[0,0,0,0,0],i:0,since:0,log:[]};
    const roll=()=>{const x=rng(),r=pick(weights(st),x);st.c[r]++;for(let k=0;k<5;k++)st.s[k]++;st.s[r]=0;st.i++;st.since=r>=2?0:st.since+1;st.log.push(r);if(st.log.length>12)st.log.shift();const L=LOOT[r];return [r,L[Math.floor(x*991)%L.length]]};
    const scene=root.querySelector('.fscene'),fish=root.querySelector('.ffish'),banner=root.querySelector('.fbanner'),btn=root.querySelector('.fcast'),
      meter=root.querySelector('.fmeter i'),lv=root.querySelector('.flv'),msg=root.querySelector('.fmsg'),log=root.querySelector('.flog');
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hud=()=>{const w=weights(st),S=w.reduce((a,b)=>a+b),p=(w[2]+w[3]+w[4])/S,m=p/BASE;
      meter.style.width=Math.max(4,Math.min(100,(m-1)/2*100))+'%';meter.className=m>=1.8?'hot':m>=1.25?'warm':'';
      lv.textContent=(m<1.05?'normal':'×'+m.toFixed(1));
      msg.textContent=st.since===0&&st.i>0?'Lucky catch! Your odds go back to normal.':st.since<4?'Rare fish show up about 1 cast in 7.':`${st.since} casts without a rare fish. Your odds are going up.`;
      log.innerHTML=st.log.map(r=>`<i style="--f:${COL[r]}" title="${NAMES[r]}"></i>`).join('')};
    let busy=false;
    const cast=()=>{if(busy)return;busy=true;btn.disabled=true;
      scene.classList.remove('caught','r2','r3','r4');scene.classList.add('casting');banner.textContent='';fish.innerHTML='';
      setTimeout(()=>{const [r,item]=roll();scene.classList.remove('casting');
        fish.innerHTML=fishSvg(COL[r],r);fish.style.setProperty('--f',COL[r]);
        banner.innerHTML=(SHOUT[r]?`<b>${SHOUT[r]}</b> `:'')+'You caught '+item+'.';banner.style.setProperty('--f',COL[r]);
        void scene.offsetWidth;scene.classList.add('caught');if(r>=2)scene.classList.add('r'+r);
        hud();busy=false;btn.disabled=false},still?50:700)};
    btn.addEventListener('click',cast);
    scene.addEventListener('click',e=>{if(e.target===scene)cast()});
    for(let k=0;k<40&&!(st.i>=6&&st.since>=9);k++)roll();
    hud();msg.textContent=`${st.since} casts without a rare fish. Your odds are going up. Cast!`;
  });
})();

/* Tidecaller: live drop-rate model, shows the boost on every rarity */
(function(){
  const sims=document.querySelectorAll('.tsim');if(!sims.length)return;
  const P=[.363,.50,.10,.03,.007],NAMES=['common','uncommon','rare','extraordinary','mythical'];
  const LOOT=[['Pebbles','Dry Fiber','Crooked Branch','Greek Sole','Stoneback'],['An uncommon fish'],['A rare fish!'],['An extraordinary fish!'],['A mythical fish!']];
  function weights(st){return P.map((p,r)=>{const I=1/p,d=st.s[r];let m=1;
    if(d>.6*I)m+=.6*(Math.min(d,I)-.6*I)/I; if(d>I)m+=(Math.min(d,1.6*I)-I)/I; if(d>1.6*I)m+=2.5*(d-1.6*I)/I; m=Math.min(m,4);
    const over=st.c[r]-st.i*p; if(over>0)m*=Math.exp(-2*over/Math.sqrt(st.i*p+1)); return p*m})}
  const pick=(w,x)=>{let s=w.reduce((a,b)=>a+b);x*=s;let r=0;while(r<4&&x>w[r]){x-=w[r];r++}return r};
  sims.forEach((root,si)=>{
    let seed=131+si*7;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
    const st={c:[0,0,0,0,0],s:[0,0,0,0,0],i:0,since:0,last:-1,item:''};
    const cast=()=>{const x=rng(),w=weights(st),r=pick(w,x);st.c[r]++;for(let k=0;k<5;k++)st.s[k]++;st.s[r]=0;st.i++;st.last=r;const L=LOOT[r];st.item=L[Math.floor(x*997)%L.length];st.since=r>=2?0:st.since+1};
    const rows=[...root.querySelectorAll('.trow')],catchEl=root.querySelector('.tcatch'),dry=root.querySelector('.tdry');
    const draw=()=>{const w=weights(st),S=w.reduce((a,b)=>a+b);
      rows.forEach((row,r)=>{const p=w[r]/S,m=p/P[r];
        row.querySelector('.fill').style.width=Math.min(100,m/4*100)+'%';
        row.classList.toggle('up',m>1.15);row.classList.toggle('down',m<.85);
        const pc=v=>(v*100<1?(v*100).toFixed(2):(v*100).toFixed(1))+'%';
        row.querySelector('.tv').textContent=pc(p)+'  ×'+m.toFixed(1)});
      catchEl.innerHTML=st.last<0?'Cast to start fishing':(st.last===0?`<b>${st.item}</b> <span>common</span>`:`<b>${st.item}</b>`);
      dry.textContent=st.since+(st.since===1?' cast':' casts')+' since a rare or better'};
    for(let k=0;k<30&&!(st.i>=10&&st.since>=12);k++)cast();
    draw();
    root.querySelectorAll('.tctrl button').forEach(b=>b.addEventListener('click',()=>{for(let k=0;k<+b.dataset.n;k++)cast();draw();root.classList.remove('pulse');void root.offsetWidth;root.classList.add('pulse')}));
  });
})();
