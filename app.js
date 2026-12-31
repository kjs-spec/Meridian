{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
// Teman: varje fråga har ett eller flera teman i th
PHOTOS.forEach(x=>x.th=x.t==='s'?['platser','varldsstader']:['platser']);
PHOTOS2.forEach(x=>x.th=[x.th]);EURO.forEach(x=>x.th=[x.th]);
FLAGS.forEach(x=>x.th=['flaggor']);
const CAPS=FLAGS.filter(x=>x.a!==x.c&&!/ City$/.test(x.c)).map(x=>({id:'c_'+x.id,t:'c',a:x.c,l:x.a,r:x.r,fl:x.id,th:['huvudstader']}));
const TXT=THEMES.flatMap(h=>(TEXT[h.id]||'').trim().split('\n').filter(Boolean).map((l,i)=>{const [q,a,b,c,p]=l.replace(/^\*/,'').split('|');return{id:h.id+'_'+i,t:'q',q,a,w:[b,c],p,k:l[0]==='*'?1:0,th:[h.id]}}));
const PICS=[...PHOTOS,...PHOTOS2], ALL=[...PICS,...FLAGS,...CAPS,...TXT,...EURO], BY=Object.fromEntries(ALL.map(x=>[x.id,x]));
const TH=Object.fromEntries(THEMES.map(h=>[h.id,h])), themeOf=x=>TH[x.th[0]];
const icon=(h,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${h.i}"/></svg>`;
// Barnnivån: de mest kända flaggorna, platserna och huvudstäderna, plus frågor märkta med k
const KIDS=new Set(('sweden norway denmark finland iceland germany france spain italy unitedkingdom greece switzerland poland netherlands portugal ireland ukraine austria croatia turkey japan china southkorea india thailand vietnam saudiarabia egypt morocco kenya southafrica nigeria unitedstates canada mexico brazil argentina jamaica cuba australia newzealand '+
  'eiffel goldengate colosseum stonehenge sydney liberty fuji pisa niagara towerbridge taj brandenburg neuschwanstein kinderdijk canyon sagrada machu uluru basil preikestolen burj giza wall bigben chichen everest kilimanjaro moai pena nyhavn christ matterhorn cappadocia santorini acropolis hagia marina baobab hallgrims '+
  'c_sweden c_norway c_denmark c_finland c_iceland c_germany c_france c_spain c_italy c_unitedkingdom c_greece c_poland c_netherlands c_portugal c_ireland c_japan c_china c_thailand c_egypt c_unitedstates').split(' '));
ALL.forEach(x=>x.k&&KIDS.add(x.id));
// Vuxennivån: allt utom barnfrågorna. Några bilder är lagom för båda, och Året 2026 är nyheter för alla
const BOTH=new Set('neuschwanstein kinderdijk preikestolen uluru moai pena cappadocia hagia marina baobab hallgrims basil chichen sagrada kilimanjaro kalmar orebro visby uppsala kiruna f40 countach'.split(' '));
const egen=new Map;                         // eurodancelåtar som finns som egen fil
const fits=(x,lv)=>x.t==='m'?true:x.t==='e'&&x.id[2]==='g'&&egen.has(x.s2.i)?false:lv==='b'?KIDS.has(x.id):!KIDS.has(x.id)||BOTH.has(x.id)||x.th[0]==='2026'||x.t==='e'||x.t==='a'&&!/^fb_(finnair|ryanair|qantas|klm|jal)$/.test(x.id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const nf=n=>Math.round(n).toLocaleString('sv-SE');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('meridian.'+k))??d}catch{return d}};
const save=(k,v)=>{try{v===null?localStorage.removeItem('meridian.'+k):localStorage.setItem('meridian.'+k,JSON.stringify(v))}catch{}};
const flagged=x=>x.t==='f'||x.t==='c';
const klar=x=>x.kl?'img/'+x.id+'_k.jpg':src(x);   // flygplanet med texten synlig, visas först efter svaret
const src=x=>flagged(x)?'data:image/svg+xml,'+encodeURIComponent(FLAG_SVG[x.fl||x.id]):'img/'+x.id+'.jpg';
const ASK={f:'Vilket lands flagga?',l:'I vilket land är vi?',s:'I vilken stad är vi?',n:'Vad heter platsen?',b:'Vilken bil är det?',d:'Vilket djur är det?',a:'Vilket flygbolag är det?'};
const PA='Island Malta Cypern Kuba Jamaica Barbados Madagaskar Irland Fiji'.split(' ');
const asks=x=>x.ask||(x.t==='c'?`Vad heter huvudstaden ${PA.includes(x.l)?'på':'i'} ${x.l}?`:x.t==='q'?themeOf(x).n:x.id==='defender'?'Vilket bilmärke är det?':ASK[x.t]);
const TICK='<svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 7"/></svg>', CROSS='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

const old=load('set',{});
const set=Object.assign({th:old.cat==='f'?['flaggor']:old.cat==='p'?['platser']:[],len:10,tempo:12,n:1,names:[],lvs:[],sound:true},old);
set.lvs??=[];set.th=(Array.isArray(set.th)?set.th:[]).filter(t=>TH[t]);delete set.cat;   // tom lista = blanda alla
const lvOf=i=>set.lvs[i]==='b'?'b':'v';
let seen=load('seen',[]), known=new Set(load('known',[])), G=null, cur=null, phase='', raf=0, timer=0;

