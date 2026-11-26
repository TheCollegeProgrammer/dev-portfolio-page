"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { clamp } from "@/lib/utils";
import { DYNAMICS, PHYSICS_CONFIG, SCENE } from "./physics-config";
import {
  SPIDER_STEP,
  createSpiderState,
  renderSpider,
  simulateSpider,
} from "./spider-physics";

export function useSpiderScene() {
  const root = useRef(null);
  const svg = useRef(null);
  const character = useRef(null);
  const stringPath = useRef(null);
  const stringGlow = useRef(null);
  const reducedMotion = useRef(false);
  const visible = useRef(true);
  const physics = useRef(createSpiderState());
  const [dragging, setDragging] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const toLocalPoint = useCallback((clientX, clientY) => {
    const svgEl = svg.current;
    if (!svgEl || typeof svgEl.getScreenCTM !== "function") return null;
    const matrix = svgEl.getScreenCTM();
    if (!matrix) return null;
    return new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
  }, []);

  const onPointerDown = useCallback(
    (event) => {
      if (reducedMotion.current) return;
      const point = toLocalPoint(event.clientX, event.clientY);
      if (!point) return;

      event.preventDefault();
      event.currentTarget.setPointerCapture?.(event.pointerId);

      const state = physics.current;
      const dx = point.x - SCENE.anchor.x;
      const dy = point.y - SCENE.anchor.y;
      const radius = Math.hypot(dx, dy) || 1e-6;
      const pointerAngle = Math.atan2(dx, dy);

      state.grabAngle = state.angle - pointerAngle;
      state.grabLength = state.length - radius;
      state.pointerX = point.x;
      state.pointerY = point.y;
      state.dragging = true;
      state.omega = 0;
      state.radialVelocity = 0;
      state.lastPointerTime = performance.now();
      setDragging(true);
    },
    [toLocalPoint]
  );

  const onPointerMove = useCallback(
    (event) => {
      const state = physics.current;
      if (!state.dragging) return;

      const point = toLocalPoint(event.clientX, event.clientY);
      if (!point) return;

      state.pointerX = point.x;
      state.pointerY = point.y;
      state.lastPointerTime = performance.now();
    },
    [toLocalPoint]
  );

  const endDrag = useCallback((event) => {
    const state = physics.current;
    if (!state.dragging) return;

    const idle = performance.now() - state.lastPointerTime;
    state.dragging = false;
    state.omega =
      idle > 140 ? 0 : clamp(state.omega, -DYNAMICS.maxOmega, DYNAMICS.maxOmega);
    state.radialVelocity =
      idle > 140
        ? 0
        : clamp(
            state.radialVelocity,
            -DYNAMICS.maxRadialVelocity,
            DYNAMICS.maxRadialVelocity
          );

    if (event?.currentTarget?.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  }, []);

  const onPointerUp = useCallback((event) => endDrag(event), [endDrag]);
  const onPointerCancel = useCallback((event) => endDrag(event), [endDrag]);
  const onLostPointerCapture = useCallback(
    (event) => endDrag(event),
    [endDrag]
  );

  useGSAP(
    () => {
      reducedMotion.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setInteractive(!reducedMotion.current);

      if (reducedMotion.current) {
        renderSpider(
          physics.current,
          character.current,
          stringPath.current,
          stringGlow.current,
          PHYSICS_CONFIG
        );
        return;
      }

      const timeline = gsap.timeline();
      timeline
        .fromTo(
          root.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.1, ease: "power2.out" }
        )
        .fromTo(
          "[data-scene-ui]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
          0.9
        );

      return () => {
        timeline.kill();
      };
    },
    { scope: root }
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = mediaQuery.matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    if (root.current) observer.observe(root.current);

    if (reducedMotion.current) {
      return () => observer.disconnect();
    }

    let accumulator = 0;

    const tick = (time, deltaTime) => {
      if (!visible.current || !character.current) return;

      accumulator = Math.min(accumulator + deltaTime / 1000, 0.1);

      let steps = 0;
      while (accumulator >= SPIDER_STEP && steps < 24) {
        simulateSpider(physics.current, SPIDER_STEP, PHYSICS_CONFIG);
        accumulator -= SPIDER_STEP;
        steps += 1;
      }

      renderSpider(
        physics.current,
        character.current,
        stringPath.current,
        stringGlow.current,
        PHYSICS_CONFIG
      );
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
    };
  }, []);

  return {
    root,
    svg,
    character,
    stringPath,
    stringGlow,
    dragging,
    interactive,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture,
    },
  };
}
