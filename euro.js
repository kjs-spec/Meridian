// 90-talets eurodance. En rad per låt: låt|grupp|år. Stjärna = passar även barn.
const SONGS=`*What Is Love|Haddaway|1993
Life|Haddaway|1993
Rock My Heart|Haddaway|1994
Fly Away|Haddaway|1995
*Rhythm Is a Dancer|Snap!|1992
*The Power|Snap!|1990
Ooops Up|Snap!|1990
Welcome to Tomorrow|Snap!|1994
Mr. Vain|Culture Beat|1993
Got to Get It|Culture Beat|1993
Inside Out|Culture Beat|1995
*The Rhythm of the Night|Corona|1993
Baby Baby|Corona|1995
Try Me Out|Corona|1995
Be My Lover|La Bouche|1995
Sweet Dreams|La Bouche|1994
*No Limit|2 Unlimited|1993
Get Ready for This|2 Unlimited|1991
Twilight Zone|2 Unlimited|1992
Tribal Dance|2 Unlimited|1993
Let the Beat Control Your Body|2 Unlimited|1994
*Set the World on Fire|E-Type|1994
This Is the Way|E-Type|1994
Russian Lullaby|E-Type|1995
Calling Your Name|E-Type|1996
Angels Crying|E-Type|1998
*It's My Life|Dr. Alban|1992
*Sing Hallelujah|Dr. Alban|1992
Look Who's Talking|Dr. Alban|1994
*Cotton Eye Joe|Rednex|1994
Old Pop in an Oak|Rednex|1994
Wish You Were Here|Rednex|1995
*All That She Wants|Ace of Base|1992
*The Sign|Ace of Base|1993
Happy Nation|Ace of Base|1992
Beautiful Life|Ace of Base|1995
Another Night|Real McCoy|1993
Run Away|Real McCoy|1994
*Blue (Da Ba Dee)|Eiffel 65|1998
Move Your Body|Eiffel 65|1999
*Barbie Girl|Aqua|1997
*Doctor Jones|Aqua|1997
Roses Are Red|Aqua|1996
Better Off Alone|Alice Deejay|1999
*We Like to Party!|Vengaboys|1998
Up & Down|Vengaboys|1998
Drill Instructor|Captain Jack|1996
*Scatman|Scatman John|1994
Scatman's World|Scatman John|1995
Somewhere Over the Rainbow|Marusha|1994
Das Boot|U96|1991
Everybody's Free|Rozalla|1991
U Got 2 Let the Music|Cappella|1993
Move On Baby|Cappella|1994
U & Me|Cappella|1994
Please Don't Go|Double You|1992
Children|Robert Miles|1995
One and One|Robert Miles|1996
*Saturday Night|Whigfield|1993
Another Day|Whigfield|1994
Think of You|Whigfield|1995
*I Like to Move It|Reel 2 Real|1993
Go On Move|Reel 2 Real|1994
More and More|Captain Hollywood Project|1992
Only with You|Captain Hollywood Project|1993
It's a Rainy Day|Ice MC|1994
Think About the Way|Ice MC|1994
Omen III|Magic Affair|1994
Dub-I-Dub|Me & My|1995
Baby Boy|Me & My|1995
The Key, the Secret|Urban Cookie Collective|1993
Somebody Dance with Me|DJ BoBo|1992
Freedom|DJ BoBo|1995
Right in the Night|Jam & Spoon|1993
Eins, Zwei, Polizei|Mo-Do|1994
Hyper Hyper|Scooter|1994
Back in the U.K.|Scooter|1995
How Much Is the Fish?|Scooter|1998
Ecuador|Sash!|1997
Freed from Desire|Gala|1996
Come into My Life|Gala|1997
9 PM (Till I Come)|ATB|1998
Bailando|Paradisio|1996
Samba de Janeiro|Bellini|1997
The Summer Is Magic|Playahitty|1994
I Wanna Be a Hippy|Technohead|1995
Insomnia|Faithless|1995
The Promise Man|Basic Element|1993
Touch|Basic Element|1994
Trust Me|Pandora|1993
Dr. Feelgood|Cool James & Black Teacher|1994
Dum Da Dum|Melodie MC|1993
Open Sesame|Leila K|1992
*Coco Jamboo|Mr. President|1996
Up'n Away|Mr. President|1994
Close to You|Fun Factory|1994
Feel the Heat of the Night|Masterboy|1994
Get-A-Way|Maxx|1993
Slave to the Music|Twenty 4 Seven|1993
Vill ha dig|Drömhus|1998`.split('\n').map((l,i)=>{const [t,g,y]=l.replace(/^\*/,'').split('|');return{i,t,g,y:+y,k:l[0]==='*'}});

