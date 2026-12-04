"use client";
import React, { useEffect, useRef } from 'react';

export const JOURNEY_CONFIG = {
  particleCount: 260, mobileParticleCount: 130, materialisationMs: 1000,
  particleStaggerMs: 280, attraction: .045, damping: .79,
  typingDelay: 12, tagStagger: 67, magneticDistance: 6,
  scramble: true, lockingSparks: true, maxDpr: 2,
};

export const JOURNEY_MILESTONES = [
  { year:'2024', title:'THE STARTING LINE', description:'Started my B.Tech in Computer Science (AI & Data Science) at Ramdeobaba University, Nagpur.', tags:['B.TECH','AI & DS'] },
  { year:'FOUNDATIONS', title:'THINKING LIKE AN ENGINEER', description:'Built a foundation in programming, algorithms, data structures and database systems.', tags:['PYTHON','JAVA','C++'] },
  { year:'FULL-STACK', title:'FROM CODE TO PRODUCTS', description:'Built RIO with secure authentication, indexed MongoDB queries and 181 passing API tests.', tags:['REACT','EXPRESS','MONGODB'] },
  { year:'AI & DATA', title:'MAKING DATA WORK', description:'Developed ML fare-prediction pipelines for Tripzy, a group project, and analysed 36,000 Spotify records across five markets.', tags:['ML','PYTHON','ANALYTICS'] },
  { year:'2026', title:'BEYOND THE CLASSROOM', description:'Advantage Vidarbha PIC Winner. Contributed to a MERN + IoT attendance solution and its utility patent application.', tags:['PIC WINNER','ESP32','IoT'] },
  { year:'PRESENT', title:'THE NEXT FRONTIER', description:'Exploring applied AI, intelligent software systems and creative web experiences.', tags:['BUILDING','EXPLORING'] },
];

