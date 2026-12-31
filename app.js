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
const fits=(x,lv)=>lv==='b'?KIDS.has(x.id):!KIDS.has(x.id)||BOTH.has(x.id)||x.th[0]==='2026'||x.t==='e'||x.t==='a'&&!/^fb_(finnair|ryanair|qantas|klm|jal)$/.test(x.id);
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
const set=Object.assign({th:old.cat==='f'?['flaggor']:old.cat==='p'?['platser']:[],len:10,tempo:12,n:1,names:[],lvs:[],sound:true},old);set.th=set.th.filter(t=>THEMES.some(h=>h.id===t));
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
const toggleSound=()=>{set.sound=!set.sound;save('set',set);paintSound();Tv.ljud(set.sound);if(set.sound)ding(0)};

// ---------- start
const active=()=>set.th.length?set.th:THEMES.map(h=>h.id);
const pool=(lv='v')=>{const on=new Set(active());return ALL.filter(x=>x.th.some(t=>on.has(t))&&fits(x,lv))};
const plan=()=>{                          // hur många frågor var som får plats
  const n=set.n,lv=Array.from({length:n},(_,i)=>lvOf(i)),nb=lv.filter(v=>v==='b').length;
  const B=pool('b'),V=pool('v'),both=V.filter(x=>KIDS.has(x.id)).length,ok=k=>nb*k<=B.length&&(n-nb)*k<=V.length-(nb?Math.min(nb*k,both):0);
  let max=Math.floor((nb<n?V.length+(nb?B.length:0):B.length)/n);while(max>1&&!ok(max))max--;return{n,lv,max,each:set.len?Math.min(set.len,max):max}};
const paintThemes=()=>{
  if(!$('#themes').firstChild)$('#themes').innerHTML=THEMES.map(h=>`<button class="tm" id="t_${h.id}" data-t="${h.id}" style="--c:${h.c}"><img src="tema/${h.id}.jpg" alt="" draggable="false"><span>${h.n}</span></button>`).join('');
  $$('.tm').forEach(b=>b.setAttribute('aria-pressed',set.th.includes(b.dataset.t)));
  $('#themes').classList.toggle('some',!!set.th.length);$('#mix').setAttribute('aria-pressed',!set.th.length)};
const klick=()=>beep(520,0,.06,.06);
const nameAt=i=>(set.names[i]||'').trim()||(set.n>1?'Spelare '+(i+1):'');
// varje spelare har en färg och sin första bokstav
const AV=['#e6ff6b','#ff8fa3','#6fd3ff','#ffb648','#c9a2ff','#58e0a4'],GUBBE='<svg viewBox="0 0 24 24"><circle cx="12" cy="8.500" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/></svg>';
const av=i=>{const n=(set.names[i]||'').trim();return`<i class="av" style="--a:${AV[i%6]}">${n?esc([...n][0].toUpperCase()):set.n>1?i+1:GUBBE}</i>`};
const paintNames=()=>{const n=set.n;$('#vem').textContent=n>1?'Vilka spelar?':'Vem spelar?';$('#names').className=n>1?'':'solo';
  $('#names').innerHTML=Array.from({length:n},(_,i)=>`<div class="pl">${av(i)}<input id="name${i}" data-i="${i}" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="${i<n-1?'next':'done'}" aria-label="Namn på spelare ${i+1}" placeholder="${n>1?'Spelare '+(i+1):'Skriv ditt namn'}" value="${esc(set.names[i]||'')}">${n>1?`<button class="rm" data-rm="${i}" aria-label="Ta bort ${esc(nameAt(i))}">${CROSS}</button>`:''}<span class="seg" role="group" aria-label="Nivå för ${esc(nameAt(i)||'dig')}">${[['v','Vuxen'],['b','Barn']].map(([v,t])=>`<button id="lv${i}${v}" data-i="${i}" data-lv="${v}" aria-pressed="${lvOf(i)===v}">${t}</button>`).join('')}</span></div>`).join('');
  $('#addp').hidden=n>5;paintOld();
  $('#lvnote').hidden=!Array.from({length:n},(_,i)=>lvOf(i)).includes('b')};