// Varje låt ger en fråga om året och en om vad låten heter
const EURO=SONGS.flatMap(s=>{
  const b={t:'e',th:'eurodance',s2:s,p:`${s.t} med ${s.g} kom ${s.y}`};
  return[{...b,id:'e_y'+s.i,a:String(s.y),big:s.t,sub:s.g,ask:'Vilket år kom låten?'},
    {...b,id:'e_g'+s.i,a:s.t,big:s.g,sub:String(s.y),ask:'Vad heter låten?',k:s.k}]});
// varannan fråga om låtens namn, varannan om året
const varannan=(a,först)=>{const y=a.filter(x=>x.t==='e'&&x.id[2]==='y'),g=a.filter(x=>x.t==='e'&&x.id[2]==='g');let n=först;
  return a.map(x=>x.t!=='e'?x:((n=!n)?(g.shift()||y.shift()):(y.shift()||g.shift())))};
const euroWrong=x=>{
  const s=x.s2,mix=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
  if(x.id[2]==='y'){const o=mix([-5,-4,-3,-2,2,3,4,5].map(d=>s.y+d).filter(y=>y>=1989&&y<=1999)),a=o[0],b=o.find(y=>Math.abs(y-a)>1);return[a,b].map(String)}
  const near=mix(SONGS.filter(o=>o.g!==s.g)),out=[],seen=new Set;
  for(const o of near){if(seen.has(o.g))continue;seen.add(o.g);out.push(o.t);if(out.length===2)break}
  return out};

// ---------- scenen: laser, blänkande skiva och ett dansande publikhav, ritat i takt
const club=(cv,seed)=>{
  const g=cv.getContext('2d'),C=['#ff2fa8','#21e6ff','#c8ff2e','#ff8a1f','#8f5bff'],c1=C[seed%5],c2=C[(seed+1+(seed>>2)%3)%5];
  const R=(()=>{let a=seed*9301+49297;return()=>(a=(a*9301+49297)%233280)/233280})();
  const folk=Array.from({length:46},(_,i)=>({x:(i+.15+R()*.7)/46,h:.75+R()*.5,ar:R()<.62?1:0,ph:R()*.5,row:i%2}));
  const draw=(beat)=>{
    const d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;
    if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
    g.setTransform(d,0,0,d,0,0);const u=Math.min(W,H),p=Math.pow(1-beat%1,2.2);
    let b=g.createLinearGradient(0,0,0,H);b.addColorStop(0,'#12022e');b.addColorStop(.55,'#3b0764');b.addColorStop(1,'#16032f');g.fillStyle=b;g.fillRect(0,0,W,H);
    b=g.createRadialGradient(W*.72,H*.4,0,W*.72,H*.4,Math.max(W,H)*.62);b.addColorStop(0,c1+(p>.5?'99':'77'));b.addColorStop(1,c1+'00');g.fillStyle=b;g.fillRect(0,0,W,H);
    // cd-skivan
    const cx=W*.76,cy=H*.4,r=u*(.4+.018*p);g.save();g.translate(cx,cy);g.rotate(beat*.22);
    const ring=(a,b)=>{g.beginPath();g.arc(0,0,a,0,Math.PI*2);g.moveTo(b,0);g.arc(0,0,b,0,Math.PI*2,true);g.fill()};
    if(g.createConicGradient){const k=g.createConicGradient(0,0,0),Q=[[0,'#8d84a8'],[.05,'#d9d3ea'],[.09,'#ff4fb4'],[.12,'#ffb13d'],[.145,'#e9ff6a'],[.17,'#46f0c8'],[.195,'#2fb4ff'],[.225,'#8a62ff'],[.27,'#cfc7e6'],[.34,'#6d6488'],[.42,'#b9b0d4'],[.5,'#8d84a8']];
      for(const o of[0,.5])for(const[q,c]of Q)k.addColorStop(Math.min(1,o+q),c);g.fillStyle=k}else g.fillStyle='#b9b0d4';
    ring(r,r*.13);g.globalAlpha=.16;g.strokeStyle='#1b0538';g.lineWidth=1;for(let i=.44;i<.98;i+=.045){g.beginPath();g.arc(0,0,r*i,0,Math.PI*2);g.stroke()}
    g.globalAlpha=.92;g.fillStyle='#2a0a52';ring(r*.36,r*.13);g.globalAlpha=.8;g.fillStyle='#e9e2ff';ring(r*.235,r*.13);
    g.globalAlpha=.8;g.strokeStyle='#fff';g.lineWidth=u*.004;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke();g.restore();
    // laser
    g.save();g.globalCompositeOperation='lighter';
    [[.08,c2],[.5,c1],[.94,c2]].forEach(([x,c],n)=>{for(let i=0;i<5;i++){const a=Math.PI/2+Math.sin(beat*.26+n*2+i*.5)*.95+(i-2)*.13,L=W+H,w=.009;
      const q=g.createLinearGradient(W*x,0,W*x+Math.cos(a)*L*.7,Math.sin(a)*L*.7);q.addColorStop(0,c+'f2');q.addColorStop(1,c+'00');g.fillStyle=q;
      g.beginPath();g.moveTo(W*x,-4);g.lineTo(W*x+Math.cos(a-w)*L,Math.sin(a-w)*L);g.lineTo(W*x+Math.cos(a+w)*L,Math.sin(a+w)*L);g.fill()}});
    g.restore();
    b=g.createLinearGradient(0,0,W,0);b.addColorStop(0,'#12022e99');b.addColorStop(.6,'#12022e55');b.addColorStop(1,'#12022e00');g.fillStyle=b;g.fillRect(0,0,W,H);
    // publiken: ljusdis bakom, två rader siluetter med händerna i luften
    b=g.createLinearGradient(0,H-u*.42,0,H);b.addColorStop(0,c2+'00');b.addColorStop(1,c2+(p>.5?'66':'44'));g.fillStyle=b;g.fillRect(0,H-u*.42,W,u*.42);
    const z=u*.082,n=Math.min(46,Math.ceil(W/z)+1);
    for(const row of[0,1]){g.fillStyle=g.strokeStyle=row?'#07010f':'#1d0540';g.lineCap=g.lineJoin='round';const k=row?1.12:.92;
      for(let i=0;i<n;i++){const f=folk[(i*7+row*3)%46],hr=z*.27*k,j=Math.abs(Math.sin((beat+f.ph*.35)*Math.PI))*z*.24,x=(i+(row?.5:0)+(f.ph-.25)*.6)*z,y=H-u*(row?.1:.165)*(.86+f.h*.16)-j;
        g.beginPath();g.ellipse(x,y,hr*.82,hr,0,0,Math.PI*2);g.fill();
        g.beginPath();g.moveTo(x-hr*2,H+9);g.lineTo(x-hr*1.9,y+hr*2.3);g.quadraticCurveTo(x-hr*1.8,y+hr*1.35,x-hr*.45,y+hr*1.15);g.lineTo(x-hr*.4,y);g.lineTo(x+hr*.4,y);g.lineTo(x+hr*.45,y+hr*1.15);g.quadraticCurveTo(x+hr*1.8,y+hr*1.35,x+hr*1.9,y+hr*2.3);g.lineTo(x+hr*2,H+9);g.fill();
        const w=Math.sin(beat*Math.PI+f.ph*7)*hr*.45;
        if(f.ar)for(const m of f.ph>.28?[f.ph>.4?1:-1]:[-1,1]){g.lineWidth=hr*.66;g.beginPath();g.moveTo(x+m*hr*1.45,y+hr*1.9);g.lineTo(x+m*hr*1.95,y+hr*.05);g.stroke();g.lineWidth=hr*.5;g.beginPath();g.moveTo(x+m*hr*1.95,y+hr*.05);g.lineTo(x+m*hr*1.25+w,y-hr*1.95);g.stroke();g.beginPath();g.arc(x+m*hr*1.2+w,y-hr*2.2,hr*.36,0,Math.PI*2);g.fill()}}}
  };return draw};

