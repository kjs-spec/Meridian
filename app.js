{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ALL=[...PHOTOS,...FLAGS], BY=Object.fromEntries(ALL.map(x=>[x.id,x]));
// Barnnivån: de mest kända flaggorna och platserna
const KIDS=new Set(('sweden norway denmark finland iceland germany france spain italy unitedkingdom greece switzerland poland netherlands portugal ireland ukraine austria croatia turkey japan china southkorea india thailand vietnam saudiarabia egypt morocco kenya southafrica nigeria unitedstates canada mexico brazil argentina jamaica cuba australia newzealand '+
  'eiffel goldengate colosseum stonehenge sydney liberty fuji pisa niagara towerbridge taj brandenburg neuschwanstein kinderdijk canyon sagrada machu uluru basil preikestolen burj giza wall bigben chichen everest kilimanjaro moai pena nyhavn christ matterhorn cappadocia santorini acropolis hagia marina baobab hallgrims').split(' '));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const nf=n=>Math.round(n).toLocaleString('sv-SE');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('meridian.'+k))??d}catch{return d}};
const save=(k,v)=>{try{v===null?localStorage.removeItem('meridian.'+k):localStorage.setItem('meridian.'+k,JSON.stringify(v))}catch{}};
const src=x=>x.t==='f'?'data:image/svg+xml,'+encodeURIComponent(FLAG_SVG[x.id]):'img/'+x.id+'.jpg';
const ASK={f:'Vilket lands flagga?',l:'I vilket land är vi?',s:'I vilken stad är vi?',n:'Vad heter platsen?'};
const TICK='<svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 7"/></svg>', CROSS='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

const set=Object.assign({cat:'mix',len:10,tempo:12,n:1,names:[],lvs:[],sound:true},load('set',{}));
set.lvs??=[];
const lvOf=i=>set.lvs[i]==='b'?'b':'v';
let seen=load('seen',[]), known=new Set(load('known',[])), G=null, cur=null, phase='', raf=0, timer=0;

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
const toggleSound=()=>{set.sound=!set.sound;save('set',set);paintSound();if(set.sound)ding(0)};

// ---------- start
const pool=(lv='v')=>(set.cat==='mix'?ALL:set.cat==='f'?FLAGS:PHOTOS).filter(x=>lv==='v'||KIDS.has(x.id));
const hero=['santorini','moraine','machu','towerbridge','nyhavn','taj','chefchaouen','wadirum','paro','goldengate'];
let hi=Math.random()*hero.length|0,hs=0;
const nextHero=()=>{const [a,b]=$$('#hero img'),el=hs%2?b:a,ot=hs%2?a:b;hs++;const im=new Image;im.onload=()=>{el.src=im.src;el.className='on';ot.className=''};im.src='img/'+hero[hi++%hero.length]+'.jpg'};
nextHero();setInterval(()=>{if(document.body.dataset.view==='home'&&!document.hidden)nextHero()},7000);

const paintNames=()=>{const n=set.n;$('#lenlab').textContent=n>1?'Frågor var':'Frågor';
  $('#names').innerHTML=Array.from({length:n},(_,i)=>`<div><input id="name${i}" data-i="${i}" maxlength="14" autocomplete="off" enterkeyhint="done" aria-label="Namn på spelare ${i+1}" placeholder="${n>1?'Namn '+(i+1):'Skriv ditt namn'}" value="${esc(set.names[i]||'')}"><span class="seg" role="group" aria-label="Nivå för spelare ${i+1}">${[['b','Barn'],['v','Vuxen']].map(([v,t])=>`<button id="lv${i}${v}" data-i="${i}" data-lv="${v}" aria-pressed="${lvOf(i)===v}">${t}</button>`).join('')}</span></div>`).join('');
  $('#lvnote').hidden=!Array.from({length:n},(_,i)=>lvOf(i)).includes('b')};
const paintHome=()=>{
  $$('.seg[data-k]').forEach(s=>s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(set[s.dataset.k])===b.dataset.v)));
  paintNames();
  $('[data-k=len] [data-v="0"]').textContent=set.n>1?'Max':'Alla';
  $('#stat').textContent=known.size?`${known.size} av ${ALL.length} klarade`:`${pool(set.n>1?'v':lvOf(0)).length} frågor`;
  const g=load('game',null),r=$('#resume');r.hidden=!g;if(g)r.textContent=g.each&&g.pl.length>1?`Fortsätt med ${g.pl[Math.floor(g.i/g.each)].name}, fråga ${g.i%g.each+1} av ${g.each}`:`Fortsätt på fråga ${g.i+1} av ${g.q.length}`};
