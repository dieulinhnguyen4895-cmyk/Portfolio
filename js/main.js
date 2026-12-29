/* =========================== EDIT HERE =========================== */
const ITEM_SIZE=110, CURSOR_SIZE=88, DIG_RADIUS=200;
const LOREM="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";
const SECTIONS=[
 {label:"Production\nHouse",x:.34,y:.27,color:"#d9532a",title:"Production House",hue:[12,36],when:"2017 – 2018",where:"Monsterlab Academy",desc:"During my two years at Monsterlab, I learned not only design thinking and how to make an animation from A to Z using After Effects and Moho, but also how to work as part of a team within a larger machine, keeping the workflow logical and every project on schedule.",skills:["Design","Design thinking","Motion Graphic","Script & Storyboard making"],tools:["After Effects","Moho","Illustrator","Photoshop"]},
 {label:"Agency",x:.70,y:.52,color:"#c99a10",title:"Agency",hue:[36,46],when:"2018 – 2024",where:"Athena CM Agency by VCCorp",desc:"Over six years at Athena CM Agency, I grew from designer to team leader, producing advertising videos and AR filters for clients while learning to manage time, lead a team and work directly with customers.",groups:[["Soft skills",["Time Management","Team Leadership","Client Communication"]],["Hard skills",["Advertising Video Production","AR Production"]],["Tools",["Spark AR","Blender","After Effects","Moho","Premiere Pro","Illustrator","Photoshop"]]]},
 {label:"Technology\nStart-Up",x:.30,y:.64,color:"#2f6fc4",title:"Technology Start-Up",hue:[200,222],when:"2024 – 2026",where:"Lambda Biologics by Organoid Science",desc:"At Lambda Biologics, I bring AI agents into the creative workflow, pairing them with Blender, TouchDesigner and After Effects to produce 3D and motion content, while supporting the team with business analysis.",groups:[["Soft skills",["AI Agent Collaboration","Business Analysis"]],["Hard skills",["AI Cowork for 3D & Motion"]],["Tools",["Blender","TouchDesigner","After Effects"]]]}
];
const DRAWN=["data:image/png;base64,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", "data:image/png;base64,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", "data:image/png;base64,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"];   // orange, yellow, blue sprites of the spring-star item
/* ================================================================== */
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ITEMS=DRAWN.map(u=>{const i=new Image();i.src=u;return i});
const GRAY=[];function gray(v){if(GRAY[v])return GRAY[v];const im=ITEMS[v];if(!im.complete||!im.naturalWidth)return im;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height),p=d.data;for(let k=0;k<p.length;k+=4){const l=Math.round(.3*p[k]+.59*p[k+1]+.11*p[k+2]);p[k]=p[k+1]=p[k+2]=l}x.putImageData(d,0,0);return GRAY[v]=c}
const cur=$('cursor');cur.src=DRAWN[0];cur.style.width=cur.style.height=CURSOR_SIZE+'px';
$('introImg').src=DRAWN[0];

/* ---------- tiny pixel icons for the toolbox (original drawings) ---------- */
function icon(cv,rows,pal){const g=cv.getContext('2d');rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.'){g.fillStyle=pal[c]||'#000';g.fillRect(x,y,1,1)}}))}
const P={k:'#000',w:'#fff',g:'#808080',y:'#f2c94c',r:'#d9532a',b:'#2f6fc4',c:'#46c6d8',p:'#7a4fd0',o:'#e89b3a',l:'#c3c3c3'};
const ICONS={
 star:["......k.....",".....kwk....","kkkkkkwkkkk.",".kwwwwwwwk..","..kwwwwwk...","..kwwkwwk...",".kwk...kwk..","kk.......kk."],
 sel:["kkk.kkk.kkk.","k.........k.","............","k.........k.","k.........k.","............","k.........k.","kkk.kkk.kkk."],
 eraser:["......kkkkk.",".....kyyyyk.","....kyyyykk.","...kyyyyk.k.","..kwwwwk.k..",".kwwwwk.k...","kkkkkkkk....","............"],
 fill:["..kk........",".kwwk.......","kwbbwk......","kbbbbwk.....",".kbbbbwk.c..","..kbbbbk.cc.","...kbbk..cc.","....kk......"],
 pick:[".........kk.","........kbbk",".......kbbk.","......kwkk..",".....kwk....","....kwk.....","...kck......","..kk........"],
 zoom:["...kkkk.....","..kwcccwk...",".kwccccck...",".kcccccck...",".kcccccck...","..kccccck...","...kkkkkpp..","........ppp."],
 pencil:[".........kk.","........kok.",".......kyok.","......kyyk..",".....kyyk...","....kyyk....","...kwwk.....","..kkk......."],
 brush:["....kk......","...kyyk.....","...kyyk.....","...kggk.....","..kwwwwk....","..kwkwkk....","..kwkwkk....","..kkkkkk...."],
 spray:["..k.k.......",".k.k.k......","..k.k.......","...kkkk.....","..kppppk....","..kpwwpk....","..kppppk....","..kkkkkk...."],
 text:["...kkkk.....","..kk..kk....",".kk....kk...",".kkkkkkkk...",".kk....kk...",".kk....kk...",".kk....kk...","............"],
 line:["k...........",".k..........","..k.........","...k........","....k.......",".....k......","......k.....",".......k...."],
 curve:["....kk......","...k........","...k........","....kk......","......k.....","......k.....","....kk......","............"],
 rect:["kkkkkkkkk...","k.......k...","k.......k...","k.......k...","k.......k...","kkkkkkkkk...","............","............"],
 poly:["..kkkkk.....","..k...k.....",".k....k.....",".k...kkkk...","k.......k...","kkkkkkkkk...","............","............"],
 ellipse:["..kkkkk.....",".k.....k....","k.......k...","k.......k...",".k.....k....","..kkkkk.....","............","............"],
 rrect:[".kkkkkkk....","k.......k...","k.......k...","k.......k...","k.......k...",".kkkkkkk....","............","............"]
};
for(const name in ICONS){const b=document.createElement('button');b.className='bevbtn tool';b.title=name;b.setAttribute('aria-label',name);const c=document.createElement('canvas');c.width=12;c.height=8;icon(c,ICONS[name],P);b.append(c);
 b.tabIndex=-1;b.setAttribute('aria-hidden','true');$('tools').append(b)}
$('tools').firstChild.classList.add('on');
{const o=document.createElement('div');o.className='toolopt sunken';const im=new Image();im.id='curPrev';im.src=DRAWN[0];im.style.cssText='width:72px;height:72px;image-rendering:pixelated';o.append(im);$('tools').append(o)}
icon($('appIco'),["..kkkk..",".kyyyyk.","kyrrryyk","kyrrryyk","kyyyyyyk","kbbyyyyk",".kbbyyk.","..kkkk.."].map(r=>r),P);

/* ---------- item strip: one thumbnail per section ---------- */
SECTIONS.forEach((s,i)=>{const b=document.createElement('button');b.className='thumb';const im=new Image();im.src=DRAWN[i%3];im.alt='';b.append(im);b.append(document.createTextNode(s.title));b.onclick=()=>{setCursor(DRAWN[i%3],null,b,s.color);setMode(['grid','rank','single'][i],i%3)};$('strip').append(b)});

/* ---------- palette ---------- */
const COLORS=["#000000","#808080","#800000","#808000","#008000","#008080","#000080","#800080","#808040","#004040","#0080ff","#004080","#8000ff","#804000",
              "#ffffff","#c0c0c0","#ff0000","#ffff00","#00ff00","#00ffff","#0000ff","#ff00ff","#ffff80","#00ff80","#80ffff","#8080ff","#ff0080","#ff8040"];
COLORS.forEach(c=>{const b=document.createElement('button');b.className='sw';b.style.background=c;b.setAttribute('aria-label','Canvas colour '+c);
 b.onclick=()=>setCursor(tint(c),c,b,c);$('swatches').append(b)});


/* ---------- recolour the cursor item ---------- */
function hexRgb(h){h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function mix(a,b,t){return a.map((v,i)=>Math.round(v+(b[i]-v)*t))}
const BODY=[['#ff8f4d','base'],['#ffc08a','light'],['#c9531f','dark']].map(([h,k])=>[hexRgb(h),k]);
function tint(hex){const src=ITEMS[0];const c=document.createElement('canvas');c.width=src.naturalWidth;c.height=src.naturalHeight;const g2=c.getContext('2d');g2.drawImage(src,0,0);
 const d=g2.getImageData(0,0,c.width,c.height),p=d.data,base=hexRgb(hex),tone={base,light:mix(base,[255,255,255],.45),dark:mix(base,[0,0,0],.35)};
 for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;for(const [rgb,k] of BODY){if(Math.abs(p[i]-rgb[0])<6&&Math.abs(p[i+1]-rgb[1])<6&&Math.abs(p[i+2]-rgb[2])<6){const t=tone[k];p[i]=t[0];p[i+1]=t[1];p[i+2]=t[2];break}}}
 g2.putImageData(d,0,0);return c.toDataURL()}
function setCursor(src,fgColor,btn,label){cur.src=src;const pv=document.getElementById('curPrev');if(pv)pv.src=src;
 if(fgColor)$('fg').style.background=fgColor;
 document.querySelectorAll('.thumb.on,.sw.on').forEach(x=>x.classList.remove('on'));if(btn)btn.classList.add('on');
 $('statusText').textContent='Item colour changed'+(label&&!label.startsWith('#')?'':' to '+label)}
/* ---------- cursor ---------- */
let mx=-9999,my=-9999,hoverWord=null,dx0=-9999,dy0=-9999,dR=0;const area=$('canvasArea');
addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;const r=area.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
 $('coords').textContent=(mx>=0&&my>=0&&mx<=r.width&&my<=r.height)?Math.round(mx)+', '+Math.round(my):''});
addEventListener('pointerdown',()=>cur.classList.add('press'));addEventListener('pointerup',e=>{cur.classList.remove('press');if(e.pointerType==='touch'){mx=my=-9999}});addEventListener('pointercancel',e=>{if(e.pointerType==='touch'){mx=my=-9999}});

/* ---------- words + info dialog ---------- */
SECTIONS.forEach((s,i)=>{const w=document.createElement('div');w.className='word';s.label.split(/\n/).forEach((ln,k)=>{if(k)w.append(document.createElement('br'));w.append(document.createTextNode(ln))});w.style.left=s.x*100+'%';w.style.top=s.y*100+'%';w.style.setProperty('--c',s.color);
 w.addEventListener('pointerenter',()=>{w.classList.add('on');hoverWord=w;document.body.classList.add('overword');$('statusText').textContent=s.title+(s.when?' · '+s.when:'');if(!(wNotePin&&wNoteI===i))wNoteShow(i,false)});w.addEventListener('pointerleave',e=>{w.classList.remove('on');if(hoverWord===w){hoverWord=null;document.body.classList.remove('overword')}wNoteHide(e.pointerType!=='touch')});/* mouse: leaving the word always closes its note; touch: a tap keeps it until the next tap elsewhere */w.addEventListener('click',e=>{e.stopPropagation();wNoteShow(i,true)});area.insertBefore(w,$('items'))});
const PORT_SPOT={scatter:[[.34,.27],[.70,.52],[.30,.64]],grid:[[.34,.27],[.70,.52],[.30,.64]],rank:[[.34,.27],[.62,.64],[.30,.64]],single:[[.27,.86],[.73,.86],[.5,.13]]};
function areaPort(){const r=area.getBoundingClientRect();return r.height>r.width*1.15}
function fitWords(){const r=area.getBoundingClientRect(),pt=areaPort();area.querySelectorAll('.word').forEach((w,i)=>{const md=typeof mode!=='undefined'?mode:'scatter',pp=pt&&PORT_SPOT[md]&&PORT_SPOT[md][i],s=pp?{x:pp[0],y:pp[1]}:(md==='rank'&&i===1)?{x:.72,y:.74}:SECTIONS[i],hw=w.offsetWidth/2+12,hh=w.offsetHeight/2;w.style.left=Math.min(Math.max(s.x*r.width,hw),r.width-hw)+'px';w.style.top=Math.min(Math.max(s.y*r.height,hh),r.height-hh)+'px'})}
addEventListener('resize',fitWords);document.fonts.ready.then(fitWords);setTimeout(fitWords,300);
const seen=new Set();
/* the story of a word, shown as a note next to it while hovering (a click pins it) */
let wNoteI=-1,wNotePin=false;
function wNoteShow(i,pin){const s=SECTIONS[i],n=document.getElementById('wNote');if(!n)return;if(wNoteI!==i){wNoteI=i;n.innerHTML='';n.style.setProperty('--c',s.color);
  const h=document.createElement('h4');h.textContent=s.title;n.append(h);
  if(s.when){const m=document.createElement('p');m.className='meta';m.textContent=s.when+' · '+s.where;n.append(m)}
  if(s.desc){const d=document.createElement('p');d.className='desc';d.textContent=s.desc;n.append(d)}
  const hu=s.hue||[12,36],yl=hu[0]>=38&&hu[0]<60;for(const [lab,list] of (s.groups||[['Skills',s.skills||[]],['Tools',s.tools||[]]])){const L=document.createElement('div');L.className='lab';L.textContent=lab;const T=document.createElement('div');T.className='tags';
   list.forEach((t,k)=>{const c=document.createElement('span');c.textContent=t;c.style.background=`hsl(${hu[0]+(k*7)%(hu[1]-hu[0]+1)} ${yl?84:70}% ${yl?40:44}%)`;T.append(c)});n.append(L,T)}}
 n.classList.add('show');n.classList.toggle('pin',!!pin);wNotePin=!!pin;wNotePos();xNoteHide();if(!seen.has(i)){seen.add(i);if(seen.size>=SECTIONS.length)$('nextBtn').classList.add('ready')}}
function wNoteHide(force){if(wNotePin&&!force)return;wNotePin=false;wNoteI=-1;const n=document.getElementById('wNote');n&&n.classList.remove('show','pin')}
function wNotePos(){const n=document.getElementById('wNote');if(!n||wNoteI<0)return;const w=area.querySelectorAll('.word')[wNoteI];if(!w)return;const a=area.getBoundingClientRect(),ww=w.offsetWidth,wh=w.offsetHeight,
  l=a.left+w.offsetLeft-ww/2-ww*.1,r=a.left+w.offsetLeft+ww/2+ww*.1,cy=a.top+w.offsetTop,nw=n.offsetWidth,nh=n.offsetHeight;/* word box incl. its 1.2x hover scale */
 let L=r+12,lft=false,vert='';if(L+nw>a.right-6){L=l-12-nw;lft=true}
 let T=Math.max(a.top+6,Math.min(a.bottom-nh-6,cy-nh/2));/* centred on the word */T=Math.max(6,Math.min(innerHeight-nh-6,T));
 if(L<6){/* narrow screen: under the word, or over it if there is no room below */const cx=a.left+w.offsetLeft,top=cy-wh/2,bot=cy+wh/2;L=Math.max(6,Math.min(innerWidth-nw-6,cx-nw/2));lft=false;
  if(bot+12+nh<=innerHeight-6){T=bot+12;vert='vb'}else if(top-12-nh>=6){T=top-12-nh;vert='va'}else{T=Math.max(6,innerHeight-nh-6);vert='vb'}n.style.setProperty('--ax',Math.round(Math.max(10,Math.min(nw-30,cx-L-10)))+'px')}
 n.classList.toggle('vb',vert==='vb');n.classList.toggle('va',vert==='va');n.classList.toggle('lft',lft);n.style.left=Math.round(L)+'px';n.style.top=Math.round(T)+'px';n.style.setProperty('--ay',Math.round(Math.max(6,Math.min(nh-26,cy-T-10)))+'px')}
addEventListener('click',e=>{if(wNotePin&&!e.target.closest('#wNote,.word'))wNoteHide(true)});addEventListener('keydown',e=>{if(e.key==='Escape')wNoteHide(true)});addEventListener('resize',()=>wNotePos());
function openInfo(s,i){xNoteHide();seen.add(i);if(seen.size>=SECTIONS.length)$('nextBtn').classList.add('ready');$('infoT').textContent=s.title.toLowerCase().replace(/\s+/g,'_')+'.txt - LizNotes';$('infoH').textContent=s.title;$('infoH').style.color=s.color;$('infoImg').src=DRAWN[i%3];
 const b=$('infoB');b.innerHTML='';$('infoH').style.display=s.when?'none':'';
 if(s.when){const p=document.createElement('p');p.className='meta';p.innerHTML='<b></b> · <span></span>';p.querySelector('b').textContent=s.when;p.querySelector('span').textContent=s.where;b.append(p);if(s.desc){const d=document.createElement('p');d.className='desc';d.textContent=s.desc;b.append(d)}
  for(const [lab,list] of (s.groups||[['Skills',s.skills],['Tools',s.tools]])){const h=document.createElement('div');h.className='chiplab';h.textContent=lab;b.append(h);const row=document.createElement('div');row.className='chips';row.style.setProperty('--c',s.color);
   for(const t of list){const c=document.createElement('button');c.className='bevbtn chip';c.textContent=t;const hu=s.hue||[12,36],yl=hu[0]>=38&&hu[0]<60;c.style.setProperty('--c',`hsl(${hu[0]+Math.random()*(hu[1]-hu[0])|0} ${(yl?82:68)+Math.random()*(yl?14:22)|0}% ${(yl?40:42)+Math.random()*(yl?8:12)|0}%)`);row.append(c)}b.append(row)}}
 else for(const t of s.body){const p=document.createElement('p');p.textContent=t;b.append(p)}$('info').classList.add('show');$('ok').focus()}
const closeInfo=()=>$('info').classList.remove('show');$('close').onclick=closeInfo;$('ok').onclick=closeInfo;$('info').addEventListener('click',e=>{if(e.target.id==='info')closeInfo()});addEventListener('keydown',e=>{if(e.key==='Escape')closeInfo()});