// ---------- guldmynt och nivåer: 1 mynt per 100 poäng, sparas per namn
const LV=[['Nybörjare',0],['Lärling',50],['Utmanare',150],['Kännare',350],['Skarpskalle',700],['Allvetare',1200],['Expert',1900],['Mästare',2800],['Stormästare',4000],['Geni',5500],['Legend',7500],['Odödlig',10000]];
let purse=load('coins',{});
const pk=n=>(n||'').trim().toLowerCase(),coinsOf=n=>purse[pk(n)]?.c||0;
const lvl=c=>{let i=LV.length-1;while(c<LV[i][1])i--;return i};
const prog=c=>{const i=lvl(c);return i===LV.length-1?1:(c-LV[i][1])/(LV[i+1][1]-LV[i][1])};
const earn=(n,c)=>{const k=pk(n);purse[k]={n:(n||'').trim(),c:(purse[k]?.c||0)+c};save('coins',purse)};
const COIN='<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#b97b06"/><circle cx="12" cy="11.3" r="10.700" fill="#ffd24a"/><circle cx="12" cy="11.300" r="8" fill="#f2b21d"/><path d="M14.600 4.800L7.500 12.300h3.700l-2 6 7-7.800h-3.900z" fill="#fff3c4"/></svg>';
const badge=(i,c='')=>{const m=i/3|0,g=i%3;return`<svg class="badge ${c}" viewBox="0 0 64 74" aria-hidden="true"><path d="M32 1.500L61 11v27c0 17-12 28-29 34.500C15 66 3 55 3 38V11z" fill="url(#mt${m})"/><path d="M32 8l23 7.600V38c0 13-9 22-23 27.600C18 60 9 51 9 38V15.600z" fill="#05262b"/><path d="M38.500 13L19 35h10l-5 17 20-22H33.500z" fill="url(#mt${m})"/>${[...Array(g+1)].map((_,k)=>`<circle cx="${32+(k-g/2)*8}" cy="57.500" r="2.700" fill="url(#mt${m})"/>`).join('')}</svg>`};
const cbar=(c,x='')=>`<i class="cbar ${x}" style="--p:${prog(c)}"></i>`;
const tillNext=c=>{const i=lvl(c);return i===LV.length-1?'Högsta nivån':`${nf(LV[i+1][1]-c)} mynt till ${LV[i+1][0]}`};
const ranked=()=>Object.values(purse).sort((a,b)=>b.c-a.c);

// ---------- ljud
let ac;
const beep=(f,at=0,d=.14,v=.12,type='sine')=>{if(!set.sound)return;try{
  ac??=new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch{}};
const ding=k=>{beep(660*(1+Math.min(k,8)*.06),0,.18);beep(990*(1+Math.min(k,8)*.06),.09,.3)};
const thud=()=>{beep(196,0,.22,.14,'triangle');beep(147,.12,.34,.14,'triangle')};
const paintSound=()=>{const on=set.sound;$('.snd').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="'+(on?'M15.5 9a4.2 4.2 0 010 6M18.3 6.5a8 8 0 010 11':'M16 9.5l5 5M21 9.5l-5 5')+'"/></svg>';
  $('.snd').setAttribute('aria-pressed',on);$('.snd2').textContent='Ljud: '+(on?'på':'av')};
const toggleSound=()=>{set.sound=!set.sound;save('set',set);paintSound();if(!set.sound)Beat.stop();if(set.sound)ding(0)};

// ---------- start
let MINA=[];
const active=()=>{const v=set.th.filter(t=>t!=='mina'||MINA.length);return v.length?v:THEMES.map(h=>h.id).filter(t=>t!=='mina'||MINA.length>9)};
const pool=(lv='v')=>{const on=new Set(active());return ALL.filter(x=>x.th.some(t=>on.has(t))&&fits(x,lv))};
const plan=()=>{                          // hur många frågor var som får plats
  const n=set.n,lv=Array.from({length:n},(_,i)=>lvOf(i)),nb=lv.filter(v=>v==='b').length;
  const B=pool('b'),V=pool('v'),both=V.filter(x=>KIDS.has(x.id)||x.t==='m').length,ok=k=>nb*k<=B.length&&(n-nb)*k<=V.length-(nb?Math.min(nb*k,both):0);
  let max=Math.floor((nb<n?V.length+(nb?B.length:0):B.length)/n);while(max>1&&!ok(max))max--;return{n,lv,max,each:set.len?Math.min(set.len,max):max}};
const paintThemes=()=>{
  if(!$('#themes').firstChild)$('#themes').innerHTML=THEMES.map(h=>`<button class="tm${h.id==='2026'?' big':h.id==='flygbolag'||h.id==='eurodance'||h.id==='mina'?' wide':''}" id="t_${h.id}" data-t="${h.id}" style="--c:${h.c}" aria-pressed="${set.th.includes(h.id)}"><img src="tema/${h.id}.jpg" alt="" draggable="false"><span>${h.n}</span>${h.id==='2026'?'<small>30 frågor om året som gått</small>':''}</button>`).join('');
  $$('.tm').forEach(b=>b.setAttribute('aria-pressed',set.th.includes(b.dataset.t)));
  $('#themes').classList.toggle('some',!!set.th.length);$('#themes').classList.toggle('egna',!!MINA.length);
  $('#minb').innerHTML=icon(TH.mina)+`<span><b>${MINA.length?'Mina låtar':'Hör riktiga snuttar'}</b><small>${MINA.length?`${MINA.length} ${MINA.length===1?'låt':'låtar'}, lägg till eller ändra`:'Lägg till dina egna låtfiler'}</small></span><span class="go"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span>`;const m=$('#mix');m.setAttribute('aria-pressed',!set.th.length)};
const hero=['santorini','moraine','machu','towerbridge','nyhavn','taj','chefchaouen','wadirum','paro','goldengate'];
let hi=Math.random()*hero.length|0,hs=0;
const nextHero=()=>{const [a,b]=$$('#hero img'),el=hs%2?b:a,ot=hs%2?a:b;hs++;const im=new Image;im.onload=()=>{el.src=im.src;el.className='on';ot.className=''};im.src='img/'+hero[hi++%hero.length]+'.jpg'};
nextHero();setInterval(()=>{if(document.body.dataset.view==='home'&&!document.hidden)nextHero()},7000);

const paintNames=()=>{const n=set.n;$('#lenlab').textContent=n>1?'Frågor var':'Frågor';
  $('#names').innerHTML=Array.from({length:n},(_,i)=>`<div><input id="name${i}" data-i="${i}" maxlength="14" autocomplete="off" enterkeyhint="done" aria-label="Namn på spelare ${i+1}" placeholder="${n>1?'Namn '+(i+1):'Skriv ditt namn'}" value="${esc(set.names[i]||'')}"><span class="seg" role="group" aria-label="Nivå för spelare ${i+1}">${[['b','Barn'],['v','Vuxen']].map(([v,t])=>`<button id="lv${i}${v}" data-i="${i}" data-lv="${v}" aria-pressed="${lvOf(i)===v}">${t}</button>`).join('')}</span></div>`).join('');
  $('#lvnote').hidden=!Array.from({length:n},(_,i)=>lvOf(i)).includes('b')};
const paintPurse=()=>{                    // knappen till rankningen på startsidan
  const ns=[...Array(set.n)].map((_,i)=>nameAt(i)),n=ns.sort((a,b)=>coinsOf(b)-coinsOf(a))[0],c=coinsOf(n),i=lvl(c);
  $('#purse').innerHTML=`${badge(i)}<span class="pt"><b>${set.n>1&&c?esc(n)+' leder, ':''}${LV[i][0]}</b>${cbar(c)}<small>${COIN}${nf(c)}<span>${tillNext(c)}</span></small></span><span class="go">Rankning<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span>`};
// den som spelat utan namn tar med sig sina mynt när namnet skrivs in
const claim=()=>{const n=nameAt(0);if(set.n===1&&n&&purse['']&&!purse[pk(n)]){purse[pk(n)]={n,c:purse[''].c};delete purse[''];save('coins',purse)}};
const nameAt=i=>(set.names[i]||'').trim()||(set.n>1?'Spelare '+(i+1):'');
const paintHome=()=>{
  claim();paintPurse();
  $$('.seg[data-k]').forEach(s=>s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(set[s.dataset.k])===b.dataset.v)));
  paintNames();paintThemes();
  $('[data-k=len] [data-v="0"]').textContent=set.n>1?'Max':'Alla';
  const pl=plan(),k=set.th.length;
  $('#gosub').textContent=(k===0?'Alla teman':k===1?TH[set.th[0]].n:k===2?set.th.map(t=>TH[t].n).join(' + '):k+' teman')+', '+pl.each+' frågor'+(pl.n>1?' var':'')+', '+({20:'lugnt',12:'normalt',6:'blixt'}[set.tempo]||'')+' tempo';
  $('#stat').textContent=known.size?`${known.size} av ${nf(ALL.length)} klarade`:`${nf(ALL.length)} frågor totalt`;
  const g=load('game',null),r=$('#resume');r.hidden=!g;if(g)r.textContent=g.each&&g.pl.length>1?`Fortsätt med ${g.pl[Math.floor(g.i/g.each)].name}, fråga ${g.i%g.each+1} av ${g.each}`:`Fortsätt på fråga ${g.i+1} av ${g.q.length}`};