// de som spelat förut läggs till med ett tryck
const paintOld=()=>{const on=new Set(Array.from({length:set.n},(_,i)=>pk(set.names[i]))),o=ranked().filter(q=>q.n&&!on.has(pk(q.n))).slice(0,8),full=set.n>5&&nameless()<0;
  $('#oldw').hidden=!o.length||full;$('#oldp').innerHTML=o.map(q=>`<button data-n="${esc(q.n)}">${badge(lvl(q.c))}${esc(q.n)}</button>`).join('')};
const nameless=()=>{for(let i=0;i<set.n;i++)if(!(set.names[i]||'').trim())return i;return-1};
const paintPurse=()=>{                    // nivåkortet på startsidan
  const ns=[...Array(set.n)].map((_,i)=>nameAt(i)),n=ns.sort((a,b)=>coinsOf(b)-coinsOf(a))[0],c=coinsOf(n),i=lvl(c);
  $('#purse').innerHTML=`${badge(i)}<span class="pt"><small>${n?esc(n)+(set.n>1&&c?' leder':''):'Din nivå'}</small><b>${LV[i][0]}</b></span><span class="cnt">${COIN}${nf(c)}<span class="go"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span></span><span class="lo">${cbar(c)}<span>${tillNext(c)}</span></span>`;
  $('#purse').setAttribute('aria-label',`Rankning. ${n?n+', ':''}${LV[i][0]}, ${nf(c)} guldmynt, ${tillNext(c)}`)};
// den som spelat utan namn tar med sig sina mynt när namnet skrivs in
const claim=()=>{const n=nameAt(0);if(set.n===1&&n&&purse['']&&!purse[pk(n)]){purse[pk(n)]={n,c:purse[''].c};delete purse[''];save('coins',purse)}};
const valda=()=>{const k=set.th.length;return k===0?'Alla teman':k===1?TH[set.th[0]].n:k===2?set.th.map(t=>TH[t].n).join(' och '):k+' teman'};
const paintHome=()=>{
  claim();paintPurse();
  const g=load('game',null),r=$('#resume'),q=$('#snabb');r.hidden=!g;q.hidden=!!g||!known.size&&!seen.length;
  if(g)r.innerHTML='Fortsätt spelet<small>'+(g.each&&g.pl.length>1?`${esc(g.pl[Math.floor(g.i/g.each)].name)}, fråga ${g.i%g.each+1} av ${g.each}`:`Fråga ${g.i+1} av ${g.q.length}`)+'</small>';
  if(!q.hidden){const p=plan();q.innerHTML=`Snabbstart<small>${p.n>1?p.n+' spelare, ':''}${valda()}, ${p.each} frågor${p.n>1?' var':''}</small>`}};

// ---------- stegen före spelet: spelare, teman, längd och tempo
let step=1;
const paintStep=()=>{
  $$('.dots i').forEach((d,i)=>d.classList.toggle('on',i<step));$('.dots').setAttribute('aria-label',`Steg ${step} av 3`);
  [1,2,3].forEach(i=>$('#s'+i).hidden=i!==step);
  if(step===1)paintNames();if(step===2)paintThemes();
  if(step===3){const p=plan(),n=set.n,ns=Array.from({length:n},(_,i)=>nameAt(i)).filter(Boolean);
    $$('#s3 [data-k]').forEach(s=>s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(set[s.dataset.k])===b.dataset.v)));
    $('#s3 [data-v="0"]').textContent=n>1?'Max':'Alla';$('#lenlab').textContent=n>1?'Frågor per spelare':'Antal frågor';
    $('#recap').innerHTML=`<span class="avs">${Array.from({length:n},(_,i)=>av(i)).join('')}</span><span>${ns.length?`<b>${esc(ns.length>1?ns.slice(0,-1).join(', ')+' och '+ns.at(-1):ns[0])}</b><br>`:''}${valda()}, ${nf(p.each)} frågor${n>1?' var':''}</span>`}
  $('#start').textContent=step===3?'Starta spelet':step===2&&set.th.length?`Nästa, ${set.th.length} ${set.th.length===1?'tema':'teman'}`:'Nästa'};
