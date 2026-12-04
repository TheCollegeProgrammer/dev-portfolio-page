"use client";
import React, { useEffect, useId, useRef } from "react";

export default function TripzyTravelAnimation({ className = "", paused = false }) {
  const id = "tripzy-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = useRef(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      const stop = paused || media.matches || !visible || document.hidden;
      if (media.matches) svg.setCurrentTime(3);
      if (stop) svg.pauseAnimations(); else svg.unpauseAnimations();
      svg.style.setProperty("--trip-play", stop ? "paused" : "running");
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(svg);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => { observer.disconnect(); media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [paused]);
  return (
    <div className={className} style={{background:"#FBE1D1", overflow:"hidden", width:"100%"}}>
      <style>{`
        #${id} .cloud { animation: ${id}-cloud 5s ease-in-out infinite; }
        #${id} .smallcloud { animation: ${id}-cloud 7s ease-in-out infinite reverse; }
        #${id} .plant { transform-origin:105px 375px; animation:${id}-plant 4s ease-in-out infinite; }
        #${id} .compass { transform-origin:343px 158px; animation:${id}-compass 18s linear infinite; }
        #${id} .route { animation:${id}-route 8s linear infinite; }
        #${id} .plane { animation:${id}-opacity 6s linear infinite; }
        #${id} * { animation-play-state:var(--trip-play,running) !important; }
        @keyframes ${id}-cloud { 0%,100%{transform:translateX(0)} 50%{transform:translateX(12px)} }
        @keyframes ${id}-plant { 0%,100%{transform:rotate(-2deg)} 50%{transform:rotate(3deg)} }
        @keyframes ${id}-compass { to{transform:rotate(360deg)} }
        @keyframes ${id}-route { to{stroke-dashoffset:-80} }
        @keyframes ${id}-opacity { 0%,100%{opacity:0} 8%,90%{opacity:1} }
        @media(prefers-reduced-motion:reduce){#${id} *{animation:none!important}}
      `}</style>
      <svg ref={ref} id={id} viewBox="0 0 470 465" role="img" aria-label="Travel illustration with a flying airplane, drifting clouds and stationary traveler" style={{width:"100%",height:"auto",display:"block"}} xmlns="http://www.w3.org/2000/svg">
        <rect width="470" height="465" fill="#FBE1D1"/>
        <circle cx="237" cy="225" r="166" fill="#90D0CD"/>
        <circle cx="151" cy="111" r="39" fill="#FFBC50"/>
        <path d="M151 72 A39 39 0 0 1 151 150 Q192 113 151 72" fill="#F4A44A"/>
        <g className="cloud" fill="#FFFDF3"><path d="M158 131 Q156 115 171 116 Q181 91 201 111 Q224 106 229 131 Z"/></g>
        <g className="smallcloud" fill="#FFFDF3"><path d="M146 205 Q146 194 157 197 Q166 187 173 198 Q180 196 181 205 Z"/><path d="M327 254 Q329 242 341 245 Q350 231 359 246 Q369 244 370 254 Z"/></g>
        <g className="route" fill="none" stroke="#E2F5EB" strokeWidth="1.5" strokeDasharray="5 5"><path d="M80 160H143Q157 160 157 173T184 184H207"/><path d="M337 222Q354 195 371 210T381 270V310"/><path d="M251 109H307"/></g>
        <g className="compass">
          {Array.from({length:12},(_,i)=><rect key={i} x="340" y="131" width="6" height="12" rx="1" fill="#F8BC56" transform={`rotate(${i*30} 343 158)`}/>)}
          <circle cx="343" cy="158" r="23" fill="#F8BC56"/><circle cx="343" cy="158" r="17" fill="#FFF9E8"/><path d="M334 145L352 159L338 171Z" fill="#7CBAB8"/><circle cx="343" cy="158" r="3" fill="#F2B855"/>
        </g>
        <path d="M65 360 L151 252 Q166 238 178 252 L264 360 Z" fill="#337D8A"/>
        <path d="M179 360L257 282L327 360Z" fill="#5BA3A6"/>
        <path d="M66 382 Q110 350 149 370 Q191 338 239 380 H420 Q451 380 448 389 Q446 393 425 393 H405 Q420 400 401 407 H112 Q92 405 105 397 H78 Q61 393 66 382 Z" fill="#F9BE58"/>
        <g className="plant">
          <path d="M105 371Q92 291 65 229" fill="none" stroke="#E6B24D" strokeWidth="4"/>
          <path d="M75 259Q44 251 49 220Q55 203 78 219Q99 232 75 259" fill="#317D8A"/>
          <path d="M84 258Q102 213 125 221Q139 235 84 258" fill="#F5B74B"/>
          <path d="M74 263Q37 248 46 273Q59 284 74 263" fill="#F9BC55"/>
          <path d="M105 338Q79 310 77 292" fill="none" stroke="#D9AE51" strokeWidth="3"/>
          <ellipse cx="78" cy="300" rx="13" ry="17" fill="#398995" transform="rotate(-20 78 300)"/>
          <path d="M74 291L83 309M70 299L83 304" fill="none" stroke="#A5D8D1" strokeWidth="1.5"/>
          <path d="M95 362Q79 336 94 333Q112 334 105 363" fill="#3B8791"/><rect x="95" y="359" width="20" height="22" rx="7" fill="#3B8791"/>
        </g>
        {/* Traveler and luggage are intentionally stationary. */}
        <path d="M266 194 Q294 185 301 207 L310 251 Q307 270 281 269 L265 250 Z" fill="#EF9250"/>
        <path d="M278 202Q296 200 298 224V254" fill="none" stroke="#D8793F" strokeWidth="4"/>
        <path d="M243 304L240 393M268 304L269 393" stroke="#F1AE8D" strokeWidth="13" strokeLinecap="round"/>
        <path d="M234 391Q218 393 213 402H244V392Z" fill="#FFFCF0"/><path d="M263 391Q277 390 281 402H261Z" fill="#337D8A"/>
        <path d="M230 267H279 L277 319H260 L255 291L247 319H228Z" fill="#F8B84A"/><path d="M264 269H276V315H266Z" fill="#F19B42"/>
        <path d="M237 196 Q254 185 268 194 L283 205L277 268H230 L223 214Z" fill="#367F91"/>
        <path d="M239 194Q229 209 233 231" stroke="#E8B45A" strokeWidth="5" fill="none"/><path d="M267 194Q282 209 273 232" stroke="#F3B852" strokeWidth="5" fill="none"/>
        <path d="M229 212Q222 236 230 267" stroke="#F1AE8D" strokeWidth="11" fill="none" strokeLinecap="round"/>
        <path d="M283 213L290 246L307 280" stroke="#F1AE8D" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M247 177V193Q254 204 264 193V175Z" fill="#ECA685"/><path d="M239 157 Q251 146 269 160 L263 180 Q251 192 240 177Z" fill="#F1AE8D"/>
        <path d="M238 156Q250 146 272 160L264 176L260 161Z" fill="#2D626C"/><path d="M231 155L239 144Q254 140 266 149L270 159Z" fill="#F6B657"/>
        <path d="M237 149L266 153" stroke="#FFE2A3" strokeWidth="3"/><ellipse cx="252" cy="160" rx="28" ry="4" fill="#EDA04A" transform="rotate(8 252 160)"/>
        <path d="M367 320V308H390V320" stroke="#326775" strokeWidth="5" fill="none"/>
        <rect x="348" y="319" width="75" height="63" rx="9" fill="#397F96"/><rect x="354" y="319" width="8" height="63" fill="#61A6B6"/><rect x="409" y="323" width="7" height="55" fill="#2D687B"/><rect x="369" y="335" width="12" height="9" rx="2" fill="#FFE0A1"/><circle cx="383" cy="350" r="7" fill="#F19A50"/>
        <path d="M301 299V280H325V299" stroke="#326775" strokeWidth="4" fill="none"/>
        <rect x="287" y="299" width="63" height="94" rx="9" fill="#F7B84E"/><rect x="294" y="303" width="6" height="85" rx="2" fill="#FFD785"/><rect x="337" y="302" width="7" height="87" fill="#E18D3D"/><path d="M309 308V382M322 308V382" stroke="#FFD27A" strokeWidth="2.5"/><circle cx="308" cy="395" r="6" fill="#326775"/><circle cx="335" cy="395" r="6" fill="#326775"/>
        {/* Same curved SVG flight path as the approved preview. */}
        <g className="plane">
          <path d="M-23 -2 L-8 -3 L-13 -19 H-7 L5 -3 H18 Q26 0 18 3 H5 L-7 19 H-13 L-8 3 L-23 4 Z" fill="#FFFDF4"/>
          <path d="M-40 0H-26" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" opacity=".7"/>
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" path="M -45 155 C 35 80 110 42 200 60 S 365 145 510 45"/>
        </g>
      </svg>
    </div>
  );
}