const view=v=>{document.body.dataset.view=v;if(v==='home')paintHome();if(v==='end')$('#end').scrollTop=0};
$$('.seg[data-k]').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;set[k]=k==='cat'?b.dataset.v:+b.dataset.v;save('set',set);beep(520,0,.06,.06);paintHome()}));
$('#names').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const i=+b.dataset.i;set.lvs[i]=b.dataset.lv;save('set',set);beep(520,0,.06,.06);paintHome();$('#lv'+i+set.lvs[i]).focus()});
$('#names').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur()});
$('#names').addEventListener('input',e=>{set.names[e.target.dataset.i]=e.target.value;save('set',set)});

// ---------- frågor
const make=(x,lv='v')=>{
  let w;
  if(lv==='b'){                           // barn: svar som skiljer sig tydligt
    const kid=a=>a.filter(y=>KIDS.has(y.id)&&y.a!==x.a);
    w=shuffle([...new Set((x.t==='f'?kid(FLAGS).filter(y=>y.r!==x.r):kid(x.t==='l'?FLAGS:PHOTOS.filter(y=>y.t===x.t))).map(y=>y.a))]).slice(0,2);
  }else if(x.t==='f'){
    const clash={luxembourg:'netherlands',netherlands:'luxembourg'}[x.id];
    const o=shuffle(FLAGS.filter(y=>y!==x&&y.id!==clash)),near=o.filter(y=>y.r===x.r);
    w=[...near.slice(0,2),...o].slice(0,2).map(y=>y.a);
  }else w=shuffle(x.w).slice(0,2);
  return{id:x.id,o:shuffle([x.a,...w]),k:lv==='b'?1.5:1}};
const pick=(p,k)=>{                       // osedda frågor först, därefter blandas allt om
  const s=new Set(seen),fresh=shuffle(p.filter(x=>!s.has(x.id)));
  const out=fresh.slice(0,k);
  if(out.length<k){const old=p.filter(x=>s.has(x.id));seen=seen.filter(id=>!old.some(x=>x.id===id));out.push(...shuffle(old).slice(0,k-out.length))}
  return out};
const choose=(lv,k,used)=>{
  const free=pool(lv).filter(x=>!used.has(x.id)),ph=free.filter(x=>x.t!=='f'),fl=free.filter(x=>x.t==='f');
  if(set.cat!=='mix'||k>=free.length)return shuffle(pick(free,k));
  const p=Math.max(k-fl.length,Math.min(ph.length,Math.ceil(k/2)));return shuffle([...pick(ph,p),...pick(fl,k-p)])};
const start=()=>{
  const n=set.n,lv=Array.from({length:n},(_,i)=>lvOf(i)),nb=lv.filter(v=>v==='b').length;
  const max=Math.min(Math.floor(pool().length/n),nb?Math.floor(pool('b').length/nb):Infinity),each=set.len?Math.min(set.len,max):max;
  const used=new Set(),draw={};           // barnens frågor väljs först, så att ingen fråga kommer två gånger
  for(const v of['b','v']){const k=lv.filter(x=>x===v).length*each;draw[v]=k?choose(v,k,used):[];draw[v].forEach(x=>used.add(x.id))}
  G={T:set.tempo,i:0,q:Array.from({length:each*n},(_,i)=>{const v=lv[Math.floor(i/each)];return make(draw[v].pop(),v)}),log:[],each,
    pl:lv.map((v,i)=>({name:(set.names[i]||'').trim()||(n>1?'Spelare '+(i+1):''),lv:v,score:0,ok:0,streak:0,best:0,ms:0}))};
  save('game',null);go()};
const go=()=>{view('play');G.pl.length>1?standby():countdown()};
const preload=i=>{const q=G.q[i];if(q&&BY[q.id].t!=='f')new Image().src=src(BY[q.id])};

const countdown=()=>{
  phase='count';clearTimeout(timer);prep();preload(G.i+1);
  const box=$('#turn'),b=box.firstElementChild,s=box.lastElementChild;box.hidden=false;let k=3;
  s.textContent=who().name||'Gör dig redo';
  const step=()=>{if(k===0){box.hidden=true;ask();return}b.style.animation='none';b.offsetWidth;b.style.animation='';b.textContent=k--;beep(440,0,.09,.09);timer=setTimeout(step,700)};step()};