/* ---------- items: firework launch, cover the canvas, dig ---------- */
const cv=$('items'),g=cv.getContext('2d');let W=0,H=0,items=[],started=false,t0=0,sparks=[],fired=new Set();
function resize(){const r=area.getBoundingClientRect();const D=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;g.setTransform(D,0,0,D,0,0);g.imageSmoothingEnabled=false;if(started)layout(false)}
addEventListener('resize',resize);
function layout(fresh){const gap=ITEM_SIZE*0.55,cols=Math.ceil(W/gap)+1,rows=Math.ceil(H/gap)+1,homes=[];
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)homes.push([c*gap+(r%2?gap/2:0)+(Math.random()-.5)*gap*.5,r*gap+(Math.random()-.5)*gap*.5]);homes.sort(()=>Math.random()-.5);
 if(!fresh){items.forEach((it,i)=>{const h=homes[i%homes.length];it.sx=h[0];it.sy=h[1]});applyMode();return}
 const B=5;items=homes.map((h,i)=>{const b=i%B,lx=W*(.12+.76*b/(B-1))+(Math.random()-.5)*40;return{hx:h[0],hy:h[1],sx:h[0],sy:h[1],sr:Math.floor(Math.random()*4)*Math.PI/2,ta:1,ca:1,wait:Math.random()*.35,lx,ly:H+ITEM_SIZE,bx:lx+(Math.random()-.5)*W*.15,by:H*(.18+Math.random()*.25),delay:b*.3+Math.random()*.35,dur:1+Math.random()*.6,rot:Math.floor(Math.random()*4)*Math.PI/2,spin:(Math.random()-.5)*10,ox:0,oy:0,s:Math.random()<.5?1:1.2,v:Math.floor(Math.random()*3),burst:b,done:false}});items.forEach(it=>{it.rot=it.sr;it.ts=Math.round(ITEM_SIZE*it.s/48)*48||48;it.cs=it.ts;it.sv=it.v});sparks=[];applyMode()}
/* ---------- layout modes (thumb clicks) ---------- */
let mode='scatter',heroV=0,modeT=0;
const WORD_SHOW={grid:[0],rank:[1],single:[0,1,2]},WORD_LIT={single:[2]},WORD_OFF={single:[0,1]};
function wordState(){fitWords();area.querySelectorAll('.word').forEach((w,i)=>{const sh=WORD_SHOW[mode];w.classList.toggle('hid',!!sh&&!sh.includes(i));w.classList.toggle('lit',(WORD_LIT[mode]||[]).includes(i));w.classList.toggle('off',(WORD_OFF[mode]||[]).includes(i))})}
function wordBox(i){const w=area.querySelectorAll('.word')[i];if(!w)return null;const a=area.getBoundingClientRect(),r=w.getBoundingClientRect();return[r.left-a.left,r.top-a.top,r.right-a.left,r.bottom-a.top]}
function clearAround(cells,i,pad){const b=wordBox(i);if(!b)return cells;return cells.filter(c=>c[3]!=null||c[0]<b[0]-pad||c[0]>b[2]+pad||c[1]<b[1]-pad||c[1]>b[3]+pad)}
function tipPos(){const t=$('tip'),r=$('strip').getBoundingClientRect(),row=r.width>r.height*1.5;t.classList.toggle('up',row);if(row){t.style.left=(r.left+12)+'px';t.style.top=(r.bottom+14)+'px'}else{t.style.left=(r.right+14)+'px';t.style.top=(r.top+10)+'px'}const d=$('tipDim');Object.assign(d.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})}
let tipDone=false;function showTip(){if(tipDone||mode!=='scatter'||!$('zone').hidden||!$('story').hidden)return;tipPos();$('tip').classList.add('show')}
function hideTip(){tipDone=true;const t=document.getElementById('tip');t&&t.classList.remove('show');xNoteHide();wNoteHide(true)}
/* "Click here to explore": shown after the Production House button, next to the revealed word, until the word is opened or the note is closed */
let xNoteOff=false,xNoteTm=0;
const XI={grid:0,rank:1,single:2},xIdx=()=>XI[mode]??0,xOff=new Set();
function xNotePos(){const n=document.getElementById('xNote'),w=area.querySelectorAll('.word')[xIdx()];if(!n||!n.classList.contains('show')||!w)return;const r=w.getBoundingClientRect();
 let L=r.right+14,T=r.top+r.height/2-n.offsetHeight/2;const below=L+n.offsetWidth>innerWidth-8;n.classList.toggle('below',below);if(below){L=Math.max(8,Math.min(innerWidth-n.offsetWidth-8,r.left+r.width/2-n.offsetWidth/2));T=r.bottom+14}
 n.style.left=Math.round(L)+'px';n.style.top=Math.round(T)+'px';
 const X=document.getElementById('xLift');if(X&&X.firstChild){const a=area.getBoundingClientRect();Object.assign(X.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});X.firstChild.style.left=w.style.left;X.firstChild.style.top=w.style.top}}
function xNoteShow(){if(!(mode in XI)||mode!=='grid'||xOff.has(xIdx())||seen.has(xIdx())||!$('zone').hidden||!$('story').hidden||!$('aiPage').hidden||$('info').classList.contains('show'))return;$('xNoteT').textContent=matchMedia('(hover:hover)').matches?'Hover here to explore':'Touch here to explore';$('xNote').classList.add('show');
 const X=document.getElementById('xLift'),w=area.querySelectorAll('.word')[xIdx()];if(X&&w){X.innerHTML='';const c=w.cloneNode(true);X.append(c);X.classList.add('on');if(X._mo)X._mo.disconnect();X._mo=new MutationObserver(()=>{c.className=w.className});X._mo.observe(w,{attributes:true,attributeFilter:['class']})}xNotePos()}
function xNoteHide(){clearTimeout(xNoteTm);const n=document.getElementById('xNote');n&&n.classList.remove('show');const X=document.getElementById('xLift');if(X){X.classList.remove('on');X.innerHTML='';if(X._mo){X._mo.disconnect();X._mo=null}}}
const isPhoneUI=()=>matchMedia('(max-width:820px),(max-height:500px)').matches;
const snap48=v=>Math.max(48,Math.round(v/48)*48);
function setMode(m,v){mode=m;heroV=v;modeT=performance.now();hideTip();wordState();applyMode();if(m in XI)xNoteTm=setTimeout(xNoteShow,1100);
 $('statusText').textContent={grid:'Layout: grid · all items the same size',rank:'Layout: 1 big, 1 medium, the rest small',single:'Layout: one item left'}[m]}
function newItem(){const it={hx:W/2,hy:H/2,sx:Math.random()*W,sy:Math.random()*H,sr:0,rot:0,ta:0,ca:0,wait:Math.random()*.35,s:1,v:Math.floor(Math.random()*3),ox:0,oy:0,done:true,ts:96,cs:0,cr:0,delay:0,dur:1};it.sv=it.v;it.cx=it.sx;it.cy=it.sy;items.push(it);return it}
function hideRest(from){for(let i=from;i<items.length;i++){const it=items[i];it.ta=0;it.ts=Math.max(48,it.ts);}}
function applyMode(){if(!W)return;
 if(mode==='scatter'){items.forEach(it=>{it.hx=it.sx;it.hy=it.sy;it.rot=it.sr;it.ta=1;it.v=it.sv;it.ts=Math.round(ITEM_SIZE*it.s/48)*48||48});return}
 const cells=[];let k=0;
 if(mode==='grid'){const S=snap48(ITEM_SIZE),gap=S*.86,cols=Math.ceil(W/gap)+1,rows=Math.ceil(H/gap)+1,x0=(W-(cols-1)*gap)/2,y0=(H-(rows-1)*gap)/2;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)cells.push([x0+c*gap,y0+r*gap,S,null]);}
 else if(mode==='rank'){const m=Math.min(W,H),B=snap48(m*.62),M=snap48(m*.34),S=72;
  const pt=H>W*1.15,big=pt?[[W*.32,H*.36,B,heroV],[W*.74,H*.12,M,(heroV+1)%3]]:[[W*.3,H*.48,B,heroV],[W*.7,H*.28,M,(heroV+1)%3]];big.forEach(b=>cells.push(b));
  const gap=S*1.15,cols=Math.ceil(W/gap)+1,rows=Math.ceil(H/gap)+1;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=c*gap+(r%2?gap/2:0),y=r*gap;if(big.some(b=>Math.hypot(x-b[0],y-b[1])<b[2]*.5+S*.2))continue;cells.push([x,y,S,null])}}
 else{const pt=H>W*1.15,S1=pt?snap48(Math.min(W*.62,H*.36)):snap48(Math.min(W,H)*.6);cells.push([W/2,H/2,S1,heroV])}
 if(mode==='grid'){const f=clearAround(cells,0,snap48(ITEM_SIZE)*.45);cells.length=0;f.forEach(c=>cells.push(c))}
 if(mode==='rank'){const f=clearAround(cells,1,40);cells.length=0;f.forEach(c=>cells.push(c))}
 if(mode==='grid'&&cells.length>3){let bi=2,bd=1e9;cells.forEach((c,i)=>{const d=Math.hypot(c[0]-W*.6,c[1]-H*.5);if(d<bd){bd=d;bi=i}});const t=cells[2];cells[2]=cells[bi];cells[bi]=t}
 while(items.length<cells.length)newItem();
 const order=items.map((it,i)=>i);
 cells.forEach((c,i)=>{const it=items[order[i]];it.hx=c[0];it.hy=c[1];it.ts=c[2];it.rot=0;it.ta=1;it.v=c[3]==null?it.sv:c[3]});
 hideRest(cells.length)}
/* one lucky item wears a smile (drawn on the 48-cell sprite grid) */
const FACE=[[20,19,'k'],[20,20,'k'],[27,19,'k'],[27,20,'k'],[18,22,'p'],[29,22,'p'],[19,23,'k'],[28,23,'k'],[20,24,'k'],[27,24,'k'],[21,25,'k'],[22,25,'k'],[23,25,'k'],[24,25,'k'],[25,25,'k'],[26,25,'k']];
function smile(s){const k=s/48;for(const [x,y,c] of FACE){g.fillStyle=c==='k'?'#120c2c':'#ff7aa8';g.fillRect(Math.round((x-24)*k),Math.round((y-24)*k),Math.ceil(k),Math.ceil(k))}}
const ease=t=>1-Math.pow(1-t,3);
const SPARK=['#2f6fc4','#ffffff','#d9532a','#f2c94c'];
function frame(now){const t=(now-t0)/1000;g.clearRect(0,0,W,H);
 let tx0=mx,ty0=my,tR=DIG_RADIUS;
 if(hoverWord){const wr=hoverWord.getBoundingClientRect(),ar=area.getBoundingClientRect();tx0=wr.left-ar.left+wr.width/2;ty0=wr.top-ar.top+wr.height/2;tR=Math.max(DIG_RADIUS,Math.hypot(wr.width/2,wr.height/2)+ITEM_SIZE*0.75)}
 if(dx0<-9000){dx0=tx0;dy0=ty0}dx0+=(tx0-dx0)*.25;dy0+=(ty0-dy0)*.25;dR+=(tR-dR)*.2;
 const R=dR,R2=R*R,mx2=dx0,my2=dy0;
 for(const it of items){if(it.skip)continue;let x,y,rot;const lt=(t-it.delay)/it.dur;
  if(reduce||lt>=1){if(!it.done||it.cx==null){it.cx=it.hx;it.cy=it.hy;it.cr=it.rot;it.done=true}
   const kk=(now-modeT)/1000>it.wait?.12:0;it.cx+=(it.hx-it.cx)*kk;it.cy+=(it.hy-it.cy)*kk;it.cs+=(it.ts-it.cs)*kk;it.cr+=(it.rot-it.cr)*kk;it.ca+=(it.ta-it.ca)*(kk*1.2);
   x=it.cx;y=it.cy;rot=it.cr;if(it.ca<.02&&it.ta===0)continue}else if(lt<=0)continue;
  else if(lt<.35){const k=ease(lt/.35);x=it.lx+(it.bx-it.lx)*k;y=it.ly+(it.by-it.ly)*k;rot=it.spin*lt;
   if(lt>.3&&!fired.has(it.burst)){fired.add(it.burst);for(let n=0;n<26;n++){const a=Math.random()*6.28,v=80+Math.random()*220;sparks.push({x:it.bx,y:it.by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,c:SPARK[n%4]})}}}
  else{const k=ease((lt-.35)/.65),cx=(it.bx+it.hx)/2,cy=Math.min(it.by,it.hy)-120;x=(1-k)*(1-k)*it.bx+2*(1-k)*k*cx+k*k*it.hx;y=(1-k)*(1-k)*it.by+2*(1-k)*k*cy+k*k*it.hy;rot=it.spin*(1-k)+it.rot*k}
  let tx=0,ty=0;if(it.done&&mx>-9000){const dx=x-mx2,dy=y-my2,d2=dx*dx+dy*dy;if(d2<R2){const d=Math.sqrt(d2)||1,f=(R-d)*1.15;tx=dx/d*f;ty=dy/d*f}}
  it.ox+=(tx-it.ox)*.18;it.oy+=(ty-it.oy)*.18;const s=it.done?Math.round(it.cs/4)*4:(Math.round(ITEM_SIZE*it.s/48)*48||48),q=Math.PI/8;
  g.save();g.globalAlpha=it.done?Math.min(1,it.ca):1;g.translate(Math.round(x+it.ox),Math.round(y+it.oy));g.rotate(Math.round((rot+it.ox*.004)/q)*q);const sm=mode==='rank'?it===items[1]:(it===items[0]||it===items[2]),keep=mode==='grid'?sm:mode==='rank'?(it===items[0]||it===items[1]):true;g.drawImage(keep?ITEMS[it.v]:gray(it.v),-s/2,-s/2,s,s);if(sm)smile(s);g.restore()}
 for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.l+=1/60;p.vy+=260/60;p.x+=p.vx/60;p.y+=p.vy/60;if(p.l>.9){sparks.splice(i,1);continue}g.fillStyle=p.c;g.fillRect(Math.round(p.x/4)*4,Math.round(p.y/4)*4,6,6)}
 requestAnimationFrame(frame)}
function start(){if(started)return;started=true;document.body.classList.add('play');$('intro').classList.remove('show');resize();layout(true);t0=performance.now();requestAnimationFrame(frame);setTimeout(showTip,3200)}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=start);

/* ---------- product zone (page 3) ----------
   Add videos per category: paste a YouTube link or the 11-character video id.
   e.g. {url:"https://youtu.be/XXXXXXXXXXX", title:"My video"} */
const ZONE=[
 {name:"Infographic Video",videos:[{url:"https://www.youtube.com/watch?v=O1nmXeug_pY",title:"Infographic Video Explanation",role:["Art direction, working with copywriters and illustrators", "Animation", "Post-production editing"]},{url:"https://www.youtube.com/watch?v=IXleFcSKCwc",title:"Yamaha Advertising Video",role:["Storyboarding", "Animation"]},{url:"https://www.youtube.com/watch?v=zyMS13KhiXM",title:"Green Solution for Architecture",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=wjqtk-IKeuQ",title:"Animal-Free Solutions Introduction",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=sdDpIZUNT_Y",title:"VinFast Promotion",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=I5TWoSwzKUE",title:"One-Stop Virtual Lab by Lambda Biologics",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=kAGSqg0BPSs",title:"Biobank Promotion",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=aIEZ-nWqnh0",title:"MyLab: 60-Second Guide",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=owizo2I2S88",title:"PetsPort App",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]},{url:"https://www.youtube.com/watch?v=7n5nktxGQCQ",title:"ITC E-Invoice Explanation",role:["Video scripting", "Storyboarding", "Collaborating with illustrators", "Animation"]}]},
 {name:"LED Visual",videos:[{url:"https://www.youtube.com/watch?v=-PkMazyViC8",title:"Better Choice Awards: LED Visual 1",role:["Animation"]},{url:"https://www.youtube.com/watch?v=mpa_SF8yAuQ",title:"Better Choice Awards: LED Visual 2",role:["Animation"]},{url:"https://www.youtube.com/watch?v=-gFYszixj5o",title:"Better Choice Awards: LED Visual 3",role:["Animation"]},{url:"https://www.youtube.com/watch?v=J8nWYPwL758",title:"Better Choice Awards: LED Visual 4",role:["Animation"]}]},
 {name:"3D Video",videos:[{url:"https://www.youtube.com/watch?v=KS7AEcFjPhE",title:"Intro for AFI with Curie",role:["Scriptwriting", "Choreography", "Character concept", "Design style direction", "Project management"]},{url:"https://www.youtube.com/watch?v=0FP4aG0a_tg",title:"Hair Organoid Growth",role:["Co-creating with Claude AI"]},{url:"https://www.youtube.com/watch?v=PTK-AJT28wQ",title:"Normal Organoid",role:["Co-creating with Claude AI"]},{url:"https://www.youtube.com/watch?v=gRKW8QZhHxI",title:"Cancer Organoid",role:["Co-creating with Claude AI"]}]},
 {name:"Animation Video",videos:[{url:"https://www.youtube.com/watch?v=sdDpIZUNT_Y",title:"VinFast Advertising Video",role:["Video scripting","Storyboarding","Collaborating with illustrators","Animation"]},{url:"https://www.youtube.com/watch?v=YYGF48Pkqes",title:"Thank You Little Ones",role:["Video scripting","Storyboarding","Collaborating with illustrators","Animation"]}]},
 {name:"AR",vertical:true,videos:[{url:"https://www.youtube.com/shorts/X8EIy3xIIrI",title:"Festive Room AR Filter",role:["AR production"]},{url:"https://www.youtube.com/shorts/gzqUfZ-rREI",title:"Lucky Envelope AR Filter",role:["AR production"]},{url:"https://www.youtube.com/shorts/78CdkYizJmM",title:"Car Choice Awards AR Filter",role:["AR production"]},{url:"https://www.youtube.com/shorts/JFOxmwcjKAI",title:"Bộ Bài Diện AR Filter",role:["AR production"]},{url:"https://www.youtube.com/shorts/vtAX-fWAI_s",title:"Bộ Bài Diện AR Game",role:["AR production"]}]},
 {name:"Edit Video",videos:[{url:"https://www.youtube.com/watch?v=qgGIZsg0bvs",title:"Lambda Awards Introduction",role:["Animation","Video editing"]},{url:"https://www.youtube.com/watch?v=RiGhlW9Uhvk",title:"Teaser for the 2023 International Innovation Exhibition",role:["Animation","Video editing"]},{url:"https://www.youtube.com/watch?v=6lwfbEyQaOY",title:"Marketing Trends 2024 by Athena CM Agency",role:["Animation","Video editing"]},{url:"https://www.youtube.com/watch?v=6kaI8tKJ4Qk",title:"VinFast's New App",role:["Animation","Video editing"]},{url:"https://www.youtube.com/watch?v=ngacGSQcPNU",title:"Trang Tien Ice Cream Rebranding Campaign Recap",role:["Animation","Video editing"]},{url:"https://www.youtube.com/watch?v=y80gQlMzJTI",title:"Sao Thai Duong Campaign Recap",role:["Animation","Video editing"]},{url:"https://www.youtube.com/watch?v=34GsDSZJ2F4",title:"Da Huong Community Outreach Program Ad",role:["Animation","Video editing"]}]}
];
function ytId(u){if(!u)return null;const m=String(u).match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(u)?u:null)}
let zIdx=0;
ZONE.forEach((c,i)=>{const b=document.createElement('button');b.className='bevbtn zcat';b.innerHTML='<b></b><span></span>';b.querySelector('b').textContent=(i+1)+'.';b.querySelector('span').textContent=c.name;b.onclick=()=>showCat(i);$('zcats').append(b)});
function play(id,card,v){const I=$('zInfo');if(v){document.querySelector('.zhead').after(I);I.hidden=false;const d=$('zInfoD');d.innerHTML='';if(v.role&&v.role.length){const h=document.createElement('b');h.className='rl';h.textContent='My role:';const u=document.createElement('ul');v.role.forEach(r=>{const li=document.createElement('li');li.textContent=r;u.append(li)});d.append(h,u)}else d.textContent=v.desc||'My role in this project: description coming soon.';d.classList.toggle('ph',!v.desc&&!(v.role&&v.role.length))}else I.hidden=true;$('zPlayer').innerHTML='';const ph=isPhoneUI(),f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+id+(ph?'?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist='+id+'&rel=0':'?rel=0&playsinline=1');if(ph){const tp=document.createElement('button');tp.type='button';tp.className='ztap';tp.setAttribute('aria-label','Watch full screen');tp.onclick=()=>vFull(id);$('zPlayer').append(tp)}f.title='YouTube video';f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;$('zPlayer').append(f);
 document.querySelectorAll('.vcard.on').forEach(x=>x.classList.remove('on'));if(card)card.classList.add('on')}
