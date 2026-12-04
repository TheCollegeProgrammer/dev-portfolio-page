"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import TripzyTravelAnimation from "@/components/projects/TripzyTravelAnimation";

const DURATION = 5400;

export default function TripzyTravelPreview({
  screenshot,
  alt = "Tripzy project screenshot",
  className = "",
  style = {},
}) {
  const rootRef = useRef(null);
  const apiRef = useRef(null);
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState("idle");
  const [run, setRun] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let visible = false;
    let playing = false;
    let elapsed = 0;
    let last = 0;

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      playing = false;
      elapsed = 0;
      last = 0;
      setActive(false);
      setPhase("idle");
    }

    function tick(time) {
      raf = 0;
      if (!playing || !visible || document.hidden) return;
      elapsed = Math.min(DURATION, elapsed + (last ? Math.min(50, time - last) : 0));
      last = time;
      if (elapsed >= DURATION) {
        playing = false;
        setPhase("gallery");
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      if (playing && visible && !document.hidden) raf = requestAnimationFrame(tick);
    }

    function start() {
      if (playing) return;
      setActive(true);
      if (motion.matches) {
        setPhase("gallery");
        return;
      }
      setRun((value) => value + 1);
      elapsed = 0;
      playing = true;
      setPhase("motion");
      sync();
    }

    function onMediaChange() {
      if (motion.matches && playing) {
        playing = false;
        cancelAnimationFrame(raf);
        setPhase("gallery");
      }
    }

    apiRef.current = { start, stop };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.01 });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", onMediaChange);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", onMediaChange);
      apiRef.current = null;
    };
  }, []);

  const showArt = failed || (active && phase === "motion");
  const mountArt = active || failed;
  const paused = phase !== "motion";
  return (
    <div
      ref={rootRef}
      className={`project-motion-preview tripzy-travel-preview ${className}`}
      style={{ position: "relative", overflow: "hidden", aspectRatio: "3 / 2", background: "#FBE1D1", ...style }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") apiRef.current?.start(); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") apiRef.current?.stop(); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible") && !e.currentTarget.contains(e.relatedTarget)) apiRef.current?.start(); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) apiRef.current?.stop(); }}
    >
      {screenshot && !failed ? (
        <img
          src={screenshot}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : null}
      {mountArt ? (
        <div
          aria-hidden={!showArt}
          style={{ position: "absolute", inset: 0, opacity: showArt ? 1 : 0, transition: "opacity 500ms ease", pointerEvents: "none", background: "#FBE1D1" }}
        >
          <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", transform: "translateX(-50%)", aspectRatio: "470 / 465" }}>
            <TripzyTravelAnimation key={run} paused={paused}/>
          </div>
        </div>
      ) : null}
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: showArt ? 1 : 0, transition: "opacity 500ms ease", background: "linear-gradient(to bottom, rgba(0,0,0,.42), transparent 24%, transparent 66%, rgba(0,0,0,.55))" }}
      />
      <button
        type="button"
        aria-label={active ? "Stop project animation" : "Play project animation"}
        onClick={(e) => { e.stopPropagation(); if (active) apiRef.current?.stop(); else apiRef.current?.start(); }}
        style={{ position: "absolute", right: 8, bottom: 8, background: "#101216dd", color: "#78baff", border: "1px solid #444", borderRadius: 4, padding: "5px 8px", font: "10px monospace", cursor: "pointer" }}
      >
        {active ? "■" : "▶"}
      </button>
      <style>{`.tripzy-travel-preview:focus-within{outline:1px solid var(--project-accent,#888);outline-offset:2px}.tripzy-travel-preview button:focus-visible{outline:2px solid white}@media(prefers-reduced-motion:reduce){.tripzy-travel-preview *{transition:none!important}}`}</style>
    </div>
  );
}
