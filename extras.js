/* =====================================================================
   ส่วนเสริมของสไลด์: ระบบหลังบ้าน Ctrl+P (รหัส 2468), คลาวด์ Vercel Blob + Local IndexedDB,
   คีย์ลัด, ป๊อปอัปเพลง/เอฟเฟกต์, และหน้าบทลงโทษ (ใช้ร่วมกับเกม 1)
   ===================================================================== */

const GROUPS=['2','3','4','5','6','7'];
const MEDIA_SLIDE_IDS=['opening','vtr'];
const ACTIONS={
  next:'สไลด์ถัดไป',
  prev:'สไลด์ก่อนหน้า',
  fullscreen:'เต็มจอ',
  settings:'เปิดระบบหลังบ้าน (Admin)',
  stop:'หยุดเพลงและเอฟเฟกต์ทั้งหมด',
  random:'สุ่มท่า (หน้าบทลงโทษ)',
  jigsawOpenAll:'เกม 2 จิกซอว์: เปิดทุกชิ้น',
  jigsawCloseAll:'เกม 2 จิกซอว์: ปิดทุกชิ้น'
};
const DEF_KEYS={
  next:'ArrowRight',
  prev:'ArrowLeft',
  fullscreen:'KeyF',
  settings:'Ctrl+KeyP',
  stop:'Shift+Slash',
  random:'KeyR',
  jigsawOpenAll:'Alt+KeyK',
  jigsawCloseAll:'Alt+KeyL'
};
const EFFECTS={'':'ไม่มี',confetti:'พลุกระดาษ',flash:'จอวาบ'};
const SAVE='gi-data-v4';
const LOCAL_PW='2468';

const DEFAULT_DATA={
  bgm:[
    {name:'เพลงเปิด',key:'Shift+KeyO',file:'https://youtu.be/vEUcQGkg4zo?si=X7hA6O6A-mI_vLLW',volume:0.8,loop:true},
    {name:'เพลงปิด',key:'Shift+KeyP',file:'https://youtu.be/OjX7v-9UQVo?si=MVhCnIlCPkBThaeN',volume:0.8,loop:true},
    {name:'เพลงยาว 3',key:'Shift+KeyK',file:'',volume:0.8,loop:true},
    {name:'เพลงยาว 4',key:'Shift+KeyL',file:'',volume:0.8,loop:true}
  ],
  sfx:[
    {name:'GET OUT',key:'Shift+KeyQ',file:'media/sounds/GET OUT.mp3',volume:1},
    {name:'Mario Jump',key:'Shift+KeyW',file:'media/sounds/Mario Jump.mp3',volume:1},
    {name:'Metal pipe',key:'Shift+KeyE',file:'media/sounds/Metal pipe.mp3',volume:1},
    {name:'Minecraft eating',key:'Shift+KeyR',file:'media/sounds/Minecraft eating.mp3',volume:1},
    {name:'Rizz sound effect',key:'Shift+KeyT',file:'media/sounds/Rizz sound effect.mp3',volume:1},
    {name:'Sad',key:'Shift+KeyY',file:'media/sounds/Sad.mp3',volume:1},
    {name:'Taco Bell Bell',key:'Shift+KeyA',file:'media/sounds/Taco Bell Bell.mp3',volume:1},
    {name:'Two Hours Later',key:'Shift+KeyS',file:'media/sounds/Two Hours Later.mp3',volume:1},
    {name:'Wow',key:'Shift+KeyD',file:'media/sounds/Wow.mp3',volume:1},
    {name:'a ram sam sam',key:'Shift+KeyF',file:'media/sounds/a ram sam sam.mp3',volume:1},
    {name:'gegagedigedagedago',key:'Shift+KeyG',file:'media/sounds/gegagedigedagedago.mp3',volume:1},
    {name:'huh!',key:'Shift+KeyH',file:'media/sounds/huh!.mp3',volume:1},
    {name:'laugh',key:'Shift+KeyZ',file:'media/sounds/laugh.mp3',volume:1},
    {name:'mewing',key:'Shift+KeyX',file:'media/sounds/mewing.mp3',volume:1},
    {name:'outro music',key:'Shift+KeyC',file:'media/sounds/outro music.mp3',volume:1},
    {name:'rizz',key:'Shift+KeyV',file:'media/sounds/rizz.mp3',volume:1},
    {name:'romantic',key:'Shift+KeyB',file:'media/sounds/romantic.mp3',volume:1},
    {name:'sleeping',key:'Shift+KeyN',file:'media/sounds/sleeping.mp3',volume:1},
    {name:'sus',key:'Shift+KeyU',file:'media/sounds/sus.mp3',volume:1},
    {name:'the prowler',key:'Shift+KeyJ',file:'media/sounds/the prowler.mp3',volume:1},
    {name:'yipee',key:'Shift+KeyM',file:'media/sounds/yipee.mp3',volume:1},
    {name:'you are my sunshine_Lebron',key:'Shift+KeyI',file:'media/sounds/you are my sunshine_Lebron.mp3',volume:1}
  ],
  songs:[
    {name:'GET OUT',file:'media/sounds/GET OUT.mp3'},
    {name:'Mario Jump',file:'media/sounds/Mario Jump.mp3'},
    {name:'Metal pipe',file:'media/sounds/Metal pipe.mp3'},
    {name:'Minecraft eating',file:'media/sounds/Minecraft eating.mp3'},
    {name:'Rizz sound effect',file:'media/sounds/Rizz sound effect.mp3'},
    {name:'Sad',file:'media/sounds/Sad.mp3'},
    {name:'Taco Bell Bell',file:'media/sounds/Taco Bell Bell.mp3'},
    {name:'Two Hours Later',file:'media/sounds/Two Hours Later.mp3'},
    {name:'Wow',file:'media/sounds/Wow.mp3'},
    {name:'a ram sam sam',file:'media/sounds/a ram sam sam.mp3'},
    {name:'gegagedigedagedago',file:'media/sounds/gegagedigedagedago.mp3'},
    {name:'huh!',file:'media/sounds/huh!.mp3'},
    {name:'laugh',file:'media/sounds/laugh.mp3'},
    {name:'mewing',file:'media/sounds/mewing.mp3'},
    {name:'outro music',file:'media/sounds/outro music.mp3'},
    {name:'rizz',file:'media/sounds/rizz.mp3'},
    {name:'romantic',file:'media/sounds/romantic.mp3'},
    {name:'sleeping',file:'media/sounds/sleeping.mp3'},
    {name:'sus',file:'media/sounds/sus.mp3'},
    {name:'the prowler',file:'media/sounds/the prowler.mp3'},
    {name:'yipee',file:'media/sounds/yipee.mp3'},
    {name:'you are my sunshine_Lebron',file:'media/sounds/you are my sunshine_Lebron.mp3'}
  ]
};

let DATA=normData(DEFAULT_DATA);
let CLOUD_MODE=false;
let ADMIN_PW='';
let ADMIN_UNLOCKED=false;