function showCat(i){zIdx=i;const c=ZONE[i];document.querySelectorAll('.zcat').forEach((b,k)=>b.classList.toggle('on',k===i));
 $('zCat').textContent=c.name;$('zPlayer').classList.toggle('vert',!!c.vertical);const vids=c.videos.map(v=>({id:ytId(v.url||v.id),title:v.title||'',desc:v.desc||'',role:v.role||null})).filter(v=>v.id);const I0=$('zInfo');I0.hidden=true;document.querySelector('.zright').append(I0);
 $('zCount').textContent=vids.length?vids.length+(vids.length>1?' videos':' video'):'';
 $('zPlayer').innerHTML='<div class="nosig">NO SIGNAL<br><small>'+(vids.length?'pick a video below':'videos coming soon')+'</small></div>';
 const L=$('zList');L.innerHTML='';
 if(!vids.length){for(let k=0;k<3;k++){const d=document.createElement('div');d.className='bevbtn vcard empty';d.innerHTML='<div class="vthumb">[ video ]</div><div class="vtitle">Coming soon</div>';L.append(d)}}
 vids.forEach((v,k)=>{const b=document.createElement('button');b.dataset.k=k;b.className='bevbtn vcard';const t=document.createElement('div');t.className='vthumb';t.style.backgroundImage='url(https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg)';const n=document.createElement('div');n.className='vtitle';n.textContent=v.title||('Video '+(k+1));b.append(t,n);b.onclick=()=>{play(v.id,b,v);if(isPhoneUI())$('zPlayer').scrollIntoView({block:'center',behavior:'smooth'})};L.append(b)});
 $('statusText').textContent='Product zone · '+c.name;zsGo(i);
 if(vids.length)play(vids[0].id,L.querySelector('.vcard'),vids[0])}
function showZone(){if(!$('aiPage').hidden)hideAI();document.body.classList.add('inzone');$('zone').hidden=false;$('appTitle').textContent='product_zone - LizPlayer';showCat(zIdx);if(zBigPlace())$('zBig').classList.add('on')}
function hideZone(){document.body.classList.remove('inzone');$('zone').hidden=true;$('zPlayer').innerHTML='';$('appTitle').textContent='liz_ai_world - LizPaint';$('statusText').textContent='Back in Liz AI world';resize();fitWords()}
/* brands on the 10 years page: add {name, src, h} (h = relative logo height) */
const BRANDS=[
 {name:"Diana",src:"assets/brands/diana.png",h:1.15},
 {name:"Lazada",src:"assets/brands/lazada.png",h:1.45},
 {name:"Yamaha",src:"assets/brands/yamaha.png",h:0.72},
 {name:"VinFast",src:"assets/brands/vinfast.png",h:1.45},
 {name:"Honda",src:"assets/brands/honda.png",h:1.2},
 {name:"Prospan",src:"assets/brands/prospan.png",h:0.8},
 {name:"Hoa Linh",src:"assets/brands/hoa-linh.png",h:1.1,br:1},
 {name:"Organoid Sciences",src:"assets/brands/organoid-sciences.png",h:0.95},
 {name:"Lambda Biologics",src:"assets/brands/lambda-biologics.png",h:0.8}
];
/* ---------- story page: 10 years + stretched star ---------- */
let storyAutoTm=0;/* Product menu: show the 10 years page, then move on to the product zone by itself */
function storyAuto(){showStory()}
let storySkip=false,storySeen=false,storyFaces=null;/* once page 2 has been seen, coming back shows it finished (no typing, no fly-in) */const STORY='10 years working as a creative designer';let storyT=0,storyRaf=0,headSpr=null,storyNoStar=false;
let storyV=0;/* page-2 expressions: normal -> smiling eyes -> kiss -> wink */
const F_BLUSH=[[18,22,'p'],[29,22,'p']],F_BLUSH2=[[17,22,'p'],[18,22,'p'],[29,22,'p'],[30,22,'p']],F_SMILE=[[19,23,'k'],[28,23,'k'],[20,24,'k'],[27,24,'k'],[21,25,'k'],[22,25,'k'],[23,25,'k'],[24,25,'k'],[25,25,'k'],[26,25,'k']],
 F_HAPPY=[[19,20,'k'],[20,19,'k'],[21,20,'k'],[26,20,'k'],[27,19,'k'],[28,20,'k']];
const FACES={smile:[...F_HAPPY,...F_BLUSH,...F_SMILE],kiss:[...F_HAPPY,...F_BLUSH2,[23,22,'k'],[24,22,'k'],[25,23,'k'],[24,24,'k'],[25,25,'k'],[23,26,'k'],[24,26,'k']],wink:[[20,19,'k'],[20,20,'k'],[26,20,'k'],[27,20,'k'],[28,20,'k'],...F_BLUSH,...F_SMILE]};
function makeHead(v=storyV,face=FACE){const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(ITEMS[v],0,0,48,48);for(const [px,py,col] of face){x.fillStyle=col==='k'?'#120c2c':'#ff7aa8';x.fillRect(px,py,1,1)}return c}
function blueHands(x){/* hands: blue fill, dark-blue stroke */const im=x.getImageData(0,0,48,48),d=im.data,A=(i,j)=>i<0||j<0||i>47||j>47?null:d[(j*48+i)*4+3]>128,O=(i,j)=>{if(!A(i,j))return false;const k=(j*48+i)*4;return d[k]>150&&d[k+1]>60},S=(i,j)=>A(i,j)&&!O(i,j);
 const kind=new Uint8Array(48*48);/* 1 = hand interior, 2 = hand stroke, 3 = hand stripe */
 for(let j=0;j<48;j++)for(let i=0;i<48;i++){if(A(i,j)||Math.hypot(i-23.5,j-23.5)<15)continue;let n=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){for(let s=1;s<7;s++){const ii=i+dx*s,jj=j+dy*s;if(ii<0||jj<0||ii>47||jj>47){if(s>1||true){n+=dy<0||dx<0?.5:0}break}if(O(ii,jj))break;if(S(ii,jj)){n++;break}}}if(n>=3)kind[j*48+i]=1}
 for(let pass=0;pass<2;pass++)for(let q=0;q<48*48;q++){if(kind[q]!==1)continue;const i=q%48,j=q/48|0;let c=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+dx,jj=j+dy;if(ii>=0&&jj>=0&&ii<48&&jj<48&&(kind[jj*48+ii]===1||S(ii,jj)))c++}if(c<3)kind[q]=0}
 for(let j=0;j<48;j++)for(let i=0;i<48;i++){if(!S(i,j)||Math.hypot(i-23.5,j-23.5)<13)continue;let near=false;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const ii=i+dx,jj=j+dy;if(ii>=0&&jj>=0&&ii<48&&jj<48&&kind[jj*48+ii]===1)near=true}if(!near)continue;const k=(j*48+i)*4,L=(d[k]+d[k+1]+d[k+2])/3;kind[j*48+i]=L<40?2:3}
 for(let q=0;q<48*48;q++){if(kind[q]!==1)continue;const i=q%48,j=q/48|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+dx,jj=j+dy;if(ii<0||jj<0||ii>47||jj>47||(!A(ii,jj)&&!kind[jj*48+ii])){kind[q]=4;break}}}
 const col={1:[90,150,255],2:[58,58,208],3:[58,58,208],4:[58,58,208]};for(let q=0;q<48*48;q++){const t=kind[q];if(!t||t===1)continue;const c=col[t];d[q*4]=c[0];d[q*4+1]=c[1];d[q*4+2]=c[2];d[q*4+3]=255}x.putImageData(im,0,0);return kind}
/* split the blue-handed star into a body + 6 springy hands */
const _balls={};function ballSpr(col,r){const key=col+r;if(_balls[key])return _balls[key];const c=document.createElement('canvas'),D=r*2+2;c.width=c.height=D;const x=c.getContext('2d'),n=parseInt(col.slice(1),16),R0=n>>16,G0=n>>8&255,B0=n&255,sh=f=>`rgb(${Math.round(R0*f)},${Math.round(G0*f)},${Math.round(B0*f)})`,li=f=>`rgb(${Math.round(R0+(255-R0)*f)},${Math.round(G0+(255-G0)*f)},${Math.round(B0+(255-B0)*f)})`;
 for(let j=0;j<D;j++)for(let i=0;i<D;i++){const dx=i+.5-(r+1),dy=j+.5-(r+1),d=Math.hypot(dx,dy);if(d>r+.2)continue;let col2;if(d>r-1)col2='#120c2c';else{const l=(-dx-dy)/(r*1.4)+.1-(d/r)*.35;col2=l>.55?li(.55):l>.2?col:l>-.15?sh(.78):sh(.55)}x.fillStyle=col2;x.fillRect(i,j,1,1)}
 const hx=Math.round(r*.55),hy=Math.round(r*.5),hs=Math.max(1,Math.round(r*.3));x.fillStyle='#ffffff';x.fillRect(hx,hy,hs,hs);if(r>4){x.fillRect(hx+hs,hy,1,1)}return _balls[key]=c}
function springStar(){const c=makeHead(),x=c.getContext('2d'),kind=blueHands(x),im=x.getImageData(0,0,48,48),pts=[];
 for(let q=0;q<48*48;q++)if(kind[q]>1){const i=q%48,j=q/48|0;pts.push({q,i,j,a:Math.atan2(j-23.5,i-23.5)})}
 pts.sort((u,v)=>u.a-v.a);let groups=[[pts[0]]];for(let k=1;k<pts.length;k++){if(pts[k].a-pts[k-1].a>.35)groups.push([]);groups[groups.length-1].push(pts[k])}
 if(groups.length>1&&(pts[0].a+6.2832)-pts[pts.length-1].a<.35){groups[0]=groups.pop().concat(groups[0])}
 const body=document.createElement('canvas');body.width=body.height=48;const bi=new ImageData(new Uint8ClampedArray(im.data),48,48);
 const hands=groups.filter(g=>g.length>4).map(g=>{const hc=document.createElement('canvas');hc.width=hc.height=48;const hx=hc.getContext('2d'),hd=hx.createImageData(48,48);let mx=0,my=0,rmin=99;
  for(const p of g){for(let n=0;n<4;n++){hd.data[p.q*4+n]=im.data[p.q*4+n];}bi.data[p.q*4+3]=0;mx+=p.i;my+=p.j;rmin=Math.min(rmin,Math.hypot(p.i-23.5,p.j-23.5))}
  hx.putImageData(hd,0,0);const dc=document.createElement('canvas');dc.width=dc.height=48;const dd=new ImageData(new Uint8ClampedArray(hd.data),48,48);for(let q=0;q<dd.data.length;q+=4)if(dd.data[q+3]&&dd.data[q]===58&&dd.data[q+1]===58&&dd.data[q+2]===208){dd.data[q]=28;dd.data[q+1]=20;dd.data[q+2]=102}dc.getContext('2d').putImageData(dd,0,0);
  mx/=g.length;my/=g.length;const dl=Math.hypot(mx-23.5,my-23.5)||1;return{c:hc,cd:dc,dx:(mx-23.5)/dl,dy:(my-23.5)/dl,r:rmin}});
 body.getContext('2d').putImageData(bi,0,0);return{body,hands}}
function drawSpring(ss,t){const M=14,W=48+M*2,c=ss.comp||(ss.comp=document.createElement('canvas'));c.width=c.height=W;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 const kd=ss.kd||0;x.fillStyle=kd?`rgb(${Math.round(58+(28-58)*kd)},${Math.round(58+(20-58)*kd)},${Math.round(208+(102-208)*kd)})`:'#3a3ad0';ss.hands.forEach((hd,k)=>{const d=Math.round(2+2*Math.sin(t*6.5+k*1.05)+(hd.kick||0));if(d<1)return;const px=-hd.dy,py=hd.dx,ax=24+M+hd.dx*(hd.r-2),ay=24+M+hd.dy*(hd.r-2),L0=d+2,turns=Math.max(1,Math.round(L0/3)),pts=[[ax,ay]];
  for(let s=1;s<turns*2;s++){const f=s/(turns*2),z=(s%2?1:-1)*2.5;pts.push([ax+hd.dx*L0*f+px*z,ay+hd.dy*L0*f+py*z])}pts.push([ax+hd.dx*L0,ay+hd.dy*L0]);
  for(let s=1;s<pts.length;s++){const[x0,y0]=pts[s-1],[x1,y1]=pts[s],n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2)+1;for(let m=0;m<=n;m++){x.fillRect(Math.round(x0+(x1-x0)*m/n-.5),Math.round(y0+(y1-y0)*m/n-.5),1,1)}}
  hd.d=d});
 x.drawImage(ss.body,M,M);ss.hands.forEach(hd=>{const hx2=M+Math.round(hd.dx*(hd.d||0)),hy2=M+Math.round(hd.dy*(hd.d||0));x.drawImage(hd.c,hx2,hy2);if(kd&&hd.cd){x.globalAlpha=kd;x.drawImage(hd.cd,hx2,hy2);x.globalAlpha=1}});return c}
function bez(p,t){const u=1-t;return[u*u*u*p[0][0]+3*u*u*t*p[1][0]+3*u*t*t*p[2][0]+t*t*t*p[3][0],u*u*u*p[0][1]+3*u*u*t*p[1][1]+3*u*t*t*p[2][1]+t*t*t*p[3][1]]}
function sample(p,a,b){const pts=[];const n=160;for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;pts.push(bez(p,t))}return pts}
function disc(x,cx,cy,r){const R=Math.ceil(r);for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++)if(dx*dx+dy*dy<=r*r+.3)x.fillRect(Math.round(cx)+dx,Math.round(cy)+dy,1,1)}
function drawStory(now){const cv=$('sCv'),A=$('sArea');const P=1,W=A.clientWidth,H=A.clientHeight;if(!W){storyRaf=requestAnimationFrame(drawStory);return}
 const w=Math.ceil(W/P),h=Math.ceil(H/P);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,w,h);
 const t=(now-storyT)/1000,ease=v=>1-Math.pow(1-Math.min(1,Math.max(0,v)),3);
 /* text typewriter */
 const nC=Math.min(STORY.length,Math.floor(Math.max(0,t-.4)*22));const shown=STORY.slice(0,nC);
 /* brand logos, one by one after the line is typed */
 {const t0=storySkip?0:(.4+STORY.length/22+.3),L=$('sLogos');L.classList.toggle('on',t>t0);const ims=L.querySelectorAll('img');ims.forEach((im,i)=>im.classList.toggle('on',t>t0+.7+i*.25));const nb=$('sNext'),rd=t>t0+.7+Math.max(0,ims.length-1)*.25+.3+2;if(nb._on!==rd){nb._on=rd;nb.classList.toggle('on',rd)}}
 const st=$('sText');const k1=Math.min(shown.length,2),k2=Math.min(shown.length,8),html='<span class="n">'+shown.slice(0,k1)+'</span><span class="o">'+shown.slice(k1,k2)+'</span>'+shown.slice(k2)+'<i class="c"></i>';/* '10 years' in orange (only '10' is enlarged) */if(st.dataset.h!==html){st.innerHTML=html;st.dataset.h=html}
 /* head, popping in from the corner */
 if(!headSpr&&ITEMS[0].complete)headSpr=makeHead();
 if(headSpr&&!storyNoStar){const SB=storyStarBox(w,h),Z=SB.Z,S=SB.S,ps=storySkip?1:ease(t/.7),dy=Math.round((1-ps)*h*.9/Z)*Z,bob=t>1?Math.round(Math.sin(t*1.6))*Math.round(Z/2):0,bx=Math.round((SB.cx-S/2)/Z)*Z,by=Math.round((SB.cy-S/2)/Z)*Z+dy+bob;
  /* expression cycle: normal 2s -> smiling eyes 1.3s -> kiss 1.6s (a heart floats up) -> wink 1.1s, then again */
  if((!storyFaces||storyFaces.v!==storyV)&&ITEMS[storyV]&&ITEMS[storyV].complete)storyFaces={v:storyV,smile:makeHead(storyV,FACES.smile),kiss:makeHead(storyV,FACES.kiss),wink:makeHead(storyV,FACES.wink)};
  const cyc=t<1.2?0:(t-1.2)%6,ex=cyc<2?null:cyc<3.3?'smile':cyc<4.9?'kiss':'wink';const fz=storyFaces&&storyFaces.v===storyV?storyFaces:null;x.drawImage(ex&&fz?fz[ex]:headSpr,bx,by,S,S);
  if(ex==='kiss'&&fz){const k=(cyc-3.3)/1.6,HP=['.kk.kk.','kwpkppk','kpppppk','.kpppk.','..kpk..','...k...'],HC={k:'#120c2c',p:'#ff4f86',w:'#ffc2d6'},hx=bx+Math.round((29+k*4)*Z),hy=by+Math.round((16-k*8)*Z);
   x.globalAlpha=Math.min(1,k/.12)*(k>.65?Math.max(0,1-(k-.65)/.35):1);HP.forEach((r,j)=>{for(let i=0;i<7;i++)if(r[i]!=='.'){x.fillStyle=HC[r[i]];x.fillRect(hx+i*Z,hy+j*Z,Z,Z)}});x.globalAlpha=1}}
 storyRaf=requestAnimationFrame(drawStory)}