const turnOf=i=>G.each?Math.floor(i/G.each):i%G.pl.length;   // varje spelare kör hela sin omgång i följd
const who=()=>G.pl[turnOf(G.i)];
// mellan spelarna: visa vem som står på tur och vänta på Start
const standby=()=>{
  phase='ready';cur=null;clearTimeout(timer);$('#turn').hidden=true;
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
  const q=G.q[G.i],x=BY[q.id],st=$('#stage');cur={q,x,T:G.T*(q.k||1)};hud();
  $('#info').hidden=true;$('#q').textContent=ASK[x.t];$('#worth').textContent=nf(1000)+' p';
  $('#time').className='';$('#time i').style.transform='';
  $('#opts').innerHTML=q.o.map((o,i)=>`<button class="opt" id="o${i}" disabled style="opacity:1"><kbd>${i+1}</kbd><span>${esc(o)}</span>${TICK}</button>`).join('');
  const box=st.getBoundingClientRect(),ar=x.s?x.s[0]/x.s[1]:1.38,br=(box.width/box.height)||1.5;
  const vis=Math.min(ar/br,br/ar);
  st.className=x.t==='f'?'flag':vis<.62?'fit':'';
  const im=new Image;im.alt=x.t==='f'?'En flagga':'Ett fotografi av en plats';im.className='pic'+(x.id==='nepal'?' sq':'');
  ready=new Promise((ok,no)=>{im.onload=ok;im.onerror=no});im.src=src(x);
  st.replaceChildren();if(x.t!=='f'){const bg=new Image;bg.className='bg';bg.alt='';bg.src=im.src;st.append(bg)}
  im.style.opacity=0;st.append(im);cur.im=im;
};
const ask=()=>{
  const c=cur;phase='load';
  ready.then(()=>{if(cur!==c)return;c.im.style.opacity='';c.im.classList.add('in');
    $$('.opt').forEach(b=>{b.disabled=false;b.style.opacity=''});
    phase='ask';c.t0=performance.now();c.last=99;if($('#pause').open||document.hidden)hold();raf=requestAnimationFrame(tick)},
  ()=>{if(cur!==c)return;                 // bilden saknas: byt mot en flagga som inte är med
    const used=new Set(G.q.map(q=>q.id)),f=shuffle(FLAGS.filter(x=>!used.has(x.id)))[0]||shuffle(FLAGS)[0];G.q[G.i]=make(f,G.q[G.i].k>1?'b':'v');prep();ask()})};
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
  const {q,x}=cur,p=who(),ok=q.o[k]===x.a,ms=(1-l)*cur.T*1000;let pts=0,bonus=0;
  if(ok){pts=worth(l);p.streak++;p.best=Math.max(p.best,p.streak);if(p.streak>2)bonus=Math.min(500,(p.streak-2)*50);p.score+=pts+bonus;p.ok++;known.add(x.id);ding(p.streak)}
  else{p.streak=0;known.delete(x.id);thud();try{navigator.vibrate?.(120)}catch{}}
  p.ms+=ms;seen=[...seen.filter(i=>i!==x.id),x.id];save('seen',seen);save('known',[...known]);
  G.log.push({id:x.id,ok,you:k<0?null:q.o[k],pts:pts+bonus,p:turnOf(G.i)});
  $$('.opt').forEach((b,i)=>{b.disabled=true;if(q.o[i]===x.a)b.classList.add('ok');else if(i===k){b.classList.add('no');b.lastElementChild.outerHTML=CROSS}});
  const h=$('#info');h.hidden=false;h.className=ok?'':'bad';
  $('#pts').textContent=ok?'+'+nf(pts+bonus):k<0?'Tiden är ute':'Fel svar';
  $('#fact').textContent=x.t==='f'?(x.a===x.c?x.a:`${x.a}, huvudstad ${x.c}`):x.t==='l'?`${x.p}, ${x.a}`:x.p.startsWith(x.a)?x.p:`${x.a}. ${x.p}`;
  $('#by').textContent=(bonus?`Varav ${bonus} för ${p.streak} rätt i rad. `:'')+(x.by?'Foto: '+x.by:'');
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
  phase='end';view('end');const solo=G.pl.length===1,p=G.pl[0],n=G.log.length;
  const top=[...G.pl].sort((a,b)=>b.score-a.score),share=p.ok/n;
  $('#total').hidden=!solo;$('#board').hidden=solo;
  if(solo){
    const key=[set.cat,n,G.T].join('-')+(p.lv==='b'?'-barn':''),best=load('best',{}),old=best[key]||0,rec=p.score>old&&p.score>0;if(rec){best[key]=p.score;save('best',best)}
    $('#rank').textContent=(p.name?p.name+': ':'')+(rec&&old?'Nytt rekord! ':'')+(share===1?'Alla rätt. Felfritt.':share>=.8?'Världsvan.':share>=.5?'Bra rest.':'Dags att packa väskan igen.');
    const t=$('#total'),t0=performance.now();const run=()=>{if(phase!=='end')return;const k=Math.min(1,(performance.now()-t0)/900);t.textContent=nf(p.score*(1-(1-k)**3));if(k<1)requestAnimationFrame(run)};
    matchMedia('(prefers-reduced-motion:reduce)').matches?t.textContent=nf(p.score):run();
    $('#facts').innerHTML=`<span><b>${p.ok} av ${n}</b> rätt</span><span><b>${(p.ms/n/1000).toFixed(1).replace('.',',')} s</b> i snitt</span><span><b>${p.best}</b> i rad som bäst</span>${!rec&&old?`<span>Rekord <b>${nf(old)}</b></span>`:''}`;
  }else{
    $('#rank').textContent=top[0].score===top[1].score?'Oavgjort i toppen!':top[0].name+' vinner!';
    $('#board').innerHTML=top.map(q=>`<div><span>${esc(q.name)}</span><span>${nf(q.score)}</span><i style="--w:${Math.max(1,q.score/(top[0].score||1)*100)}"></i></div>`).join('');
    $('#facts').innerHTML=top.map(q=>`<span>${esc(q.name)} <b>${q.ok} rätt</b>, ${(q.ms/(G.each||n/G.pl.length)/1000).toFixed(1).replace('.',',')} s i snitt</span>`).join('')}
  $('.rev h2').textContent=solo?'Dina svar':'Alla svar';
  $('#list').innerHTML=G.log.map(r=>{const x=BY[r.id];return`<figure class="${x.t==='f'?'f':''} ${r.ok?'':'x'}"><img loading="lazy" alt="" src="${src(x)}"><figcaption>${esc(x.a)}<small>${solo?'':esc(G.pl[r.p].name)+': '}${r.ok?'+'+nf(r.pts):r.you?'svarade '+esc(r.you):'hann inte svara'}</small></figcaption></figure>`}).join('');
  [523,659,784,1047].forEach((f,i)=>beep(f,i*.11,.35,.1))};