const goStep=(n,back)=>{step=n;$('#ny').classList.toggle('back',!!back);if(document.body.dataset.view!=='ny')view('ny');else paintStep();$('.st').scrollTop=0};
const stepBack=()=>{klick();step>1?goStep(step-1,true):view('home')};
const view=v=>{document.body.dataset.view=v;if(v==='home')paintHome();if(v==='ny')paintStep();if(v==='rank')paintRank();if(v==='end')$('#end').scrollTop=0};
$('#spela').onclick=()=>{klick();goStep(1)};$('#nback').onclick=stepBack;
$$('#s3 [data-k]').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;set[s.dataset.k]=+b.dataset.v;save('set',set);klick();paintStep()}));
$('#themes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  set.th=set.th.includes(t)?set.th.filter(x=>x!==t):[...set.th,t];if(set.th.length===THEMES.length)set.th=[];save('set',set);klick();paintStep()});
$('#mix').onclick=()=>{set.th=[];save('set',set);klick();paintStep()};
const addPlayer=n=>{if(set.n>5)return;set.names.length=set.n;set.lvs.length=set.n;set.names.push(n||'');set.lvs.push('v');set.n++};
$('#addp').onclick=()=>{addPlayer();save('set',set);klick();paintNames();$('#name'+(set.n-1)).focus()};
$('#oldp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=nameless();if(i<0)addPlayer(b.dataset.n);else set.names[i]=b.dataset.n;save('set',set);klick();paintNames()};
$('#names').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;klick();
  if(b.dataset.rm){const i=+b.dataset.rm;for(let k=0;k<set.n;k++){set.names[k]??='';set.lvs[k]??='v'}set.names.splice(i,1);set.lvs.splice(i,1);set.n--;save('set',set);return paintNames()}
  const i=+b.dataset.i;set.lvs[i]=b.dataset.lv;save('set',set);paintNames();$('#lv'+i+set.lvs[i]).focus()});
$('#names').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){const nx=$('#name'+(+e.target.dataset.i+1));nx?nx.focus():e.target.blur()}});
$('#names').addEventListener('input',e=>{const i=+e.target.dataset.i;set.names[i]=e.target.value;save('set',set);e.target.previousElementSibling.outerHTML=av(i);paintOld()});

// ---------- frågor
const make=(x,lv='v')=>{
  let w;
  if(x.t==='e')w=euroWrong(x);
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
  const nyck=x=>x.t==='a'?x.a:x.t==='e'?'e'+x.s2.i:0;     // samma flygbolag eller låt inte två gånger tätt inpå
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
  const q=G.q[G.i],x=BY[q.id],st=$('#stage');cur={q,x,T:G.T*(q.k||1)+(x.t==='q'?x.q.length/22:0)};   // lästid för textfrågor
  hud();
  $('#info').hidden=true;$('#q').textContent=asks(x);$('#ask').classList.toggle('txt',x.t==='q');stopClub();$('#worth').textContent=nf(1000)+' p';
  $('#time').className='';$('#time i').style.transform='';
  $('#opts').innerHTML=q.o.map((o,i)=>`<button class="opt" id="o${i}" disabled style="opacity:1"><kbd>${i+1}</kbd><span>${esc(o)}</span>${TICK}</button>`).join('');
  if(x.t==='q'){const h=themeOf(x);st.className='text';st.style.setProperty('--c',h.c);st.innerHTML=icon(h,'pic')+`<p class="qt">${esc(x.q)}</p>`;ready=Promise.resolve();cur.im=st.lastChild;return}
  if(x.t==='e'){st.className='euro';st.innerHTML=`<canvas></canvas><p class="et"><b>${esc(x.big)}</b>${x.sub?`<span>${esc(x.sub)}</span>`:''}</p>`;ready=Promise.resolve();cur.im=st.lastChild;
    const L=x.big.length,w=Math.max(...x.big.split(/[\s-]/).map(v=>v.length));cur.im.style.setProperty('--n',Math.max(w,Math.min(L,Math.sqrt(L)*3.1)));startClub(x);
    if(x.id[2]==='y'&&Tv.ok)Tv.visa();Tv.ladda(x.s2.i);return}
  const box=st.getBoundingClientRect(),ar=x.s?x.s[0]/x.s[1]:1.38,br=(box.width/box.height)||1.5;
  const vis=Math.min(ar/br,br/ar);
  st.className=flagged(x)?'flag':vis<.62?'fit':'';
  const im=new Image;im.alt=x.t==='f'?'En flagga':x.t==='c'?x.l+'s flagga':x.t==='b'?'Ett fotografi av en bil':x.t==='d'?'Ett fotografi av ett djur':x.kl?'Ett flygplan där bolagets namn är suddat':x.t==='a'?'Stjärtfenan på ett flygplan':'Ett fotografi av en plats';im.className='pic'+((x.fl||x.id)==='nepal'?' sq':'');
  ready=new Promise((ok,no)=>{im.onload=ok;im.onerror=no});im.src=src(x);
  st.replaceChildren();if(x.s){const bg=new Image;bg.className='bg';bg.alt='';bg.src=im.src;st.append(bg)}
  im.style.opacity=0;st.append(im);cur.im=im;
};
// eurodance: vid årsfrågor hörs låten direkt, vid namnfrågor först efter svaret (videon visar ju namnet)
let clubRaf=0,clubOn=false;
const stopClub=()=>{clubOn=false;cancelAnimationFrame(clubRaf);Tv.stopp()};
const pausClub=()=>{cancelAnimationFrame(clubRaf);clubOn=false;Tv.paus()};
const startClub=x=>{cancelAnimationFrame(clubRaf);clubOn=true;const cv=$('#stage canvas'),n=x.s2.i+(x.id[2]==='y'?50:0),d=club(cv,n);const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;Beat.start();
  if(calm){d(.4);return}const f=()=>{if(!cv.isConnected)return;d(Beat.now);clubRaf=requestAnimationFrame(f)};f()};