BRANDS.forEach(b=>{if(b.br){const d=document.createElement('i');d.className='brk';$('sLogoRow').append(d)}const im=new Image();im.src=b.src;im.alt=b.name;im.title=b.name;im.setAttribute('role','listitem');im.style.setProperty('--h',b.h||1);$('sLogoRow').append(im)});
let storyPort=null;function storyStarBox(w,h){const port=w<h*.9;if(storyPort!==port){storyPort=port;$('story').classList.toggle('sport',port)}let fb=0;const Z=port?(()=>{const A=$('sArea'),F=$('sFlow'),k=A&&A.clientHeight?h/A.clientHeight:1;fb=F?(F.offsetTop+F.offsetHeight)*k:0;const free=h-fb-10*k;return Math.max(1,Math.min(Math.round(Math.min(w*.62,h*.34)/48),Math.floor(free/48/1.06)))})():Math.max(4,Math.round(h*1.15/48/2)*2);const S=48*Z;return{port,Z,S,cx:port?w*.5:w*.79,cy:port?Math.min(h-S*.56,fb+Math.max(S*.56,(h-fb-S)*.3+S/2)):h*.55}}
function showStory(){storySkip=false;hideTip();document.body.classList.add('instory');$('story').hidden=false;$('appTitle').textContent='ten_years.txt - LizPaint';$('statusText').textContent='10 years working as a creative designer';storyT=performance.now()-(storySeen?60000:0);$('story').classList.toggle('seen',storySeen);cancelAnimationFrame(storyRaf);storyRaf=requestAnimationFrame(drawStory)}
function hideStory(){clearTimeout(storyAutoTm);storySeen=true;document.body.classList.remove('instory');$('story').hidden=true;cancelAnimationFrame(storyRaf)}
/* ---------- transition: page 2 frame -> page 3 frame, item rolls across ---------- */
let trans=false;
function goStory(){if(trans)return;trans=true;hideTip();
 const hero=(mode==='rank'?items[1]:mode==='single'?items[0]:items[2])||items[0];
 const ar=area.getBoundingClientRect(),hx0=ar.left+(hero?hero.cx+hero.ox:ar.width/2),hy0=ar.top+(hero?hero.cy+hero.oy:ar.height/2),hs0=hero?Math.round(hero.cs/4)*4:110;
 if(hero){hero.skip=true;storyV=hero.v}headSpr=null;
 requestAnimationFrame(()=>requestAnimationFrame(()=>goStory2(hero,hx0,hy0,hs0)))}
function goStory2(hero,sx,sy,s0){
 const fromP=document.querySelector('#app .paper').getBoundingClientRect();
 let snap=null;try{snap=cv.toDataURL()}catch(e){}
 showStory();storySkip=true;const sa=$('sArea');sa.style.visibility='hidden';
 const toP=document.querySelector('.spaper').getBoundingClientRect(),sr=sa.getBoundingClientRect();
 const D=innerWidth+40,ov=document.createElement('div');ov.className='trov';
 const mk=(r,inner)=>{const f=document.createElement('div');f.className='trframe';Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});const i=document.createElement('div');i.className='trin';if(inner)i.append(inner);f.append(i);ov.append(f);return f};
 let im=null;if(snap){im=new Image();im.src=snap;im.className='trsnap'}
 const A=mk(fromP,im),B=mk(toP,null);
 /* rolling star */
 const st=document.createElement('canvas');const hs=headSpr||(ITEMS[0].complete?(headSpr=makeHead()):null);st.width=st.height=48;if(hs)st.getContext('2d').drawImage(hs,0,0);st.className='trstar';
 const SB=storyStarBox(sr.width,sr.height),Z=SB.Z,S=SB.S;
 const ex=Math.round((SB.cx-S/2)/Z)*Z+S/2+sr.left,ey=Math.round((SB.cy-S/2)/Z)*Z+S/2+sr.top;
 Object.assign(st.style,{left:'0px',top:'0px',width:S+'px',height:S+'px'});ov.append(st);document.body.append(ov);
 const dur=1500,ez='cubic-bezier(.65,0,.35,1)';
 A.animate([{transform:'translateX(0)'},{transform:`translateX(${-D}px)`}],{duration:dur,easing:ez,fill:'forwards'});
 B.animate([{transform:`translateX(${D}px)`},{transform:'translateX(0)'}],{duration:dur,easing:ez,fill:'forwards'});
 const k0=s0/S;
 st.animate([
  {transform:`translate(${sx-S/2}px,${sy-S/2}px) scale(${k0}) rotate(0turn)`},
  {transform:`translate(${(sx+ex)/2-S/2}px,${Math.min(sy,ey)-S*0.25-S/2}px) scale(${(k0+1)/2.2}) rotate(1turn)`,offset:.55},
  {transform:`translate(${ex-S/2}px,${ey-S/2}px) scale(1) rotate(2turn)`}],{duration:dur+200,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=()=>{
  sa.style.visibility='';storyT=performance.now();ov.remove();trans=false;if(hero)hero.skip=false};
}
/* ---------- transition: page 2 (10 years) frame -> product page, item rolls across ---------- */
/* menu star: rotates per category, one hand turns white; face stays upright */
const ZS_ANG=[-48,-94,184,136,96,4];let zsAng=0,zsFrom=0,zsTo=0,zsT0=0,zsCat=0,zsHoles=null,zsHolesV=-1,zsRaf=0;
function zsBuild(v){const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.drawImage(ITEMS[v],0,0,48,48);
 const d=x.getImageData(0,0,48,48).data,A=i=>d[i*4+3]>100,out=new Uint8Array(2304),st=[];
 for(let i=0;i<48;i++){st.push(i,2256+i,i*48,i*48+47)}
 while(st.length){const i=st.pop();if(out[i]||A(i))continue;out[i]=1;const X=i%48,Y=(i/48)|0;if(X>0)st.push(i-1);if(X<47)st.push(i+1);if(Y>0)st.push(i-48);if(Y<47)st.push(i+48)}
 const H=ZS_ANG.map(()=>[]);for(let i=0;i<2304;i++){const st2=A(i)&&Math.abs(d[i*4]-58)<12&&Math.abs(d[i*4+1]-52)<12&&Math.abs(d[i*4+2]-96)<12;if(!st2&&(A(i)||out[i]))continue;const X=i%48,Y=(i/48)|0;let a=Math.atan2(Y+.5-25,X+.5-23.5)*180/Math.PI;let b=0,bd=1e9;ZS_ANG.forEach((g,k)=>{const dd=Math.abs(((a-g)%360+540)%360-180);if(dd<bd){bd=dd;b=k}});H[b].push([X,Y])}
 zsHoles=H;zsHolesV=v}
function zsDraw(){const z=$('zBig');if(!z.width)return;const c=z.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,64,64);
 const v=storyV;if(!ITEMS[v].complete)return;if(zsHolesV!==v)zsBuild(v);
 const t=document.createElement('canvas');t.width=t.height=48;const tx=t.getContext('2d');tx.imageSmoothingEnabled=false;tx.drawImage(ITEMS[v],0,0,48,48);
 tx.fillStyle='#ffd25a';(zsHoles[zsCat%6]||[]).forEach(([X,Y])=>tx.fillRect(X,Y,1,1));
 c.save();c.translate(31.5,33);c.rotate(zsAng*Math.PI/180);c.drawImage(t,-23.5,-25);c.restore();
 for(const [px,py,col] of FACE){c.fillStyle=col==='k'?'#120c2c':'#ff7aa8';c.fillRect(px+8,py+8,1,1)}}
function zsGo(cat){zsCat=cat;zsFrom=zsAng;zsTo=cat*23;zsT0=performance.now();cancelAnimationFrame(zsRaf);
 const step=now=>{const k=Math.min(1,(now-zsT0)/450),e=1-Math.pow(1-k,3);zsAng=zsFrom+(zsTo-zsFrom)*e;if(k>=1)zsAng=zsTo;zsDraw();if(k<1)zsRaf=requestAnimationFrame(step)};zsRaf=requestAnimationFrame(step)}
function zBigPlace(){const z=$('zBig'),m=z.parentElement;const W=m.clientWidth-24;if(W<=0)return null;
 const Z=Math.max(2,Math.floor(W*0.95/64)),S=64*Z;z.width=64;z.height=64;Object.assign(z.style,{width:S+'px',height:S+'px'});zsDraw();return {S}}
addEventListener('resize',()=>{if(!$('zone').hidden)zBigPlace()});
function goZone(){if(trans)return;trans=true;
 const sa=$('sArea'),sr=sa.getBoundingClientRect(),fromP=document.querySelector('.spaper').getBoundingClientRect();
 const SB=storyStarBox(sr.width,sr.height),Z=SB.Z,S=SB.S;
 const sx=Math.round((SB.cx-S/2)/Z)*Z+S/2+sr.left,sy=Math.round((SB.cy-S/2)/Z)*Z+S/2+sr.top;
 storyNoStar=true;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const ov=document.createElement('div');ov.className='trov';
  const f=document.createElement('div');f.className='trframe';Object.assign(f.style,{left:fromP.left+'px',top:fromP.top+'px',width:fromP.width+'px',height:fromP.height+'px'});
  const inn=document.createElement('div');inn.className='trin';const c=document.createElement('canvas');const src=$('sCv');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);c.className='trsnap';inn.append(c);
  const fl=$('sFlow').cloneNode(true);fl.removeAttribute('id');fl.querySelectorAll('.c').forEach(e=>e.remove());fl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));fl.querySelectorAll('.nextbtn').forEach(b=>b.style.visibility='hidden');inn.append(fl);f.append(inn);ov.append(f);
  const st=document.createElement('canvas');st.width=st.height=48;const hs=headSpr||makeHead();st.getContext('2d').drawImage(hs,0,0);st.className='trstar';Object.assign(st.style,{left:'0px',top:'0px',width:S+'px',height:S+'px'});ov.append(st);document.body.append(ov);
  hideStory();showZone();storyNoStar=false;
  const zs=$('zBig');zs.classList.remove('on');zBigPlace();
  const zr=zs.getBoundingClientRect(),D0=innerWidth+40,ex=zr.left+zr.width/2-D0*0,ey=zr.top+zr.height/2,k1=zr.width*48/64/S;
  const D=innerWidth+40,dur=1500,ez='cubic-bezier(.65,0,.35,1)',zone=$('zone');
  f.animate([{transform:'translateX(0)'},{transform:`translateX(${-D}px)`}],{duration:dur,easing:ez,fill:'forwards'});
  zone.animate([{transform:`translateX(${D}px)`},{transform:'translateX(0)'}],{duration:dur,easing:ez});
  st.animate([
   {transform:`translate(${sx-S/2}px,${sy-S/2}px) scale(1) rotate(0turn)`},
   {transform:`translate(${(sx+ex)/2-S/2}px,${Math.min(sy,ey)-S*.15-S/2}px) scale(${(1+k1)/2.4}) rotate(-1turn)`,offset:.5},
   {transform:`translate(${ex-S/2}px,${ey-S/2}px) scale(${k1}) rotate(-2turn)`}],{duration:dur+200,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=()=>{zs.classList.add('on');ov.remove();trans=false};
 }))}