/* ---------- IndexedDB สำหรับเก็บไฟล์ในเครื่อง (ใช้เมื่อยังไม่ deploy Vercel) ---------- */
function idbOp(mode,fn){
  return new Promise((ok,no)=>{
    const r=indexedDB.open('gi-admin-blobs',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('blobs');
    r.onerror=()=>no(r.error);
    r.onsuccess=()=>{
      const t=r.result.transaction('blobs',mode);
      const q=fn(t.objectStore('blobs'));
      t.oncomplete=()=>{r.result.close();ok(q&&q.result)};
      t.onabort=t.onerror=()=>{r.result.close();no(t.error)};
    };
  });
}

async function resolveMediaUrl(p){
  if(!p)return '';
  if(p.startsWith('idb://')){
    const key=p.slice(6);
    try{
      const rec=await idbOp('readonly',o=>o.get(key));
      if(rec&&rec.blob)return URL.createObjectURL(rec.blob);
    }catch(e){}
    return '';
  }
  return filePath(p);
}

function filePath(p){
  p=String(p||'').trim().replace(/\\/g,'/');
  return /^(https?:|blob:|data:)/.test(p)?p:p.split('/').map(encodeURIComponent).join('/');
}

/* ---------- โครงสร้างข้อมูลกลาง ---------- */
function normData(d){
  d=d&&typeof d==='object'?d:{};
  const str=v=>typeof v==='string'?v:'';
  const list=v=>(Array.isArray(v)?v:typeof v==='string'?[v]:[]);
  const keys={};
  for(const k in DEF_KEYS)keys[k]=d.keys&&typeof d.keys[k]==='string'?d.keys[k]:DEF_KEYS[k];
  const slides={};
  for(const id of MEDIA_SLIDE_IDS){
    slides[id]=list(d.slides&&d.slides[id]).map(x=>{
      if(typeof x==='string')return {name:x.split('/').pop(),type:'',url:x};
      if(x&&typeof x==='object'&&x.url)return {name:str(x.name)||x.url.split('/').pop(),type:str(x.type),url:str(x.url)};
      return null;
    }).filter(Boolean);
  }
  const poses={};
  for(const g of GROUPS)poses[g]=list(d.poses&&d.poses[g]).filter(x=>typeof x==='string'&&x.trim());
  const songs=list(d.songs).map(x=>typeof x==='string'?{name:x.split('/').pop(),file:x}:x)
    .filter(x=>x&&typeof x.file==='string'&&x.file.trim())
    .map(x=>({name:str(x.name)||x.file.split('/').pop(),file:x.file.trim()}));
  const images=list(d.images).map(x=>typeof x==='string'?{name:x.split('/').pop(),file:x}:x)
    .filter(x=>x&&typeof x.file==='string'&&x.file.trim())
    .map(x=>({name:str(x.name)||x.file.split('/').pop(),file:x.file.trim()}));
  const defBgmKeys=['Shift+KeyO','Shift+KeyP','Shift+KeyK','Shift+KeyL'];
  const defBgm=[0,1,2,3].map(i=>({name:`เพลงยาว ${i+1}`,key:defBgmKeys[i],file:'',volume:0.8,loop:true}));
  const rawBgm=list(d.bgm);
  const bgm=defBgm.map((def,i)=>{
    const b=rawBgm[i]&&typeof rawBgm[i]==='object'?rawBgm[i]:{};
    return {
      name:str(b.name)||def.name,
      key:typeof b.key==='string'?b.key:def.key,
      file:str(b.file),
      volume:b.volume>=0&&b.volume<=1?+b.volume:def.volume,
      loop:b.loop!==undefined?!!b.loop:def.loop
    };
  });
  const sfx=list(d.sfx).filter(s=>s&&typeof s==='object').map((s,i)=>({
    name:str(s.name)||`เอฟเฟกต์ ${i+1}`,
    key:str(s.key),
    file:str(s.file),
    volume:s.volume>=0&&s.volume<=1?+s.volume:1
  }));
  const popups=list(d.popups).filter(p=>p&&typeof p==='object').map(p=>({
    name:str(p.name),
    key:str(p.key),
    sound:str(p.sound),
    image:str(p.image),
    effect:p.effect in EFFECTS?p.effect:'',
    volume:p.volume>=0&&p.volume<=1?+p.volume:1,
    seconds:p.seconds>=0?+p.seconds:4,
    loop:!!p.loop
  }));
  const out={keys,slides,jigsawPhoto:str(d.jigsawPhoto),bgm,sfx,popups,songs,images,poses};
  if(typeof DEFAULT_DATA!=='undefined'&&!out.sfx.length&&out.bgm.every(b=>!b.file)){
    out.bgm=JSON.parse(JSON.stringify(DEFAULT_DATA.bgm));
    out.sfx=JSON.parse(JSON.stringify(DEFAULT_DATA.sfx));
    if(!out.songs.length)out.songs=JSON.parse(JSON.stringify(DEFAULT_DATA.songs));
  }
  return out;
}

async function loadData(){
  // 1) ลองโหลดจาก Vercel Blob API ก่อน
  try{
    const r=await fetch('/api/config',{cache:'no-store'});
    if(r.ok){
      const j=await r.json();
      if(j&&j.cloud){
        CLOUD_MODE=true;
        if(j.data){
          DATA=normData(j.data);
          tellKeys();
          return;
        }
      }
    }
  }catch(e){}

  // 2) โหลดจาก localStorage (กรณีเครื่องนี้) หรือ data.json
  let saved=null, fileJson=null;
  try{saved=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}
  try{
    const r=await fetch('data.json',{cache:'no-store'});
    if(r.ok)fileJson=await r.json();
  }catch(e){}

  if(!CLOUD_MODE&&saved){
    DATA=normData(saved);
  }else if(fileJson){
    DATA=normData(fileJson);
  }else{
    DATA=normData(DEFAULT_DATA);
  }
  tellKeys();
}

async function persistData(){
  try{localStorage.setItem(SAVE,JSON.stringify(DATA))}catch(e){}
  if(CLOUD_MODE){
    const r=await fetch('/api/config',{
      method:'POST',
      headers:{'Content-Type':'application/json','x-admin-password':ADMIN_PW},
      body:JSON.stringify(DATA)
    });
    if(!r.ok){
      const j=await r.json().catch(()=>({}));
      throw new Error(j.error||'บันทึกขึ้นคลาวด์ไม่สำเร็จ');
    }
  }
}

async function uploadAsset(file,folder){
  if(CLOUD_MODE){
    if(file.size>4.4*1024*1024){
      throw new Error('ไฟล์ใหญ่กว่า 4.4 MB บน Vercel กรุณาย่อขนาดไฟล์ หรือวางลิงก์ URL / ใส่ในโฟลเดอร์ repo แทน');
    }
    const qs=`folder=${encodeURIComponent(folder)}&filename=${encodeURIComponent(file.name)}`;
    const r=await fetch('/api/upload?'+qs,{
      method:'POST',
      headers:{'Content-Type':file.type||'application/octet-stream','x-admin-password':ADMIN_PW},
      body:file
    });
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.url)throw new Error(j.error||'อัปโหลดไฟล์ไม่สำเร็จ');
    return {url:j.url,name:file.name,type:file.type||''};
  }
  // Local fallback: เก็บใน IndexedDB ของเครื่องนี้
  const key=`${folder}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  await idbOp('readwrite',o=>o.put({blob:file,name:file.name,type:file.type||''},key));
  return {url:'idb://'+key,name:file.name,type:file.type||''};
}

async function deleteAssetIfNeeded(url){
  if(!url)return;
  if(url.startsWith('idb://')){
    try{await idbOp('readwrite',o=>o.delete(url.slice(6)))}catch(e){}
  }else if(CLOUD_MODE&&/blob\.vercel-storage\.com/.test(url)){
    try{await fetch('/api/upload?url='+encodeURIComponent(url),{method:'DELETE',headers:{'x-admin-password':ADMIN_PW}})}catch(e){}
  }
}

/* ---------- คีย์ลัด ---------- */
function comboOf(e){
  const c=e.code||e.key;
  return (e.ctrlKey||e.metaKey?'Ctrl+':'')+(e.altKey?'Alt+':'')+(e.shiftKey?'Shift+':'')+c;
}
function comboLabel(k){
  if(!k)return 'ยังไม่ตั้ง';
  const parts=k.split('+');
  const hasShift=parts.includes('Shift');
  return parts.map(x=>({ArrowRight:'→',ArrowLeft:'←',ArrowUp:'↑',ArrowDown:'↓',Space:'Space',Slash:hasShift?'?':'/'}[x]||x.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Num '))).join(' + ');
}
function tellKeys(){
  const K=DATA.keys;
  const deckKeys=[
    K.next,K.prev,'PageDown','PageUp',K.fullscreen,K.settings,'Ctrl+KeyP',K.stop,
    K.jigsawOpenAll,K.jigsawCloseAll,
    ...DATA.bgm.map(b=>b.key),
    ...DATA.sfx.map(s=>s.key),
    ...DATA.popups.map(p=>p.key)
  ].filter(Boolean);
  if(typeof S!=='undefined'){
    for(const s of S)if(s.frame&&s.frame.contentWindow)s.frame.contentWindow.postMessage({deckKeys},'*');
  }
}

function sendJigsawCmd(cmd){
  const g2=typeof S!=='undefined'?S.find(x=>x.c.id==='game2'):null;
  if(g2&&g2.frame&&g2.frame.contentWindow){
    g2.frame.contentWindow.postMessage({deckJigsawCmd:cmd},'*');
  }
}

function deckKey(k,repeat){
  const K=DATA.keys,s=S[cur];
  if(!k||setDlg.open||pwDlg.open)return false;
  if(k===K.settings||k==='Ctrl+KeyP'){if(!repeat)requestAdmin();return true}
  if(k===K.next||k==='PageDown'){next();return true}
  if(k===K.prev||k==='PageUp'){prev();return true}
  if(isPunishOpen()&&k===K.random){if(!repeat)drawPose();return true}
  if(k===K.jigsawOpenAll){if(!repeat)sendJigsawCmd('openAll');return true}
  if(k===K.jigsawCloseAll){if(!repeat)sendJigsawCmd('closeAll');return true}
  const x=s&&!s.c.game?s.steps[s.at]:null;
  if(k==='Space'&&x&&x.video){if(!repeat){if(x.el.paused)x.el.play().catch(()=>{});else x.el.pause()}return true}
  const todo=k===K.fullscreen?()=>fs(!document.fullscreenElement):k===K.stop?stopAll:null;
  if(todo){if(!repeat)todo();return true}
  const b=DATA.bgm.find(b=>b.key===k);
  if(b){if(!repeat)playBgm(b);return true}
  const fx=DATA.sfx.find(fx=>fx.key===k);
  if(fx){if(!repeat)playSfx(fx);return true}
  const p=DATA.popups.find(p=>p.key===k);
  if(p){if(!repeat)playPopup(p);return true}
  return false;
}

/* ---------- ป๊อปอัป เพลงและเอฟเฟกต์ ---------- */
const popBox=document.createElement('div');popBox.id='pop';document.body.append(popBox);
const live=new Map();
const isVid=f=>/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(f);

async function playPopup(p){
  if(live.has(p)){stopPopup(p);return}
  const x={parts:0,urls:[]};live.set(p,x);
  const done=()=>{if(--x.parts<=0&&live.get(p)===x)stopPopup(p)};
  const hide=()=>{if(x.el){x.el.remove();x.el=null;clearTimeout(x.t);done()}};
  if(p.sound){
    const u=await resolveMediaUrl(p.sound);
    if(u){
      if(u.startsWith('blob:'))x.urls.push(u);
      x.parts++;const a=x.audio=new Audio(u);a.volume=p.volume;a.loop=p.loop;
      let over=false;const end=()=>{if(over||x.stopped)return;over=true;if(!p.seconds)hide();done()};
      const bad=()=>{if(!over&&!x.stopped)toast('เล่นเสียงไม่ได้: '+p.sound);end()};
      a.addEventListener('ended',end);a.addEventListener('error',bad);a.play().catch(bad);
    }
  }
  if(p.image){
    const u=await resolveMediaUrl(p.image);
    if(u){
      if(u.startsWith('blob:'))x.urls.push(u);
      x.parts++;const el=x.el=document.createElement(isVid(p.image)?'video':'img');el.src=u;
      if(el.tagName==='VIDEO'){el.playsInline=true;el.volume=p.volume;el.loop=p.loop;el.play().catch(()=>{});if(!p.seconds&&!p.loop)el.addEventListener('ended',hide)}
      el.addEventListener('error',()=>{if(!x.stopped)toast('เปิดรูปไม่ได้: '+p.image);hide()});
      popBox.append(el);
      if(p.seconds)x.t=setTimeout(hide,p.seconds*1000);
    }
  }
  if(p.effect==='confetti')popConfetti();
  if(p.effect==='flash'){const f=document.createElement('i');f.className='flash';popBox.append(f);setTimeout(()=>f.remove(),700)}
  if(!x.parts)live.delete(p);
}
function stopPopup(p){
  const x=live.get(p);if(!x)return;
  x.stopped=true;live.delete(p);clearTimeout(x.t);
  if(x.audio)x.audio.pause();
  if(x.el)x.el.remove();
  if(x.urls)x.urls.forEach(URL.revokeObjectURL);
}
/* ---------- เพลงยาว 4 เพลง (BGM รองรับทั้ง MP3 และ YouTube) และซาวด์บอร์ด (SFX ไม่มีป๊อปอัป) ---------- */
let activeBgm=null;
const activeSfx=new Set();
let ytApiPromise=null, ytPlayer=null, ytHostEl=null, ytReady=false, ytPending=null;

function extractYtId(url){
  const m=String(url||'').trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return m?m[1]:'';
}
function ensureYtPlayer(){
  if(ytPlayer&&ytReady)return Promise.resolve(ytPlayer);
  if(ytApiPromise)return ytApiPromise;
  ytApiPromise=new Promise((resolve,reject)=>{
    if(!ytHostEl){
      ytHostEl=document.createElement('div');
      ytHostEl.style.cssText='position:fixed;left:-9999px;top:-9999px;width:2px;height:2px;opacity:0;pointer-events:none';
      const inner=document.createElement('div');inner.id='ytBgmFrame';
      ytHostEl.append(inner);document.body.append(ytHostEl);
    }
    const mount=()=>{
      ytPlayer=new YT.Player('ytBgmFrame',{
        height:'2',width:'2',
        playerVars:{autoplay:1,controls:0,rel:0,playsinline:1},
        events:{
          onReady:()=>{ytReady=true;resolve(ytPlayer)},
          onStateChange:ev=>{
            if(ev.data===0&&activeBgm&&activeBgm.yt&&activeBgm.item.loop){
              try{ytPlayer.seekTo(0);ytPlayer.playVideo()}catch(ex){}
            }
          },
          onError:()=>{if(activeBgm&&activeBgm.yt){toast('เล่นเพลง YouTube ไม่ได้');stopBgm()}}
        }
      });
    };
    if(window.YT&&window.YT.Player){mount();return}
    const prev=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=()=>{if(prev)prev();mount()};
    const s=document.createElement('script');
    s.src='https://www.youtube.com/iframe_api';
    s.onerror=()=>{ytApiPromise=null;reject(new Error('โหลด YouTube Player ไม่ได้'))};
    document.head.append(s);
  });
  return ytApiPromise;
}

async function playBgm(b){
  if(activeBgm&&activeBgm.item===b){stopBgm();toast('หยุดเพลง: '+(b.name||'เพลงยาว'));return}
  stopBgm();
  if(!b.file){toast('ยังไม่ได้ใส่ไฟล์เสียงสำหรับ '+(b.name||'เพลงยาว'));return}
  const yid=extractYtId(b.file);
  if(yid){
    const entry={item:b,yt:true,yid};
    activeBgm=entry;
    toast('กำลังเปิดเพลง: '+(b.name||'เพลงยาว'));
    try{
      const p=await ensureYtPlayer();
      if(activeBgm!==entry)return;
      p.setVolume(Math.round((b.volume>=0&&b.volume<=1?b.volume:0.8)*100));
      p.loadVideoById(yid);
      p.playVideo();
    }catch(ex){
      if(activeBgm===entry)stopBgm();
      toast('เล่นเพลง YouTube ไม่ได้ ตรวจอินเทอร์เน็ต');
    }
    return;
  }
  const u=await resolveMediaUrl(b.file);
  if(!u){toast('เปิดเพลงไม่ได้: '+b.file);return}
  const a=new Audio(u);
  a.volume=b.volume;
  a.loop=!!b.loop;
  const entry={item:b,audio:a,blobUrl:u.startsWith('blob:')?u:''};
  activeBgm=entry;
  const cleanup=()=>{if(activeBgm===entry)stopBgm()};
  a.addEventListener('ended',()=>{if(!a.loop)cleanup()});
  a.addEventListener('error',()=>{toast('เล่นเพลงไม่ได้: '+(b.name||b.file));cleanup()});
  a.play().catch(()=>{toast('เล่นเพลงไม่ได้: '+(b.name||b.file));cleanup()});
}
function stopBgm(){
  if(!activeBgm)return;
  const e=activeBgm;activeBgm=null;
  if(e.yt&&ytPlayer&&ytReady){try{ytPlayer.stopVideo()}catch(ex){}}
  if(e.audio){try{e.audio.pause()}catch(ex){}}
  if(e.blobUrl)URL.revokeObjectURL(e.blobUrl);
}

async function playSfx(s){
  if(!s.file){toast('ยังไม่ได้ใส่ไฟล์เสียงสำหรับ '+(s.name||'เอฟเฟกต์'));return}
  const u=await resolveMediaUrl(s.file);
  if(!u){toast('เปิดเสียงไม่ได้: '+s.file);return}
  const a=new Audio(u);
  a.volume=s.volume;
  const entry={audio:a,blobUrl:u.startsWith('blob:')?u:''};
  activeSfx.add(entry);
  const done=()=>{
    if(!activeSfx.has(entry))return;
    activeSfx.delete(entry);
    try{a.pause()}catch(ex){}
    if(entry.blobUrl)URL.revokeObjectURL(entry.blobUrl);
  };
  a.addEventListener('ended',done);
  a.addEventListener('error',()=>{toast('เล่นเสียงไม่ได้: '+(s.name||s.file));done()});
  a.play().catch(()=>{toast('เล่นเสียงไม่ได้: '+(s.name||s.file));done()});
}
function stopAllSfx(){
  for(const e of [...activeSfx]){
    activeSfx.delete(e);
    try{e.audio.pause()}catch(ex){}
    if(e.blobUrl)URL.revokeObjectURL(e.blobUrl);
  }
}

/* ---------- เสียงเปิดตัวหน้ากติกาเกม 1 และเกม 2 (ดังเต็ม 3 วิ แล้วค่อยๆ เฟดลง) ---------- */
let introAudio=null, introTimer=null, introRaf=null;
function stopGameIntro(){
  if(introTimer){clearTimeout(introTimer);introTimer=null}
  if(introRaf){cancelAnimationFrame(introRaf);introRaf=null}
  if(introAudio){try{introAudio.pause();introAudio.currentTime=0}catch(e){}introAudio=null}
}
function playGameIntro(){
  stopGameIntro();
  const a=new Audio(filePath('media/sounds/game-intro.mp3'));
  a.volume=1;
  introAudio=a;
  const startFade=()=>{
    if(introAudio!==a)return;
    const fadeMs=5000;
    const t0=performance.now();
    const step=now=>{
      if(introAudio!==a)return;
      const p=Math.min(1,(now-t0)/fadeMs);
      a.volume=Math.max(0,1-p);
      if(p<1)introRaf=requestAnimationFrame(step);
      else stopGameIntro();
    };
    introRaf=requestAnimationFrame(step);
  };
  a.addEventListener('ended',()=>{if(introAudio===a)stopGameIntro()});
  a.play().then(()=>{
    if(introAudio!==a)return;
    introTimer=setTimeout(startFade,3000);
  }).catch(()=>{});
}

function stopAll(){
  [...live.keys()].forEach(stopPopup);
  popBox.replaceChildren();
  stopGameIntro();
  stopBgm();
  stopAllSfx();
}
function popConfetti(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=document.createElement('canvas');popBox.append(c);const W=c.width=innerWidth,H=c.height=innerHeight,g=c.getContext('2d');
  const ps=Array.from({length:140},()=>({x:W*Math.random(),y:-H*Math.random()*.5,v:H*(.35+Math.random()*.4),d:(Math.random()-.5)*120,a:Math.random()*6,s:8+Math.random()*10,c:['#1450c8','#ffffff','#8fbcff','#ffd23f'][Math.random()*4|0]}));
  const t0=performance.now();
  (function run(now){
    const t=(now-t0)/1000;if(t>4||!c.isConnected){c.remove();return}
    g.clearRect(0,0,W,H);
    for(const p of ps){g.save();g.translate(p.x+p.d*t,p.y+p.v*t);g.rotate(p.a+t*3);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}
    requestAnimationFrame(run);
  })(t0);
}

/* ---------- หน้าบทลงโทษ Overlay (ใช้ระบบเดิม เชื่อมกับเกม 1) ---------- */
const pun={el:null,group:'2',bags:{},last:{},blobUrl:'',open:false};
function initPunishOverlay(){
  const el=document.createElement('section');
  el.id='punishOverlay';
  el.setAttribute('aria-label','บทลงโทษ');
  el.innerHTML=`
    <div class="pun-top">
      <span class="pun-badge" id="punCycle">บทลงโทษ</span>
      <div class="pun-winners" id="punWinners"></div>
    </div>
    <div class="stage">
      <div class="pose"><img alt="ตัวอย่างท่า" hidden><div class="hint"><h1>บทลงโทษ</h1><p></p></div></div>
    </div>
    <div class="ctl">
      <div class="groups" role="group" aria-label="จำนวนคน">${GROUPS.map(g=>`<button type="button" data-g="${g}">${g} คน</button>`).join('')}</div>
      <button type="button" class="main" data-do="random">สุ่มท่า (R)</button>
      <button type="button" class="go-next" data-do="next">ไปต่อ →</button>
    </div>`;
  document.body.append(el);
  pun.el=el;
  pun.q=x=>el.querySelector(x);
  pun.q('.ctl').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.g){pun.group=b.dataset.g;punUI()}
    else if(b.dataset.do==='random')drawPose();
    else if(b.dataset.do==='next')closePunishOverlay(true);
  });
  pun.q('.pose img').addEventListener('error',()=>{if(pun.q('.pose img').hasAttribute('src'))poseHint('เปิดรูปไม่ได้')});
  poseHint('เลือกจำนวนคน แล้วกดสุ่มท่า (หรือกดปุ่ม R)');
  punUI();
}
function isPunishOpen(){return !!(pun.el&&pun.open)}
function openPunishOverlay(info){
  if(!pun.el)return;
  pun.open=true;
  pun.el.classList.add('open');
  const cyc=info.cycle?`บทลงโทษ รอบที่ ${info.cycle} / ${info.totalCycles||3}`:'บทลงโทษ';
  pun.q('#punCycle').textContent=cyc;
  const wBox=pun.q('#punWinners');
  if(Array.isArray(info.recent)&&info.recent.length){
    wBox.innerHTML=info.recent.map(r=>`<span>${escHtml(r.q)}: <b>${escHtml(r.names.join(', '))}</b></span>`).join('');
  }else{
    wBox.innerHTML='';
  }
  pun.q('[data-do=next]').textContent=info.isLast?'ดูสรุปผลเกม 1 →':'กลับไปรอบต่อไป →';
  poseHint('เลือกจำนวนคน แล้วกดสุ่มท่า (หรือกดปุ่ม R)');
  punUI();
  window.focus();
}
function closePunishOverlay(advance){
  if(!pun.el||!pun.open)return;
  pun.open=false;
  pun.el.classList.remove('open');
  const g1=S.find(x=>x.c.id==='game1');
  if(g1&&g1.frame&&g1.frame.contentWindow){
    g1.frame.contentWindow.postMessage({deckPunishDone:true,advance:!!advance},'*');
  }
  focusSlide();
}
function poseHint(t){pun.q('.pose img').hidden=true;pun.q('.hint').hidden=false;pun.q('.hint p').textContent=t}
async function drawPose(){
  const g=pun.group, all=DATA.poses[g]||[];
  if(!all.length){poseHint(`ยังไม่มีรูปท่า ${g} คน — กด Ctrl+P เพื่อเพิ่มรูปบทลงโทษ`);return}
  let bag=(pun.bags[g]||[]).filter(f=>all.includes(f));
  if(!bag.length)bag=all.length>1?all.filter(f=>f!==pun.last[g]):[...all];
  const f=bag.splice(Math.random()*bag.length|0,1)[0];
  pun.bags[g]=bag;pun.last[g]=f;
  if(pun.blobUrl){URL.revokeObjectURL(pun.blobUrl);pun.blobUrl=''}
  const u=await resolveMediaUrl(f);
  if(u&&u.startsWith('blob:'))pun.blobUrl=u;
  const i=pun.q('.pose img');i.src=u;i.hidden=false;pun.q('.hint').hidden=true;
  i.style.animation='none';void i.offsetWidth;i.style.animation='';
}
function punUI(){if(!pun.el)return;pun.el.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===pun.group))}
function escHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* ---------- กล่องรหัสผ่าน Admin (2468 ไม่ล็อกเมื่อผิด) ---------- */
const pwDlg=document.createElement('dialog');pwDlg.id='pwDialog';document.body.append(pwDlg);
function requestAdmin(){
  if(ADMIN_UNLOCKED){openSettings();return}
  pwDlg.innerHTML=`
    <form method="dialog" id="pwForm" autocomplete="off">
      <h2>เข้าสู่ระบบหลังบ้าน</h2>
      <p>ใส่รหัสผ่าน Admin เพื่อจัดการสไลด์ รูปภาพ และเสียง</p>
      <input type="password" id="pwInput" inputmode="numeric" placeholder="••••" autofocus>
      <div class="pw-err" id="pwErr"></div>
      <div class="pw-acts">
        <button type="submit" class="main" id="pwOk">เข้าสู่ระบบ</button>
        <button type="button" id="pwCancel">ยกเลิก</button>
      </div>
    </form>`;
  const inp=pwDlg.querySelector('#pwInput'), err=pwDlg.querySelector('#pwErr'), okBtn=pwDlg.querySelector('#pwOk');
  pwDlg.querySelector('#pwCancel').addEventListener('click',()=>{pwDlg.close();focusSlide()});
  pwDlg.querySelector('#pwForm').addEventListener('submit',async e=>{
    e.preventDefault();
    const pw=inp.value.trim();
    err.textContent='';
    okBtn.disabled=true;
    let valid=false;
    if(CLOUD_MODE){
      try{
        const r=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pw})});
        valid=r.ok;
      }catch(ex){valid=(pw===LOCAL_PW)}
    }else{
      valid=(pw===LOCAL_PW);
    }
    okBtn.disabled=false;
    if(valid){
      ADMIN_PW=pw;ADMIN_UNLOCKED=true;
      pwDlg.close();openSettings();
    }else{
      err.textContent='รหัสผ่านไม่ถูกต้อง ลองพิมพ์ใหม่ได้เลย';
      inp.select();inp.focus();
    }
  });
  if(!pwDlg.open)pwDlg.showModal();
  setTimeout(()=>inp.focus(),20);
}

/* ---------- หน้าตั้งค่า / ระบบหลังบ้านแบบแท็บ (Ctrl+P) ---------- */
const setDlg=document.createElement('dialog');setDlg.id='settings';document.body.append(setDlg);
let draft=null, waitKey=null, admTab='slides', poseTab='2', admPreviewUrls=[];

function mk(tag,props,...kids){const e=document.createElement(tag);Object.assign(e,props||{});e.append(...kids);return e}
function clearAdmPreviews(){admPreviewUrls.forEach(URL.revokeObjectURL);admPreviewUrls=[]}
function openSettings(){
  draft=JSON.parse(JSON.stringify(DATA));
  waitKey=null;
  drawSettings();
  if(!setDlg.open)setDlg.showModal();
}
setDlg.addEventListener('close',()=>{
  waitKey=null;clearAdmPreviews();
  document.body.append(popBox);
  focusSlide();
});

function keyBtn(get,set){
  const b=mk('button',{type:'button',className:'key',textContent:comboLabel(get())});
  b.addEventListener('click',()=>{
    if(waitKey)waitKey.cancel();
    b.textContent='กดปุ่มที่ต้องการ...';b.classList.add('wait');
    waitKey={cancel(){b.textContent=comboLabel(get());b.classList.remove('wait')},set};
  });
  return b;
}
window.addEventListener('keydown',e=>{
  if(!setDlg.open||!waitKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(/^(Control|Shift|Alt|Meta)/.test(e.key))return;
  const w=waitKey;waitKey=null;
  if(e.key==='Escape'){w.cancel();return}
  w.set(e.key==='Backspace'||e.key==='Delete'?'':comboOf(e));
  drawSettings();
},true);

function keyProblem(d){
  const seen={PageDown:ACTIONS.next,PageUp:ACTIONS.prev};
  const all=[
    ...Object.keys(ACTIONS).map(a=>[d.keys[a],ACTIONS[a]]),
    ...d.bgm.map((b,i)=>[b.key,b.name||`เพลงยาว ${i+1}`]),
    ...d.sfx.map((s,i)=>[s.key,s.name||`เอฟเฟกต์ ${i+1}`]),
    ...d.popups.map((p,i)=>[p.key,p.name||'ป๊อปอัป '+(i+1)])
  ];
  for(const [k,n] of all){
    if(!k)continue;
    if(seen[k])return `ปุ่ม ${comboLabel(k)} ซ้ำกัน: ${seen[k]} กับ ${n}`;
    seen[k]=n;
  }
  return '';
}
function keyWarn(d){
  const jig={KeyA:1,KeyR:1,KeyZ:1,KeyK:1,Space:1,Enter:1};
  const hit=[...d.bgm.map(b=>b.key),...d.sfx.map(s=>s.key),...d.popups.map(p=>p.key)].filter(k=>jig[k]);
  return hit.length?`ปุ่ม ${hit.map(comboLabel).join(', ')} ใช้ในเกมจิกซอว์อยู่ ถ้าใช้เป็นคีย์เสียง ปุ่มนั้นในเกมจะไม่ทำงาน`:'';
}

function setImgAsync(imgEl,rawUrl){
  resolveMediaUrl(rawUrl).then(u=>{
    if(!u)return;
    if(u.startsWith('blob:'))admPreviewUrls.push(u);
    imgEl.src=u;
  });
}

function drawSettings(){
  clearAdmPreviews();
  const d=draft;
  const bodyEl=setDlg.querySelector('.adm-body');
  const prevScroll=bodyEl?bodyEl.scrollTop:0;

  const head=mk('div',{className:'adm-head'},
    mk('h2',{},'ระบบหลังบ้าน (Admin)',
      mk('span',{className:'adm-mode'+(CLOUD_MODE?' cloud':''),textContent:CLOUD_MODE?'Cloud · Vercel Blob (ออนไลน์ทุกคนเห็นตรงกัน)':'Local · บันทึกในเครื่องนี้ (ยังไม่เชื่อม Vercel Blob)'})
    ),
    mk('button',{type:'button',textContent:'ปิด',onclick(){stopAll();setDlg.close()}})
  );

  const TABS=[
    ['slides','1. สไลด์ & วิดีโอ'],
    ['poses','2. บทลงโทษ (2–7 คน)'],
    ['jigsaw','3. รูปเกม 2 จิกซอว์'],
    ['popups','4. ซาวด์บอร์ด เพลง & ป๊อปอัป'],
    ['keys','5. คีย์ลัด & สำรองข้อมูล']
  ];
  const tabs=mk('div',{className:'adm-tabs'},
    ...TABS.map(([id,label])=>mk('button',{type:'button',className:admTab===id?'on':'',textContent:label,onclick(){admTab=id;drawSettings()}}))
  );

  const body=mk('div',{className:'adm-body'});
  const msg=mk('p',{className:'msg',textContent:keyProblem(d)||keyWarn(d)});

  if(admTab==='slides'){
    body.append(mk('p',{className:'note',textContent:'อัปโหลดรูปภาพ / PDF / วิดีโอ หรือวางลิงก์ URL ได้โดยตรงในแต่ละสไลด์ (กดลูกศรขวา → เพื่อเดินหน้าตามลำดับนี้)'}));
    for(const s of S){
      if(s.c.game)continue;
      const items=d.slides[s.c.id]||[];
      const card=mk('div',{className:'adm-card'});
      card.append(mk('div',{className:'adm-card-head'},
        mk('div',{},mk('h3',{textContent:`${s.idx+1}. ${s.c.title}`}),mk('div',{className:'sub',textContent:s.c.desc||''})),
        mk('span',{className:'sub',textContent:items.length?`${items.length} ไฟล์`:'ยังว่างอยู่'})
      ));
      if(items.length){
        const listEl=mk('div',{className:'adm-list'});
        items.forEach((it,idx)=>{
          const k=kindOf(it.type||'',it.name||'')||kindOf('',it.url||'');
          let thumb;
          if(k==='image'){thumb=mk('img',{className:'thumb',alt:''});setImgAsync(thumb,it.url)}
          else{thumb=mk('div',{className:'ico',textContent:k==='pdf'?'PDF':k==='video'?'VID':'FILE'})}
          listEl.append(mk('div',{className:'adm-item'},
            thumb,
            mk('div',{className:'meta'},mk('b',{textContent:it.name||it.url}),mk('small',{textContent:it.url})),
            mk('div',{className:'acts'},
              mk('button',{type:'button',textContent:'↑',disabled:idx===0,onclick(){[items[idx-1],items[idx]]=[items[idx],items[idx-1]];drawSettings()}}),
              mk('button',{type:'button',textContent:'↓',disabled:idx===items.length-1,onclick(){[items[idx+1],items[idx]]=[items[idx],items[idx+1]];drawSettings()}}),
              mk('button',{type:'button',className:'danger',textContent:'ลบ',onclick(){deleteAssetIfNeeded(it.url);items.splice(idx,1);drawSettings()}})
            )
          ));
        });
        card.append(listEl);
      }
      const acceptAttr=s.c.accept==='video'?'video/*':'image/*,video/*,application/pdf,.pdf';
      const fi=mk('input',{type:'file',accept:acceptAttr,multiple:s.c.accept!=='video',hidden:true});
      fi.addEventListener('change',async()=>{
        const files=[...fi.files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
        if(!files.length)return;
        try{
          toast('กำลังอัปโหลด...');
          for(const f of files){
            const up=await uploadAsset(f,'slides/'+s.c.id);
            if(s.c.accept==='video')d.slides[s.c.id]=[up];
            else d.slides[s.c.id].push(up);
          }
          toast('อัปโหลดเรียบร้อย กดบันทึกเพื่อใช้งาน');
          drawSettings();
        }catch(ex){toast(ex.message||'อัปโหลดไม่สำเร็จ')}
      });
      const urlInp=mk('input',{type:'text',placeholder:s.c.fallbackFile?`วางลิงก์ URL หรือ ${s.c.fallbackFile}`:'วางลิงก์ URL รูป/PDF/วิดีโอ หรือ path ใน repo'});
      const addUrlBtn=mk('button',{type:'button',textContent:'เพิ่มลิงก์',onclick(){
        const u=urlInp.value.trim();if(!u)return;
        const item={name:u.split('/').pop().split('?')[0]||u,type:'',url:u};
        if(s.c.accept==='video')d.slides[s.c.id]=[item];
        else d.slides[s.c.id].push(item);
        drawSettings();
      }});
      card.append(mk('div',{className:'adm-addbar'},
        mk('button',{type:'button',className:'main',textContent:s.c.accept==='video'?'อัปโหลดวิดีโอ':'+ อัปโหลดไฟล์สไลด์',onclick(){fi.click()}}),
        urlInp,addUrlBtn,fi
      ));
      body.append(card);
    }
  }else if(admTab==='poses'){
    body.append(mk('p',{className:'note',textContent:'เพิ่มรูปท่าบทลงโทษแยกตามจำนวนคน (2–7 คน) ระบบจะสุ่มไม่ซ้ำจนกว่าจะครบทุกท่าในกลุ่มนั้น'}));
    const ptabs=mk('div',{className:'pose-tabs'},
      ...GROUPS.map(g=>mk('button',{type:'button',className:poseTab===g?'on':'',textContent:`${g} คน (${(d.poses[g]||[]).length})`,onclick(){poseTab=g;drawSettings()}}))
    );
    body.append(ptabs);
    const list=d.poses[poseTab]||[];
    const card=mk('div',{className:'adm-card'});
    const fi=mk('input',{type:'file',accept:'image/*',multiple:true,hidden:true});
    fi.addEventListener('change',async()=>{
      const files=[...fi.files];if(!files.length)return;
      try{
        toast('กำลังอัปโหลดรูปบทลงโทษ...');
        for(const f of files){const up=await uploadAsset(f,'poses/'+poseTab);d.poses[poseTab].push(up.url)}
        toast('เพิ่มรูปแล้ว กดบันทึกเพื่อใช้งาน');drawSettings();
      }catch(ex){toast(ex.message||'อัปโหลดไม่สำเร็จ')}
    });
    const urlInp=mk('input',{type:'text',placeholder:'วางลิงก์รูป URL หรือ path เช่น poses/2/pose1.jpg'});
    card.append(mk('div',{className:'adm-addbar',style:'margin-top:0'},
      mk('button',{type:'button',className:'main',textContent:`+ อัปโหลดรูป (${poseTab} คน)`,onclick(){fi.click()}}),
      urlInp,
      mk('button',{type:'button',textContent:'เพิ่มลิงก์',onclick(){const u=urlInp.value.trim();if(!u)return;d.poses[poseTab].push(u);drawSettings()}}),
      fi
    ));
    if(list.length){
      const grid=mk('div',{className:'thumb-grid'});
      list.forEach((u,idx)=>{
        const img=mk('img',{alt:''});setImgAsync(img,u);
        grid.append(mk('div',{className:'thumb-card'},
          img,
          mk('button',{type:'button',title:'ลบ',textContent:'×',onclick(){deleteAssetIfNeeded(u);list.splice(idx,1);drawSettings()}})
        ));
      });
      card.append(grid);
    }else{
      card.append(mk('p',{className:'note',style:'margin-top:14px',textContent:`ยังไม่มีรูปบทลงโทษสำหรับ ${poseTab} คน`}));
    }
    body.append(card);
  }else if(admTab==='jigsaw'){
    const card=mk('div',{className:'adm-card'});
    card.append(mk('div',{className:'adm-card-head'},
      mk('h3',{textContent:'รูปกระดานเกม 2 (จิกซอว์)'}),
      mk('span',{className:'sub',textContent:'อัตราส่วนแนะนำ 2:1 (1129×565)'})
    ));
    const prevImg=mk('img',{alt:'ตัวอย่างรูปจิกซอว์'});
    if(d.jigsawPhoto)setImgAsync(prevImg,d.jigsawPhoto);
    else prevImg.src='jigsawGame1/photo.jpg';
    card.append(mk('div',{className:'jig-preview'},prevImg));
    const fi=mk('input',{type:'file',accept:'image/*',hidden:true});
    fi.addEventListener('change',async()=>{
      const f=fi.files[0];if(!f)return;
      try{
        toast('กำลังอัปโหลดรูปจิกซอว์...');
        const up=await uploadAsset(f,'jigsaw');
        if(d.jigsawPhoto)deleteAssetIfNeeded(d.jigsawPhoto);
        d.jigsawPhoto=up.url;
        toast('เปลี่ยนรูปแล้ว กดบันทึกเพื่อใช้งาน');drawSettings();
      }catch(ex){toast(ex.message||'อัปโหลดไม่สำเร็จ')}
    });
    const urlInp=mk('input',{type:'text',value:d.jigsawPhoto,placeholder:'วางลิงก์รูป URL (เว้นว่าง = ใช้รูป photo.jpg เดิม)'});
    urlInp.addEventListener('input',()=>{d.jigsawPhoto=urlInp.value.trim()});
    card.append(mk('div',{className:'adm-addbar'},
      mk('button',{type:'button',className:'main',textContent:'อัปโหลดรูปใหม่',onclick(){fi.click()}}),
      urlInp,
      mk('button',{type:'button',textContent:'ใช้รูปเดิม',onclick(){if(d.jigsawPhoto)deleteAssetIfNeeded(d.jigsawPhoto);d.jigsawPhoto='';drawSettings()}}),
      fi
    ));
    body.append(card);
  }else if(admTab==='popups'){
    const bind=(o,k,type,props)=>{
      const i=mk('input',{type,...props});
      if(type==='checkbox')i.checked=o[k];else i.value=o[k];
      i.addEventListener('input',()=>{o[k]=type==='checkbox'?i.checked:type==='number'||type==='range'?Math.max(0,+i.value||0):i.value});
      return i;
    };
    const field=(t,el)=>mk('label',{},mk('span',{textContent:t}),el);
    const pickSelect=(list,curVal,onChange,placeholder,uploadFolder)=>{
      const wrap=mk('div',{style:'display:flex;gap:4px;align-items:center'});
      const sel=mk('select',{style:'max-width:160px'});
      sel.append(new Option('-- เลือกจากคลัง --',''));
      list.forEach(item=>sel.append(new Option(item.name,item.file)));
      if(curVal&&list.some(x=>x.file===curVal))sel.value=curVal;
      const inp=mk('input',{type:'text',value:curVal,placeholder});
      sel.addEventListener('change',()=>{if(sel.value){inp.value=sel.value;onChange(sel.value)}});
      inp.addEventListener('input',()=>onChange(inp.value.trim()));
      wrap.append(sel,inp);
      if(uploadFolder){
        const ufi=mk('input',{type:'file',accept:uploadFolder==='sounds'?'audio/*':'image/*,video/*',hidden:true});
        ufi.addEventListener('change',async()=>{
          const f=ufi.files[0];if(!f)return;
          try{
            toast('กำลังอัปโหลด...');
            const up=await uploadAsset(f,uploadFolder);
            const targetLib=uploadFolder==='sounds'?d.songs:d.images;
            targetLib.push({name:f.name.replace(/\.[^.]+$/,''),file:up.url});
            onChange(up.url);
            toast('อัปโหลดเรียบร้อย');drawSettings();
          }catch(ex){toast(ex.message||'อัปโหลดไม่สำเร็จ')}
        });
        wrap.append(mk('button',{type:'button',textContent:'อัปโหลด',style:'flex:none',onclick(){ufi.click()}}),ufi);
      }
      return wrap;
    };

    // แถบปุ่มหยุดเสียงทั้งหมด (Stop All)
    const stopCard=mk('div',{className:'adm-card',style:'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap'});
    stopCard.append(
      mk('div',{},
        mk('h3',{style:'margin:0;font:600 16px/1.3 "Mitr","IBM Plex Sans Thai",sans-serif',textContent:'คีย์ลัดหยุดเสียง & เอฟเฟกต์ทั้งหมด (Stop All)'}),
        mk('div',{className:'sub',style:'font-size:13px;color:#55637d',textContent:'หยุดเพลงยาว ซาวด์บอร์ด และป๊อปอัปทั้งหมดพร้อมกันในปุ่มเดียว'})
      ),
      mk('div',{className:'rowBtns'},
        keyBtn(()=>d.keys.stop,k=>d.keys.stop=k),
        mk('button',{type:'button',className:'danger',textContent:'■ หยุดทั้งหมดตอนนี้',onclick(){stopAll();toast('หยุดเสียงและเอฟเฟกต์ทั้งหมดแล้ว')}})
      )
    );
    body.append(stopCard);

    // 1) เพลงยาว 4 เพลง (BGM)
    const bgmCard=mk('div',{className:'adm-card'});
    bgmCard.append(mk('div',{className:'adm-card-head'},
      mk('div',{},
        mk('h3',{textContent:'เพลงยาว 4 เพลง (BGM — กดเปลี่ยนเพลงอัตโนมัติ)'}),
        mk('div',{className:'sub',textContent:'กดปุ่มเพื่อเปิดเพลง กดซ้ำเพื่อหยุด · กดเพลงอื่นจะหยุดเพลงเก่าอัตโนมัติไม่ให้เสียงซ้อนกัน'})
      )
    ));
    d.bgm.forEach((b,i)=>{
      bgmCard.append(mk('div',{className:'popRow'},
        field(`ชื่อเพลงที่ ${i+1}`,bind(b,'name','text',{placeholder:`เพลงยาว ${i+1}`})),
        field('คีย์ลัด',keyBtn(()=>b.key,k=>b.key=k)),
        field('ไฟล์เพลง / ลิงก์ URL',pickSelect(d.songs,b.file,v=>b.file=v,'วางลิงก์เสียง หรืออัปโหลด','sounds')),
        field('ความดัง',bind(b,'volume','range',{min:0,max:1,step:.05})),
        field('เล่นวน',bind(b,'loop','checkbox')),
        mk('div',{className:'rowBtns'},
          mk('button',{type:'button',textContent:'▶ ลองเล่น / หยุด',onclick(){playBgm(b)}})
        )
      ));
    });
    body.append(bgmCard);

    // 2) ซาวด์บอร์ดเอฟเฟกต์ (ไม่มีป๊อปอัป)
    const sfxCard=mk('div',{className:'adm-card'});
    sfxCard.append(mk('div',{className:'adm-card-head'},
      mk('div',{},
        mk('h3',{textContent:'ซาวด์บอร์ดเอฟเฟกต์ (ไม่มีป๊อปอัป)'}),
        mk('div',{className:'sub',textContent:'กดคีย์ลัดเพื่อยิงเสียงเอฟเฟกต์ทันที เล่นทับเพลงยาวได้โดยไม่ตัดเพลงพื้นหลัง'})
      ),
      mk('div',{className:'rowBtns'},
        mk('button',{type:'button',textContent:'โหลดค่าเริ่มต้น 22 เสียง',onclick(){
          d.bgm=JSON.parse(JSON.stringify(DEFAULT_DATA.bgm));
          d.sfx=JSON.parse(JSON.stringify(DEFAULT_DATA.sfx));
          if(!d.songs.length)d.songs=JSON.parse(JSON.stringify(DEFAULT_DATA.songs));
          toast('โหลด 22 เสียงและเพลงเปิด/ปิดแล้ว กดบันทึกเพื่อใช้');drawSettings();
        }}),
        mk('button',{type:'button',className:'main',textContent:'+ เพิ่มเอฟเฟกต์',onclick(){d.sfx.push({name:`เอฟเฟกต์ ${d.sfx.length+1}`,key:'',file:'',volume:1});drawSettings()}})
      )
    ));
    if(!d.sfx.length){
      sfxCard.append(mk('p',{className:'note',textContent:'ยังไม่มีเสียงซาวด์บอร์ด กด "+ เพิ่มเอฟเฟกต์" ด้านบน'}));
    }
    d.sfx.forEach((s,i)=>{
      sfxCard.append(mk('div',{className:'popRow'},
        field('ชื่อเอฟเฟกต์',bind(s,'name','text',{placeholder:`เอฟเฟกต์ ${i+1}`})),
        field('คีย์ลัด',keyBtn(()=>s.key,k=>s.key=k)),
        field('ไฟล์เสียง / ลิงก์ URL',pickSelect(d.songs,s.file,v=>s.file=v,'วางลิงก์เสียง หรืออัปโหลด','sounds')),
        field('ความดัง',bind(s,'volume','range',{min:0,max:1,step:.05})),
        mk('div',{className:'rowBtns'},
          mk('button',{type:'button',textContent:'▶ ลองเล่น',onclick(){playSfx(s)}}),
          mk('button',{type:'button',className:'danger',textContent:'ลบ',onclick(){d.sfx.splice(i,1);drawSettings()}})
        )
      ));
    });
    body.append(sfxCard);

    // 3) ป๊อปอัป (รูป/วิดีโอ + เอฟเฟกต์จอ)
    const popCard=mk('div',{className:'adm-card'});
    popCard.append(mk('div',{className:'adm-card-head'},
      mk('h3',{textContent:'ป๊อปอัป (โชว์รูป / วิดีโอ / พลุกระดาษ / จอวาบ)'}),
      mk('button',{type:'button',className:'main',textContent:'+ เพิ่มป๊อปอัป',onclick(){d.popups.push(normData({popups:[{}]}).popups[0]);drawSettings()}})
    ));
    if(!d.popups.length){
      popCard.append(mk('p',{className:'note',textContent:'ยังไม่มีป๊อปอัป กด "+ เพิ่มป๊อปอัป" ด้านบน'}));
    }
    d.popups.forEach((p,i)=>{
      const effSel=mk('select');
      for(const k in EFFECTS)effSel.append(new Option(EFFECTS[k],k));
      effSel.value=p.effect;effSel.addEventListener('change',()=>p.effect=effSel.value);
      popCard.append(mk('div',{className:'popRow'},
        field('ชื่อป๊อปอัป',bind(p,'name','text',{placeholder:'ป๊อปอัป '+(i+1)})),
        field('คีย์ลัด',keyBtn(()=>p.key,k=>p.key=k)),
        field('ไฟล์เสียง / ลิงก์',pickSelect(d.songs,p.sound,v=>p.sound=v,'URL เสียง','sounds')),
        field('รูปหรือวิดีโอ / ลิงก์',pickSelect(d.images,p.image,v=>p.image=v,'URL รูป','images')),
        field('เอฟเฟกต์',effSel),
        field('โชว์รูป (วินาที, 0=จนเพลงจบ)',bind(p,'seconds','number',{min:0,step:.5})),
        field('ความดัง',bind(p,'volume','range',{min:0,max:1,step:.05})),
        field('เล่นวน',bind(p,'loop','checkbox')),
        mk('div',{className:'rowBtns'},
          mk('button',{type:'button',textContent:'ลองเล่น',onclick(){setDlg.append(popBox);playPopup(p)}}),
          mk('button',{type:'button',className:'danger',textContent:'ลบ',onclick(){stopPopup(p);d.popups.splice(i,1);drawSettings()}})
        )
      ));
    });
    body.append(popCard);

    // 4) คลังเสียง & คลังรูป
    const sndCard=mk('div',{className:'adm-card'});
    sndCard.append(mk('div',{className:'adm-card-head'},mk('h3',{textContent:'คลังไฟล์เสียง / ลิงก์เสียง'}),mk('span',{className:'sub',textContent:`${d.songs.length} รายการ`})));
    if(d.songs.length){
      const sl=mk('div',{className:'adm-list'});
      d.songs.forEach((s,idx)=>{
        sl.append(mk('div',{className:'adm-item'},
          mk('div',{className:'ico',textContent:'AUDIO'}),
          mk('div',{className:'meta'},mk('b',{textContent:s.name}),mk('small',{textContent:s.file})),
          mk('div',{className:'acts'},
            mk('button',{type:'button',textContent:'▶ ลองฟัง',onclick:async()=>{const u=await resolveMediaUrl(s.file);if(u){const a=new Audio(u);a.play().catch(()=>toast('เล่นเสียงไม่ได้'))}}}),
            mk('button',{type:'button',className:'danger',textContent:'ลบ',onclick(){deleteAssetIfNeeded(s.file);d.songs.splice(idx,1);drawSettings()}})
          )
        ));
      });
      sndCard.append(sl);
    }
    const sFi=mk('input',{type:'file',accept:'audio/*',multiple:true,hidden:true});
    sFi.addEventListener('change',async()=>{
      if(!sFi.files.length)return;
      try{
        toast('กำลังอัปโหลดไฟล์เสียง...');
        for(const f of sFi.files){const up=await uploadAsset(f,'sounds');d.songs.push({name:f.name.replace(/\.[^.]+$/,''),file:up.url})}
        toast('เพิ่มเสียงแล้ว');drawSettings();
      }catch(ex){toast(ex.message||'อัปโหลดไม่สำเร็จ')}
    });
    const sName=mk('input',{type:'text',placeholder:'ชื่อเสียง (เช่น เสียงกลอง)'});
    const sUrl=mk('input',{type:'text',placeholder:'วางลิงก์ไฟล์เสียง URL (MP3/WAV)'});
    sndCard.append(mk('div',{className:'adm-addbar'},
      mk('button',{type:'button',className:'main',textContent:'+ อัปโหลดเสียงเข้าคลัง',onclick(){sFi.click()}}),
      sName,sUrl,
      mk('button',{type:'button',textContent:'เพิ่มลิงก์เสียง',onclick(){
        const u=sUrl.value.trim();if(!u)return;
        d.songs.push({name:sName.value.trim()||u.split('/').pop(),file:u});drawSettings();
      }}),
      sFi
    ));
    body.append(sndCard);

    const imgCard=mk('div',{className:'adm-card'});
    imgCard.append(mk('div',{className:'adm-card-head'},mk('h3',{textContent:'คลังรูป / วิดีโอป๊อปอัป'}),mk('span',{className:'sub',textContent:`${d.images.length} รายการ`})));
    if(d.images.length){
      const il=mk('div',{className:'adm-list'});
      d.images.forEach((im,idx)=>{
        const th=isVid(im.file)?mk('div',{className:'ico',textContent:'VID'}):mk('img',{className:'thumb',alt:''});
        if(th.tagName==='IMG')setImgAsync(th,im.file);
        il.append(mk('div',{className:'adm-item'},
          th,
          mk('div',{className:'meta'},mk('b',{textContent:im.name}),mk('small',{textContent:im.file})),
          mk('div',{className:'acts'},
            mk('button',{type:'button',className:'danger',textContent:'ลบ',onclick(){deleteAssetIfNeeded(im.file);d.images.splice(idx,1);drawSettings()}})
          )
        ));
      });
      imgCard.append(il);
    }
    const iFi=mk('input',{type:'file',accept:'image/*,video/*',multiple:true,hidden:true});
    iFi.addEventListener('change',async()=>{
      if(!iFi.files.length)return;
      try{
        toast('กำลังอัปโหลดรูปป๊อปอัป...');
        for(const f of iFi.files){const up=await uploadAsset(f,'images');d.images.push({name:f.name.replace(/\.[^.]+$/,''),file:up.url})}
        toast('เพิ่มรูปแล้ว');drawSettings();
      }catch(ex){toast(ex.message||'อัปโหลดไม่สำเร็จ')}
    });
    const iName=mk('input',{type:'text',placeholder:'ชื่อรูป (เช่น มีมตลก)'});
    const iUrl=mk('input',{type:'text',placeholder:'วางลิงก์รูปหรือวิดีโอ URL'});
    imgCard.append(mk('div',{className:'adm-addbar'},
      mk('button',{type:'button',className:'main',textContent:'+ อัปโหลดรูปเข้าคลัง',onclick(){iFi.click()}}),
      iName,iUrl,
      mk('button',{type:'button',textContent:'เพิ่มลิงก์รูป',onclick(){
        const u=iUrl.value.trim();if(!u)return;
        d.images.push({name:iName.value.trim()||u.split('/').pop(),file:u});drawSettings();
      }}),
      iFi
    ));
    body.append(imgCard);
  }else if(admTab==='keys'){
    const kCard=mk('div',{className:'adm-card'});
    const mainActs=['next','prev','fullscreen','settings','stop','random'];
    kCard.append(
      mk('div',{className:'adm-card-head'},mk('h3',{textContent:'คีย์ลัดหลักของสไลด์'})),
      mk('p',{className:'note',textContent:'กดที่ปุ่มแล้วกดคีย์ใหม่ · Backspace = ล้าง · Esc = ยกเลิก'}),
      mk('div',{className:'keyGrid'},
        ...mainActs.map(a=>mk('div',{},mk('span',{textContent:ACTIONS[a]}),keyBtn(()=>d.keys[a],k=>d.keys[a]=k)))
      )
    );
    body.append(kCard);

    const g2Card=mk('div',{className:'adm-card'});
    const g2Acts=['jigsawOpenAll','jigsawCloseAll'];
    g2Card.append(
      mk('div',{className:'adm-card-head'},mk('h3',{textContent:'คีย์ลัดเกม 2 (จิกซอว์)'})),
      mk('p',{className:'note',textContent:'เปิดหรือปิดชิ้นส่วนจิกซอว์ทั้งหมดทันที (ค่าเริ่มต้น Alt + K เปิดทั้งหมด, Alt + L ปิดทั้งหมด)'}),
      mk('div',{className:'keyGrid'},
        ...g2Acts.map(a=>mk('div',{},mk('span',{textContent:ACTIONS[a]}),keyBtn(()=>d.keys[a],k=>d.keys[a]=k)))
      ),
      mk('div',{className:'rowBtns',style:'margin-top:12px'},
        mk('button',{type:'button',textContent:'เปิดจิกซอว์ทั้งหมดทันที',onclick(){sendJigsawCmd('openAll');toast('สั่งเปิดจิกซอว์ทั้งหมดแล้ว')}}),
        mk('button',{type:'button',className:'danger',textContent:'ปิดจิกซอว์ทั้งหมดทันที',onclick(){sendJigsawCmd('closeAll');toast('สั่งปิดจิกซอว์ทั้งหมดแล้ว')}})
      )
    );
    body.append(g2Card);

    const sysCard=mk('div',{className:'adm-card'});
    const imp=mk('input',{type:'file',accept:'.json,application/json',hidden:true});
    imp.addEventListener('change',async()=>{
      try{draft=normData(JSON.parse(await imp.files[0].text()));drawSettings();toast('นำเข้าแล้ว กดบันทึกเพื่อใช้')}
      catch(e){toast('ไฟล์นี้ไม่ใช่ data.json ที่ใช้ได้')}
    });
    sysCard.append(
      mk('div',{className:'adm-card-head'},mk('h3',{textContent:'สำรองข้อมูล & ความปลอดภัย'})),
      mk('div',{className:'rowBtns'},
        mk('button',{type:'button',textContent:'ดาวน์โหลด data.json',onclick(){
          const u=URL.createObjectURL(new Blob([JSON.stringify(normData(d),null,2)+'\n'],{type:'application/json'}));
          mk('a',{href:u,download:'data.json'}).click();setTimeout(()=>URL.revokeObjectURL(u),5000);
        }}),
        mk('button',{type:'button',textContent:'นำเข้า data.json',onclick(){imp.click()}}),
        mk('button',{type:'button',className:'danger',textContent:'ล็อกระบบ Admin',onclick(){ADMIN_UNLOCKED=false;ADMIN_PW='';setDlg.close();toast('ล็อกระบบหลังบ้านแล้ว')}}),
        imp
      )
    );
    body.append(sysCard);
  }

  const commit=async()=>{
    const bad=keyProblem(d);
    if(bad){msg.textContent=bad;return false}
    stopAll();
    DATA=normData(d);
    draft=JSON.parse(JSON.stringify(DATA));
    tellKeys();
    try{
      await persistData();
      await rebuildMediaSlides();
      await syncJigsawPhoto();
      return true;
    }catch(ex){
      msg.textContent=ex.message||'บันทึกไม่สำเร็จ';
      return false;
    }
  };

  const foot=mk('div',{className:'adm-foot'},
    msg,
    mk('div',{className:'btns'},
      mk('button',{type:'button',textContent:'ปิดโดยไม่บันทึก',onclick(){stopAll();setDlg.close()}}),
      mk('button',{type:'button',className:'main',textContent:CLOUD_MODE?'บันทึกขึ้นคลาวด์':'บันทึกการตั้งค่า',onclick:async e=>{
        const btn=e.currentTarget;btn.disabled=true;
        const ok=await commit();
        btn.disabled=false;
        if(ok){setDlg.close();toast(CLOUD_MODE?'บันทึกขึ้นคลาวด์แล้ว ทุกคนจะเห็นตรงกัน':'บันทึกในเครื่องนี้แล้ว')}
      }})
    )
  );

  setDlg.replaceChildren(head,tabs,body,foot);
  body.scrollTop=prevScroll;
}