const ask=()=>{
  const c=cur;phase='load';if(c.x.t==='e'){if(!clubOn)startClub(c.x);if(c.x.id[2]==='y'&&Tv.ok)ready=Tv.spela(c.x.s2.i,set.sound)}
  ready.then(()=>{if(cur!==c)return;c.im.style.opacity='';c.im.classList.add('in');
    $$('.opt').forEach(b=>{b.disabled=false;b.style.opacity=''});
    phase='ask';c.t0=performance.now();c.last=99;if($('#pause').open||document.hidden)hold();raf=requestAnimationFrame(tick)},
  ()=>{if(cur!==c)return;                 // bilden saknas: byt mot en fråga utan foto
    const used=new Set(G.q.map(q=>q.id)),v=G.q[G.i].k>1?'b':'v',f=shuffle(pool(v).filter(x=>!x.s&&!used.has(x.id)))[0]||shuffle(FLAGS)[0];G.q[G.i]=make(f,v);prep();ask()})};
const left=()=>Math.max(0,1-((cur.held||performance.now())-cur.t0)/(cur.T*1000));
const worth=l=>Math.round((100+900*l)/10)*10;
const tick=()=>{if(phase!=='ask')return;const l=left(),s=Math.ceil(l*cur.T);
  $('#time i').style.transform=`scaleX(${l})`;$('#worth').textContent=nf(worth(l))+' p';
  if(l<.3)$('#time').className='low';
  if(s<=3&&s<cur.last&&s>0&&!cur.held){beep(880,0,.05,.05)}cur.last=s;
  if(l<=0)return answer(-1);raf=requestAnimationFrame(tick)};
const hold=()=>{if(phase==='ask'&&!cur.held)cur.held=performance.now()};
const release=()=>{if(cur?.held){cur.t0+=performance.now()-cur.held;cur.held=0}};