$('nextBtn').onclick=showStory;
function menuState(){const z=!$('zone').hidden,st=!$('story').hidden,a=!$('aiPage').hidden,c=a&&!!(aiStar&&aiStar.ctT);$('mProd').classList.toggle('mcur',z||st);$('mAI').classList.toggle('mcur',a&&!c);$('mContact').classList.toggle('mcur',c);$('mExp').classList.toggle('mcur',!z&&!st&&!a&&started)}/* the 10 years page opens the Product section */
setInterval(menuState,300);
/* ---------- page 4: warp tunnel, star jumps in ---------- */
const WARP=['#ff8f4d','#ffd25a','#5b8cff','#9b5cff','#ff7aa8','#67dc79','#7fe7ff','#ffffff'];
let aiRaf=0,aiT0=0,aiStar=null,aiParts=[],aiPrev=0;
function aiSeed(p){p.x=(Math.random()*2-1);p.y=(Math.random()*2-1);p.z=Math.random()*1+.05;p.c=WARP[(Math.random()*WARP.length)|0];return p}
let aiMosaic=null;
function sampleMosaic(el,cell){const R=el.getBoundingClientRect(),W=Math.round(R.width),H=Math.round(R.height);
 const big=document.createElement('canvas');big.width=W;big.height=H;const g2=big.getContext('2d');
 const isT=c=>!c||c==='transparent'||/rgba\([^)]*,\s*0\)/.test(c);
 g2.fillStyle=getComputedStyle(document.body).backgroundColor||'#0d0d12';g2.fillRect(0,0,W,H);
 const els=[el,...el.querySelectorAll('*')];
 for(const n of els){const r=n.getBoundingClientRect();if(!r.width||!r.height)continue;const cs=getComputedStyle(n);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;
  const X=r.left-R.left,Y=r.top-R.top;
  if(!isT(cs.backgroundColor)){g2.fillStyle=cs.backgroundColor;g2.fillRect(X,Y,r.width,r.height)}
  if(n.classList.contains('vthumb')){const m=/url\(["']?([^"')]+)/.exec(cs.backgroundImage);g2.fillStyle='#000';g2.fillRect(X,Y,r.width,r.height);if(m){const im=n._snapImg||(n._snapImg=Object.assign(new Image(),{src:m[1]}));if(im.complete&&im.naturalWidth)try{g2.drawImage(im,X,Y,r.width,r.height)}catch(e){}}}
  if(n.tagName==='CANVAS'&&n.width&&n.id!=='zBig')try{g2.imageSmoothingEnabled=false;g2.drawImage(n,X,Y,r.width,r.height)}catch(e){}
  if(n.tagName==='IFRAME'){g2.fillStyle='#000';g2.fillRect(X,Y,r.width,r.height)}
  for(const [side,bx,by,bw,bh] of [['Top',X,Y,r.width,0],['Bottom',X,Y+r.height,r.width,0],['Left',X,Y,0,r.height],['Right',X+r.width,Y,0,r.height]]){const bwid=parseFloat(cs['border'+side+'Width'])||0;if(!bwid)continue;const bc=cs['border'+side+'Color'];if(isT(bc))continue;g2.fillStyle=bc;
   if(side==='Top')g2.fillRect(bx,by,bw,bwid);else if(side==='Bottom')g2.fillRect(bx,by-bwid,bw,bwid);else if(side==='Left')g2.fillRect(bx,by,bwid,bh);else g2.fillRect(bx-bwid,by,bwid,bh)}
  for(const tn of n.childNodes){if(tn.nodeType!==3||!tn.textContent.trim())continue;g2.fillStyle=cs.color;g2.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;g2.textBaseline='alphabetic';
   const tr=cs.textTransform,txt=tn.textContent,rg=document.createRange();
   for(let k=0;k<txt.length;k++){const ch=txt[k];if(!ch.trim())continue;rg.setStart(tn,k);rg.setEnd(tn,k+1);const cr=rg.getBoundingClientRect();if(!cr.width)continue;
    g2.fillText(tr==='uppercase'?ch.toUpperCase():ch,cr.left-R.left,cr.bottom-R.top-cr.height*.22)}}}
 const T=cell,cells=[];for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T){const tw=Math.min(T,W-x),th=Math.min(T,H-y);cells.push({i:x,j:y,tw,th,x:R.left+x+tw/2,y:R.top+y+th/2,j1:Math.random(),k1:Math.random()})}
 return{cells,cell,big,zx:R.left,zy:R.top}}
function goAI(withStar){hideTip();let st=null;aiMosaic=null;
 if(withStar){const z=$('zBig');const r=z.getBoundingClientRect();if(r.width)st={x:r.left+r.width/2,y:r.top+r.height/2,s:r.width*48/64};
  const zr=document.querySelector('#zone');if(zr&&!zr.hidden)aiMosaic=sampleMosaic(zr,40)}
 if(!$('zone').hidden)hideZone();if(!$('story').hidden)hideStory();
 document.body.classList.add('inai');$('aiPage').hidden=false;$('appTitle').textContent='ai_cowork.exe - LizWarp';$('statusText').textContent='AI Cowork · entering the tunnel';
 const ar=$('aArea').getBoundingClientRect();aiStar=st?{x:st.x-ar.left,y:st.y-ar.top,s:st.s}:(withStar?{x:ar.width/2,y:ar.height*.55,s:Math.min(ar.width,ar.height)*.32}:null);/* phones hide the product-zone star: start from the middle */
 if(aiMosaic){aiMosaic.ox=aiMosaic.zx-ar.left;aiMosaic.oy=aiMosaic.zy-ar.top;
  const Wm=ar.width,Hm=ar.height,hx=Wm/2,hy=Hm*.46,K=11,RR=[0,60,130,215,320,450,610,800,1050,1400],ang=[];
  for(let k=0;k<K;k++)ang.push(k/K*6.2832+(Math.random()-.5)*.35);
  const jit=()=>Math.random()-.5,PJ=[];for(let k=0;k<K;k++){PJ.push([]);for(let j=0;j<RR.length;j++)PJ[k].push([jit()*.22,jit()*.12])}
  const Pt=(k,j)=>{if(j===0)return[hx,hy];const kk=k%K,a=ang[kk]+(k>=K?6.2832:0)+PJ[kk][j][0],r=RR[j]*(1+PJ[kk][j][1]);return[hx+Math.cos(a)*r*1.25,hy+Math.sin(a)*r]};
  const MP=[];for(let k=0;k<K;k++){MP.push([]);for(let j=0;j<RR.length;j++){if(j===0){MP[k].push([hx,hy]);continue}const a=(ang[k]+(k+1<K?ang[k+1]:ang[0]+6.2832))/2,r=RR[j]*(1+jit()*.18);MP[k].push([hx+Math.cos(a)*r*1.25,hy+Math.sin(a)*r])}}
  const sh=[];for(let j=0;j<RR.length-1;j++)for(let k=0;k<K;k++){const poly=j===0?[[hx,hy],Pt(k,1),MP[k][1],Pt(k+1,1)]:[Pt(k,j),MP[k][j],Pt(k+1,j),Pt(k+1,j+1),MP[k][j+1],Pt(k,j+1)];
   const cx0=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy0=poly.reduce((a,p)=>a+p[1],0)/poly.length;
   const minx=Math.min(...poly.map(p=>p[0])),maxx=Math.max(...poly.map(p=>p[0])),miny=Math.min(...poly.map(p=>p[1])),maxy=Math.max(...poly.map(p=>p[1]));
   if(maxx<0||minx>Wm||maxy<0||miny>Hm)continue;sh.push({poly,cx:cx0,cy:cy0,ring:j,vx:0,vy:0,ox:0,oy:0,or:0,vr:0,st:.65+j*.2+Math.random()*.25,rs:(Math.random()-.5)*3})}
  aiMosaic.shards=sh;aiMosaic.hx=hx;aiMosaic.hy=hy}{const m=$('aMos');m.width=Math.round(ar.width);m.height=Math.round(ar.height);m.getContext('2d').clearRect(0,0,m.width,m.height)}
 aiParts=Array.from({length:520},()=>aiSeed({}));$('aText').classList.remove('on');$('aBtn').classList.remove('gone');$('aSub').classList.remove('gone');$('aContact').hidden=true;$('aSub').textContent='';{const L2=$('aTrayL');L2._on=0;L2.classList.remove('on')}{const H2=$('aHint');H2._on=false;H2.classList.remove('on');{const N2=$('aTrayNote');N2._on=false;N2.classList.remove('on')}$('hintDim').classList.remove('on');$('aArea').classList.remove('dimmed')}$('aWin').hidden=true;$('aWinBg').hidden=true;$('aBox').hidden=true;aiBigClose();aiConfStop();{const Tm=$('aTimer');Tm._on=false;Tm._k='';Tm.classList.remove('on','flash')}
 aiT0=performance.now();aiPrev=aiT0;cancelAnimationFrame(aiRaf);aiRaf=requestAnimationFrame(aiDraw)}
/* what the visitor has played is kept, so coming back (Back / Next / menu) lands straight in that state */
const aiSave={seen:false,ai:null,contact:false,stage:'play',play:null};
function aiSnap(){if(aiSave.play&&!aiSave.play.done&&aiStar&&aiStar.playT0!=null){aiSave.play.ms=aiPlayMs();aiStar.playT0=null}if(!aiStar||!aiStar.clickT||!aiStar.balls)return;const cv=$('aCv');
 aiSave.ai={w:cv.width,h:cv.height,balls:aiStar.balls.filter(b=>!b.chosen).map(b=>({x:b.x,y:b.y,vx:aiStar.ctT?0:(b.vx||0),vy:aiStar.ctT?0:(b.vy||0),c:b.c,p:b.p})),tray:(aiStar.tray||[]).map(it=>({c:it.c,vid:it.vid}))};
 if(aiStar.ctT)aiSave.contact=true}
function aiBurst(cx,cy,w,h){const br=Math.max(6,Math.round(h*.056)),COLS=['#ff4d6d','#ffd25a','#4dd2ff','#7cff6b','#b07cff','#ff9a3d','#ff7ad9'],n=14;
 return Array.from({length:n},(_,i)=>{const a=i/n*6.2832+Math.random()*.3,r=h*.16+Math.random()*h*.08,sp=h*(.5+Math.random()*.5);return{x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,c:COLS[(Math.random()*COLS.length)|0],r:br,p:(Math.random()*AI_PRODUCTS.length)|0}})}
/* open the AI page already past the tunnel (used by the menu) */
function aiOpenDirect(){goAI(false);aiStar={x:0,y:0,s:0};aiT0=performance.now()-9000;aiPrev=performance.now();aiSave.seen=true}
/* rebuild a saved state instantly: mode 'ai' = balls + tray, 'contact' = settled ring + contact card */
function aiRestore(mode){if(!$('aiPage').hidden)aiSnap();
 goAI(false);aiStar={x:0,y:0,s:0};aiT0=performance.now()-12000;aiPrev=performance.now();aiSave.seen=true;$('aText').classList.add('on');
 const S=aiSave.ai,ar=$('aArea').getBoundingClientRect(),w=Math.ceil(ar.width/3),h=Math.ceil(ar.height/3),br=isPhoneUI()?Math.max(4,Math.round(h*.056*.6)):Math.max(6,Math.round(h*.056));
 if(!S&&mode!=='contact'){$('statusText').textContent='AI Cowork';return}
 $('aBtn').classList.add('gone');$('aSub').classList.add('gone');
 const sx=S?w/(S.w||w):1,sy=S?h/(S.h||h):1;
 aiStar.balls=S?S.balls.map(b=>({x:b.x*sx,y:Math.min(b.y*sy,h-br),vx:b.vx*sx,vy:b.vy*sy,c:b.c,r:br,p:b.p})):[];
 aiStar.tray=S?S.tray.map(it=>({c:it.c,vid:it.vid,fx:0,fy:0,fr:br,t0:-99})):[];
 if(mode==='contact'&&!aiStar.balls.length&&!aiStar.tray.length)aiStar.balls=aiBurst(w/2,h*.39,w,h);
 aiStar.clickT=11;aiStar.hintReady=false;if(aiSave.play&&!aiSave.play.done&&mode!=='contact'&&aiStar.tray.length<4)aiStar.playT0=performance.now();aiStar.hintClosed=aiSave.contact;aiStar.restored=true;
 if(mode==='contact'){aiStar.ctT=12-10/CTS;aiStar.instant=1;$('statusText').textContent='Contact'}
 else{if(aiStar.tray.length>=4){if(aiSave.stage==='play')aiSave.stage='done';aiStar.hintReady=aiSave.stage==='done';if(aiSave.stage==='won')aiWinOpen(false);else if(aiSave.stage==='box')aiBoxOpen()}
  if(aiStar.tray.length<4||aiSave.stage==='done')$('statusText').textContent=aiStar.tray.length>=4?'All 4 balls chosen · click the star':'AI Cowork'}}
/* Contact from the menu: instant if already reached, otherwise the star whirls the balls into orbit first */
function goContact(){if(!$('aiPage').hidden&&aiStar&&aiStar.ctT)return;
 if(aiSave.contact){aiRestore('contact');return}
 const onAI=!$('aiPage').hidden&&aiStar&&(aiStar.tNow||0)>=6.3;
 if(!onAI){if(aiSave.ai)aiRestore('ai');else aiOpenDirect()}
 const t0=onAI?aiStar.tNow:(aiSave.ai?12:9);$('aText').classList.add('on');$('aBtn').classList.add('gone');$('aSub').classList.add('gone');
 if(!aiStar.balls||!aiStar.balls.length){const ar=$('aArea').getBoundingClientRect(),w=Math.ceil(ar.width/3),h=Math.ceil(ar.height/3);aiStar.balls=aiBurst(onAI?aiStar.cx:w/2,onAI?aiStar.cy:h*.39,w,h)}
 if(aiSave.play&&!aiSave.play.done&&aiStar.playT0!=null){aiSave.play.ms=aiPlayMs();aiStar.playT0=null}$('aWin').hidden=true;$('aWinBg').hidden=true;$('aBox').hidden=true;aiBigClose();aiConfStop();aiStar.clickT=aiStar.clickT||t0-.5;aiStar.ctT=t0+.02;aiSave.contact=true;$('appTitle').textContent='contact.exe - LizWarp';$('statusText').textContent='Contact'}

/* speed of the contact choreography (wind, 3 laps, settle, star twist) */
const CTS=1.6,LAPS=5;
/* 4 products shown when a ball is clicked — fill in url + name */
const AI_PRODUCTS=[{name:'MyLab: 60-Second Guide',url:'https://www.youtube.com/watch?v=aIEZ-nWqnh0'},{name:'Hair Organoid Growth',url:'https://www.youtube.com/watch?v=0FP4aG0a_tg'},{name:'Cancer Organoid',url:'https://www.youtube.com/watch?v=gRKW8QZhHxI'},{name:'Normal Organoid',url:'https://www.youtube.com/watch?v=PTK-AJT28wQ'}];
/* the 4 videos: congrats popup (confetti, time, balls) -> "Get what you got" -> a box of 4 over the star -> a click shows that video bigger in the centre */
AI_PRODUCTS.forEach((pr,i)=>{const b=document.createElement('button');b.type='button';b.className='acard';b.style.setProperty('--d',(i*.07)+'s');const th=document.createElement('span');th.className='acthumb';const id=ytId(pr.url);if(id)th.style.backgroundImage='url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)';const pl=document.createElement('i');pl.className='acplay';th.append(pl);const nm=document.createElement('span');nm.className='acname';nm.textContent=pr.name;b.append(th,nm);b.setAttribute('aria-label','Play '+pr.name);b.addEventListener('click',()=>aiPlay(i,b));$('aCards').append(b)});
const aiOpen=()=>!$('aWin').hidden||!$('aBox').hidden||!$('aBig').hidden;
/* winner panel art (ribbon, yellow board, stars, red pills) drawn in pixels */
function wpDepth(w,h,inside){const D=new Int16Array(w*h),q=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!inside(x,y))continue;if(!inside(x-1,y)||!inside(x+1,y)||!inside(x,y-1)||!inside(x,y+1)){D[y*w+x]=1;q.push(x,y)}}
 for(let i=0;i<q.length;i+=2){const x=q[i],y=q[i+1],d=D[y*w+x];for(const [nx,ny] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){if(nx<0||ny<0||nx>=w||ny>=h)continue;const k=ny*w+nx;if(!D[k]&&inside(nx,ny)){D[k]=d+1;q.push(nx,ny)}}}return D}
function wpPaint(x,ox,oy,w,h,inside,col){const D=wpDepth(w,h,inside);for(let y=0;y<h;y++)for(let X=0;X<w;X++){const d=D[y*w+X];if(!d)continue;const c=col(d,X,y);if(c){x.fillStyle=c;x.fillRect(ox+X,oy+y,1,1)}}}
const wpRR=(w,h,r)=>(X,Y)=>{if(X<0||Y<0||X>=w||Y>=h)return false;let dx=0,dy=0;if(X<r)dx=r-(X+.5);else if(X>=w-r)dx=X+.5-(w-r);if(Y<r)dy=r-(Y+.5);else if(Y>=h-r)dy=Y+.5-(h-r);return dx*dx+dy*dy<=r*r};
function wpPill(w,h,hot){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),M=hot?['#ffb08a','#f46a4c','#c9472e']:['#f68a62','#e9533a','#b93a24'];
 wpPaint(x,0,0,w,h,wpRR(w,h,Math.floor(h/2)),(d,X,Y)=>d===1?'#5a1408':Y<=3?M[0]:Y>=h-4?M[2]:M[1]);x.fillStyle='#ffe3d6';x.fillRect(Math.floor(h/2)-1,2,2,1);return c}
function wpStar(R){const N=2*R+3,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),C=N/2,P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*.47:R;P.push([C+Math.cos(a)*r,C+Math.sin(a)*r])}
 const inP=(X,Y)=>{const px=X+.5,py=Y+.5;let o=false;for(let i=0,j=9;i<10;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)o=!o}return o};
 wpPaint(x,0,0,N,N,(X,Y)=>X>=0&&Y>=0&&X<N&&Y<N&&inP(X,Y),(d,X,Y)=>{if(d===1)return'#a8540c';const u=(X+.5-C)/R,v=(Y+.5-C)/R;return u+v<-.55?'#ffffff':u+v<-.2?'#fff0a0':u+v>.5?'#f29a18':'#ffd02e'});return c}
function wpBuild(){if(wpBuild.ok)return;wpBuild.ok=1;const W=152,H=113,cv=$('aWinArt');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 /* yellow board */
 const BAND=['#f6cf37','#f8d943','#f9e352','#fbec66'];
 wpPaint(x,20,15,112,98,wpRR(112,98,7),(d,X,Y)=>d===1?'#5e2c0a':d<=3?(Y<49?'#f0a02a':'#e08618'):d===4?'#ffeb94':BAND[Math.min(3,Math.floor(Y/98*4+((X+Y)&1)*.12))]);
 /* ribbon tails (behind), then the arched band on top */
 const yt=X=>3+Math.round(Math.pow((X-76)/64,2)*4);
 const tail=(mir)=>wpPaint(x,mir?132:0,13,20,15,(X,Y)=>{const xx=mir?19-X:X;return X>=0&&Y>=0&&X<20&&Y<15&&!(xx<5-Math.round(Math.abs(Y-7)*5/7))},(d,X,Y)=>{const xx=mir?19-X:X;return d===1?'#5a1408':xx>=12?'#7e2414':Y<=2?'#e8693f':Y>=12?'#a0301c':'#d24a2c'});
 tail(false);tail(true);
 for(let X=12;X<140;X++){const t=yt(X);for(let r=0;r<17;r++){x.fillStyle=(r===0||r===16||X===12||X===139)?'#5a1408':r<=3?'#ff9a5e':r>=13?'#c43e24':'#f0603a';x.fillRect(X,t+r,1,1)}}
 /* stars */
 document.querySelectorAll('#aWinP .wstar').forEach((el,i)=>{const sc=wpStar(i===1?13:10);el.width=sc.width;el.height=sc.height;el.getContext('2d').drawImage(sc,0,0)});
 /* clock icon */
 {const k=document.querySelector('#aWinP .wclock');k.width=k.height=7;const g=k.getContext('2d');['..www..','.w...w.','w..h..w','w..hh.w','w.....w','.w...w.','..www..'].forEach((r,yy)=>{for(let xx=0;xx<7;xx++)if(r[xx]!=='.'){g.fillStyle=r[xx]==='w'?'#ffffff':'#ffe2a8';g.fillRect(xx,yy,1,1)}})}
 /* pills + button (normal / hover) */
 document.querySelector('#aWinP .wtime').style.backgroundImage='url('+wpPill(43,13).toDataURL()+')';$('aWinBalls').style.backgroundImage='url('+wpPill(45,13).toDataURL()+')';
 const B=$('aWinBtn');B.style.setProperty('--bgN','url('+wpPill(92,20).toDataURL()+')');B.style.setProperty('--bgH','url('+wpPill(92,20,true).toDataURL()+')')}
function wpScale(){const A=$('aArea'),fx=matchMedia('(max-height:500px)').matches,AH=fx?innerHeight:A.clientHeight,AW=fx?innerWidth:A.clientWidth,s=Math.max(2,Math.min(4,Math.floor((AH-100)/113),Math.floor((AW-40)/152)));$('aWinP').style.setProperty('--s',s)}
addEventListener('resize',()=>{if(!$('aWin').hidden)wpScale()});
function aiWinOpen(burst){if(window.batOff)batOff();wpBuild();wpScale();const T=(aiStar&&aiStar.tray)||[],ms=aiSave.play?aiSave.play.ms:0;$('aWinTime').textContent=aiTimeFmt(ms);const Bs=$('aWinBalls');Bs.innerHTML='';
 T.forEach(it=>{const sp=ballSpr(it.c,3),c=document.createElement('canvas');c.width=sp.width;c.height=sp.height;c.getContext('2d').drawImage(sp,0,0);Bs.append(c)});
 $('aWin').hidden=false;$('aWinBg').hidden=false;$('statusText').textContent='Congratulations! · 4 balls in '+aiTimeFmt(ms);try{$('aWinBtn').focus({preventScroll:true,focusVisible:false})}catch(e){}if(burst)requestAnimationFrame(aiConfetti)}
function aiBoxPos(){const Bx=$('aBox');if(Bx.hidden)return;const Wn=Bx.firstElementChild,fx=matchMedia('(max-height:500px)').matches,H=fx?innerHeight:$('aArea').clientHeight,bh=Wn.offsetHeight,ty=fx?Math.max(6,Math.round((H-bh)/2)):Math.round(Math.max(H*.135+36,Math.min(H*.39-bh/2,H-bh-10)));if(Wn._ty!==ty){Wn._ty=ty;Wn.style.top=ty+'px'}}
function aiBoxOpen(){const T=(aiStar&&aiStar.tray)||[];[...$('aCards').children].forEach((el,i)=>el.style.setProperty('--bc',T[i]?T[i].c:'#ffd25a'));const Bx=$('aBox');Bx.hidden=false;Bx.firstElementChild._ty=null;aiBoxPos();$('statusText').textContent='What you got · click a video to play'}
function aiBoxClose(){$('aBox').hidden=true;aiBigClose();aiSave.stage='done';if(aiStar&&!aiStar.ctT){aiStar.hintReady=true;$('statusText').textContent='All 4 balls chosen · click the star'}}
function aiPlay(i,from){const pr=AI_PRODUCTS[i];if(pr&&isPhoneUI()){const id=ytId(pr.url);if(id){vFull(id);return}}if(!pr)return;if(window.batOff)batOff();const B=$('aBig'),Wn=$('aBigWin'),V=$('aBigV');$('aBigT').textContent='product_0'+(i+1)+'.exe · '+pr.name;V.innerHTML='';clearTimeout(B._t);
 Wn.style.transition='none';Wn.style.transform='';Wn.classList.toggle('pop',!from);B.hidden=false;
 if(from){const a=from.getBoundingClientRect(),b=Wn.getBoundingClientRect();if(a.width&&b.width){Wn.style.transformOrigin='0 0';Wn.style.transform=`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`;void Wn.offsetWidth;Wn.style.transition='transform .32s cubic-bezier(.2,.9,.3,1)';Wn.style.transform=''}}
 const id=ytId(pr.url);B._t=setTimeout(()=>{if(B.hidden)return;if(id){const f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+id+'?rel=0&playsinline=1&autoplay=1';f.title=pr.name;f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;V.appendChild(f)}else{const d=document.createElement('div');d.className='apsoon';d.textContent='Video coming soon';V.appendChild(d)}},from?300:0);
 try{$('aBigX').focus({preventScroll:true})}catch(e){}}