// Mount in place of the timeline body, not the surrounding section/header.
export default function JourneyMemoryProtocol({ milestones = JOURNEY_MILESTONES, config = JOURNEY_CONFIG, className = '' }) {
  const root = useRef(null);
  useEffect(() => {
    const host = root.current;
    const cfg = {...JOURNEY_CONFIG, ...config};
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 640px)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    let disposed = false, active = null, raf = 0, last = 0, observer;
    const items = Array.from(host.querySelectorAll('[data-memory-row]')).map((row, i) => ({
      row, data: milestones[i], card: row.querySelector('.jm-card'), canvas: row.querySelector('canvas'),
      fields: Array.from(row.querySelectorAll('[data-type]')), tags: Array.from(row.querySelectorAll('.jm-tag')),
      visible:false, done:false, age:0, particles:[], w:0,h:0,ctx:null,
    }));
    // Reset DOM state when React Strict Mode re-runs the effect.
    for (const item of items) {
      delete item.row.dataset.state;
      item.tags.forEach(el => el.classList.remove('jm-show'));
      item.fields.forEach(el => { el.textContent = el.dataset.type; el.classList.remove('jm-cursor'); });
    }
    function finish(item) {
      item.done = true; item.row.dataset.state = 'done';
      item.fields.forEach(el => {el.textContent = el.dataset.type; el.classList.remove('jm-cursor');});
      item.tags.forEach(el => el.classList.add('jm-show'));
      item.ctx?.clearRect(0,0,item.w,item.h);
      item.canvas.width = 1; item.canvas.height = 1;
      if(active === item) active = null;
    }
    function init(item) {
      active = item; item.age = 0; item.row.dataset.state = 'assembling';
      item.fields.forEach(el => {el.textContent = '';});
      const b = item.canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1,cfg.maxDpr);
      const w = item.w = Math.max(1,b.width), h = item.h = Math.max(1,b.height);
      item.canvas.width = Math.round(w*d); item.canvas.height = Math.round(h*d);
      const g = item.ctx = item.canvas.getContext('2d');
      if (!g) {finish(item);return;}
      g.setTransform(d,0,0,d,0,0);
      const n = mobile.matches ? cfg.mobileParticleCount : cfg.particleCount;
      const inset=22, bw=Math.max(1,w-44), bh=Math.max(1,h-44), perimeter=2*(bw+bh);
      item.particles=Array.from({length:n},(_,i)=>{
        const s=(i+.5)/n*perimeter; let tx,ty;
        if(s<bw){tx=inset+s;ty=inset;} else if(s<bw+bh){tx=w-inset;ty=inset+s-bw;} else if(s<2*bw+bh){tx=w-inset-(s-bw-bh);ty=h-inset;} else {tx=inset;ty=h-inset-(s-2*bw-bh);}
        return {x:Math.random()*w,y:Math.random()*h,tx,ty,vx:0,vy:0,delay:Math.random()*cfg.particleStaggerMs,driftX:(Math.random()-.5)*.6,driftY:(Math.random()-.5)*.6,r:.45+Math.random()*.8,locked:false,flash:0};
      });
    }
    function draw(item,dt) {
      const {ctx:g,w,h,age,particles}=item;
      if(!g)return;
      g.clearRect(0,0,w,h);
      for(const p of particles){
        if(age>=p.delay){
          const dx=p.tx-p.x,dy=p.ty-p.y;
          if(!p.locked && (Math.hypot(dx,dy)<1.4 && Math.hypot(p.vx,p.vy)<1 || age>=cfg.materialisationMs*.78)){p.locked=true;p.flash=cfg.lockingSparks?1:0;}
          if(p.locked){p.x=p.tx;p.y=p.ty;p.vx=p.vy=0;}
          else {p.vx=(p.vx+dx*cfg.attraction*dt)*Math.pow(cfg.damping,dt);p.vy=(p.vy+dy*cfg.attraction*dt)*Math.pow(cfg.damping,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;}
        } else {p.x+=p.driftX*dt;p.y+=p.driftY*dt;}
        p.flash=Math.max(0,p.flash-.075*dt);
        g.globalAlpha=(.4+p.flash*.6)*Math.max(0,Math.min(1,(cfg.materialisationMs-age)/(cfg.materialisationMs*.23)));
        g.fillStyle=p.flash>.5?'#fff2f4':'#ef3c50';g.beginPath();g.arc(p.x,p.y,p.r+p.flash*.4,0,Math.PI*2);g.fill();
      }
      g.globalAlpha=1;
    }
    function type(item) {
      const age=item.age-cfg.materialisationMs;
      let offset=0;
      for(const el of item.fields){
        const text=el.dataset.type, duration=Math.ceil(text.length/2)*cfg.typingDelay;
        const elapsed=age-offset, count=Math.max(0,Math.min(text.length,Math.floor(elapsed/cfg.typingDelay)*2));
        const typing=elapsed>=0&&elapsed<duration;
        const scramble=cfg.scramble&&typing&&count<text.length&&text[count]!==' ';
        el.textContent=text.slice(0,count)+(scramble?'0123456789ABCDEF'[Math.floor(Math.random()*16)]:'');
        el.classList.toggle('jm-cursor',typing);
        offset+=duration+50;
      }
      item.tags.forEach((tag,i)=>tag.classList.toggle('jm-show',age>=offset+i*cfg.tagStagger));
      if(age>=offset+item.tags.length*cfg.tagStagger)finish(item);
    }
    function schedule(){if(!disposed&&!raf&&!document.hidden&&!motion.matches&&(active||items.some(i=>i.visible&&!i.done)))raf=requestAnimationFrame(tick);}
    function tick(t){
      raf=0;if(disposed||document.hidden||motion.matches)return;
      const ms=last?Math.min(40,t-last):16.67;last=t;
      if(active&&!active.visible)finish(active); // rapid scrolling must never block later cards
      if(!active){
        const middle=window.innerHeight*.5;
        let next=null,distance=Infinity;
        for(const item of items){
          if(!item.visible||item.done)continue;
          const rect=item.row.getBoundingClientRect();
          const gap=Math.abs(rect.top+rect.height*.5-middle);
          if(gap<distance){distance=gap;next=item;}
        }
        if(next)init(next);
      }
      if(active){const item=active;item.age+=ms;
        if(item.age<cfg.materialisationMs){draw(item,ms/16.67);}
        else {if(item.row.dataset.state==='assembling'){item.row.dataset.state='typing';item.ctx?.clearRect(0,0,item.w,item.h);}type(item);}
      }
      if(!active)last=0;schedule();
    }
    function visibility(){cancelAnimationFrame(raf);raf=0;last=0;schedule();}
    function motionChange(){if(motion.matches){cancelAnimationFrame(raf);raf=0;items.forEach(finish);host.dataset.enhanced='false';}else schedule();}
    const listeners=[];
    if(!motion.matches && 'IntersectionObserver' in window){
      host.dataset.enhanced='true';
      observer=new IntersectionObserver(entries=>{for(const e of entries){const item=items.find(i=>i.row===e.target);if(item)item.visible=e.isIntersecting;}schedule();},{root:null,rootMargin:'0px 0px -8% 0px',threshold:.12});
      items.forEach(item=>observer.observe(item.row));
    }else items.forEach(finish);
    for(const item of items){
      const move=e=>{if(!item.done||motion.matches||!fine.matches)return;const b=item.card.getBoundingClientRect();const clamp=x=>Math.max(-1,Math.min(1,x));item.card.style.setProperty('--mx',`${clamp((e.clientX-b.left-b.width/2)/(b.width/2))*cfg.magneticDistance}px`);item.card.style.setProperty('--my',`${clamp((e.clientY-b.top-b.height/2)/(b.height/2))*cfg.magneticDistance}px`);};
      const leave=()=>{item.card.style.setProperty('--mx','0px');item.card.style.setProperty('--my','0px');};
      item.card.addEventListener('pointermove',move);item.card.addEventListener('pointerleave',leave);listeners.push(()=>{item.card.removeEventListener('pointermove',move);item.card.removeEventListener('pointerleave',leave);});
    }
    const resize=()=>{if(active)finish(active);schedule();};
    window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',motionChange);
    return()=>{disposed=true;cancelAnimationFrame(raf);observer?.disconnect();listeners.forEach(fn=>fn());window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);motion.removeEventListener('change',motionChange);items.forEach(finish);delete host.dataset.enhanced;};
  },[milestones,config]);
  return <div ref={root} className={`jm-root ${className}`}>
    <style>{CSS}</style>
    <div className="jm-line" aria-hidden="true" />
    <ol className="jm-list">
      {milestones.map((m,i)=><li key={`${i}-${m.title}`} data-memory-row className={`jm-row ${i%2?'jm-right':'jm-left'}`}>
        <span className="jm-node" aria-hidden="true"/><span className="jm-link" aria-hidden="true"/>
        <article className="jm-card">
          <div className="jm-surface" aria-hidden="true"/>
          <canvas className="jm-canvas" aria-hidden="true"/>
          <div className="jm-content">
            <div className="jm-year"><span className="jm-reserve">{m.year}</span><span className="jm-typed" data-type={m.year} aria-hidden="true">{m.year}</span></div>
            <h3 className="jm-title"><span className="jm-reserve">{m.title}</span><span className="jm-typed" data-type={m.title} aria-hidden="true">{m.title}</span></h3>
            <p className="jm-desc"><span className="jm-reserve">{m.description}</span><span className="jm-typed" data-type={m.description} aria-hidden="true">{m.description}</span></p>
            <div className="jm-tags">{m.tags.map(tag=><span key={tag} className="jm-tag">{tag}</span>)}</div>
          </div>
        </article>
      </li>)}
    </ol>
  </div>;
}
const CSS = `
.jm-root{--jm-accent:var(--color-brand,#e62429);--jm-bg:rgba(17,19,26,.35);--jm-border:var(--color-line,rgba(255,255,255,.1));--jm-line:rgba(255,255,255,.08);position:relative;isolation:isolate;width:100%;}
.jm-root *{box-sizing:border-box}
.jm-list{list-style:none;margin:0;padding:0}
.jm-line{position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--jm-line)}
.jm-row{position:relative;display:flex;align-items:center;min-height:208px;padding:24px 0}
.jm-left{justify-content:flex-start}.jm-right{justify-content:flex-end}
.jm-card{position:relative;width:calc(50% - 48px);padding:20px 24px;min-width:0;transform:translate(var(--mx,0px),var(--my,0px));transition:transform .35s cubic-bezier(.16,1,.3,1);}
.jm-left .jm-card{text-align:right;--shift:-28px}.jm-right .jm-card{text-align:left;--shift:28px}
.jm-surface{position:absolute;inset:0;background:var(--jm-bg);border:1px solid var(--jm-border);border-radius:6px;transition:opacity .45s,border-color .35s,background .35s}
.jm-content{position:relative;z-index:1}
.jm-canvas{position:absolute;inset:-22px;width:calc(100% + 44px);height:calc(100% + 44px);pointer-events:none;z-index:2}
.jm-year{font-family:var(--font-mono,monospace);font-size:.6rem;line-height:1.5;letter-spacing:.24em;text-transform:uppercase;color:var(--jm-accent)}
.jm-title{font-family:var(--font-display,inherit);font-size:clamp(1.125rem,1.35vw,1.25rem);font-weight:500;line-height:1.4;letter-spacing:.01em;text-transform:uppercase;margin:1rem 0 .75rem;color:var(--color-ink,#f5f5f5)}
.jm-desc{font-size:.82rem;line-height:1.65;color:var(--color-muted,#9296a1);opacity:.8;margin:0}
.jm-year,.jm-title,.jm-desc{position:relative;overflow-wrap:anywhere}
.jm-reserve{opacity:0}
.jm-typed{position:absolute;inset:0}
.jm-tags{display:flex;gap:.375rem;flex-wrap:wrap;margin-top:1rem}
.jm-left .jm-tags{justify-content:flex-end}
.jm-tag{font-family:var(--font-mono,monospace);font-size:.52rem;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,var(--color-muted,#9296a1) 65%,transparent);background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.07);border-radius:9999px;padding:.25rem .625rem;transition:opacity .3s,transform .4s}
.jm-node{position:absolute;left:50%;top:50%;width:16px;height:16px;transform:translate(-50%,-50%);background:var(--color-background,#08090d);border:1px solid color-mix(in srgb,var(--jm-accent) 60%,transparent);border-radius:50%;transition:background .4s,box-shadow .4s,border-color .4s}
.jm-node:after{content:"";position:absolute;width:6px;height:6px;border-radius:50%;background:var(--jm-accent);opacity:.7;transition:opacity .4s}
.jm-row:last-child .jm-node:after{animation:pulse-soft 3.6s ease-in-out infinite}
.jm-link{position:absolute;top:50%;width:48px;height:1px;background:color-mix(in srgb,var(--jm-accent) 35%,transparent);transition:transform .6s}
.jm-left .jm-link{right:50%;transform-origin:right}.jm-right .jm-link{left:50%;transform-origin:left}
.jm-root[data-enhanced=true] .jm-row:not([data-state]) .jm-card{transform:translateX(var(--shift)) scale(.96)}
.jm-root[data-enhanced=true] .jm-row:not([data-state]) .jm-surface,.jm-root[data-enhanced=true] .jm-row[data-state=assembling] .jm-surface{opacity:0}
.jm-root[data-enhanced=true] .jm-row:not([data-state]) .jm-typed,.jm-root[data-enhanced=true] .jm-row[data-state=assembling] .jm-typed{opacity:0}
.jm-root[data-enhanced=true] .jm-tag:not(.jm-show){opacity:0;transform:translateY(6px)}
.jm-root[data-enhanced=true] .jm-row:not([data-state]) .jm-link{transform:scaleX(0)}
.jm-row[data-state] .jm-node{background:var(--color-background,#08090d);border-color:var(--jm-accent);box-shadow:0 0 10px color-mix(in srgb,var(--jm-accent) 40%,transparent)}
.jm-row[data-state] .jm-node:after{opacity:1}
.jm-row[data-state=done] .jm-card:hover .jm-surface{border-color:color-mix(in srgb,var(--jm-accent) 45%,transparent);background:rgba(17,19,26,.55)}
.jm-cursor:after{content:'▌';color:var(--jm-accent);animation:jm-blink .65s step-end infinite}
@keyframes jm-blink{50%{opacity:0}}
@media(max-width:767px){
  .jm-line,.jm-node{left:8px}
  .jm-row{justify-content:flex-start;min-height:0;padding:0 0 48px}
  .jm-row:last-child{padding-bottom:0}
  .jm-card{margin-left:40px;width:calc(100% - 40px);padding:20px}
  .jm-left .jm-card,.jm-right .jm-card{text-align:left;--shift:0px}
  .jm-left .jm-tags{justify-content:flex-start}
  .jm-left .jm-link,.jm-right .jm-link{left:8px;right:auto;transform-origin:left;width:32px}
  .jm-link{width:32px}
  .jm-canvas{left:-22px;right:0;width:calc(100% + 22px)}
}
@media(prefers-reduced-motion:reduce){.jm-root *{transition:none!important;animation:none!important}.jm-card{transform:none!important}.jm-root .jm-surface,.jm-root .jm-typed,.jm-root .jm-tag{opacity:1!important}.jm-canvas{display:none}}
`;