const ytlänk=x=>{const a=document.createElement('a');a.className='yt';a.target='_blank';a.rel='noopener';a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(x.s2.g+' '+x.s2.t);a.textContent='Hör låten på YouTube';a.onclick=()=>{clearTimeout(timer);$('#next').classList.remove('auto');stopClub()};$('#by').append(a);if(Tv.kod)$('#by').append(` Videon gick inte att spela här (kod ${Tv.kod}).`)};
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
  $('#fact').textContent=x.t==='e'?x.p:x.t==='q'?(x.p||(ok?x.a:'Rätt svar: '+x.a)):x.t==='c'?`${x.a}, ${x.l}`:PHOTOS2.includes(x)?x.p:x.t==='f'?(x.a===x.c?x.a:`${x.a}, huvudstad ${x.c}`):x.t==='l'?`${x.p}, ${x.a}`:x.p.startsWith(x.a)?x.p:`${x.a}. ${x.p}`;
  const sp=x.t==='e'&&Tv.ok;if(sp&&x.id[2]==='g')Tv.spela(x.s2.i,set.sound).then(v=>{if(v===false&&cur?.x===x&&phase==='done'&&!$('#by .yt'))ytlänk(x)});
  $('#by').textContent=(bonus?`Varav ${bonus} för ${p.streak} rätt i rad. `:'')+(x.by?'Foto: '+x.by:'');
  if(x.t==='e'&&(!sp||!$('#wrap').classList.contains('tvon')&&x.id[2]==='y'))ytlänk(x);
  hud();$('#bar').style.setProperty('--p',G.each?(G.i%G.each+1)/G.each:(G.i+1)/G.q.length);
  const last=G.i+1>=G.q.length;$('#next span').textContent=last?'Resultat':G.each&&(G.i+1)%G.each===0?'Klar':'Nästa';
  if(last)save('game',null);else{save('game',{...G,i:G.i+1});preload(G.i+1);preload(G.i+2)}
  auto(sp?x.id[2]==='g'?11000:6000:ok?3200:4600)};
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
  $('#list').innerHTML=G.log.map(r=>{const x=BY[r.id];return`<figure class="${flagged(x)?'f':''} ${r.ok?'':'x'}">${x.t==='q'||x.t==='e'?`<div class="tile" style="--c:${themeOf(x).c}">${icon(themeOf(x))}<p>${esc(x.q||x.big+(x.sub?', '+x.sub:''))}</p></div>`:`<img loading="lazy" alt="" src="${klar(x)}">`}<figcaption>${esc(x.a)}<small>${x.t==='c'?esc(x.l)+'. ':''}${solo?'':esc(G.pl[r.p].name)+': '}${r.ok?'+'+nf(r.pts):r.you?'svarade '+esc(r.you):'hann inte svara'}</small></figcaption></figure>`}).join('');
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
  $('#me').innerHTML=`${badge(i)}<div><p>${me.n?esc(me.n):'Din nivå'}</p><h2>${LV[i][0]}</h2>${cbar(me.c)}<p class="sm">${COIN}<b>${nf(me.c)}</b> guldmynt<br>${tillNext(me.c)}</p></div><p class="kl"><b>${nf(known.size)}</b> av ${nf(ALL.length)} frågor klarade på den här enheten</p>`;
  const pod=all.length>1?all.slice(0,3):[];$('#podium').hidden=!pod.length;   // prispall för de tre bästa
  $('#podium').innerHTML=pod.map((q,k)=>`<button class="p${k+1}" data-k="${esc(pk(q.n))}" aria-pressed="${pk(q.n)===pick}">${badge(lvl(q.c))}<b>${esc(q.n||'Utan namn')}</b><span>${COIN}${nf(q.c)}</span><u>${k+1}</u></button>`).join('');
  $('#plist').innerHTML=all.map((q,k)=>k<pod.length?'':`<li><button data-k="${esc(pk(q.n))}" aria-pressed="${pk(q.n)===pick}"><em>${k+1}</em>${badge(lvl(q.c))}<span><b>${esc(q.n||'Utan namn')}</b><small>${LV[lvl(q.c)][0]}</small></span><strong>${COIN}${nf(q.c)}</strong></button></li>`).join('')||(pod.length?'':'<li class="none">Spela en omgång så börjar du samla. Du får 1 guldmynt för varje 100 poäng.</li>');
  $('#ladder').innerHTML=LV.map(([n,c],k)=>{const here=all.filter(q=>lvl(q.c)===k);return`<li class="${k===i?'now':k<i?'done':'lock'}">${badge(k)}<span><b>${n}</b><small>${c?'från '+nf(c)+' mynt':'här börjar alla'}</small></span><span class="who">${here.slice(0,4).map(q=>`<u>${esc(q.n||'Du')}</u>`).join('')}${here.length>4?`<u>+${here.length-4}</u>`:''}</span></li>`}).reverse().join('');
  $('#reset').hidden=!all.length};
