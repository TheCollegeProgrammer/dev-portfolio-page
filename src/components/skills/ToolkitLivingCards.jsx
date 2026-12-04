"use client";
import React, { useEffect, useRef, useState } from 'react';

// Resume skills plus technologies explicitly named in its projects/IoT work.
// icon paths are Devicon paths; pass iconBase='/images/skills/' after vendoring.
export const TOOLKIT = [
 {kind:'front', title:'FRONTEND', description:'Interactive interfaces, creative web experiences and scroll-driven motion.', label:'UI COMPONENTS', tags:[['React.js','react/react-original.svg','#61dafb'],['Next.js','nextjs/nextjs-original.svg','#eee'],['Tailwind CSS','tailwindcss/tailwindcss-original.svg','#38bdf8'],['GSAP',null,'#88ce02'],['Three.js','threejs/threejs-original.svg','#eee'],['TypeScript','typescript/typescript-original.svg','#3178c6'],['JavaScript','javascript/javascript-original.svg','#f7df1e']]},
 {kind:'back', title:'BACKEND & APIs', description:'Application logic, secure APIs and media integration.', label:'REQUEST → RESPONSE', tags:[['Node.js','nodejs/nodejs-original.svg','#83cd29'],['Express.js','express/express-original.svg','#eee'],['FastAPI','fastapi/fastapi-original.svg','#009688'],['REST APIs',null,'#e35465'],['JWT',null,'#d63aff'],['Cloudinary',null,'#467aff']]},
 {kind:'code', title:'PROGRAMMING', description:'Turning logic into working systems and data queries.', label:'TERMINAL / EXECUTION', tags:[['Python','python/python-original.svg','#ffd343'],['Java','java/java-original.svg','#ed8b00'],['C++','cplusplus/cplusplus-original.svg','#659ad2'],['SQL',null,'#68b5e7']]},
 {kind:'db', title:'DATABASES', description:'Data modelling, indexed queries and persistent storage.', label:'DATA STORAGE', tags:[['MySQL','mysql/mysql-original.svg','#e59238'],['MongoDB','mongodb/mongodb-original.svg','#47a248'],['PostgreSQL','postgresql/postgresql-original.svg','#669bc4']]},
 {kind:'ai', title:'AI / ML & ANALYTICS', description:'Predictive pipelines, exploratory analysis and interactive insights.', label:'NEURAL COMPUTATION', tags:[['Scikit-learn','scikitlearn/scikitlearn-original.svg','#f7931e'],['NumPy','numpy/numpy-original.svg','#4dabcf'],['Pandas','pandas/pandas-original.svg','#bc8bdf'],['Power BI',null,'#f2c811'],['Matplotlib','matplotlib/matplotlib-original.svg','#80b7ce'],['Plotly','plotly/plotly-original.svg','#7a76ff'],['Seaborn',null,'#79a9be'],['Gemini AI',null,'#8ab4f8']]},
 {kind:'tools', title:'TOOLS & TECHNOLOGIES', description:'Version control, testing, data collection and hardware integration.', label:'VERSION CONTROL', tags:[['Git','git/git-original.svg','#f05032'],['GitHub','github/github-original.svg','#ddd'],['Docker','docker/docker-original.svg','#2496ed'],['Postman','postman/postman-original.svg','#ff6c37'],['Playwright','playwright/playwright-original.svg','#45ba63'],['Jupyter','jupyter/jupyter-original.svg','#f37726'],['Chart.js',null,'#ff6384'],['ESP32',null,'#e43c3c']]}
];
const RED='#e84155', GRAY='#44444d', DIM='#292b32';
const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,p)=>a+(b-a)*p;
function draw(g,kind,p,t,reduced){
 g.clearRect(0,0,220,130);
 const rect=(x,y,w,h,fill='#191b21',stroke=GRAY,r=3)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();g.strokeStyle=stroke;g.lineWidth=1;g.stroke()};
 const line=(x,y,X,Y,c=GRAY,alpha=1)=>{g.globalAlpha=alpha;g.strokeStyle=c;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.globalAlpha=1};
 const dot=(x,y,r,c,alpha=1)=>{g.globalAlpha=alpha;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.globalAlpha=1};
 const text=(x,y,s,c='#aaa',size=8)=>{g.fillStyle=c;g.font=`${size}px monospace`;g.fillText(s,x,y)};
 const flow=(a,b,offset=0)=>{const q=reduced?.5:(t*.001+offset)%1;dot(mix(a[0],b[0],q),mix(a[1],b[1],q),2,RED,p)};
 if(kind==='front'){
 rect(17,8,186,104,'#101217');line(17,25,203,25);for(let i=0;i<3;i++)dot(26+i*8,17,2,i===0?RED:GRAY);
 [[23,33,50,72],[82,33,114,19],[82,59,54,46],[143,59,53,46]].forEach(([x,y,w,h],i)=>{let q=clamp(p*1.8-i*.2);x+=(1-q)*(i%2?4:-4);y+=(1-q)*2;rect(x,y,w,h,q>.7?'#321e27':'#1c1e24',q>.7?'#9a3545':GRAY);if(q>.6){let a=reduced?1:.7+.3*Math.sin(t*.004+i);line(x+7,y+7,x+w-7,y+7,RED,a);if(h>30){line(x+7,y+16,x+w*.65,y+16,'#99737f',a);line(x+7,y+23,x+w*.45,y+23,'#99737f',a)}}});
 }else if(kind==='back'){
 const pts=[[25,62],[110,25],[110,99],[195,62]];[[0,1],[0,2],[1,3],[2,3]].forEach(([i,j],k)=>{line(...pts[i],...pts[j],p>.2?'#7c3945':GRAY);if(p>.01)flow(pts[i],pts[j],k*.23)});pts.forEach(([x,y],i)=>{rect(x-15,y-14,30,28,'#191b21',p>.5?'#85323f':GRAY,5);text(x-10,y+3,['UI','API','AUTH','DB'][i],'#ddd',7)});
 }else if(kind==='code'){
 rect(4,6,212,108,'#0c0e12');const code=['> initialize();','> compile(source);','> run_tests();','[OK] Build successful'];let total=Math.floor(p*code.join('').length),used=0;
 code.forEach((v,i)=>{const n=Math.floor(clamp((total-used)/v.length)*v.length);text(13,27+i*21,p>.01?v.slice(0,n):i===0?'> ready_':'',i===3?'#8ccf99':i===0?RED:'#c4c3cc',10);if(p>.02&&n<v.length&&total>=used){g.fillStyle=RED;if(reduced||Math.sin(t*.008)>0)g.fillRect(13+n*6,18+i*21,5,11)}used+=v.length});
 if(p>.99&&(!reduced&&Math.sin(t*.006)>0)){g.fillStyle=RED;g.fillRect(13,99,5,9)}
 }else if(kind==='db'){
 for(let i=0;i<4;i++){let x=39+(1-p)*Math.sin(i*2)*10,y=16+i*24;rect(x,y,142,19,'#1b1d23',p>.5?'#863642':GRAY,4);dot(x+11,y+9.5,2.7,p>.5?RED:'#55565e');line(x+22,y+6,x+131,y+6,'#5c5b65');line(x+22,y+12,x+105,y+12,'#3e3e48')}
 if(p>.05){let y=12+(reduced?.5:(t*.0007)%1)*99;g.fillStyle='#e8415510';g.fillRect(29,y-6,162,12);line(29,y,191,y,RED,p*.8)}
 }else if(kind==='ai'){
 const nodes=[3,4,4,2].map((n,i)=>Array.from({length:n},(_,j)=>[17+i*62,13+(j+1)*91/(n+1)]));for(let i=0;i<3;i++)for(let a of nodes[i])for(let b of nodes[i+1]){line(...a,...b,p>.15?'#a33749':DIM,.25+p*.4);if(p>.1)flow(a,b,i*.27+a[1]*.012+b[1]*.006)}nodes.flat().forEach(([x,y],i)=>{let q=p*(reduced?1:.5+.5*Math.sin(t*.004-i*.7));dot(x,y,3.4,q>.25?RED:'#56535d');if(q>.65)dot(x,y,7,RED,.1)});
 }else{
 const pts=[[13,65],[53,65],[108,65],[166,65],[207,65],[80,29],[143,29],[80,101]];const edges=[[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,3],[1,7],[7,2]];edges.forEach(([i,j],k)=>{let [x,y]=pts[i],[X,Y]=pts[j],q=clamp(p*11-k);line(x,y,X,Y);line(x,y,mix(x,X,q),mix(y,Y,q),RED)});pts.forEach(([x,y],i)=>{let on=p*9>i;dot(x,y,4.3,on?RED:'#51515a');if(on)dot(x,y,1.7,'#ffc9d0')});text(83,20,'feature','#99727f');text(165,55,'main','#aaa');if(p>.95)flow(pts[0],pts[4]);
 }
}
const ACTIVE_LABEL={front:'UI RENDERED / LIVE',back:'200 OK / RESPONSE',code:'BUILD SUCCESSFUL',db:'QUERY EXECUTED / SYNCED',ai:'NEURAL NETWORK / ACTIVE',tools:'MERGE SUCCESSFUL'};
const DEFAULT_BASE='https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/';
// Non-brand concepts use an honest text badge. Optional logo overrides can supply local assets.
function Tag({tag,index,iconBase,logoOverrides}){
 const [name,path,color]=tag;const src=logoOverrides?.[name]||(path?iconBase+path:null);
 const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[src]);
 return <span className="tl-tag" style={{'--brand':color,'--i':index}}>{src&&!failed&&<img src={src} alt="" loading="lazy" decoding="async" onError={()=>setFailed(true)} className={['Next.js','Three.js','GitHub','Express.js'].includes(name)?'tl-dark-logo':''}/>}<span>{name}</span></span>;
}
function Card({module,index,iconBase,logoOverrides}){
 const host=useRef(null),canvas=useRef(null),label=useRef(null);
 const [active,setActive]=useState(false);const target=useRef(false);
 useEffect(()=>{target.current=active;host.current?.dispatchEvent(new Event('tl-wake'))},[active]);
 useEffect(()=>{
 const el=host.current,c=canvas.current,g=c.getContext('2d');if(!g)return;
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');let p=0,t=0,raf=0,last=0,visible=true,disposed=false;
 function paint(){draw(g,module.kind,p,t,media.matches);label.current.textContent=p>.95?ACTIVE_LABEL[module.kind]:module.label;}
 function resize(){const b=c.getBoundingClientRect();if(!b.width||!b.height)return;const d=Math.min(window.devicePixelRatio||1,2);c.width=Math.round(b.width*d);c.height=Math.round(b.height*d);const scale=Math.min(c.width/220,c.height/130);g.setTransform(scale,0,0,scale,(c.width-220*scale)/2,(c.height-130*scale)/2);paint()}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 function wake(){if(disposed||!visible||document.hidden||raf)return;if(media.matches){p=Number(target.current);paint();return}raf=requestAnimationFrame(tick)}
 function tick(now){raf=0;if(disposed||!visible||document.hidden)return;const dt=last?Math.min(40,now-last):16;last=now;const q=Number(target.current);p+=(q-p)*(1-Math.exp(-dt/320));if(Math.abs(q-p)<.002)p=q;t+=dt;paint();if(target.current||p>0)wake();else last=0}
 const ro=new ResizeObserver(resize);ro.observe(c);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;visible?wake():stop()});io.observe(el);
 const sync=()=>{stop();wake()};document.addEventListener('visibilitychange',sync);media.addEventListener('change',sync);el.addEventListener('tl-wake',wake);resize();wake();
 return()=>{disposed=true;stop();ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',sync);media.removeEventListener('change',sync);el.removeEventListener('tl-wake',wake)};
 },[module.kind,module.label]);
 return <article ref={host} className={`tl-card${active?' tl-active':''}`} tabIndex={0} aria-label={`${module.title}; focus or tap to animate`} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(true)}} onPointerLeave={e=>{if(e.pointerType==='mouse')setActive(false)}} onFocus={()=>{if(window.matchMedia('(hover: hover)').matches)setActive(true)}} onBlur={()=>setActive(false)} onPointerUp={e=>{if(e.pointerType!=='mouse')setActive(v=>!v)}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setActive(v=>!v)}if(e.key==='Escape')setActive(false)}}>
 <div className="tl-meta"><span>{String(index+1).padStart(2,'0')} / MODULE</span><span className="tl-led"/></div>
 <div className="tl-art"><canvas ref={canvas} aria-hidden="true"/><span ref={label} className="tl-art-label" aria-hidden="true">{module.label}</span></div>
 <h3>{module.title}</h3><p>{module.description}</p><div className="tl-tags">{module.tags.map((tag,i)=><Tag key={tag[0]} tag={tag} index={i} iconBase={iconBase} logoOverrides={logoOverrides}/>)}</div></article>;
}
export default function ToolkitLivingCards({modules=TOOLKIT,iconBase=DEFAULT_BASE,logoOverrides={},className=''}){
 return <div className={`tl-root ${className}`}><style>{CSS}</style><div className="tl-grid">{modules.map((module,index)=><Card key={module.kind} {...{module,index,iconBase,logoOverrides}}/>)}</div><div className="tl-footer"><span>ENGINEERING · DESIGN · INTELLIGENCE</span><span>● ALWAYS LEARNING</span></div></div>;
}
const CSS=`
.tl-root{color:#ededee;font-family:inherit}.tl-root *{box-sizing:border-box}.tl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.tl-card{min-width:0;display:flex;flex-direction:column;background:#101114;border:1px solid #2c2d32;border-radius:3px;padding:16px;transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s,background .45s;overflow:hidden;outline-offset:3px}.tl-card.tl-active{border-color:#82313e;transform:translateY(-3px);background:#141216}.tl-card:focus-visible{outline:1px solid #e84155}.tl-meta{display:flex;justify-content:space-between;align-items:center;font:10px monospace;color:#929299;letter-spacing:.6px}.tl-led{width:5px;height:5px;background:#45454b;border-radius:50%;transition:background .4s,box-shadow .4s}.tl-active .tl-led{background:#ec3d51;box-shadow:0 0 10px #f0364e}.tl-art{height:148px;position:relative;margin:10px 0 12px}.tl-art canvas{display:block;width:100%;height:132px}.tl-art-label{position:absolute;bottom:0;left:0;font:8px monospace;color:#929299}.tl-active .tl-art-label{color:#e96b78}.tl-card h3{font-size:14px;letter-spacing:.4px;margin:10px 0}.tl-card p{font-size:12px;color:#a1a1a8;line-height:1.6;min-height:38px;margin:0 0 16px}.tl-tags{margin-top:auto;border-top:1px solid #303036;padding-top:14px;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start}.tl-tag{display:inline-flex;align-items:center;gap:5px;padding:5px 8px;border:1px solid #34343b;border-radius:16px;font:10px monospace;color:#aaa;background:#15161a;transition:box-shadow .5s,border-color .5s,color .5s,background .5s,transform .4s;transition-delay:calc(var(--i)*55ms);white-space:nowrap;max-width:100%}.tl-tag img{width:16px;height:16px;object-fit:contain;filter:grayscale(1);opacity:.65;transition:filter .45s,opacity .45s;transition-delay:calc(var(--i)*55ms)}.tl-dark-logo{background:#ddd;border-radius:2px;padding:1px}.tl-active .tl-tag{border-color:var(--brand);border-color:color-mix(in srgb,var(--brand) 55%,#303036);box-shadow:0 0 11px color-mix(in srgb,var(--brand) 15%,transparent);color:#efeff1;background:color-mix(in srgb,var(--brand) 7%,#141418)}.tl-active .tl-tag img{filter:grayscale(0) drop-shadow(0 0 4px color-mix(in srgb,var(--brand) 55%,transparent));opacity:1}.tl-active .tl-tag:hover{transform:translateY(-2px) scale(1.04)}.tl-footer{border:1px dashed #303036;margin-top:15px;padding:13px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font:9px monospace;letter-spacing:.8px;color:#929299}.tl-footer span:last-child{color:#e96b78}@media(max-width:850px){.tl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.tl-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.tl-root *{transition:none!important;animation:none!important}.tl-card.tl-active,.tl-active .tl-tag:hover{transform:none}}
`;
