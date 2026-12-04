"use client";
import React, { useEffect, useRef, useState } from "react";
const clamp = n => Math.max(0, Math.min(1,n));
function text(g,s,x,y,size,color,align="left") {g.font=`${size}px monospace`;g.fillStyle=color;g.textAlign=align;g.fillText(s,x,y);}
function line(g,x,y,X,Y,color,width=1){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();}
function dot(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
function box(g,x,y,w,h,r,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke();}}
const BACKGROUND="#100c12",ACCENT="#ef4055";
export const F1_CONFIG={minSpeed:80,maxSpeed:320,acceleration:2,braking:2.7,redlineStart:290,shakePixels:1.9,streakCount:34};
function createScene(){return Array.from({length:F1_CONFIG.streakCount},()=>({x:Math.random(),y:Math.random(),len:12+Math.random()*65,depth:.3+Math.random()*.7}));}
function render(g,p,time,dt,reduced,lines){
 const speed=80+240*p,red=clamp((speed-290)/30),cx=200,cy=99,r=70;
 g.fillStyle=BACKGROUND;g.fillRect(0,0,400,220);
 for(const l of lines){l.x-=(.06+p*p*2.5)*l.depth*dt;if(l.x<-.45){l.x=1.15;l.y=Math.random();}g.globalAlpha=p*l.depth*.55;line(g,l.x*400,l.y*220,l.x*400+l.len*(.4+p*2.1),l.y*220,"#ed284e",.5+l.depth*.7);}
 g.globalAlpha=1;
 text(g,"F1 / TELEMETRY SIMULATION",12,17,9,"#dd8190");
 const shake=reduced?0:red*F1_CONFIG.shakePixels;
 g.save();g.translate(cx+Math.sin(time*103)*shake,cy+Math.cos(time*89)*shake);
 const a=.77*Math.PI,b=2.23*Math.PI;
 g.lineWidth=8;g.strokeStyle="#39343c";g.beginPath();g.arc(0,0,r,a,b);g.stroke();
 g.strokeStyle="#ed2850";g.beginPath();g.arc(0,0,r,a,a+(b-a)*Math.max(.025,p));g.stroke();
 if(red){g.globalAlpha=red*(reduced?.4:.3+.2*Math.sin(time*19));g.strokeStyle="#ff395a";g.lineWidth=13;g.beginPath();g.arc(0,0,r,b-.42,b);g.stroke();g.globalAlpha=1;}
 for(let i=0;i<=10;i++){const k=a+(b-a)*i/10;line(g,Math.cos(k)*(r-16),Math.sin(k)*(r-16),Math.cos(k)*(r-8),Math.sin(k)*(r-8),i>8&&red>.2?"#f05a70":"#716975",1.2);}
 const angle=a+(b-a)*p+(reduced?0:Math.sin(time*73)*red*.014);
 line(g,0,0,Math.cos(angle)*(r-14),Math.sin(angle)*(r-14),"#f7f0f5",2);dot(g,0,0,5,"#f02d53");
 text(g,String(Math.round(speed)),0,39,29,"#fff","center");text(g,"KM/H",0,53,9,"#a99ba8","center");g.restore();
 const drs=speed>270;box(g,147,180,106,25,3,drs?"#36131f":"#20171e",drs?"#a52b44":"#54323e");text(g,red>.85?"REDLINE":drs?"DRS ACTIVE":"DRS READY",200,196,10,drs?"#ff6c86":"#ae8b99","center");
}
export default function F1RacingTelemetry({className="",style={},images=[],coverPhoto,active: controlledActive}) {
 const root=useRef(null),canvas=useRef(null),api=useRef(null);
 const [localActive,setLocalActive]=useState(false),[bad,setBad]=useState(false);
 const active=controlledActive ?? localActive;
 const first=images[0]; const cover=coverPhoto || (typeof first==="string"?first:first?.src);
 useEffect(()=>setBad(false),[cover]);
 useEffect(()=>{
  const el=root.current,c=canvas.current,g=c.getContext("2d");if(!g)return;
  let raf=0,last=0,visible=false,disposed=false,w=0,h=0,d=1,active=false,p=0,time=0,blend=0;
  const mq=matchMedia("(prefers-reduced-motion: reduce)");
  const scene=createScene();
  function draw(dt=0){
   if(!w||!h)return;
   g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
   g.fillStyle=BACKGROUND;g.fillRect(0,0,w,h);
   const scale=Math.min(w/400,h/220);
   g.setTransform(d*scale,0,0,d*scale,d*(w-400*scale)/2,d*(h-220*scale)/2);
   render(g,p,time,dt,mq.matches,scene);
   c.style.opacity=String(1);
  }
  function resize(){const b=el.getBoundingClientRect();w=b.width;h=b.height;d=Math.min(devicePixelRatio||1,2);c.width=Math.round(w*d);c.height=Math.round(h*d);draw();}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
  function step(t){raf=0;if(disposed||!visible||document.hidden)return;const dt=last?Math.min(.04,(t-last)/1000):0;last=t;
   if(mq.matches){p=active?1:0;blend=p;}else{
    p+=(Number(active)-p)*(1-Math.exp(-dt*(active?F1_CONFIG.acceleration:F1_CONFIG.braking)));if(Math.abs(Number(active)-p)<.001)p=Number(active);
    time+=dt;
   }
   draw(mq.matches?0:dt);
   if(!mq.matches&&(active||p>0||blend>0))raf=requestAnimationFrame(step);else last=0;
  }
  function sync(){stop();if(!visible||document.hidden||disposed)return;if(mq.matches){p=active?1:0;blend=p;draw();}else if(active||p>0||blend>0)raf=requestAnimationFrame(step);else draw();}
  api.current={setActive(v){active=v;sync();}};
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();});io.observe(el);
  document.addEventListener("visibilitychange",sync);mq.addEventListener("change",sync);
  return()=>{disposed=true;stop();ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",sync);mq.removeEventListener("change",sync);api.current=null;};
 },[cover,bad]);
 useEffect(()=>{api.current?.setActive(active);},[active,cover,bad]);
 return <div ref={root} className={className} style={{position:"relative",width:"100%",aspectRatio:"400 / 220",overflow:"hidden",background:BACKGROUND,...style}}
  onPointerEnter={e=>{if(e.pointerType==="mouse")setLocalActive(true)}} onPointerLeave={e=>{if(e.pointerType==="mouse")setLocalActive(false)}}
  onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setLocalActive(false)}}>
  
  <canvas ref={canvas} aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",pointerEvents:"none",opacity:1}}/>
  {controlledActive===undefined&&<button type="button" aria-label={active?"Stop animation":"Play animation"} aria-pressed={active} onClick={e=>{e.stopPropagation();setLocalActive(v=>!v)}} style={{position:"absolute",right:8,bottom:8,background:"#101216dd",color:ACCENT,border:"1px solid #444",borderRadius:4,padding:"5px 8px",font:"10px monospace",cursor:"pointer"}}>{active?"■":"▶"}</button>}
 </div>;
}
