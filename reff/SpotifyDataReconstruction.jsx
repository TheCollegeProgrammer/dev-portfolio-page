"use client";
import React, { useEffect, useRef, useState } from "react";
const clamp = n => Math.max(0, Math.min(1,n));
function text(g,s,x,y,size,color,align="left") {g.font=`${size}px monospace`;g.fillStyle=color;g.textAlign=align;g.fillText(s,x,y);}
function line(g,x,y,X,Y,color,width=1){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();}
function dot(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
function box(g,x,y,w,h,r,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke();}}
const BACKGROUND="#0b1510",ACCENT="#1ed760";
export const SPOTIFY_CONFIG={records:36000,markets:5,views:6,reconstructionRate:1.8,collapseRate:2.5,fadeSeconds:.32};
function createScene(){return [.34,.51,.76,.45,.91,.62,.82,.49,.95,.71,.53,.86];}
function render(g,p,time,dt,reduced,values){
 g.fillStyle=BACKGROUND;g.fillRect(0,0,400,220);
 text(g,"SPOTIFY / DATA RECONSTRUCTION",12,17,9,"#84ce9c");
 text(g,Math.round(p*SPOTIFY_CONFIG.records).toLocaleString("en-US"),12,51,28,"#b7efc9");text(g,"RECORDS PROCESSED",13,65,9,"#76aa86");text(g,"ILLUSTRATIVE CHART",388,65,8,"#698d75","right");
 for(let i=0;i<5;i++)line(g,12,82+i*27,388,82+i*27,"#233c2b",.6);
 values.forEach((v,i)=>{const k=clamp(p*1.8-i*.065),fluctuation=reduced?0:Math.sin(time*2.6+i*1.3)*.045*p,h=(v+fluctuation)*105*k,x=15+i*31;
 if(h>0){const grad=g.createLinearGradient(0,190-h,0,190);grad.addColorStop(0,i%3===0?"#28df76":"#1caa58");grad.addColorStop(1,"#124c2e");box(g,x,190-h,24,h,2,grad);}
 if(p>.1&&!reduced){const u=(time*.7+i*.19)%1;g.globalAlpha=p*.6*(1-u);dot(g,x+12,190-h-5-u*24,1.3,"#a1f7b4");g.globalAlpha=1;}
 });
 text(g,p>.95?"05 MARKETS / 06 DASHBOARD VIEWS":p>.01?"PROCESSING DATA...":"STANDBY",12,210,9,"#91d2a6");
}
export default function SpotifyDataReconstruction({className="",style={},images=[],coverPhoto,active: controlledActive}) {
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
   c.style.opacity=String(cover&&!bad ? blend : 1);
  }
  function resize(){const b=el.getBoundingClientRect();w=b.width;h=b.height;d=Math.min(devicePixelRatio||1,2);c.width=Math.round(w*d);c.height=Math.round(h*d);draw();}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
  function step(t){raf=0;if(disposed||!visible||document.hidden)return;const dt=last?Math.min(.04,(t-last)/1000):0;last=t;
   if(mq.matches){p=active?1:0;blend=p;}else{
    if(active){blend=Math.min(1,blend+dt/SPOTIFY_CONFIG.fadeSeconds);if(blend>=1||!cover||bad)p+=(1-p)*(1-Math.exp(-dt*SPOTIFY_CONFIG.reconstructionRate));if(p>.999)p=1;}else{p*=Math.exp(-dt*SPOTIFY_CONFIG.collapseRate);if(p<.002)p=0;if(p===0)blend=Math.max(0,blend-dt/SPOTIFY_CONFIG.fadeSeconds);}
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
  {cover&&!bad&&<img src={cover} alt="Spotify Analytics project screenshot" onError={()=>setBad(true)} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain"}}/>}
  <canvas ref={canvas} aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",pointerEvents:"none",opacity:cover&&!bad?0:1}}/>
  {controlledActive===undefined&&<button type="button" aria-label={active?"Stop animation":"Play animation"} aria-pressed={active} onClick={e=>{e.stopPropagation();setLocalActive(v=>!v)}} style={{position:"absolute",right:8,bottom:8,background:"#101216dd",color:ACCENT,border:"1px solid #444",borderRadius:4,padding:"5px 8px",font:"10px monospace",cursor:"pointer"}}>{active?"■":"▶"}</button>}
 </div>;
}