const view=v=>{document.body.dataset.view=v;if(v==='home')paintHome();if(v==='rank')paintRank();if(v==='end')$('#end').scrollTop=0};
$$('.seg[data-k]').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;set[k]=+b.dataset.v;save('set',set);beep(520,0,.06,.06);paintHome()}));
$('#themes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  set.th=set.th.includes(t)?set.th.filter(x=>x!==t):[...set.th,t];if(t==='mina'&&set.th.includes(t)&&!set.sound){set.sound=true;paintSound()}if(set.th.length===THEMES.length)set.th=[];save('set',set);beep(520,0,.06,.06);paintHome();$('#t_'+t).focus({preventScroll:true})});
$('#mix').onclick=()=>{set.th=[];save('set',set);beep(520,0,.06,.06);paintHome()};
$('#names').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const i=+b.dataset.i;set.lvs[i]=b.dataset.lv;save('set',set);beep(520,0,.06,.06);paintHome();$('#lv'+i+set.lvs[i]).focus()});
$('#names').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur()});
$('#names').addEventListener('change',()=>{claim();paintPurse()});
$('#names').addEventListener('input',e=>{set.names[e.target.dataset.i]=e.target.value;save('set',set);paintPurse()});

// ---------- frågor
const make=(x,lv='v')=>{
  let w;
  if(x.t==='e')w=euroWrong(x);
  else if(x.t==='m'){const u=[...new Set([...shuffle(MINA).map(y=>y.a),...shuffle(SONGS).map(y=>y.t)])].filter(t=>Mina.norm(t)!==Mina.norm(x.a));w=u.slice(0,2)}
  else if(x.t==='q'||PHOTOS2.includes(x))w=shuffle(x.w).slice(0,2);
  else if(x.t==='c'){const o=shuffle(CAPS.filter(y=>y!==x&&(lv==='v'||KIDS.has(y.id)))),near=lv==='v'?o.filter(y=>y.r===x.r):[];w=[...near.slice(0,2),...o].slice(0,2).map(y=>y.a)}
  else if(lv==='b'){                      // barn: svar som skiljer sig tydligt
    const kid=a=>a.filter(y=>KIDS.has(y.id)&&y.a!==x.a);
    w=shuffle([...new Set((x.t==='f'?kid(FLAGS).filter(y=>y.r!==x.r):kid(x.t==='l'?FLAGS:PHOTOS.filter(y=>y.t===x.t))).map(y=>y.a))]).slice(0,2);
  }else if(x.t==='f'){
    const clash={luxembourg:'netherlands',netherlands:'luxembourg'}[x.id];
    const o=shuffle(FLAGS.filter(y=>y!==x&&y.id!==clash)),near=o.filter(y=>y.r===x.r);
    w=[...near.slice(0,2),...o].slice(0,2).map(y=>y.a);
  }else w=shuffle(x.w).slice(0,2);
  return{id:x.id,o:shuffle([x.a,...w]),k:lv==='b'?1.5:1}};
// lika många från varje valt tema, osedda frågor först och sedan de som var längst sedan
const choose=(lv,k,used)=>{
  const at=new Map(seen.map((id,i)=>[id,i])),p=pool(lv).filter(x=>!used.has(x.id)),out=new Set,ths=shuffle(active());
  const deal=piles=>{while(out.size<k&&piles.some(a=>a.length))for(const a of piles){if(out.size>=k)break;let x;while((x=a.shift())&&out.has(x));if(x)out.add(x)}};
  const of=(t,f)=>p.filter(x=>x.th.includes(t)&&f(x));
  const nyck=x=>x.t==='a'?x.a:x.s2?'e'+x.s2.i:0;     // samma flygbolag eller låt inte två gånger tätt inpå
  const sist=a=>{const s=new Set(seen.slice(-40).map(i=>BY[i]&&nyck(BY[i])).filter(Boolean)),b=[],c=[];a.forEach(x=>{const k=nyck(x);if(k&&s.has(k))c.push(x);else{s.add(k);b.push(x)}});return[...b,...c]};
  deal(ths.map(t=>varannan(sist(shuffle(of(t,x=>!at.has(x.id)))),Math.random()<.5)));        // en sedd fråga kommer först när alla osedda är slut
  if(out.size<k)[...p].filter(x=>at.has(x.id)).sort((a,b)=>at.get(a.id)-at.get(b.id)).slice(0,k-out.size).forEach(x=>out.add(x));
  return varannan(shuffle([...out]),false)};