function aiBigClose(){const B=$('aBig');if(B.hidden)return;clearTimeout(B._t);B.hidden=true;$('aBigV').innerHTML=''}
$('aWinBtn').addEventListener('click',()=>{$('aWin').hidden=true;$('aWinBg').hidden=true;aiSave.stage='box';aiBoxOpen()});
$('aBoxX').addEventListener('click',aiBoxClose);$('aBigX').addEventListener('click',aiBigClose);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('aBig').hidden)aiBigClose()});
addEventListener('resize',()=>{const Bx=$('aBox');if(!Bx.hidden){Bx.firstElementChild._ty=null;aiBoxPos()}});
/* pixel confetti for the congrats popup */
const aConf={parts:[],raf:0,prev:0};
function aiConfStop(){cancelAnimationFrame(aConf.raf);aConf.parts=[];const cv=$('aConf');cv.getContext('2d').clearRect(0,0,cv.width,cv.height)}
function aiConfetti(){const cv=$('aConf'),A=$('aArea'),P=3,w=Math.ceil(A.clientWidth/P),h=Math.ceil(A.clientHeight/P);if(!w)return;cv.width=w;cv.height=h;
 const COLS=['#ff4d6d','#ffd25a','#4dd2ff','#7cff6b','#ff9a3d','#b07cff','#ff7ad9','#ffffff'],ar=A.getBoundingClientRect(),wr=$('aWin').firstElementChild.getBoundingClientRect(),cx=(wr.left+wr.width/2-ar.left)/P,cy=(wr.top+wr.height*.3-ar.top)/P,R=Math.random,ps=[];
 const tx0=(wr.left-ar.left)/P,tw=wr.width/P,ty=(wr.top-ar.top)/P;
 for(let i=0;i<90;i++){const a=-Math.PI/2+(R()-.5)*2.1,v=45+R()*95;ps.push({x:tx0+R()*tw,y:ty+2,vx:Math.cos(a)*v,vy:Math.sin(a)*v})}/* pops out of the window's top edge */
 for(const sd of [0,1])for(let i=0;i<60;i++){const a=(sd?-2.1:-1.04)+(R()-.5)*.5,v=175+R()*110;ps.push({x:sd?w-2:2,y:h*.96,vx:Math.cos(a)*v,vy:Math.sin(a)*v})}/* side cannons */
 for(let i=0;i<70;i++)ps.push({x:R()*w,y:-4-R()*h*.5,vx:(R()-.5)*20,vy:10+R()*20});/* rain from the top */
 ps.forEach((p,i)=>{p.c=COLS[i%COLS.length];p.ph=R()*6.28;p.sp=5+R()*7;p.life=2.6+R()*2;p.k=R()<.5?1:2});aConf.parts=ps;aConf.prev=performance.now();cancelAnimationFrame(aConf.raf);aConf.raf=requestAnimationFrame(aiConfStep)}
function aiConfStep(now){const cv=$('aConf'),x=cv.getContext('2d'),dt=Math.min(.05,(now-aConf.prev)/1000),tt=now/1000;aConf.prev=now;x.clearRect(0,0,cv.width,cv.height);let n=0;
 for(const p of aConf.parts){p.life-=dt;if(p.life<=0)continue;n++;const dr=Math.exp(-1.2*dt);p.vx*=dr;p.vy=Math.min(p.vy*dr+150*dt,38);p.x+=(p.vx+Math.sin(p.ph+tt*p.sp)*10)*dt;p.y+=p.vy*dt;
  const fl=Math.sin(p.ph*1.7+tt*p.sp*1.3),wv=Math.abs(fl)>.55?2:1;x.globalAlpha=Math.min(1,p.life/.6);x.fillStyle=p.c;x.fillRect(Math.round(p.x),Math.round(p.y),wv,p.k===2?1:2)}
 x.globalAlpha=1;if(n)aConf.raf=requestAnimationFrame(aiConfStep);else x.clearRect(0,0,cv.width,cv.height)}
/* morning sky with pixel clouds behind the play. Clouds are born small in the middle and glide out to both sides,
   growing as they come closer; each size is re-drawn as crisp pixels (never stretched). Dissolves in after "Click & Hit Your Ball" */
function aiFieldArt(w,h){let seed=20261225;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
 const hex=q=>[parseInt(q.slice(1,3),16),parseInt(q.slice(3,5),16),parseInt(q.slice(5,7),16)],mk=(cw,ch)=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;return c};
 const sky=mk(w,h),comp=mk(w,h),gS=sky.getContext('2d'),iS=gS.createImageData(w,h);
 const SKY=['#2a7fd9','#3189e0','#3b93e6','#4aa2ee','#5ab0f2','#6dbdf5','#82c9f7'].map(hex);
 for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){const c=SKY[Math.min(6,Math.floor(Y/h*7+((X+Y)&1)*.35))],k=(Y*w+X)*4;iS.data[k]=c[0];iS.data[k+1]=c[1];iS.data[k+2]=c[2];iS.data[k+3]=255}
 gS.putImageData(iS,0,0);
 /* cloud shapes in units of their height: puffs on a flat base */
 const shape=()=>{const a=2.6+rnd()*.9,n=Math.max(2,Math.round(a/.7)),bumps=2+((rnd()*2.2)|0),P=[];
  for(let k=0;k<n;k++){const t=k/(n-1);P.push([-a/2+.4+t*(a-.8),.12,.4+rnd()*.08])}
  for(let k=0;k<bumps;k++){const t=(k+.5)/bumps,rk=(.42+.32*Math.sin(Math.PI*t))*(.85+rnd()*.3);P.push([a*(-.34+.68*t)+(rnd()-.5)*.3,.12-rk*.7,rk])}return{a,P}};
 const clouds=[];for(const back of [true,false])for(const side of [-1,1])for(let k=0;k<6;k++)clouds.push({back,side,ph:(k+rnd()*.6)/6,sh:shape(),spH:-1,spr:null});
 const B=6,nx=Math.ceil(w/B),ny=Math.ceil(h/B),th=new Float32Array(nx*ny);for(let i=0;i<th.length;i++)th[i]=rnd();
 const cg=comp.getContext('2d');cg.imageSmoothingEnabled=false;return{w,h,sky,comp,cg,clouds,B,nx,ny,th}}
function aiCloudSprite(c,H0){const {a,P}=c.sh,pad=Math.ceil(H0*.9)+1,SW=Math.ceil(a*H0+2*pad),top=Math.ceil(H0*1.3)+1,SH=top+Math.ceil(H0*.46)+2,cx=SW/2,cy=top,base=cy+H0*.46,M=new Uint8Array(SW*SH);
 for(let Y=0;Y<SH;Y++){if(Y+.5>base)continue;for(let X=0;X<SW;X++)for(const [fx,fy,fr] of P){const dx=X+.5-(cx+fx*H0),dy=Y+.5-(cy+fy*H0),r=fr*H0;if(dx*dx+dy*dy<=r*r){M[Y*SW+X]=1;break}}}
 const s=document.createElement('canvas');s.width=SW;s.height=SH;const g=s.getContext('2d'),im=g.createImageData(SW,SH),D=im.data,hx=q=>[parseInt(q.slice(1,3),16),parseInt(q.slice(3,5),16),parseInt(q.slice(5,7),16)];
 const L1=hx(c.back?'#eaf5fe':'#ffffff'),L2=hx(c.back?'#cfe5f9':'#dcedfc'),L3=hx(c.back?'#b3d3f2':'#bcdcf5');
 for(let Y=0;Y<SH;Y++)for(let X=0;X<SW;X++){if(!M[Y*SW+X])continue;let d=0;while(d<5&&Y+d+1<SH&&M[(Y+d+1)*SW+X])d++;const col=d<=1?L3:d<=3?L2:L1,k=(Y*SW+X)*4;D[k]=col[0];D[k+1]=col[1];D[k+2]=col[2];D[k+3]=255}
 g.putImageData(im,0,0);s.ox=cx;s.by=Math.round(base);return s}
let aiField=null;
function aiFieldDraw(x,w,h,k,t){if(!aiField||aiField.w!==w||aiField.h!==h)aiField=aiFieldArt(w,h);const f=aiField,g=f.cg;g.drawImage(f.sky,0,0);
 /* back bank slower and bigger, front puffs a bit quicker: centre -> sides, growing */
 const L=f.clouds.map(c=>{const T=c.back?30:21,u=(((t||0)/T+c.ph)%1+1)%1;return{c,u}}).sort((p,q)=>(p.c.back===q.c.back)?p.u-q.u:(p.c.back?-1:1));
 for(const {c,u} of L){const sc=.18+(c.back?1.5:1.4)*u*u,H0=Math.max(2,Math.round(h*(c.back?.3:.2)*sc));if(c.spH!==H0){c.spH=H0;c.spr=aiCloudSprite(c,H0)}
  const cx=w/2+c.side*(w*.02+w*.62*Math.pow(u,1.4)),yb=h+1+Math.round(h*.05*u);g.drawImage(c.spr,Math.round(cx-c.spr.ox),yb-c.spr.by)}
 if(k>=1){x.drawImage(f.comp,0,0);return}
 const B=f.B;for(let j=0;j<f.ny;j++)for(let i=0;i<f.nx;i++)if(f.th[j*f.nx+i]<k)x.drawImage(f.comp,i*B,j*B,B,B,i*B,j*B,B,B)}
/* "boom" where the bat meets the ball: a jagged pixel burst + speed lines + sparks, ~0.4s */
function aiBoom(bx,by,br){if(!aiStar)return;const R=Math.random;(aiStar.booms||(aiStar.booms=[])).push({x:bx,y:by,r:br,t0:aiStar.tNow,rot:R()*Math.PI,sp:Array.from({length:10},()=>.75+R()*.5),sk:Array.from({length:12},()=>({a:R()*6.283,v:.8+R()*1.4,c:['#ffffff','#ffd25a','#ff9a3d'][(R()*3)|0]}))})}
function aiBoomDraw(t){const B=aiStar&&aiStar.booms;if(!B||!B.length)return;const x=$('aStarC').getContext('2d');x.imageSmoothingEnabled=false;
 for(let i=B.length-1;i>=0;i--){const b=B[i],age=t-b.t0,DU=.42;if(age>DU){B.splice(i,1);continue}if(age<0)continue;
  const p=Math.floor(age/DU*8)/8,grow=Math.min(1,p/.35),R=b.r*(1+1.3*grow),fade=p>.6?(p-.6)/.4:0,pts=[];
  for(let k=0;k<20;k++){const a=b.rot+k*Math.PI/10,rr=k%2?R*.5:R*b.sp[k>>1];pts.push([b.x+Math.cos(a)*rr,b.y+Math.sin(a)*rr])}
  const inside=(X,Y)=>{let o=false;for(let a=0,c=19;a<20;c=a++){const [xa,ya]=pts[a],[xc,yc]=pts[c];if((ya>Y)!==(yc>Y)&&X<(xc-xa)*(Y-ya)/(yc-ya)+xa)o=!o}return o};
  const x0=Math.floor(b.x-R*1.3),x1=Math.ceil(b.x+R*1.3),y0=Math.floor(b.y-R*1.3),y1=Math.ceil(b.y+R*1.3);
  for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){const cx=X+.5,cy=Y+.5;if(!inside(cx,cy))continue;const d=Math.hypot(cx-b.x,cy-b.y);if(fade>0&&((X+Y)&1)&&d>R*(.9-fade*.6))continue;
   const edge=!inside(cx-1,cy)||!inside(cx+1,cy)||!inside(cx,cy-1)||!inside(cx,cy+1);x.fillStyle=edge?'#c2410c':d<R*.3*(1-fade*.8)?'#ffffff':d<R*.55?'#fff2a8':'#ffd25a';x.fillRect(X,Y,1,1)}
  if(p>=.125&&p<=.75){x.fillStyle='#ffffff';for(let k=0;k<8;k++){const a=b.rot+.2+k*Math.PI/4;for(let s2=R*1.15;s2<R*1.15+R*.5*(1-fade);s2+=1)x.fillRect(Math.round(b.x+Math.cos(a)*s2),Math.round(b.y+Math.sin(a)*s2),1,1)}}
  for(const q of b.sk){const dd=R*.6+q.v*R*1.4*p;x.fillStyle=q.c;x.fillRect(Math.round(b.x+Math.cos(q.a)*dd),Math.round(b.y+Math.sin(q.a)*dd),1,1)}}}
/* after the 4th ball has landed in the tray: congrats popup */
function aiStageTick(t){if(!aiStar||aiStar.ctT)return;const T=aiStar.tray||[];if(T.length>=4&&aiSave.stage==='play'&&aiStar.winAt!=null&&t>=aiStar.winAt){aiSave.stage='won';aiWinOpen(true)}aiBoxPos()}
/* play timer: runs from "Click & Hit Your Ball" until the 4th ball is hit (kept when leaving the page) */
function aiPlayMs(){const p=aiSave.play;if(!p)return 0;return p.ms+(aiStar&&aiStar.playT0!=null?performance.now()-aiStar.playT0:0)}
function aiTimerStop(){if(!aiSave.play||aiSave.play.done)return;aiSave.play.ms=aiPlayMs();aiSave.play.done=true;if(aiStar)aiStar.playT0=null;const el=$('aTimer');el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
function aiTimeFmt(ms){/* mm:ss:cc */const cs=Math.floor(ms/10),m=Math.floor(cs/6000),sc=Math.floor(cs/100)%60,c=cs%100,p2=v=>(v<10?'0':'')+v;return p2(m)+':'+p2(sc)+':'+p2(c)}
function aiTimerTick(){const el=$('aTimer'),on=!!(aiStar.clickT&&!aiStar.ctT&&aiSave.play);if(el._on!==on){el._on=on;el.classList.toggle('on',on)}if(!on)return;const tx=aiTimeFmt(aiPlayMs());if(el._tx!==tx){el._tx=tx;el.textContent=tx}}

/* phones: a tapped video opens over the whole screen (and turns with the phone) */
function vFull(id){let F=$('vFull');if(!F){F=document.createElement('div');F.id='vFull';F.innerHTML='<button class="bevbtn" id="vFullX" aria-label="Close video">✕</button><div class="vfbox"></div>';document.body.append(F);
  $('vFullX').onclick=vFullClose;document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&F._fs){F._fs=false;vFullClose()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!F.hidden)vFullClose()})}
 const B=F.querySelector('.vfbox');B.innerHTML='';const f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&playsinline=0&fs=1';f.title='YouTube video';f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';B.append(f);F.hidden=false;
 
 try{const r=F.requestFullscreen&&F.requestFullscreen();if(r&&r.then)r.then(()=>{F._fs=true},()=>{})}catch(e){}}
function vFullClose(){const F=$('vFull');if(!F||F.hidden)return;F.hidden=true;F.querySelector('.vfbox').innerHTML='';if(document.fullscreenElement){F._fs=false;try{document.exitFullscreen()}catch(e){}}}
{const ht=$('aHintT');if(ht&&matchMedia('(hover:none)').matches)ht.textContent='Touch me!'}
function openProd(i){aiPlay(i)}
function openProdWin(i){if(window.batOff)batOff();const pr=AI_PRODUCTS[i],V=$('aPopV');$('aPopT').textContent='product_0'+(i+1)+'.exe';$('aPopN').textContent=pr.name;V.innerHTML='';const id=ytId(pr.url);
 if(id){const f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+id+'?rel=0&playsinline=1&autoplay=1';f.title=pr.name;f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;V.appendChild(f)}
 else{const d=document.createElement('div');d.className='apsoon';d.textContent='Video coming soon';V.appendChild(d)}$('aPop').hidden=false;$('aPopX').focus()}
/* choosing a ball: let the ball fly first, the video window opens 0.5s later */
function openProdLater(vid){clearTimeout(window._popT);window._popPending=1;window._popT=setTimeout(()=>{window._popPending=0;if(!$('aiPage').hidden)openProd(vid)},500)}
function closeProd(){$('aPop').hidden=true;$('aPopV').innerHTML='';if(aiStar&&aiStar.tray&&aiStar.tray.length>=4&&!aiStar.ctT&&!aiStar.hintReady){aiStar.hintReady=true;$('statusText').textContent='All 4 balls chosen · click the star'}}
function copyText(a,e){e.preventDefault();const val=a.dataset.copy,N=a.parentNode.querySelector('.acopy'),done=ok=>{N.textContent=ok?a.dataset.note:'Copy failed - please select it';N.classList.add('on');clearTimeout(N._t);N._t=setTimeout(()=>N.classList.remove('on'),1800)};
 const fallback=()=>{try{const ta=document.createElement('textarea');ta.value=val;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();done(ok)}catch(_){done(false)}};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(val).then(()=>done(true),fallback);else fallback()}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.acontact [data-copy]');if(a)copyText(a,e)});