// ---------- egenkomponerat danskomp, nytt för varje fråga (inga inspelningar från låtarna)
// Fri musik från Wikimedia Commons. [spår, artist, filnamn, mapp, licens, längd i sekunder]
const MUSIK=[
 ['Disfónica','Sonatema','Sonatema - Disfónica.wav','8/8e','CC0',296],
 ['Hyper Eurobeat Snow Track','Komiku',"Komiku - CHIEN SNOWBOARD 96' Demo Edition Official Soundtrack - 07 Hyper Eurobeat Snow Track.ogg",'f/fd','CC0',69],
 ['Party','Atomic cat','Atomic cat - TranceGression 05 - Party.ogg','6/6e','CC BY-SA 3.0',205],
 ['Trance D Base Dance','Frank Nora','Frank Nora - Trance D Base Dance.ogg','b/b2','CC0',330],
 ['Dark Heart','Atomic cat','Atomic cat - TranceGression 01 - Dark Heart.ogg','1/1f','CC BY-SA 3.0',246],
 ['High Technologic Beat Explosion','Loyalty Freak Music','Loyalty Freak Music - 02 - High Technologic Beat Explosion.ogg','a/ad','CC0',221],
 ['House Music Demo','Wickethewok','House Music Demo.ogg','8/88','CC BY-SA 3.0',382]];