const start=()=>{
  claim();
  const {n,lv,each}=plan();
  const used=new Set(),draw={};           // barnens frågor väljs först, så att ingen fråga kommer två gånger
  for(const v of['b','v']){const k=lv.filter(x=>x===v).length*each;draw[v]=k?choose(v,k,used):[];draw[v].forEach(x=>used.add(x.id))}
  G={T:set.tempo,i:0,q:Array.from({length:each*n},(_,i)=>{const v=lv[Math.floor(i/each)];return make(draw[v].pop(),v)}),log:[],each,
    pl:lv.map((v,i)=>({name:(set.names[i]||'').trim()||(n>1?'Spelare '+(i+1):''),lv:v,score:0,ok:0,streak:0,best:0,ms:0,c:0}))};
  save('game',null);go()};
const go=()=>{view('play');G.pl.length>1?standby():countdown()};
const preload=i=>{const q=G.q[i];if(q&&BY[q.id].s)new Image().src=src(BY[q.id])};

const countdown=()=>{
  phase='count';clearTimeout(timer);prep();stopClub();preload(G.i+1);
  const box=$('#turn'),b=box.firstElementChild,s=box.lastElementChild;box.hidden=false;let k=3;
  s.textContent=who().name||'Gör dig redo';
  const step=()=>{if(k===0){box.hidden=true;ask();return}b.style.animation='none';b.offsetWidth;b.style.animation='';b.textContent=k--;beep(440,0,.09,.09);timer=setTimeout(step,700)};step()};
const turnOf=i=>G.each?Math.floor(i/G.each):i%G.pl.length;   // varje spelare kör hela sin omgång i följd
const who=()=>G.pl[turnOf(G.i)];
// mellan spelarna: visa vem som står på tur och vänta på Start
const standby=()=>{
  phase='ready';cur=null;stopClub();clearTimeout(timer);$('#turn').hidden=true;
  const p=who(),t=turnOf(G.i),k=G.i-t*G.each,box=$('#standby'),done=G.pl.slice(0,t),last=done[t-1];
  $('#sbtop').textContent=k?'Din omgång är pausad':last?`${last.name} fick ${nf(last.score)} poäng. Nu är det nästa spelare!`:'Först ut';
  $('#sbname').textContent=`Redo, ${p.name}?`;
  $('#sbinfo').textContent=(k?`Fråga ${k+1} av ${G.each}`:`${G.each} frågor i följd`)+', '+(p.lv==='b'?'barn':'vuxen');
  $('#sblist').innerHTML=done.length>1||(done.length&&k)?[...done].sort((a,b)=>b.score-a.score).map((q,i)=>`<li><span>${i+1}. ${esc(q.name)}</span><b>${nf(q.score)}</b></li>`).join(''):'';
  box.hidden=false;const b=$('#sbgo');b.disabled=true;setTimeout(()=>{b.disabled=false;if(phase==='ready')b.focus({preventScroll:true})},500);
  preload(G.i);preload(G.i+1)};
const hud=()=>{const p=who();$('#cnt').textContent=(p.name?p.name+' · ':'')+(G.each?G.i%G.each+1:G.i+1)+' / '+(G.each||G.q.length);$('#bar').style.setProperty('--p',G.each?G.i%G.each/G.each:G.i/G.q.length);
  $('#score').textContent=nf(p.score);$('#streak').textContent=p.streak>1?p.streak+' i rad':''};

let ready;
const prep=()=>{                          // bygger frågan, klockan går först när bilden syns
  const q=G.q[G.i],x=BY[q.id],st=$('#stage');cur={q,x,T:G.T*(q.k||1)+(x.t==='q'?x.q.length/22:0)};if(x.t==='m')cur.T=Math.max(cur.T,14);   // lästid för textfrågor
  hud();
  $('#info').hidden=true;$('#q').textContent=asks(x);$('#ask').classList.toggle('txt',x.t==='q');stopClub();$('#worth').textContent=nf(1000)+' p';
  $('#time').className='';$('#time i').style.transform='';
  $('#opts').innerHTML=q.o.map((o,i)=>`<button class="opt" id="o${i}" disabled style="opacity:1"><kbd>${i+1}</kbd><span>${esc(o)}</span>${TICK}</button>`).join('');
  if(x.t==='q'){const h=themeOf(x);st.className='text';st.style.setProperty('--c',h.c);st.innerHTML=icon(h,'pic')+`<p class="qt">${esc(x.q)}</p>`;ready=Promise.resolve();cur.im=st.lastChild;return}
  const kl=x.t==='m'?x:x.t==='e'?egen.get(x.s2.i):0;   // riktig snutt från en egen fil
  if(x.t==='m'){st.className='euro lyss';st.innerHTML='<canvas></canvas><div class="lys"><canvas id="eq"></canvas><button id="igen" hidden>Hör igen</button></div>';cur.im=st.lastChild;
    const c=cur;ready=Mina.snutt(x.id,x.rate).then(k=>{c.kl=k});return}
  if(x.t==='e'){st.className='euro';st.innerHTML=`<canvas></canvas><p class="et"><b>${esc(x.big)}</b>${x.sub?`<span>${esc(x.sub)}</span>`:''}</p>`;ready=Promise.resolve();cur.im=st.lastChild;if(kl){const c=cur;ready=Mina.snutt(kl.id,kl.rate).then(k=>{c.kl=k}).catch(()=>{})}
    const L=x.big.length,w=Math.max(...x.big.split(/[\s-]/).map(v=>v.length));cur.im.style.setProperty('--n',Math.max(w,Math.min(L,Math.sqrt(L)*3.1)));if(!kl)startClub(x);return}
  const box=st.getBoundingClientRect(),ar=x.s?x.s[0]/x.s[1]:1.38,br=(box.width/box.height)||1.5;
  const vis=Math.min(ar/br,br/ar);
  st.className=flagged(x)?'flag':vis<.62?'fit':'';
  const im=new Image;im.alt=x.t==='f'?'En flagga':x.t==='c'?x.l+'s flagga':x.t==='b'?'Ett fotografi av en bil':x.t==='d'?'Ett fotografi av ett djur':x.kl?'Ett flygplan där bolagets namn är suddat':x.t==='a'?'Stjärtfenan på ett flygplan':'Ett fotografi av en plats';im.className='pic'+((x.fl||x.id)==='nepal'?' sq':'');
  ready=new Promise((ok,no)=>{im.onload=ok;im.onerror=no});im.src=src(x);
  st.replaceChildren();if(x.s){const bg=new Image;bg.className='bg';bg.alt='';bg.src=im.src;st.append(bg)}
  im.style.opacity=0;st.append(im);cur.im=im;
};
// eurodance: scenen rör sig i takt med kompet
let clubRaf=0,clubOn=false;
const stopClub=()=>{clubOn=false;cancelAnimationFrame(clubRaf);Beat.stop()};
const spela=()=>{const b=$('#igen');if(b)b.hidden=true;Beat.snutt(cur.kl,()=>{if(b&&phase!=='')b.hidden=false})};
const rita=(cv,A)=>{const d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);Beat.staplar(A);const n=A.length,w=W/n;for(let i=0;i<n;i++){const v=A[i>=n/2?(i-n/2)*2:(n/2-1-i)*2+1]||0,h=Math.max(w*.62,v*H);g.fillStyle=i%2?'#ffffff':'#c8ff2e';g.beginPath();g.roundRect?g.roundRect(i*w+w*.19,(H-h)/2,w*.62,h,w*.31):g.rect(i*w+w*.19,(H-h)/2,w*.62,h);g.fill()}};
const startClub=x=>{stopClub();clubOn=true;const k=cur.kl,cv=$('#stage canvas'),n=x.t==='m'?x.a.length*7+x.a.charCodeAt(0):x.s2.i+(x.id[2]==='y'?50:0),d=club(cv,n),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(k)spela();else if(x.t==='e')Beat.start(n,set.sound);
  const eq=$('#eq'),A=new Float32Array(28);
  if(calm&&!eq){d(.4);return}const f=()=>{if(!cv.isConnected)return;d(calm?.4:Beat.now);if(eq)rita(eq,A);clubRaf=requestAnimationFrame(f)};f()};