const batInit=()=>{const c=$('batC'),x=c.getContext('2d'),W=10,H=35,wid=y=>y===0?4:y<=11?6:y<=16?4:y<=30?2:y<=32?4:y===33?2:0,
  inS=(i,j)=>{if(j<0||j>=H)return false;const wv=wid(j);if(!wv)return false;const l=5-wv/2;return i>=l&&i<l+wv};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(inS(i,j)){const wv=wid(j),l=5-wv/2,grip=j>=18&&j<=30;let col=grip?(j%2?'#5a2230':'#7a3040'):'#d9a066';
   if(i===l)col=grip?'#8a4050':'#f2c98a';else if(i===l+wv-1)col=grip?'#3a1420':'#a86b32';if(j>=31)col=i===l?'#c08850':'#8a5a2a';x.fillStyle=col;x.fillRect(i,j,1,1)}
  else{let nb=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inS(i+dx,j+dy))nb=true;if(nb){x.fillStyle='#1a0f08';x.fillRect(i,j,1,1)}}}
 const B=$('batCur'),A=$('aArea');let on=false;
 const set=v=>{if(v!==on){on=v;B.classList.toggle('on',v);A.classList.toggle('bat',v)}};window.batOff=()=>set(false);window.batAt=(cx,cy)=>{set(true);B.style.left=cx+'px';B.style.top=cy+'px'};
 const want=e=>!!(document.body.classList.contains('inai')&&aiStar&&aiStar.clickT&&!(aiStar.tray&&aiStar.tray.length>=4)&&$('aPop').hidden&&$('aBig').hidden&&$('aWin').hidden&&A.contains(e.target)&&!e.target.closest('.acontact,.ahint,button,a'));
 addEventListener('pointermove',e=>{set(want(e));if(on){B.style.left=e.clientX+'px';B.style.top=e.clientY+'px'}},{passive:true});
 addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){set(want(e));if(on){B.style.left=e.clientX+'px';B.style.top=e.clientY+'px'}}if(!on)return;B.classList.remove('swing');void B.offsetWidth;B.classList.add('swing');clearTimeout(B._t);B._t=setTimeout(()=>B.classList.remove('swing'),130)},{passive:true});
};if(document.readyState==='loading')addEventListener('DOMContentLoaded',batInit);else batInit();
function hideAI(){aiSnap();aiBigClose();aiConfStop();if(window.batOff)batOff();clearTimeout(window._popT);window._popPending=0;closeProd();document.body.classList.remove('inai');$('aiPage').hidden=true;cancelAnimationFrame(aiRaf)}
function aiDraw(now){const cv=$('aCv'),A=$('aArea'),P=3,W=A.clientWidth,H=A.clientHeight;if(!W){aiRaf=requestAnimationFrame(aiDraw);return}
 const w=Math.ceil(W/P),h=Math.ceil(H/P);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const x=cv.getContext('2d');x.imageSmoothingEnabled=false;
 const dt=Math.min(.05,(now-aiPrev)/1000);aiPrev=now;let t=(now-aiT0)/1000;if(!aiStar)t+=5.4;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ez=v=>v*v*(3-2*v),L=(a,b,k)=>a+(b-a)*k;const tm=t;
 /* phases: 0-.7 split | .7-2.3 squares sucked into the pipe | 2.3-3 star sucked, camera dives | 3-4.6 sliding on the left wall | 4.6-5.4 out into black space */
 const dive=ez(cl((t-2.3)/.7,0,1)),outK=ez(cl((t-4.6)/.8,0,1));
 const vx=w/2,vy=h*.46,F=h*.5,Dx=tt=>10-9.65*Math.pow(cl((tt-2.6)/3.3,0,1),3),star3=tt=>{const q=tt-3,zT=2.2+.5*Math.sin(q*1.6);let zs,x3=-.88+.1*Math.sin(q*2.3),y3=.25+.1*Math.sin(q*3.1);
  if(tt<4.3)zs=zT;else if(tt<4.75){const k=ez((tt-4.3)/.45),cz=10-Dx(tt);zs=L(zT,10-cz,k*k);x3*=1-k;y3*=1-k}else{zs=L(Dx(4.75),3.5,ez(cl((tt-4.75)/.9,0,1)));x3=0;y3=-.3*ez(cl((tt-5.1)/.6,0,1))}
  return{X:vx+x3*F/zs*1.2,Y:vy+y3*F/Math.max(zs,1.2),S:1.32*F/zs}},zoom=L(1,7,dive*dive);
 const tunA=cl((t-.6)/.6,0,1)*(1-outK);
 x.fillStyle='#07060d';x.fillRect(0,0,w,h);
 /* particles: streaks inside the pipe, slow stars in open space */
 const sp=t<.6?.25:t<2.3?L(.8,2.6,cl((t-.6)/1.7,0,1)):2.6;
 for(const p of aiParts){const z0=p.z;p.z-=dt*sp;if(p.z<=.02){aiSeed(p);p.z=1;continue}
  const k=Math.min(w,h)*.5,x1=vx+p.x/p.z*k,y1=vy+p.y/p.z*k,x0=vx+p.x/z0*k,y0=vy+p.y/z0*k;
  if(x1<-4||x1>w+4||y1<-4||y1>h+4){aiSeed(p);p.z=1;continue}
  const a=t<.6?0:t<1.2?(t-.6)/.6:t<5.9?1:0;if(!a)continue;x.globalAlpha=a;const sz=Math.max(1,Math.round((1-p.z)*3));x.fillStyle=p.c;
  const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let q=0;q<=n;q++){const u=q/n;x.fillRect(Math.round(x0+(x1-x0)*u),Math.round(y0+(y1-y0)*u),sz,sz)}}
 x.globalAlpha=1;
 /* the suction hole, already there behind page 3 */
 if(aiStar||t<3.4){const fade=aiStar?1-cl((t-5.85)/.3,0,1):1-cl((t-2.6)/.8,0,1),hr0=Math.min(w,h)*.13*(1+Math.sin(t*5)*.03),hr=!aiStar?hr0:F/Dx(t)*(1+Math.sin(t*5)*.03);x.globalAlpha=fade;
  {const R2=Math.ceil(hr*1.3);for(let dy=-R2;dy<=R2;dy+=1)for(let dx=-Math.ceil(R2*1.2);dx<=Math.ceil(R2*1.2);dx+=1){const q=Math.hypot(dx/1.2,dy)/hr;if(q>1.3)continue;x.fillStyle=q<=1?'#000':'rgba(110,70,210,'+((1.3-q)/.3*.45).toFixed(2)+')';x.fillRect(Math.round(vx+dx),Math.round(vy+dy),1,1)}}
  const n=Math.floor(hr*7);for(let k=0;k<n;k++){const a=k/n*6.2832+t*1.4,rr=hr*(1-((k*37)%10)/10*.08);x.fillStyle=WARP[k%WARP.length];x.fillRect(Math.round(vx+Math.cos(a)*rr*1.2),Math.round(vy+Math.sin(a)*rr),1,1)}
  for(let k=0;k<40;k++){const ph=((t*.6+k/40)%1),a=k*2.4+t*2,rr=hr*(1-ph);x.fillStyle=WARP[k%WARP.length];x.globalAlpha=fade*(1-ph);x.fillRect(Math.round(vx+Math.cos(a)*rr*1.2),Math.round(vy+Math.sin(a)*rr),1,1)}
  x.globalAlpha=1}
 /* page 3 cracks into pixel-edged shards; shards keep their cut and get sucked into the hole */
 {const m=$('aMos'),mg=m.getContext('2d');mg.clearRect(0,0,m.width,m.height);
  if(aiMosaic&&aiMosaic.shards&&tm<3.2){const B=aiMosaic.big,bx=aiMosaic.ox,by=aiMosaic.oy,hx=aiMosaic.hx,hy=aiMosaic.hy,grow=cl((tm-.08)/.45,0,1),maxR=Math.hypot(m.width,m.height)*.6;
   const pxLine=(g,a,b,col,sz)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/sz));g.fillStyle=col;for(let q=0;q<=n;q++){const u=q/n;g.fillRect(Math.round((a[0]+(b[0]-a[0])*u)/sz)*sz-sz/2,Math.round((a[1]+(b[1]-a[1])*u)/sz)*sz-sz/2,sz,sz)}};
   for(const s2 of aiMosaic.shards){const k=cl((tm-s2.st)/.5,0,1);if(k>=1)continue;
    if(k===0&&tm>.05){if(Math.random()<.22){s2.vx+=(Math.random()-.5)*110;s2.vy+=(Math.random()-.5)*110;s2.vr+=(Math.random()-.5)*.3}
     s2.vx+=-s2.ox*60*dt;s2.vy+=-s2.oy*60*dt;s2.vr+=-s2.or*60*dt;s2.vx*=.86;s2.vy*=.86;s2.vr*=.86;s2.ox+=s2.vx*dt;s2.oy+=s2.vy*dt;s2.or+=s2.vr*dt}
    const e=k*k,X=s2.cx+s2.ox+(hx-s2.cx-s2.ox)*e,Y=s2.cy+s2.oy+(hy-s2.cy-s2.oy)*e,Sc=1-e*.95,Rt=s2.or+e*s2.rs;
    if(s2.tx===undefined){s2.tx=(Math.random()<.5?-1:1)*(.9+Math.random()*.9);s2.phi=Math.random()*6.2832;s2.th=24+Math.random()*20}
    /* fake 3D tumble: tilt about an in-plane axis (squash) + visible slab thickness */
    const ax=Math.pow(k,.6)*s2.tx*2.6+s2.or*.5,ca=Math.cos(ax),cp=Math.cos(s2.phi),sp=Math.sin(s2.phi),T=s2.th*Math.min(1.2,Math.abs(Math.sin(ax))*1.2+.3),dX=cp*T*Math.sign(Math.sin(ax)||1),dY=sp*T*Math.sign(Math.sin(ax)||1);
    mg.save();mg.translate(X,Y);mg.rotate(Rt);mg.scale(Sc,Sc);mg.rotate(s2.phi);mg.scale(Math.max(.08,Math.abs(ca)),1);mg.transform(1,Math.sin(ax)*.45,0,1,0,0);mg.rotate(-s2.phi);mg.translate(-s2.cx,-s2.cy);
    {const P=s2.poly,n=P.length;mg.strokeStyle='#d8d4ee';mg.lineWidth=2/Math.max(.2,Sc);mg.lineJoin='miter';mg.fillStyle='#100e18';mg.beginPath();P.forEach(([px,py],q)=>q?mg.lineTo(px+dX,py+dY):mg.moveTo(px+dX,py+dY));mg.closePath();mg.fill();mg.stroke();
     for(let q=0;q<n;q++){const a1=P[q],b1=P[(q+1)%n],nx=b1[1]-a1[1],ny=-(b1[0]-a1[0]),lit=(nx*cp+ny*sp)/(Math.hypot(nx,ny)||1);mg.fillStyle=lit>.5?'#5d5778':lit>0?'#433e58':lit>-.5?'#27233a':'#16131f';mg.beginPath();mg.moveTo(a1[0],a1[1]);mg.lineTo(b1[0],b1[1]);mg.lineTo(b1[0]+dX,b1[1]+dY);mg.lineTo(a1[0]+dX,a1[1]+dY);mg.closePath();mg.fill();mg.stroke()}}
    mg.beginPath();s2.poly.forEach(([px,py],q)=>q?mg.lineTo(px,py):mg.moveTo(px,py));mg.closePath();mg.save();mg.clip();
    mg.fillStyle='#15151b';mg.fillRect(s2.cx-700,s2.cy-700,1400,1400);mg.drawImage(B,bx,by);{const sh=(1-Math.abs(ca))*.7;if(sh>.02){mg.fillStyle=ca<0?`rgba(0,0,0,${sh+.15})`:`rgba(0,0,0,${sh})`;mg.fillRect(s2.cx-700,s2.cy-700,1400,1400)}}mg.restore();
    const rv=grow*maxR;for(let q=0;q<s2.poly.length;q++){const a=s2.poly[q],b=s2.poly[(q+1)%s2.poly.length];const ra=Math.hypot(a[0]-hx,a[1]-hy),rb=Math.hypot(b[0]-hx,b[1]-hy);if(Math.min(ra,rb)>rv)continue;if(Math.abs(ra-rb)<Math.hypot(b[0]-a[0],b[1]-a[1])*.55){const hsh=Math.abs(Math.sin(Math.round((a[0]+b[0])/4)*12.9898+Math.round((a[1]+b[1])/4)*78.233)*43758.5453)%1;if(hsh<.6&&k===0)continue}
     const bb=rb>rv?[a[0]+(b[0]-a[0])*(rv-ra)/(rb-ra||1),a[1]+(b[1]-a[1])*(rv-ra)/(rb-ra||1)]:b,aa=ra>rv?[b[0]+(a[0]-b[0])*(rv-rb)/(ra-rb||1),b[1]+(a[1]-b[1])*(rv-rb)/(ra-rb||1)]:a;
     pxLine(mg,aa,bb,'#05040a',4);pxLine(mg,aa,bb,'#e9e7f2',2)}
    mg.restore()}}}
 {const A2=$('aArea');if(aiStar&&t<3){const amp=t<.6?5:t<2.3?3:4;A2.style.transform=`translate(${Math.round((Math.random()-.5)*2*amp)}px,${Math.round((Math.random()-.5)*2*amp)}px)`}else if(A2.style.transform)A2.style.transform=''}
 /* morning sky after the start button (back to space for Contact) */
 if(aiStar&&aiStar.clickT){const kIn=cl((t-aiStar.clickT)/.7,0,1),kOut=aiStar.ctT?1-cl((t-aiStar.ctT)/.8,0,1):1,kf=Math.min(kIn,kOut);if(kf>0)aiFieldDraw(x,w,h,kf,t);if(aiStar.ss)aiStar.ss.kd=kf}else if(aiStar&&aiStar.ss)aiStar.ss.kd=0
 /* the star */
 {const sc=$('aStarC');if(sc.width!==w||sc.height!==h){sc.width=w;sc.height=h}sc.getContext('2d').clearRect(0,0,w,h)}
 if(aiStar){const x=$('aStarC').getContext('2d');x.imageSmoothingEnabled=false;if(!aiStar.hs){aiStar.hs=makeHead();blueHands(aiStar.hs.getContext('2d'))}const hs=t<5.9?(headSpr||makeHead()):aiStar.hs;const sx=aiStar.x/P,sy=aiStar.y/P,s0=aiStar.s/P,big=h*.34;let X,Y,S,R=0;
  if(t<2.3){aiStar.vx=(aiStar.vx||0)+(Math.random()<.3?(Math.random()-.5)*60:0)-(aiStar.ox||0)*50*dt;aiStar.vy=(aiStar.vy||0)+(Math.random()<.3?(Math.random()-.5)*60:0)-(aiStar.oy||0)*50*dt;aiStar.vx*=.85;aiStar.vy*=.85;aiStar.ox=(aiStar.ox||0)+aiStar.vx*dt;aiStar.oy=(aiStar.oy||0)+aiStar.vy*dt;const pk=ez(cl((t-1.4)/.9,0,1))*.22;X=L(sx+aiStar.ox/P,vx,pk);Y=L(sy+aiStar.oy/P,vy,pk);S=s0*(1-pk*.6);R=(aiStar.ox||0)*.01+pk*.8}
  else if(t<5.9){/* inward spiral around the hole (perspective: size shrinks with distance to centre, faces along the path) */const sp=u=>{const e=Math.pow(u,1.35),a=Math.PI-.45+6.2832*2.6*e,r=Math.pow(.38,2.6*e)-Math.pow(.38,2.6)*e;const pt=h>w;return{x:vx+Math.cos(a)*(pt?h*.55:w*.47)*r,y:vy+Math.sin(a)*(pt?h*.4:h*.66)*r,r}};/* portrait: a wide oval that may leave the frame */const u=(t-2.3)/3.6,p=sp(u),p2=sp(Math.min(1,u+.004)),p0=sp(Math.max(0,u-.004)),bl=ez(cl((t-2.3)/.45,0,1)),mx=L(sx+(aiStar.ox||0)/P,vx,.22),my=L(sy+(aiStar.oy||0)/P,vy,.22);X=L(mx,p.x,bl);Y=L(my,p.y,bl);S=L(s0*.868,h*(.03+.27*Math.pow(Math.max(0,p.r),.8)),bl);R=Math.atan2(p2.y-p0.y,p2.x-p0.x)*bl;aiStar.rEnd=R;
   /* motion lines trailing the star, bent along the spiral path */
   if(bl>.3){const LN=[[0,.13,'#ffffff']];for(const[o,len,c]of LN){x.fillStyle=c;const n=26;let lp=null;for(let i=2;i<n;i++){const uu=u-len*i/n;if(uu<0)break;const q=sp(uu),q2=sp(Math.min(1,uu+.003)),dx=q2.x-q.x,dy=q2.y-q.y,dl=Math.hypot(dx,dy)||1,ss=h*(.03+.27*Math.pow(Math.max(0,q.r),.8)),off=o*ss,px=q.x-dy/dl*off,py=q.y+dx/dl*off,pz=Math.max(1,Math.round(ss*.04));x.globalAlpha=bl*(1-i/n)*.95;if(lp){const st=Math.max(1,Math.ceil(Math.hypot(px-lp[0],py-lp[1])/pz*1.5));for(let k=0;k<st;k++){const fx=L(lp[0],px,k/st),fy=L(lp[1],py,k/st);x.fillRect(Math.round(fx-pz/2),Math.round(fy-pz/2),pz,pz)}}lp=[px,py]}}x.globalAlpha=1}}
  else{const q=t-5.9,k=ez(cl(q/1.2,0,1)),r0=aiStar.rEnd||0;X=vx+Math.sin(q*1.3)*2*cl(q-1.2,0,1);Y=L(vy,h*.39,k)+Math.sin(q*1.9)*2*cl(q-1.2,0,1);S=L(h*.03,h*.374,k);{const gt=aiStar.clickT&&!aiStar.ctT&&isPhoneUI()?.7:1;aiStar.gs=L(aiStar.gs??gt,gt,Math.min(1,dt*5));S*=aiStar.gs}R=L(r0,Math.round(r0/6.2832)*6.2832,k)+Math.sin(q*1.5)*.08;
   if(aiStar.ctT){/* contact: fast twist while sliding left, balls gather into orbit, twist winds down */const cq=(t-aiStar.ctT)*CTS,mk=ez(cl(cq/2.4,0,1)),om=L(56,2.6,ez(cl((cq-3)/2,0,1)))*(.15+.85*ez(cl(cq/.25,0,1)))*CTS;aiStar.spinA=(aiStar.spinA||0)+Math.min(om*dt,.5);aiStar.om=om;
    const port=w<h*.9;if(aiStar._port!==port){aiStar._port=port;$('aiPage').classList.toggle('aport',port)}X=L(X,port?w*.5:w*.25,mk);Y=L(Y,port?h*.23:h*.5,mk);aiStar.ctSc=L(1,port?.48:.6,mk);S*=aiStar.ctSc;R+=aiStar.spinA;
    if(cq>4.7&&!aiStar.ctShown){aiStar.ctShown=1;$('aContact').hidden=false;$('appTitle').textContent='contact.exe - LizWarp';$('statusText').textContent='Contact'}}}
  let tz=0;if(t>1.6&&t<3.2)tz=Math.sin(cl((t-1.6)/1.6,0,1)*Math.PI)*.3;else if(t>=3.2&&t<5.9)tz=.1*Math.sin((t-3.2)*2);
  /* after the video box is closed the star sways (it wants to be clicked) */{const sw=!!(aiStar.clickT&&!aiStar.ctT&&aiStar.tray&&aiStar.tray.length>=4&&aiSave.stage==='done'&&!aiOpen());aiStar.swayA=L(aiStar.swayA||0,sw?1:0,1-Math.exp(-dt*6));if(aiStar.swayA>.01){const ph=Math.sin(t*5),sx2=Math.round(ph*3*aiStar.swayA),sy2=-Math.round(Math.abs(ph)*1.4*aiStar.swayA);X+=sx2;Y+=sy2;aiStar.swX=sx2;aiStar.swY=sy2}else aiStar.swX=aiStar.swY=0}
  if(aiStar.clickT&&aiStar.ss){/* plastic balls shot from the hands, bouncing off the panel edges */const B=aiStar.balls||(aiStar.balls=[]),c=t-aiStar.clickT,Rq=Math.round(R/(Math.PI/16))*(Math.PI/16),cr=Math.cos(Rq),sr=Math.sin(Rq),br=isPhoneUI()?Math.max(4,Math.round(h*.056*.6)):Math.max(6,Math.round(h*.056)),G=h*1.6,COLS=['#ff4d6d','#ffd25a','#4dd2ff','#7cff6b','#b07cff','#ff9a3d','#ff7ad9'];
   const LD=.45,loads=[];{/* only one hand shoots at a time */const HS=aiStar.ss.hands;if(aiStar.nextShot===undefined)aiStar.nextShot=c+.1;if(!aiStar.ctT&&!HS.some(q=>q.load)&&c>=aiStar.nextShot){let k2;do{k2=(Math.random()*HS.length)|0}while(HS.length>1&&k2===aiStar.lastHand);aiStar.lastHand=k2;HS[k2].load={t0:c,col:COLS[(Math.random()*COLS.length)|0]}}}aiStar.ss.hands.forEach((hd,k)=>{hd.kick=Math.max(0,(hd.kick||0)-dt*14);const ux=hd.dx*cr-hd.dy*sr,uy=hd.dx*sr+hd.dy*cr;
    
    if(hd.load){const pp=cl((c-hd.load.t0)/LD,0,1);if(pp>=1){aiStar.nextShot=c+.6+Math.random()*.3;hd.kick=3;const dist=(hd.r+7+(hd.d||0))/48*S,sp=h*(2.5+Math.random()*.6);B.push({x:X+ux*dist,y:Y+uy*dist,vx:ux*sp+(Math.random()-.5)*h*.15,vy:uy*sp+(Math.random()-.5)*h*.15,c:hd.load.col,r:br,p:(Math.random()*AI_PRODUCTS.length)|0});hd.load=null}
     else{/* ball squeezed while travelling through the arm + hand */const u1=S/48,e2=pp*pp*(3-2*pp),pop=cl((pp-.82)/.18,0,1),dist=L(L(hd.r+1.5,hd.r+3.5+(hd.d||0),e2),hd.r+7+(hd.d||0),pop)*u1,ac=L(5*u1/(br*2),1,pop*pop),al=L(6*u1/(br*2),1,pop*pop);loads.push({x:X+ux*dist,y:Y+uy*dist,a:Math.atan2(uy,ux),ac,al,col:hd.load.col})}}});
   while(B.length>40)B.shift();
   if(aiStar.ctT){if(!aiStar.trayRel){aiStar.trayRel=1;(aiStar.tray||[]).forEach(it=>{if(it.released)return;const q=(aiStar.traySlots||[])[it.vid]||{x:X,y:Y},nb={x:q.x,y:q.y,vx:0,vy:0,c:it.c,r:aiStar.trayR||br,p:it.vid,chosen:true,vid:it.vid};B.push(nb);it.released=true;it.ball=nb})}
    const cq=(t-aiStar.ctT)*CTS,kr=cl((cq-.9)/3.3,0,1),K=14+80*kr*kr,D=2*Math.sqrt(K)*(.35+.45*kr);{const u=cl(cq/4.7,0,1),F=u<.1?5*u*u:u<.6?.05+(u-.1):.55+(u-.6)-1.25*(u-.6)*(u-.6);aiStar.orb=LAPS*6.2832*F/.75+.55*Math.max(0,cq-4.7)}/* LAPS laps in the wind, then a slow drift */const bs=Math.max(3,Math.round(br*(aiStar.ctSc||1)));B.forEach(b=>b.r=bs);let ring=0,used=0,R0=S*.95,gap=bs*2+4,gapR=bs*3.3;
    const slots=[];while(slots.length<B.length){const Rr=R0+ring*gapR,cap=Math.max(4,Math.floor(6.2832*Rr/gap)),left=B.length-slots.length,n=left<=cap+1?left:cap,Rn=left<=cap+1?Math.max(Rr,n*gap/6.2832):Rr;for(let j=0;j<n;j++)slots.push([Rn,j/n*6.2832+(ring%2?.5/n*6.2832:0)]);ring++}
    /* polar motion around the star: the twist's wind flings the balls out and whirls them LAPS times round, then they settle on their slots */
    const u2=cl(cq/4.7,0,1),Fp=u2<.1?u2/.1:u2<.6?1:Math.max(0,1-(u2-.6)/.4),omT=cq<4.7?LAPS*6.2832/.75*Fp/4.7:.55,wf=Math.max(0,1-cq/2.4),Ka=2+70*kr*kr,Da=9,Kr=14,Dr=6,dtR=Math.min(.15,Math.max(0,t-(aiStar.ctLastT??t))),nSub=Math.max(3,Math.ceil(dtR*CTS/.012));aiStar.ctLastT=t;/* real elapsed time keeps the balls in step with the ring even on slow frames */
    B.forEach((b,i)=>{const[Rr,a0]=slots[i];if(b.pa===undefined){if(aiStar.instant){b.pa=aiStar.orb+a0;b.pr=Rr;b.va=omT;b.vr=0}else{b.pa=Math.atan2(b.y-Y,b.x-X);b.pr=Math.hypot(b.x-X,b.y-Y);b.va=0;b.vr=h*1.4}}
     let er=(aiStar.orb+a0-b.pa)%6.2832;if(er>Math.PI)er-=6.2832;if(er<-Math.PI)er+=6.2832;const Rt=Math.min(Rr*(1+.75*wf),h*.46);
     for(let it=0;it<nSub;it++){const hh=dtR*CTS/nSub;b.va+=((omT-b.va)*Da+er*Ka)*hh;b.vr+=((Rt-b.pr)*Kr-b.vr*Dr)*hh;b.pa+=b.va*hh;b.pr=Math.max(0,b.pr+b.vr*hh)}
     b.x=X+Math.cos(b.pa)*b.pr;b.y=Y+Math.sin(b.pa)*b.pr;b.vx=b.vy=0})}else{
   const sub=3,h2=dt*1.7/sub;for(let it=0;it<sub;it++){for(const b of B){b.vy+=G*h2;b.x+=b.vx*h2;b.y+=b.vy*h2;
     if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.82}if(b.x>w-b.r){b.x=w-b.r;b.vx=-Math.abs(b.vx)*.82}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*.82}if(b.y>h-b.r){b.y=h-b.r;b.vy=-Math.abs(b.vy)*.78;b.vx*=.97;if(Math.abs(b.vy)<h*.05)b.vy=0}}
    for(let i2=0;i2<B.length;i2++)for(let j2=i2+1;j2<B.length;j2++){const a1=B[i2],b1=B[j2],dx=b1.x-a1.x,dy=b1.y-a1.y,dd=Math.hypot(dx,dy),mn=a1.r+b1.r;if(dd>0&&dd<mn){const nx=dx/dd,ny=dy/dd,ov=(mn-dd)/2;a1.x-=nx*ov;a1.y-=ny*ov;b1.x+=nx*ov;b1.y+=ny*ov;const rv=(b1.vx-a1.vx)*nx+(b1.vy-a1.vy)*ny;if(rv<0){const jj=-rv*.9;a1.vx-=nx*jj;a1.vy-=ny*jj;b1.vx+=nx*jj;b1.vy+=ny*jj}}}}}
   for(const b of B){x.drawImage(ballSpr(b.c,b.r),Math.round(b.x-b.r-1),Math.round(b.y-b.r-1))}
   {/* tray for the chosen balls (max 4) */{const L2=$('aTrayL'),want=aiStar.ctT?0:1;if(L2._on!==want){L2._on=want;L2.classList.toggle('on',!!want)}}const T=aiStar.tray||[],tx0=w*.048,rT=Math.max(4,Math.round(Math.min(br*.62,w*.152/8-1.5,h*.032))),tw=Math.max(w*.152,4*(2*rT+3)),slots=[0,1,2,3].map(i=>({x:Math.round(tx0+(i+.5)*tw/4),y:Math.round(h*.135)}));aiStar.traySlots=slots;aiStar.trayR=rT;{const N2=$('aTrayNote'),hintOn=!!(T.length>=4&&aiStar.hintReady&&!aiStar.hintClosed),show=!!(aiStar.trayNote&&!aiStar.ctT&&T.length&&!hintOn);if(N2._on!==show){N2._on=show;N2.classList.toggle('on',show)}if(show){const q=slots[3],lx=Math.round((q.x+rT)*W/w)+16,ly=Math.round(q.y*H/h)-Math.round((N2.offsetHeight||36)/2),k=lx+','+ly;if(N2._k!==k){N2._k=k;N2.style.left=lx+'px';N2.style.top=ly+'px'}}}{const L2=$('aTrayL'),q=slots[0],lx=Math.round((q.x-rT)*W/w),ly=Math.round((q.y-rT)*H/h-8),key=lx+','+ly;if(L2._k!==key){L2._k=key;L2.style.left=lx+'px';L2.style.top=ly+'px'}}
    const fl=aiStar.trayFlash!=null&&t-aiStar.trayFlash<.9&&Math.floor((t-aiStar.trayFlash)*8)%2===0;
    if(!aiStar.ctT)slots.forEach((q,i)=>{if(i<T.length&&!fl)return;x.fillStyle=fl?'#ffd25a':'#3a3ad0';x.globalAlpha=fl?1:.6;const n=Math.round(rT*6.2832);for(let m=0;m<n;m+=2){const a=m/n*6.2832;x.fillRect(Math.round(q.x+Math.cos(a)*rT),Math.round(q.y+Math.sin(a)*rT),1,1)}x.globalAlpha=1});
    for(const it of T){if(it.released)continue;const k=cl((t-it.t0)/.65,0,1),e2=k*k*(3-2*k),q=slots[it.vid],px=L(it.fx,q.x,e2),py=L(it.fy,q.y,e2)-Math.sin(Math.PI*k)*h*.12,rr=Math.max(3,Math.round(L(it.fr,rT,e2)));x.drawImage(ballSpr(it.c,rr),Math.round(px-rr-1),Math.round(py-rr-1))}}for(const l of loads){const sp2=ballSpr(l.col,br);x.save();x.translate(Math.round(l.x),Math.round(l.y));x.rotate(l.a);x.scale(l.al,l.ac);x.drawImage(sp2,-br-1,-br-1);x.restore()}}
  aiStar.cx=X;aiStar.cy=Y;aiStar.cs=S;aiStar.tNow=t;aiStageTick(t);aiTimerTick(w,h,W,H);{const H2=$('aHint'),D2=$('hintDim'),show=!!(aiStar.clickT&&!aiStar.ctT&&aiStar.tray&&aiStar.tray.length>=4&&aiStar.hintReady&&!aiStar.hintClosed&&!aiOpen());
   if(H2._on!==show){H2._on=show;H2.classList.toggle('on',show)}
   if(show){const X0=X-(aiStar.swX||0),Y0=Y-(aiStar.swY||0),lx=Math.max(6,Math.min(Math.round((X0+S*.4)*W/w),W-(H2.offsetWidth||120)-10)),ly=Math.round((Y0-S*.42)*H/h)-(H2.offsetHeight||34),k=lx+','+ly;if(H2._k!==k){H2._k=k;H2.style.left=lx+'px';H2.style.top=ly+'px'}}
   /* 50% black veil inside the play area too (everything but the star and the note), fading in */
   aiStar.dimA=L(aiStar.dimA||0,0,1-Math.exp(-dt*10));if(aiStar.dimA>.005){x.fillStyle=`rgba(0,0,0,${aiStar.dimA.toFixed(3)})`;x.fillRect(0,0,w,h)}}const omv=aiStar.ctT?(aiStar.om||0):0,dRb=Math.min(.4,omv/150);/* fixed virtual shutter so the blur looks the same at 60/120/144 Hz */
  if(t>=5.9&&dRb>.05){/* fast twist: rotational motion blur (accumulated sub-frame samples) */
   aiStar.ss=aiStar.ss||springStar();const sc=drawSpring(aiStar.ss,t),S2=S*sc.width/48,D=Math.ceil(S2*1.45)+4,bc=aiStar.bc||(aiStar.bc=document.createElement('canvas'));if(bc.width!==D){bc.width=bc.height=D}
   const g=bc.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,D,D);g.imageSmoothingEnabled=false;
   const N=Math.max(2,Math.min(10,Math.ceil(dRb/.04))),Wt=N*(N+1)/2;g.globalCompositeOperation='lighter';
   for(let i=0;i<N;i++){g.globalAlpha=(N-i)/Wt;const a=R-dRb*i/(N-1);g.setTransform(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),D/2,D/2);g.drawImage(sc,-S2/2,-S2/2,S2,S2)}
   g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;x.drawImage(bc,Math.round(X-D/2),Math.round(Y-D/2));
   }
  else{x.save();x.translate(Math.round(X),Math.round(Y));x.rotate(Math.round(R/(Math.PI/16))*(Math.PI/16));x.transform(Math.cos(tz),Math.sin(tz)*.25,0,1,0,0);if(t>=5.9){aiStar.ss=aiStar.ss||springStar();const sc=drawSpring(aiStar.ss,t),S2=S*sc.width/48;x.drawImage(sc,-S2/2,-S2/2,S2,S2)}else x.drawImage(hs,-S/2,-S/2,S,S);x.restore()}}
 aiBoomDraw(t);
 if(!window._aPopOk){window._aPopOk=1;const A3=$('aArea'),hit=e=>{if(!aiStar||!aiStar.balls)return null;const r=A3.getBoundingClientRect(),mx=(e.clientX-r.left)/3,my=(e.clientY-r.top)/3;let best=null,bd=1e9;const tol=matchMedia('(pointer:coarse)').matches?10:5;for(const b of aiStar.balls){const d=Math.hypot(b.x-mx,b.y-my);if(d<b.r+tol&&d<bd){bd=d;best=b}}return best},
 hitTray=e=>{if(!aiStar||!aiStar.tray||!aiStar.traySlots||aiStar.ctT)return null;const r=A3.getBoundingClientRect(),mx=(e.clientX-r.left)/3,my=(e.clientY-r.top)/3;return aiStar.tray.find(it=>{const q=aiStar.traySlots[it.vid];return Math.hypot(q.x-mx,q.y-my)<aiStar.trayR+(matchMedia('(pointer:coarse)').matches?7:3)})||null},trayFull=()=>!!(aiStar&&aiStar.tray&&aiStar.tray.length>=4);
 A3.addEventListener('pointermove',e=>{const r=A3.getBoundingClientRect();const onStar=aiStar&&aiStar.clickT&&!aiStar.ctT&&trayFull()&&!aiOpen()&&aiStar.cx!=null&&Math.hypot((e.clientX-r.left)/3-aiStar.cx,(e.clientY-r.top)/3-aiStar.cy)<aiStar.cs*.42;const hb=hit(e);A3.classList.toggle('onball',!e.target.closest('.aov')&&((!!hb&&(hb.chosen||!trayFull()))||(trayFull()&&!!hitTray(e))||!!onStar))});$('aHintX').addEventListener('click',()=>{if(aiStar)aiStar.hintClosed=true});$('aTrayNoteX').addEventListener('click',()=>{if(aiStar)aiStar.trayNote=false});A3.addEventListener('click',e=>{if(e.target.closest('button')||e.target.closest('.ahint')||e.target.closest('.aov')||window._popPending)return;const tb=hitTray(e);if(tb){if(trayFull()&&!aiOpen()){aiSave.stage='box';aiBoxOpen()}return}const b=hit(e);const st=aiStar&&aiStar.clickT&&!aiStar.ctT&&trayFull()&&!aiOpen()&&aiStar.balls&&aiStar.balls.length&&(()=>{const r=A3.getBoundingClientRect();return Math.hypot((e.clientX-r.left)/3-aiStar.cx,(e.clientY-r.top)/3-aiStar.cy)<aiStar.cs*.42})();if(st){aiStar.ctT=aiStar.tNow;aiSave.contact=true;return}
 if(b){/* pick a ball: max 4, videos in order 1 → 4, the ball flies into the tray (top-left) */const T=aiStar.tray||(aiStar.tray=[]);
  if(b.chosen){openProd(b.vid);return}
  if(T.length>=4){aiStar.trayFlash=aiStar.tNow;$('statusText').textContent=aiStar.ctT?'You have chosen 4 balls · click your balls to play':'You have chosen 4 balls · click Your Ball to see the videos';return}
  if(aiStar.ctT){const vid=T.length;b.chosen=true;b.vid=vid;T.push({c:b.c,vid,released:true,ball:b});if(T.length>=4)aiTimerStop();openProdLater(vid);return}
  const vid=T.length,i=aiStar.balls.indexOf(b);aiBoom(b.x,b.y,b.r);if(i>=0)aiStar.balls.splice(i,1);T.push({c:b.c,vid,fx:b.x,fy:b.y,fr:b.r,t0:aiStar.tNow});if(T.length>=4){aiStar.winAt=aiStar.tNow+.8;aiTimerStop();if(window.batOff)batOff();$('statusText').textContent='All 4 balls chosen!'}else $('statusText').textContent='Your Ball '+T.length+'/4 · hit '+(4-T.length)+' more'}});
 $('aPopX').addEventListener('click',closeProd);}
 if(!window._aBtnOk){window._aBtnOk=1;$('aBtn').addEventListener('click',ev=>{if(aiStar&&!aiStar.clickT){aiStar.clickT=(performance.now()-aiT0)/1000;aiSave.play={ms:0,done:false};aiSave.stage='play';aiStar.playT0=performance.now()}if(window.batAt&&ev.pointerType!=='touch'&&ev.clientX)batAt(ev.clientX,ev.clientY);$('aBtn').classList.add('gone');$('aSub').classList.add('gone')})}const tt=6.3;if(t>tt&&!$('aText').classList.contains('on')){if(aiStar)aiSave.seen=true;$('aText').classList.add('on');$('statusText').textContent='AI Cowork'}
 if(t<tt&&aiStar)$('statusText').textContent=t<.7?'AI Cowork · splitting into pixels':t<2.3?'AI Cowork · pulled into the pipe':t<5.3?'AI Cowork · sliding through the pipe':'AI Cowork · out into the void';
 if(t>tt+.4){const msg='Co-creating with AI agents',n=Math.min(msg.length,Math.floor((t-tt-.4)*24));const sub=$('aSub');if(sub.textContent.length!==n)sub.textContent=msg.slice(0,n)}
 aiRaf=requestAnimationFrame(aiDraw)}