const mfil=m=>{const f=encodeURIComponent(m[2].replaceAll(' ','_')).replaceAll("'",'%27');return`https://upload.wikimedia.org/wikipedia/commons/transcoded/${m[3]}/${f}/${f}.mp3`};
const Beat=(()=>{let ac,bus,tm=0,at=0,step=0,t0=0,bpm=136,S=null;
  const hz=n=>440*2**((n-69)/12);
  const PR=[[0,-4,3,-2],[0,3,-2,-4],[0,-2,-4,-2],[0,5,-4,-2],[0,-4,-2,3]];
  const LE=['x..x..x.x..x..x.','x.x..x.x..x.x.x.','..x.x..x..x.x.xx','x..xx..x.x..x.x.'];
  const tone=(t,f,d,v,type,cut,det=0)=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain();o.type=type;o.frequency.value=f;o.detune.value=det;l.type='lowpass';l.frequency.setValueAtTime(cut,t);l.frequency.exponentialRampToValueAtTime(Math.max(200,cut*.35),t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(l).connect(g).connect(bus);o.start(t);o.stop(t+d+.02)};
  let nz;const noise=(t,d,v,hp)=>{if(!nz){nz=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const a=nz.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
    const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(f).connect(g).connect(bus);s.start(t);s.stop(t+d)};
  const kick=t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(165,t);o.frequency.exponentialRampToValueAtTime(46,t+.11);g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g).connect(bus);o.start(t);o.stop(t+.26)};
  const play=(s,t)=>{const q=s%16,bar=(s/16|0),root=S.key+S.pr[bar%4],maj=[3,-4,-2,5].includes(S.pr[bar%4])&&S.pr[bar%4]!==5,ch=[0,maj?4:3,7,12,maj?16:15,19];
    if(q%4===0)kick(t);if(q%4===2)noise(t,.09,.2,7500);if(q%8===4)noise(t,.15,.3,1500);if(q%2)noise(t,.025,.06,9500);
    if(q%4!==0)tone(t,hz(root-24+(q%4===3?12:0)),.13,.34,'sawtooth',900);
    if(S.le[q]==='x'){const n=root+12+ch[(q*S.m+bar*2+S.o)%6];for(const d of[-9,9])tone(t,hz(n),.17,.075,'sawtooth',5200,d)}
    if(q===0||q===6||q===12)for(const n of ch.slice(0,3))tone(t,hz(root+n),.2,.055,'square',2600)};
  const loop=()=>{const d=60/bpm/4;while(at<ac.currentTime+.18){play(step++,at);at+=d}};
  // riktig musik i ett ljudelement; kompet ovan tar över om spåret inte går att hämta
  const el=new Audio();el.preload='auto';let vakt=0,ton=0,fel=0,redo=false,nr=Math.random()*MUSIK.length|0;
  const spela=reserv=>{const m=MUSIK[nr++%MUSIK.length],från=m[5]*(.2+Math.random()*.5);let klar=false;
    const ge=()=>{if(klar)return;klar=true;clearTimeout(vakt);if(++fel>2)el.src='';el.pause();reserv()};
    el.onerror=()=>{if(el.src.startsWith('http'))ge()};
    el.onplaying=()=>{if(klar)return;klar=true;fel=0;clearTimeout(vakt);Beat.spår=m[1]+', '+m[0];Beat.nytt?.();clearInterval(ton);ton=setInterval(()=>{el.volume=Math.min(.8,el.volume+.08);if(el.volume>=.8)clearInterval(ton)},30)};
    clearInterval(ton);el.volume=0;el.src=mfil(m)+'#t='+från.toFixed(1);el.play()?.catch(()=>{});vakt=setTimeout(ge,3500)};
  return{
    spår:'',
    // mobiler släpper bara fram ljud som väckts av ett tryck
    vakna(){if(redo)return;redo=true;try{el.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';el.play()?.catch(()=>{})}catch{}},
    start(seed,ljud){this.stop();if(ljud&&fel<3&&navigator.onLine!==false){t0=performance.now();bpm=132;spela(()=>this.komp(seed,ljud))}else this.komp(seed,ljud)},
    komp(seed,ljud){this.tyst();t0=performance.now();bpm=128+seed*7%15;if(!ljud)return;try{
      ac??=new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();
      bus=ac.createGain();const c=ac.createDynamicsCompressor();bus.gain.value=.42;bus.connect(c).connect(ac.destination);
      S={key:57+seed*5%8,pr:PR[seed%5],le:LE[(seed>>1)%4],m:[1,2,5][seed%3],o:seed%4};step=0;at=ac.currentTime+.05;loop();tm=setInterval(loop,60)}catch{}},
    stop(){clearTimeout(vakt);clearInterval(ton);el.onplaying=el.onerror=null;if(!el.paused)el.pause();this.spår='';this.tyst()},
    tyst(){clearInterval(tm);tm=0;if(bus){try{bus.gain.setTargetAtTime(0,ac.currentTime,.03);const b=bus;setTimeout(()=>b.disconnect(),300)}catch{}bus=null}},
    get now(){return(performance.now()-t0)/60000*bpm}}})();