const ask=()=>{
  const c=cur;phase='load';
  ready.then(()=>{if(cur!==c)return;if(/[em]/.test(c.x.t)&&!clubOn)startClub(c.x);c.im.style.opacity='';c.im.classList.add('in');
    $$('.opt').forEach(b=>{b.disabled=false;b.style.opacity=''});
    phase='ask';c.t0=performance.now();c.last=99;if($('#pause').open||document.hidden)hold();raf=requestAnimationFrame(tick)},
  ()=>{if(cur!==c)return;                 // bilden saknas: byt mot en fråga utan foto
    const used=new Set(G.q.map(q=>q.id)),v=G.q[G.i].k>1?'b':'v',f=shuffle(pool(v).filter(x=>!x.s&&x.t!=='m'&&!used.has(x.id)))[0]||shuffle(FLAGS)[0];G.q[G.i]=make(f,v);prep();ask()})};
const left=()=>Math.max(0,1-((cur.held||performance.now())-cur.t0)/(cur.T*1000));
const worth=l=>Math.round((100+900*l)/10)*10;
const tick=()=>{if(phase!=='ask')return;const l=left(),s=Math.ceil(l*cur.T);
  $('#time i').style.transform=`scaleX(${l})`;$('#worth').textContent=nf(worth(l))+' p';
  if(l<.3)$('#time').className='low';
  if(s<=3&&s<cur.last&&s>0&&!cur.held){beep(880,0,.05,.05)}cur.last=s;
  if(l<=0)return answer(-1);raf=requestAnimationFrame(tick)};
const hold=()=>{if(phase==='ask'&&!cur.held)cur.held=performance.now()};
const release=()=>{if(cur?.held){cur.t0+=performance.now()-cur.held;cur.held=0}};

const answer=k=>{
  if(phase!=='ask'||cur.held)return;const l=left();phase='done';cancelAnimationFrame(raf);
  const {q,x}=cur,p=who(),ok=q.o[k]===x.a,ms=(1-l)*cur.T*1000;let pts=0,bonus=0,mynt=0;
  if(ok){pts=worth(l);p.streak++;p.best=Math.max(p.best,p.streak);if(p.streak>2)bonus=Math.min(500,(p.streak-2)*50);p.score+=pts+bonus;p.ok++;mynt=Math.max(1,Math.round((pts+bonus)/100));p.c=(p.c||0)+mynt;earn(p.name,mynt);known.add(x.id);ding(p.streak)}
  else{p.streak=0;known.delete(x.id);thud();try{navigator.vibrate?.(120)}catch{}}
  p.ms+=ms;seen=[...seen.filter(i=>i!==x.id),x.id];save('seen',seen);save('known',[...known]);
  G.log.push({id:x.id,ok,you:k<0?null:q.o[k],pts:pts+bonus,p:turnOf(G.i)});
  $$('.opt').forEach((b,i)=>{b.disabled=true;if(q.o[i]===x.a)b.classList.add('ok');else if(i===k){b.classList.add('no');b.lastElementChild.outerHTML=CROSS}});
  if(x.kl){const im=new Image;im.className='pic in';im.alt=x.a;im.onload=()=>{if(cur?.x===x)cur.im.after(im)};im.src=klar(x)}
  const h=$('#info');h.hidden=false;h.className=ok?'':'bad';
  $('#pts').innerHTML=ok?`+${nf(pts+bonus)}<span class="won">${COIN}+${mynt}</span>`:k<0?'Tiden är ute':'Fel svar';
  $('#fact').textContent=x.t==='e'||x.t==='m'?x.p:x.t==='q'?(x.p||(ok?x.a:'Rätt svar: '+x.a)):x.t==='c'?`${x.a}, ${x.l}`:PHOTOS2.includes(x)?x.p:x.t==='f'?(x.a===x.c?x.a:`${x.a}, huvudstad ${x.c}`):x.t==='l'?`${x.p}, ${x.a}`:x.p.startsWith(x.a)?x.p:`${x.a}. ${x.p}`;
  $('#by').textContent=(bonus?`Varav ${bonus} för ${p.streak} rätt i rad. `:'')+(x.by?'Foto: '+x.by:'');
  if(x.t==='m')$('#stage .lys').insertAdjacentHTML('afterbegin',`<p class="et"><b>${esc(x.a)}</b>${x.g?`<span>${esc(x.g)}</span>`:''}</p>`);
  if(x.t==='e'){const a=document.createElement('a');a.className='yt';a.target='_blank';a.rel='noopener';a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(x.s2.g+' '+x.s2.t);a.textContent='Hör låten på YouTube';a.onclick=()=>{clearTimeout(timer);$('#next').classList.remove('auto');stopClub()};$('#by').append(a)}
  hud();$('#bar').style.setProperty('--p',G.each?(G.i%G.each+1)/G.each:(G.i+1)/G.q.length);
  const last=G.i+1>=G.q.length;$('#next span').textContent=last?'Resultat':G.each&&(G.i+1)%G.each===0?'Klar':'Nästa';
  if(last)save('game',null);else{save('game',{...G,i:G.i+1});preload(G.i+1);preload(G.i+2)}
  auto(ok?3200:4600)};