function goPaint(){if(!$('aiPage').hidden)hideAI();if(!$('zone').hidden)hideZone();if(!$('story').hidden){hideStory();$('appTitle').textContent='liz_ai_world - LizPaint';resize();fitWords()}}
function menuGo(f){return e=>{if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;if(!started)return;hideTip();f()}}
[['mExp',goPaint],['mProd',()=>{/* Product starts with the 10 years page, then Next goes to the product zone */if(!$('story').hidden)return;if(!$('aiPage').hidden){hideAI();storyAuto();return}if(!$('zone').hidden){hideZone();storyAuto();return}storyAuto()}],['mAI',()=>{const onAI=!$('aiPage').hidden;if(onAI&&!(aiStar&&aiStar.ctT))return;if(aiSave.ai||aiSave.seen||onAI){aiRestore('ai');return}if(!$('zone').hidden)goAI(true);else aiOpenDirect()}],['mContact',goContact]].forEach(([id,f])=>{const el=$(id);el.onclick=menuGo(f);el.onkeydown=menuGo(f)});$('sNext').onclick=goZone;$('sBack').onclick=()=>{hideStory();$('appTitle').textContent='liz_ai_world - LizPaint';resize();fitWords()};$('zNext').onclick=()=>{if(aiSave.ai||aiSave.seen)aiRestore('ai');else goAI(true)};$('aBack').onclick=()=>{if(aiStar&&aiStar.ctT){aiRestore('ai');return}hideAI();showZone()};/* Back on Contact -> AI Cowork, Back on AI Cowork -> Product */$('zBack').onclick=()=>{hideZone();showStory()};
$('xBtn').onclick=()=>{$('statusText').textContent='Nice try. There is no way out of Liz AI world.'};
