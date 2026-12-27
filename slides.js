{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('#stage'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const logo=k=>LOGO_NAMES[k]?`<img src="logos/${k}.png" alt="${LOGO_NAMES[k]}">`:`<span class="w">${k}</span>`;
const fmt=n=>n.toLocaleString('en-US');
const CAL='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Chrono & Cosmo 1st Anniversary Day')+'&dates=20270102T110000/20270102T210000&ctz=America/Los_Angeles&location='+encodeURIComponent('9161 Sierra Ave. Ste. 106, Fontana, CA 92335');

/* pixel sprites */
const C={c:'#ff8854',w:'#f2f3f7',p:'#281c41',b:'#3d4baa'};
const sprite=(rows,cls='',style='')=>{
  const w=Math.max(...rows.map(r=>r.length));
  let s='';rows.forEach((r,y)=>[...r].forEach((k,x)=>{if(C[k])s+=`<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${C[k]}"/>`}));
  return `<svg class="sprite ${cls}" style="${style}" viewBox="0 0 ${w} ${rows.length}" aria-hidden="true">${s}</svg>`};
const HEART=['.cc.cc.','cwccccc','ccccccc','.ccccc.','..ccc..','...c...'];
const GUY=['..www..','..www..','..www..','.ccccc.','ccccccc','ccccccc'];
const BOX=['cccwwccc','cccwwccc','pppppppp','cccccccc','cccppccc','cccccccc'];
const CUP=['..cccccccccc..','cccwcccccccccc','c.cwcccccccc.c','c.cwcccccccc.c','cccwcccccccccc','..cwcccccccc..','...cccccccc...','....cccccc....','.....cccc.....','......cc......','......cc......','....cccccc....','...pppppppp...','...pppppppp...'];

/* pixel galaxy */
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const hash=(x,y,s)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,982451653);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const noise=(x,y,s)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y,u=f*f*(3-2*f),v=g*g*(3-2*g);
  return(hash(X,Y,s)*(1-u)+hash(X+1,Y,s)*u)*(1-v)+(hash(X,Y+1,s)*(1-u)+hash(X+1,Y+1,s)*u)*v};
const fbm=(x,y,s)=>noise(x,y,s)*.55+noise(x*2.1,y*2.1,s+1)*.29+noise(x*4.3,y*4.3,s+2)*.16;
function galaxy(cv,w,h,seed,edge){
  cv.width=w;cv.height=h;const g=cv.getContext('2d'),im=g.createImageData(w,h),d=im.data,k=1/38;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const t=(BAY[(y&3)*4+(x&3)]+.5)/16-.5, a=fbm(x*k,y*k,seed)+t*.16, e=edge?Math.min(1,w>h?Math.max(Math.abs(x/w-.5)*2,Math.abs(y/h-.5)*1.7):Math.abs(y/h-.5)*2):0;
    const b=fbm(x*k*1.5+40,y*k*1.5,seed+7)*(.55+.47*e*e)+t*.14;
    let c=a>.5?[50,54,124]:[40,28,65];
    if(b>.655)c=[160,87,74];
    const r=hash(x,y,seed+20);if(r>.9993)c=[200,200,215];else if(r>.997)c=[104,102,150];
    const i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}
  g.putImageData(im,0,0);
  if(edge&&w>h){const cx=w*.985|0,cy=h*.24|0,R=Math.min(10,w*.07);           // ringed planet
    const p=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
    const ring=front=>{for(let a=0;a<6.283;a+=.02){const X=Math.cos(a)*R*2.1,Y=Math.sin(a)*R*.55;if((Y>0)===front)p(Math.round(cx+X*.94-Y*.34),Math.round(cy+X*.34+Y*.94),'#b0604b')}};
    ring(false);
    for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++)if(x*x+y*y<=R*R){const s=x+y*.4+(((x&1)^(y&1))?1.5:0);p(cx+Math.round(x),cy+Math.round(y),s>R*.6?'#281c41':(Math.round(y+x*.3)%6+6)%6<2?'#b0604b':'#3d4baa')}
    ring(true)}
}
let last='';
const sky=()=>{const s=innerWidth<700?5:7,w=Math.ceil(innerWidth/s),h=Math.ceil(innerHeight/s),k=w+'x'+h;if(k===last)return;last=k;galaxy($('#sky'),w,h,11,true)};
sky();let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(sky,150)});
$('#twinkle').innerHTML=Array.from({length:22},(_,i)=>`<i style="${i%2?'left':'right'}:${(hash(i,1,5)*(i%4<2?4:40)).toFixed(1)}%;${i%4<2?'top:'+(hash(i,2,5)*96).toFixed(1):(i%8<4?'top:':'bottom:')+(hash(i,2,5)*7+1).toFixed(1)}%;animation-delay:-${(hash(i,3,5)*6).toFixed(1)}s"></i>`).join('');
$('#tick').innerHTML=Array(8).fill(['Year one','Thank you Fontana','Level 2 loading'].map(t=>`<span>${t}</span>`).join('')).join('');