const auto=d=>{const n=$('#next');clearTimeout(timer);n.style.setProperty('--d',d+'ms');n.classList.remove('auto');n.offsetWidth;n.classList.add('auto');timer=setTimeout(next,d)};
const next=()=>{
  if(phase!=='done')return;clearTimeout(timer);$('#next').classList.remove('auto');G.i++;
  if(G.i>=G.q.length)return finish();
  if(G.pl.length>1&&G.each&&G.i%G.each===0)return standby();
  prep();ask()};

// ---------- resultat
const finish=()=>{
  stopClub();  phase='end';view('end');const solo=G.pl.length===1,p=G.pl[0],n=G.log.length;
  const top=[...G.pl].sort((a,b)=>b.score-a.score),share=p.ok/n;
  $('#total').hidden=!solo;$('#board').hidden=solo;
  if(solo){
    const key=[set.th.length?[...set.th].sort().join('+'):'alla',n,G.T].join('-')+(p.lv==='b'?'-barn':''),best=load('best',{}),old=best[key]||0,rec=p.score>old&&p.score>0;if(rec){best[key]=p.score;save('best',best)}
    $('#rank').textContent=(p.name?p.name+': ':'')+(rec&&old?'Nytt rekord! ':'')+(share===1?'Alla rätt. Felfritt.':share>=.8?'Världsvan.':share>=.5?'Bra rest.':'Dags att packa väskan igen.');
    const t=$('#total'),t0=performance.now();const run=()=>{if(phase!=='end')return;const k=Math.min(1,(performance.now()-t0)/900);t.textContent=nf(p.score*(1-(1-k)**3));if(k<1)requestAnimationFrame(run)};
    matchMedia('(prefers-reduced-motion:reduce)').matches?t.textContent=nf(p.score):run();
    $('#facts').innerHTML=`<span><b>${p.ok} av ${n}</b> rätt</span><span><b>${(p.ms/n/1000).toFixed(1).replace('.',',')} s</b> i snitt</span><span><b>${p.best}</b> i rad som bäst</span>${!rec&&old?`<span>Rekord <b>${nf(old)}</b></span>`:''}`;
  }else{
    $('#rank').textContent=top[0].score===top[1].score?'Oavgjort i toppen!':top[0].name+' vinner!';
    $('#board').innerHTML=top.map(q=>`<div><span>${esc(q.name)}</span><span>${nf(q.score)}</span><i style="--w:${Math.max(1,q.score/(top[0].score||1)*100)}"></i></div>`).join('');
    $('#facts').innerHTML=top.map(q=>`<span>${esc(q.name)} <b>${q.ok} rätt</b>, ${(q.ms/(G.each||n/G.pl.length)/1000).toFixed(1).replace('.',',')} s i snitt</span>`).join('')}
  const ups=[],order=solo?[p]:top;
  $('#gain').innerHTML=order.map(q=>{const c=coinsOf(q.name),a=Math.max(0,c-(q.c||0)),i=lvl(c);if(i>lvl(a))ups.push([q,i]);
    return`<div class="gr">${badge(i)}<span class="pt"><b>${q.name?esc(q.name)+', ':''}${LV[i][0]}</b>${cbar(c)}<small>${tillNext(c)}</small></span><strong>${COIN}+${nf(q.c||0)}</strong></div>`}).join('');
  if(ups.length)timer=setTimeout(()=>levelUp(ups),1100);
  $('.rev h2').textContent=solo?'Dina svar':'Alla svar';
  $('#list').innerHTML=G.log.map(r=>{const x=BY[r.id];return`<figure class="${flagged(x)?'f':''} ${r.ok?'':'x'}">${x.t==='q'||x.t==='e'||x.t==='m'?`<div class="tile" style="--c:${themeOf(x).c}">${icon(themeOf(x))}<p>${esc(x.q||(x.t==='m'?x.g||'Egen låt':x.big+(x.sub?', '+x.sub:'')))}</p></div>`:`<img loading="lazy" alt="" src="${klar(x)}">`}<figcaption>${esc(x.a)}<small>${x.t==='c'?esc(x.l)+'. ':''}${solo?'':esc(G.pl[r.p].name)+': '}${r.ok?'+'+nf(r.pts):r.you?'svarade '+esc(r.you):'hann inte svara'}</small></figcaption></figure>`}).join('');
  [523,659,784,1047].forEach((f,i)=>beep(f,i*.11,.35,.1))};

// ---------- ny nivå
const levelUp=u=>{if(phase!=='end')return;const one=u.length===1,i=u[0][1];
  $('#up').className=one?'one':'';
  $('#upin').innerHTML=(one?`<p>${u[0][0].name?esc(u[0][0].name)+' har nått':'Du har nått'} en ny nivå</p>${badge(i)}<h2>${LV[i][0]}</h2><p>Nivå ${i+1} av ${LV.length}</p>`
    :`<h2>Nya nivåer</h2>${u.map(([q,i])=>`<div class="gr">${badge(i)}<span class="pt"><b>${esc(q.name)}</b><small>${LV[i][0]}, nivå ${i+1}</small></span></div>`).join('')}`);
  $('#rain').innerHTML=[...Array(22)].map((_,k)=>`<span style="left:${(k*4.5+Math.random()*4).toFixed(1)}%;--s:${(.7+Math.random()*.9).toFixed(2)};animation-delay:${(Math.random()*1.4).toFixed(2)}s">${COIN}</span>`).join('');
  $('#up').hidden=false;$('#upok').focus({preventScroll:true});
  [523,659,784,1047,1319].forEach((f,i)=>beep(f,i*.09,.5,.11));try{navigator.vibrate?.([60,60,120])}catch{}};