// ---------- paus, tangenter, skärm
const pause=()=>{if(phase==='end'||$('#pause').open)return;hold();clearTimeout(timer);$('#next').classList.remove('auto');$('#pause').showModal()};
$('#pause').addEventListener('close',()=>{if(document.body.dataset.view!=='play')return;
  if(phase==='ask')release();else if(phase==='count')countdown();else if(phase==='done')auto(2500)});
const leave=()=>{cancelAnimationFrame(raf);clearTimeout(timer);
  if(phase!=='done'&&G.log.length)save('game',{...G});
  phase='';cur=null;$('#standby').hidden=true;view('home');$('#pause').close()};
$('#sbgo').onclick=()=>{if(phase!=='ready')return;$('#standby').hidden=true;countdown()};$('#sbquit').onclick=pause;
$('#quit').onclick=pause;$('#cont').onclick=()=>$('#pause').close();$('#leave').onclick=leave;
$('#start').onclick=start;$('#again').onclick=start;$('#home2').onclick=()=>{phase='';view('home')};
$('#resume').onclick=()=>{const g=load('game',null);if(!g)return paintHome();G=g;go()};
$('#opts').onclick=e=>{const b=e.target.closest('.opt');if(b)answer(+b.id[1])};
$('#next').onclick=next;$('.snd').onclick=$('.snd2').onclick=toggleSound;
$('#stage').onclick=()=>phase==='done'&&next();
addEventListener('keydown',e=>{if(document.body.dataset.view!=='play'||$('#pause').open||e.repeat)return;
  if('123'.includes(e.key)&&phase==='ask'){answer(e.key-1)}
  else if((e.key==='Enter'||e.key===' '||e.key==='ArrowRight')&&phase==='done'){e.preventDefault();next()}
  else if(e.key==='Escape'){e.preventDefault();pause()}});
document.addEventListener('visibilitychange',()=>{if(document.body.dataset.view!=='play')return;if(document.hidden)hold();else if(!$('#pause').open)release()});
const fs=$('.full'),el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;
if(!req||!(document.fullscreenEnabled||document.webkitFullscreenEnabled))fs.hidden=true;
fs.onclick=()=>{const on=document.fullscreenElement||document.webkitFullscreenElement;try{const r=on?(document.exitFullscreen||document.webkitExitFullscreen).call(document):req.call(el);r?.catch?.(()=>{})}catch{}};
$('#cred ul').innerHTML=PHOTOS.map(x=>`<li><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${esc(encodeURIComponent(x.f.replaceAll(' ','_')))}">${esc(x.t==='l'?x.p+', '+x.a:x.a)}</a><br>${esc(x.by)}, ${esc(x.li)}</li>`).join('');
$('#credbtn').onclick=()=>$('#cred').showModal();$('#credx').onclick=()=>$('#cred').close();

window.claude?.hot?.snapshot?.(()=>({}));  // spelet sparas själv efter varje svar
paintSound();view('home');

// ---------- startbild: loggan tonas fram och glider till sin plats på startsidan
const sp=$('#splash'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,t0=performance.now();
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
fonts.then(()=>setTimeout(enter,Math.max(0,(calm?900:2700)-(performance.now()-t0))));
setTimeout(enter,5000);
}