/* numbers wait at 0, then count up when their slide arrives (data-n = number, data-p / data-s = text before / after) */
const zero=e=>{cancelAnimationFrame(e.raf);e.textContent=(e.dataset.p||'')+0};
function count(e){const n=+e.dataset.n,p=e.dataset.p||'',suf=e.dataset.s||'',t0=performance.now()+ +(e.dataset.d||350),D=+(e.dataset.t||1700);
  cancelAnimationFrame(e.raf);
  const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D));e.textContent=p+fmt(Math.round(n*(1-(1-k)**3)))+(k===1?suf:'');if(k<1)e.raf=requestAnimationFrame(f)};
  f(t0)}

/* what each slide shows */
function body(i){const c=CARDS[i],num=(n,s='',cl='')=>`<div class="nov big ${cl}" data-n="${n}" data-s="${s}">${fmt(n)}${s}</div>`;
  switch(i){
  case 0:return`<div class="two">${sprite(CUP,'pop','width:clamp(130px,26vw,270px);justify-self:center')}<div>${num(829)}<h2 style="margin-top:20px"><span class="coral">Tournaments</span><br>hosted</h2><p style="margin-top:16px">Jan to Dec 2026. That's crazy!</p></div></div>`;
  case 1:return`<div class="row head" style="gap:14px 34px">${num(19,'','b')}<div><h2 class="coral">Games on our tables</h2><p style="margin-top:10px">From Magic to My Little Pony, if you play it, we host it.</p></div></div>
    <div class="row sort" role="group" aria-label="Sort the games"><button type="button" data-by="most">Most events</button><button type="button" data-by="new">First on our tables</button></div>
    <div class="logos games">${GAMES.map(g=>`<div data-k="${g[0]}">${logo(g[0])}<small></small></div>`).join('')}</div>`;
  case 2:return`<div>${num(3011)}<h2 class="coral" style="margin-top:18px">Joined the family</h2><p style="margin-top:10px">Rewards members signed up in year one. Welcome home!</p></div>
    <div class="crowd">${Array.from({length:52},(_,n)=>sprite(HEART,'pop',`animation-delay:${300+n*28}ms`)).join('')}</div>`;
  case 3:{let n=0;return`<div class="two" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr))"><div>${num(3900,'+','b m')}<h2 style="margin-top:18px"><span class="coral">Order up!</span><br>In-store pickups</h2><p style="margin-top:14px">Ordered online, picked up at the counter.</p></div>
    <div class="boxes">${[1,2,3,4].map(r=>`<div>${Array.from({length:r},()=>sprite(BOX,'fall',`animation-delay:${(4-r)*260+(n++%4)*90}ms`)).join('')}</div>`).join('')}</div></div>`}
  case 4:return`<img class="pop" src="logos/magic.png" alt="Magic: The Gathering" style="width:min(100%,430px)"><div class="row" style="gap:28px 64px;align-items:start"><div>${num(113,'','m')}<h2 class="coral" style="margin-top:14px">Events</h2></div><div>${num(1000,'+','m b')}<h2 class="coral" style="margin-top:14px">Tickets sold</h2></div></div><p>More Magic events than any other game this year.</p>`;
  case 5:return`<div class="row night" style="gap:28px 44px"><div class="cal pop"><span>Dec</span><b>9</b></div><div><img src="logos/riftbound.png" alt="Riftbound" style="width:190px;display:block;margin-bottom:14px"><div class="row" style="align-items:end;gap:18px">${num(37,'','m')}<h2 class="coral">Players</h2></div></div></div>
    <h2>Convergence Fest<br><span class="coral">Ionic Spark Nexus Night</span></h2><div class="crowd">${Array.from({length:37},(_,n)=>sprite(GUY,'pop',`animation-delay:${300+n*35}ms`)).join('')}</div>`;
  case 9:return`<h2>${c.title}</h2><div class="new">${['palworld','azuki','cyberpunk','victory7','pony'].map((k,n)=>`<div class="rise" style="animation-delay:${200+n*220}ms"><b>${n+1}</b>${logo(k)}</div>`).join('')}</div><p>${c.note}</p>`;
  case 11:return`<h2>Most said in the store</h2><div class="say">${['“That\'s crazy!”','“The Scourge of Fontana!”','“If you counter my commander one more time, I\'m going to fight you in the parking lot.”'].map((t,n)=>`<div class="rise" style="animation-delay:${200+n*450}ms"><b>#${n+1}</b>${t}</div>`).join('')}</div>`;
  case 13:return`<h1 class="rise">1st Anniversary <span class="coral">Day</span></h1><h2>Sat, Jan 2 <span class="coral">|</span> 11 AM - 9 PM</h2><p><b>9161 Sierra Ave. Ste. 106, Fontana</b><br>Thank you for year one. See you there!</p><a class="btn" href="${CAL}" target="_blank" rel="noopener">Add to calendar</a>`;
  case 12:return`<div class="two day"><div class="words"><h1 class="coral">Day one</h1><h2>Where it all started</h2><div class="cal pop"><span>Jan</span><b>2</b><i>2026</i></div><p>Doors open, first deck shuffled. Level 1 begins.</p></div>
    <div role="button" tabindex="0" class="photo" aria-label="Grand opening day video, tap to pause or play"><video src="dayone.mp4" poster="dayone.jpg" muted autoplay loop playsinline webkit-playsinline preload="metadata"></video><span>Grand opening day</span></div></div>`;
  }
  const top=c.list[0][2]||0;
  return`<h2>${c.title}</h2><div class="bars">${c.list.map((r,n)=>`<div class="barr ${n?'':'one'}" style="--w:${top?84+16*(r[2]/top-.45)/.55:100-n*4}%;animation-delay:${200+n*260}ms"><span class="r">${r[3]||n+1}</span>${logo(r[0])}<span>${r[1]}</span>${r[2]?`<span class="v" data-n="${r[2]}" data-p="${c.money?'$':''}" data-d="${350+n*260}" data-t="900">0</span>`:'<span class="v"></span>'}</div>`).join('')}</div><p>${c.note}</p>`}

