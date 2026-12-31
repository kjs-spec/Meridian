// Mina låtar: egna ljudfiler. Allt stannar i webbläsaren på den här enheten, inget laddas upp.
const Mina=(()=>{
  const RATE=32000,LEN=16;let dbp=null,ljud=null;
  const db=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open('blixtkoll',1);r.onupgradeneeded=()=>{r.result.createObjectStore('info',{keyPath:'id'});r.result.createObjectStore('pcm')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  const tx=async(m,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction(['info','pcm'],m),r=f(t.objectStore('info'),t.objectStore('pcm'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)})};
  // ---------- namn ur filen: ID3 (mp3), m4a och flac/ogg, annars filnamnet
  const txt=(b,enc)=>{let s=new TextDecoder(enc===1?(b[0]===0xfe&&b[1]===0xff?'utf-16be':'utf-16le'):enc===2?'utf-16be':enc===3?'utf-8':'windows-1252').decode(b);return s.replace(/^\ufeff/,'').split('\0')[0].trim()};
  const id3=u=>{if(u[0]!==73||u[1]!==68||u[2]!==51)return{};const v=u[3],ss=o=>(u[o]&127)<<21|(u[o+1]&127)<<14|(u[o+2]&127)<<7|u[o+3]&127,b4=o=>(u[o]<<24|u[o+1]<<16|u[o+2]<<8|u[o+3])>>>0,end=Math.min(u.length,10+ss(6)),o={};let p=10;
    const M={TIT2:'t',TPE1:'g',TYER:'y',TDRC:'y',TDOR:'y',TT2:'t',TP1:'g',TYE:'y'},n=v===2?3:4,h=v===2?6:10;
    while(p+h<end){const k=String.fromCharCode(...u.subarray(p,p+n));if(!/^[A-Z0-9]+$/.test(k))break;const z=v===2?u[p+3]<<16|u[p+4]<<8|u[p+5]:v===4?ss(p+4):b4(p+4);if(!z||p+h+z>end)break;if(M[k]&&!o[M[k]])o[M[k]]=txt(u.subarray(p+h+1,p+h+z),u[p+h]);p+=h+z}return o};
  const m4a=u=>{const o={};if(String.fromCharCode(...u.subarray(4,8))!=='ftyp')return o;const M={nam:'t',ART:'g',day:'y'};
    for(let i=u.indexOf(0xa9);i>=0;i=u.indexOf(0xa9,i+1)){const k=M[String.fromCharCode(u[i+1],u[i+2],u[i+3])];if(!k||o[k]||String.fromCharCode(...u.subarray(i+8,i+12))!=='data')continue;const z=u[i+4]<<24|u[i+5]<<16|u[i+6]<<8|u[i+7];if(z>16&&z<2000)o[k]=new TextDecoder().decode(u.subarray(i+20,i+4+z)).trim()}return o};
  const vorb=u=>{const s=new TextDecoder().decode(u.subarray(0,65536)),f=k=>(s.match(new RegExp('(?:^|[^A-Z])'+k+'=([^\\u0000-\\u001f\\ufffd]+)','i'))||[])[1]?.trim();return/^(fLaC|OggS)/.test(s)?{t:f('TITLE'),g:f('ARTIST'),y:f('DATE')}:{}};
  const putsa=s=>s.replace(/\s*[([][^)\]]*(remaster|edit|mix|version|official|video|audio|lyrics|original|explicit|hq|hd|feat|ft\.)[^)\]]*[)\]]/gi,'').replace(/\s+-\s+[^-]*(remaster|edit|mix|version)[^-]*$/i,'').replace(/\s+/g,' ').trim();
  const namn=(u,fil)=>{const o={...id3(u),...m4a(u),...vorb(u)};const f=fil.replace(/\.[a-z0-9]{2,5}$/i,'').replace(/_/g,' ').replace(/^\s*\d{1,3}\s*[-.)]\s+|^\s*0\d\s+/,'').trim(),d=f.split(/\s+[-–—]\s+/);
    let t=o.t,g=o.g;if(!t){if(d.length>1){g||=d[0];t=d.slice(1).join(' - ')}else t=f}
    return{t:putsa(t)||f,g:putsa(g||''),y:+((o.y||'').match(/\d{4}/)||[0])[0]}};
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,'and').replace(/\([^)]*\)/g,'').replace(/[^a-z0-9]/g,'');
  // hör låten till de 100 eurodancelåtarna?
  const hitta=(t,g)=>{const a=norm(t),b=norm(g);if(!a)return-1;return SONGS.findIndex(s=>{const x=norm(s.t),y=norm(s.g);return(a===x||a.length>5&&x.length>5&&(a.startsWith(x)||x.startsWith(a)))&&(!b||b.includes(y)||y.includes(b))})};
  // ---------- klipp ut den starkaste delen, oftast refrängen
  const klipp=async buf=>{
    const oc=new(window.OfflineAudioContext||webkitOfflineAudioContext)(1,RATE,RATE),a=await new Promise((ok,no)=>{const p=oc.decodeAudioData(buf,ok,no);p?.then?.(ok,no)});
    const n=a.length,L=a.getChannelData(0),R=a.numberOfChannels>1?a.getChannelData(1):L,r=a.sampleRate,len=Math.min(n,LEN*r),sek=Math.floor(n/r);if(sek<3)throw new Error('kort');
    const e=[];for(let s=0;s<sek;s++){let v=0;for(let i=s*r;i<(s+1)*r;i+=7)v+=(L[i]+R[i])**2;e.push(Math.sqrt(v/(r/7)))}
    let best=0,top=-1;const w=Math.min(LEN,sek),från=Math.floor(sek*.12),till=Math.max(från,Math.floor(sek*.85)-w);
    for(let s=från;s<=till;s++){let v=0;for(let i=s;i<s+w;i++)v+=e[i]||0;const d=(e[s]||0)-(e[s-1]??e[s]??0);v+=Math.max(0,d)*3;if(v>top){top=v;best=s}}
    const st=Math.min(Math.floor(best*r),n-len),o=new Int16Array(len);let pk=.05;for(let i=0;i<len;i++)pk=Math.max(pk,Math.abs(L[st+i]+R[st+i])/2);
    for(let i=0;i<len;i++)o[i]=(L[st+i]+R[st+i])/2/pk*30000;return{pcm:o.buffer,rate:r}};
  return{norm,hitta,namn,
    lista:()=>tx('readonly',i=>i.getAll()),
    async lägg(fil){const buf=await fil.arrayBuffer(),n=namn(new Uint8Array(buf),fil.name),id='m_'+(norm(n.t+n.g)||norm(fil.name)||String(fil.size)),{pcm,rate}=await klipp(buf);
      const s=hitta(n.t,n.g),v={id,...n,s,rate};if(s>=0){v.t=SONGS[s].t;v.g=SONGS[s].g;v.y=SONGS[s].y}
      await tx('readwrite',(i,p)=>{i.put(v);p.put(pcm,id)});return v},
    spara:v=>tx('readwrite',i=>{i.put(v)}),bort:id=>tx('readwrite',(i,p)=>{i.delete(id);p.delete(id)}),töm:()=>tx('readwrite',(i,p)=>{i.clear();p.clear()}),
    async snutt(id,rate){const b=await tx('readonly',(i,p)=>p.get(id));if(!b)throw new Error('saknas');const s=new Int16Array(b),f=new Float32Array(s.length);for(let i=0;i<s.length;i++)f[i]=s[i]/32768;return{f,rate}}}})();