const openRank=f=>{back=f;pick=f==='end'?pk(G.pl[0].name):null;view('rank');$('#rankv').scrollTop=0};
$('#purse').onclick=()=>openRank('home');$('#torank').onclick=()=>openRank('end');
const closeRank=()=>{document.body.dataset.view=back;if(back==='home')paintHome()};
$('#rankx').onclick=closeRank;
$('#plist').onclick=$('#podium').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;pick=k;beep(520,0,.06,.06);paintRank();$('.rg [aria-pressed=true]')?.focus({preventScroll:true})};
$('#reset').onclick=()=>{const q=purse[pick],many=Object.keys(purse).length>1;$('#r1').hidden=!(many&&q);$('#r1').textContent='Nollställ '+(q?.n||'spelaren utan namn');$('#rall').textContent=many?'Nollställ alla spelare':'Nollställ';$('#resetd').showModal()};
$('#r1').onclick=()=>{delete purse[pick];pick=null;save('coins',purse);$('#resetd').close();paintRank()};
$('#rall').onclick=()=>{purse={};pick=null;save('coins',null);$('#resetd').close();paintRank()};
$('#rno').onclick=()=>$('#resetd').close();

// ---------- paus, tangenter, skärm
const pause=()=>{if(phase==='end'||$('#pause').open)return;hold();pausClub();clearTimeout(timer);$('#next').classList.remove('auto');$('#pause').showModal()};
$('#pause').addEventListener('close',()=>{if(document.body.dataset.view!=='play')return;
  if(cur?.x.t==='e'){startClub(cur.x);Tv.igen()}
  if(phase==='ask')release();else if(phase==='count')countdown();else if(phase==='done')auto(2500)});
const leave=()=>{cancelAnimationFrame(raf);clearTimeout(timer);
  if(phase!=='done'&&G.log.length)save('game',{...G});
  phase='';cur=null;stopClub();$('#standby').hidden=true;view('home');$('#pause').close()};
$('#sbgo').onclick=()=>{if(phase!=='ready')return;$('#standby').hidden=true;countdown()};$('#sbquit').onclick=pause;
$('#quit').onclick=pause;$('#cont').onclick=()=>$('#pause').close();$('#leave').onclick=leave;
$('#start').onclick=()=>{if(step===3)return start();klick();goStep(step+1)};$('#snabb').onclick=start;$('#again').onclick=()=>{clearTimeout(timer);start()};$('#home2').onclick=()=>{clearTimeout(timer);phase='';view('home')};
$('#resume').onclick=()=>{const g=load('game',null);if(!g?.q?.every(q=>BY[q.id])){save('game',null);return paintHome()}G=g;go()};
$('#opts').onclick=e=>{const b=e.target.closest('.opt');if(b)answer(+b.id[1])};
$('#next').onclick=next;$('.snd').onclick=$('.snd2').onclick=toggleSound;
$('#stage').onclick=()=>phase==='done'&&next();
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.dataset.view==='ny')return stepBack();if(e.key==='Escape'&&document.body.dataset.view==='rank'&&!$('#resetd').open)return closeRank();if(document.body.dataset.view!=='play'||$('#pause').open||e.repeat)return;
  if('123'.includes(e.key)&&phase==='ask'){answer(e.key-1)}
  else if((e.key==='Enter'||e.key===' '||e.key==='ArrowRight')&&phase==='done'){e.preventDefault();next()}
  else if(e.key==='Escape'){e.preventDefault();pause()}});
document.addEventListener('visibilitychange',()=>{if(document.body.dataset.view!=='play')return;if(document.hidden){hold();pausClub()}else if(!$('#pause').open){if(cur?.x.t==='e'){startClub(cur.x);Tv.igen()}release()}});
const fs=$('.full'),el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;
if(!req||!(document.fullscreenEnabled||document.webkitFullscreenEnabled))fs.hidden=true;
fs.onclick=()=>{const on=document.fullscreenElement||document.webkitFullscreenElement;try{const r=on?(document.exitFullscreen||document.webkitExitFullscreen).call(document):req.call(el);r?.catch?.(()=>{})}catch{}};
$('#cred ul').innerHTML=[...PICS,...COVERS].map(x=>`<li><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${esc(encodeURIComponent(x.f.replaceAll(' ','_')))}">${esc(x.t==='l'?x.p+', '+x.a:x.a)}</a><br>${esc(x.by)}, ${esc(x.li)}</li>`).join('');
$('#cred ul').insertAdjacentHTML('beforebegin','<p>Låtarna i 90-tals eurodance spelas från YouTube i deras egen spelare. Inget ljud ligger i spelet.</p>');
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