/* the 19 games: sort by first event or by number of events. */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function sortGames(by,move){
  const box=$('.games'),old=new Map($$('.games>div').map(e=>[e,e.getBoundingClientRect()]));
  [...GAMES].sort((a,b)=>by==='most'?b[1]-a[1]:a[2]<b[2]?-1:1).forEach(g=>{const e=$(`[data-k=${g[0]}]`,box);
    $('small',e).textContent=by==='most'?g[1]+' events':MON[g[2].slice(0,2)-1]+' '+ +g[2].slice(3);box.append(e)});
  if(move)box.classList.add('sorted');else [...box.children].forEach((e,n)=>e.style.animationDelay=500+n*70+'ms');
  $$('.sort button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.by===by));
  if(move&&!calm)old.forEach((r,e)=>{const n=e.getBoundingClientRect();e.animate([{transform:`translate(${r.x-n.x}px,${r.y-n.y}px)`},{transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'})})}

/* build the slides: the cover is in index.html, the rest follow it */
stage.insertAdjacentHTML('beforeend',CARDS.map((c,i)=>`<section class="slide" aria-label="${c.name}"><div class="scene ${i===13?'center invite':''}"><div class="bar"><span class="tag">${c.tag}</span>${c.tag2?`<span class="tag blue">${c.tag2}</span>`:''}</div>${body(i)}</div></section>`).join(''));
const slides=$$('.slide');
$('#pips').innerHTML=slides.map(()=>'<i></i>').join('');
sortGames('most');$$('.sort button').forEach(b=>b.onclick=()=>sortGames(b.dataset.by,true));
const photo=$('.photo'),video=$('video',photo);video.muted=true;photo.onclick=()=>video.paused?video.play():video.pause();

let at=0;
/* a slide that is too tall for the screen (small phones, in-app browsers, sideways) shrinks until it fits */
function fit(){const tall=stage.clientHeight;slides.forEach(e=>{const kids=[...e.children];
  kids.forEach(k=>k.style.zoom='');let z=1;
  for(let n=0;n<6&&e.offsetHeight>tall+1&&z>.45;n++){z*=Math.min(.97,tall/e.offsetHeight);kids.forEach(k=>k.style.zoom=z)}})}
fit();document.fonts?.ready.then(fit);let was='';
addEventListener('load',fit);new ResizeObserver(()=>{const now=stage.clientWidth+'x'+stage.clientHeight;if(now===was)return;was=now;fit();stage.scrollTo({top:slides[at].offsetTop,behavior:'instant'})}).observe(stage);

/* moving between slides */
function arrive(i){at=i;const e=slides[i];
  $$('#pips i').forEach((p,k)=>p.classList.toggle('on',k<=i));
  $('#num').textContent=String(i).padStart(2,'0')+'/14';
  $('#up').disabled=i===0;$('#down').disabled=i===slides.length-1;
  if(!e.classList.contains('in')){e.classList.add('in');$$('[data-n]',e).forEach(count)}
  if(e.contains(video)){if(!calm)video.play().catch(()=>{})}else video.pause();
  slides.forEach(rewind)}
const go=i=>{const e=slides[Math.max(0,Math.min(slides.length-1,i))];stage.scrollTo({top:e.offsetTop,behavior:calm?'auto':'smooth'})};
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)arrive(slides.indexOf(e.target))}),{root:stage,rootMargin:'-49% 0px -49% 0px'});
/* once a slide is fully out of view, rewind it so its motion plays again next time */
function rewind(e){if(e.shown||slides[at]===e||!e.classList.contains('in'))return;
  e.classList.remove('in');e.classList.add('rewind');$('.sorted',e)?.classList.remove('sorted');$$('[data-n]',e).forEach(zero);void e.offsetWidth;e.classList.remove('rewind')}
const gone=new IntersectionObserver(es=>es.forEach(({target:e,intersectionRatio:x})=>{e.shown=x>.02;rewind(e)}),{root:stage,threshold:[0,.02,.05]});
$$('[data-n]').forEach(zero);slides.forEach(e=>{seen.observe(e);gone.observe(e)});
$('#up').onclick=()=>go(at-1);$('#down').onclick=()=>go(at+1);$('#home').onclick=()=>go(0);
addEventListener('keydown',e=>{if(e.target.closest('button,a')&&(e.key===' '||e.key==='Enter'))return;
  const d={ArrowDown:1,ArrowRight:1,PageDown:1,' ':1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];
  if(d){e.preventDefault();go(at+d)}else if(e.key==='Home')go(0);else if(e.key==='End')go(slides.length-1)});
/* background music: intro, then a seamless loop. Browsers only allow sound after a tap, click or key press, so it starts with the first one.
   LOOP is in seconds inside music.mp3; VOLUME is 0 to 1 */
const LOOP=[7.99,29.3233],VOLUME=.5,bell=$('#sound'),tap=$('#tap');
let wantMusic=true,ctx,gain,ready,plain,playing=false;
try{wantMusic=localStorage.getItem('cnc-music')!=='off'}catch{}
const bytes=fetch('music.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>null);
function show(){bell.classList.toggle('off',!playing);bell.setAttribute('aria-pressed',playing);bell.setAttribute('aria-label',playing?'Turn music off':'Turn music on');tap.classList.toggle('done',playing)}
function setup(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return Promise.reject();
  ctx=new A();gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);ctx.onstatechange=()=>{playing=ctx.state==='running'&&wantMusic;show()};
  return bytes.then(b=>{if(!b)throw 0;return new Promise((ok,no)=>ctx.decodeAudioData(b,ok,no))}).then(buf=>{const n=ctx.createBufferSource();n.buffer=buf;n.loop=true;n.loopStart=LOOP[0];n.loopEnd=LOOP[1];n.connect(gain);n.start();
    gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(VOLUME,ctx.currentTime+.6)})}
function usePlain(){plain=new Audio('music.mp3');plain.volume=VOLUME;plain.ontimeupdate=()=>{if(plain.currentTime>LOOP[1])plain.currentTime=LOOP[0]};plain.onplay=plain.onpause=()=>{playing=!plain.paused;show()};return plain.play().catch(()=>{})}
function music(){if(document.hidden||!wantMusic){ctx?.suspend();plain?.pause();return}
  if(plain){plain.play().catch(()=>{});return}
  if(!ready)ready=setup().catch(usePlain);
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})}
const keep=()=>{try{localStorage.setItem('cnc-music',wantMusic?'on':'off')}catch{}};
bell.onclick=()=>{wantMusic=!playing;keep();music();if(!wantMusic){playing=false;show()}};
tap.onclick=()=>{wantMusic=true;keep();music()};
['pointerup','touchend','click','keydown'].forEach(t=>addEventListener(t,e=>{if(!playing&&wantMusic&&!e.target.closest?.('#sound'))music()},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(ready)music()});show();

const hot=window.claude?.hot,start=d=>{if(d?.at)stage.scrollTo({top:slides[d.at].offsetTop,behavior:'auto'})};
hot?.snapshot?.(()=>({at}));if(hot?.ready)hot.ready(start);else start(hot?.data);
}