$('#upok').onclick=()=>{$('#up').hidden=true};

// ---------- rankningen: alla spelare och stegen av nivåer
let back='home',pick=null;
const paintRank=()=>{
  const all=ranked();if(pick===null||!purse[pick])pick=pk(nameAt(0));if(!purse[pick]&&all[0]&&back==='home'&&!nameAt(0))pick=pk(all[0].n);
  const me=purse[pick]||{n:nameAt(0),c:0},i=lvl(me.c);
  $('#me').innerHTML=`${badge(i)}<div><p>${me.n?esc(me.n):'Din nivå'}</p><h2>${LV[i][0]}</h2>${cbar(me.c)}<p class="sm">${COIN}<b>${nf(me.c)}</b> guldmynt<br>${tillNext(me.c)}</p></div>`;
  $('#plist').innerHTML=all.map((q,k)=>`<li><button data-k="${esc(pk(q.n))}" aria-pressed="${pk(q.n)===pick}"><em>${k+1}</em>${badge(lvl(q.c))}<span><b>${esc(q.n||'Utan namn')}</b><small>${LV[lvl(q.c)][0]}</small></span><strong>${COIN}${nf(q.c)}</strong></button></li>`).join('')||'<li class="none">Spela en omgång så börjar du samla. Du får 1 guldmynt för varje 100 poäng.</li>';
  $('#ladder').innerHTML=LV.map(([n,c],k)=>{const here=all.filter(q=>lvl(q.c)===k);return`<li class="${k===i?'now':k<i?'done':'lock'}">${badge(k)}<span><b>${n}</b><small>${c?'från '+nf(c)+' mynt':'här börjar alla'}</small></span><span class="who">${here.slice(0,4).map(q=>`<u>${esc(q.n||'Du')}</u>`).join('')}${here.length>4?`<u>+${here.length-4}</u>`:''}</span></li>`}).reverse().join('');
  $('#reset').hidden=!all.length};
const openRank=f=>{back=f;pick=f==='end'?pk(G.pl[0].name):null;view('rank');$('#rankv').scrollTop=0};
$('#purse').onclick=()=>openRank('home');$('#torank').onclick=()=>openRank('end');
const closeRank=()=>{document.body.dataset.view=back;if(back==='home')paintHome()};
$('#rankx').onclick=closeRank;
$('#plist').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;pick=k;beep(520,0,.06,.06);paintRank();$('#plist [aria-pressed=true]')?.focus({preventScroll:true})};
$('#reset').onclick=()=>{const q=purse[pick],many=Object.keys(purse).length>1;$('#r1').hidden=!(many&&q);$('#r1').textContent='Nollställ '+(q?.n||'spelaren utan namn');$('#rall').textContent=many?'Nollställ alla spelare':'Nollställ';$('#resetd').showModal()};
$('#r1').onclick=()=>{delete purse[pick];pick=null;save('coins',purse);$('#resetd').close();paintRank()};
$('#rall').onclick=()=>{purse={};pick=null;save('coins',null);$('#resetd').close();paintRank()};
$('#rno').onclick=()=>$('#resetd').close();

// ---------- mina låtar
let egna=[];
const byggMina=()=>{                       // gör frågor av de egna låtarna
  for(const x of MINA){delete BY[x.id];ALL.splice(ALL.indexOf(x),1)}egen.clear();
  MINA=egna.map(v=>{const s=v.s>=0?SONGS[v.s]:null,x={id:v.id,t:'m',a:v.t,g:v.g,rate:v.rate,ask:'Vad heter låten?',p:v.t+(v.g?' med '+v.g:'')+(v.y?', '+v.y:''),th:s?['mina','eurodance']:['mina'],s2:s};if(s)egen.set(s.i,x);BY[x.id]=x;ALL.push(x);return x});if(!MINA.length&&set.th.includes('mina')){set.th=set.th.filter(t=>t!=='mina');save('set',set)}};
const hämtaMina=async()=>{try{egna=(await Mina.lista()).sort((a,b)=>a.t.localeCompare(b.t,'sv'))}catch{egna=[]}byggMina();if(document.body.dataset.view==='home')paintHome()};
const paintMina=()=>{$('#mnum').textContent=egna.length?`${egna.length} ${egna.length===1?'låt':'låtar'}`:'';$('#mspela').hidden=$('#mtom').hidden=!egna.length;
  $('#mlist').innerHTML=egna.map((v,i)=>`<li data-i="${i}"><button class="mp" aria-label="Provlyssna ${esc(v.t)}"><svg viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg></button><div><input data-f="t" value="${esc(v.t)}" aria-label="Låtens namn" maxlength="60"><input data-f="g" value="${esc(v.g)}" aria-label="Artist" placeholder="Artist" maxlength="60"></div><button class="mx" aria-label="Ta bort ${esc(v.t)}">${CROSS}</button></li>`).join('')};
$('#minb').onclick=()=>{view('mina');paintMina();$('#minav').scrollTop=0};
$('#minax').onclick=()=>{Beat.stop();view('home')};
$('#mfil').onchange=async e=>{const F=[...e.target.files];e.target.value='';if(!F.length)return;const m=$('#mstat'),fel=[];let ok=0;$('#mval').classList.add('pa');
  for(let i=0;i<F.length;i++){m.textContent=`Klipper låt ${i+1} av ${F.length} …`;await new Promise(r=>setTimeout(r,20));try{await Mina.lägg(F[i]);ok++}catch(x){fel.push(F[i].name+(x?.name==='QuotaExceededError'?' (fullt)':''))}}
  await hämtaMina();paintMina();$('#mval').classList.remove('pa');
  m.textContent=(ok?`${ok} ${ok===1?'låt':'låtar'} klar${ok===1?'':'a'}. `:'')+(fel.length?`Gick inte att läsa: ${fel.slice(0,4).join(', ')}${fel.length>4?` och ${fel.length-4} till`:''}. Kopieringsskyddade filer fungerar inte.`:'')};
$('#mlist').addEventListener('change',async e=>{const v=egna[e.target.closest('li').dataset.i],f=e.target.dataset.f,n=e.target.value.trim();if(f==='t'&&!n){e.target.value=v.t;return}v[f]=n;v.s=Mina.hitta(v.t,v.g);if(v.s>=0)v.y=SONGS[v.s].y;try{await Mina.spara(v)}catch{}byggMina()});
$('#mlist').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const v=egna[b.closest('li').dataset.i];
  if(b.className==='mp'){try{Beat.snutt(await Mina.snutt(v.id,v.rate))}catch{}}else{Beat.stop();await Mina.bort(v.id);await hämtaMina();paintMina()}});
$('#mspela').onclick=()=>{Beat.stop();set.th=['mina'];if(!set.sound){set.sound=true;paintSound()}save('set',set);start()};
$('#mtom').onclick=()=>$('#mtomd').showModal();$('#mtomn').onclick=()=>$('#mtomd').close();$('#mtomj').onclick=async()=>{Beat.stop();await Mina.töm();$('#mtomd').close();$('#mstat').textContent='';await hämtaMina();paintMina()};
hämtaMina();

// ---------- paus, tangenter, skärm
const pause=()=>{if(phase==='end'||$('#pause').open)return;hold();Beat.stop();clearTimeout(timer);$('#next').classList.remove('auto');$('#pause').showModal()};
$('#pause').addEventListener('close',()=>{if(document.body.dataset.view!=='play')return;
  if(/^[em]$/.test(cur?.x.t)&&phase!=='count')startClub(cur.x);
  if(phase==='ask')release();else if(phase==='count')countdown();else if(phase==='done')auto(2500)});
const leave=()=>{cancelAnimationFrame(raf);clearTimeout(timer);
  if(phase!=='done'&&G.log.length)save('game',{...G});
  phase='';cur=null;stopClub();$('#standby').hidden=true;view('home');$('#pause').close()};
$('#sbgo').onclick=()=>{if(phase!=='ready')return;$('#standby').hidden=true;countdown()};$('#sbquit').onclick=pause;
$('#quit').onclick=pause;$('#cont').onclick=()=>$('#pause').close();$('#leave').onclick=leave;
$('#start').onclick=start;$('#again').onclick=()=>{clearTimeout(timer);start()};$('#home2').onclick=()=>{clearTimeout(timer);phase='';view('home')};
$('#resume').onclick=()=>{const g=load('game',null);if(!g?.q?.every(q=>BY[q.id])){save('game',null);return paintHome()}G=g;go()};
$('#opts').onclick=e=>{const b=e.target.closest('.opt');if(b)answer(+b.id[1])};
$('#next').onclick=next;$('.snd').onclick=$('.snd2').onclick=toggleSound;
addEventListener('pointerdown',()=>Beat.vakna(),{passive:true});addEventListener('keydown',()=>Beat.vakna());addEventListener('click',()=>Beat.vakna());
$('#stage').onclick=e=>e.target.id==='igen'?spela():phase==='done'&&next();
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.dataset.view==='rank'&&!$('#resetd').open)return closeRank();if(document.body.dataset.view!=='play'||$('#pause').open||e.repeat)return;
  if('123'.includes(e.key)&&phase==='ask'){answer(e.key-1)}
  else if((e.key==='Enter'||e.key===' '||e.key==='ArrowRight')&&phase==='done'){e.preventDefault();next()}
  else if(e.key==='Escape'){e.preventDefault();pause()}});
document.addEventListener('visibilitychange',()=>{if(document.body.dataset.view!=='play')return;if(document.hidden){hold();Beat.stop()}else if(!$('#pause').open){if(/^[em]$/.test(cur?.x.t)&&phase==='ask')startClub(cur.x);release()}});
const fs=$('.full'),el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;
if(!req||!(document.fullscreenEnabled||document.webkitFullscreenEnabled))fs.hidden=true;
fs.onclick=()=>{const on=document.fullscreenElement||document.webkitFullscreenElement;try{const r=on?(document.exitFullscreen||document.webkitExitFullscreen).call(document):req.call(el);r?.catch?.(()=>{})}catch{}};
$('#cred ul').innerHTML=[...PICS,...COVERS].map(x=>`<li><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${esc(encodeURIComponent(x.f.replaceAll(' ','_')))}">${esc(x.t==='l'?x.p+', '+x.a:x.a)}</a><br>${esc(x.by)}, ${esc(x.li)}</li>`).join('');
$('#credbtn').onclick=()=>$('#cred').showModal();$('#credx').onclick=()=>$('#cred').close();

window.claude?.hot?.snapshot?.(()=>({}));  // spelet sparas själv efter varje svar
paintSound();view('home');

// ---------- startbild: loggan tonas fram och glider till sin plats på startsidan
const sp=$('#splash'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let going=false;
const enter=()=>{
  if(going)return;going=true;
  const rest=()=>{document.body.classList.remove('intro');sp.remove()};
  if(calm||!sp.animate)return rest();
  const ease={duration:800,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'};
  const fly=(el,to)=>{const s=el.getBoundingClientRect();el.style.animation='none';const a=el.getBoundingClientRect(),b=to.getBoundingClientRect();
    return el.animate([{transform:'translate('+(s.x-a.x)+'px,'+(s.y-a.y)+'px)',opacity:getComputedStyle(el).opacity},{transform:'translate('+(b.x-a.x)+'px,'+(b.y-a.y)+'px) scale('+b.height/a.height+')',opacity:1}],ease)};
  // mät målet med startsidan i sitt slutläge
  const moves=[fly($('#sm'),$('#lm')),fly($('#sw'),$('#lw'))];
  const v=sp.querySelector('.veil');const o=getComputedStyle(v).opacity;v.style.animation='none';v.animate([{opacity:o},{opacity:0}],ease);
  document.body.classList.remove('intro');$('.brand h1').style.opacity=0;
  Promise.all(moves.map(m=>m.finished)).catch(()=>{}).then(()=>{$('.brand h1').style.opacity='';sp.remove()})};
sp.onclick=enter;addEventListener('keydown',enter,{once:true});
const fonts=Promise.race([document.fonts?.ready,new Promise(r=>setTimeout(r,1500))]);
Promise.all([fonts,splashOn]).then(()=>setTimeout(enter,calm?900:3300));
setTimeout(enter,7000);
}
