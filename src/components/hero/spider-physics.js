import { clamp } from "@/lib/utils";
import { DYNAMICS, HANG, PHYSICS_CONFIG, ROPE, SCENE } from "./physics-config";

export const SPIDER_STEP = 1 / 240;

export function createSpiderState() {
  return {
    angle: 0,
    omega: 0,
    length: ROPE.restLength,
    radialVelocity: 0,
    bobX: HANG.x,
    bobY: HANG.y,
    rot: 0,
    dragging: false,
    pointerX: HANG.x,
    pointerY: HANG.y,
    grabAngle: 0,
    grabLength: 0,
    lastPointerTime: 0,
  };
}

export function simulateSpider(state, dt, config = PHYSICS_CONFIG) {
  const mass = config.mass;

  let radialAcceleration =
    state.length * state.omega * state.omega +
    DYNAMICS.gravity * Math.cos(state.angle);

  let angularAcceleration =
    (-DYNAMICS.gravity * Math.sin(state.angle) -
      2 * state.radialVelocity * state.omega) /
      state.length -
    (DYNAMICS.airDamping / mass) * state.omega;

  const stretch = state.length - ROPE.naturalLength;
  if (stretch > 0) {
    radialAcceleration -=
      (DYNAMICS.springStiffness / mass) * stretch +
      (DYNAMICS.springDamping / mass) * state.radialVelocity;
  } else {
    radialAcceleration -=
      (DYNAMICS.airDamping / mass) * 0.5 * state.radialVelocity;
  }

  const angleOver = Math.abs(state.angle) - DYNAMICS.softAngle;
  if (angleOver > 0) {
    angularAcceleration -=
      (DYNAMICS.softStopStiffness / mass) *
        angleOver *
        Math.sign(state.angle) +
      (DYNAMICS.softStopDamping / mass) * state.omega;
  }

  const lowerBound = ROPE.minLength + DYNAMICS.radialLimitMargin;
  if (state.length < lowerBound) {
    radialAcceleration +=
      (DYNAMICS.radialLimitStiffness / mass) *
        (lowerBound - state.length) -
      (DYNAMICS.radialLimitDamping / mass) * state.radialVelocity;
  }

  if (state.dragging) {
    const dx = state.pointerX - SCENE.anchor.x;
    const dy = state.pointerY - SCENE.anchor.y;
    const radius = Math.hypot(dx, dy) || 1e-6;
    const targetAngle = clamp(
      Math.atan2(dx, dy) + state.grabAngle,
      -DYNAMICS.softAngle,
      DYNAMICS.softAngle
    );
    const targetLength = clamp(
      radius + state.grabLength,
      ROPE.minLength,
      ROPE.maxLength
    );

    angularAcceleration +=
      (DYNAMICS.pointerAngleStiffness / mass) *
        (targetAngle - state.angle) -
      (DYNAMICS.pointerAngleDamping / mass) * state.omega;
    radialAcceleration +=
      (DYNAMICS.pointerRadiusStiffness / mass) *
        (targetLength - state.length) -
      (DYNAMICS.pointerRadiusDamping / mass) * state.radialVelocity;
  }

  state.omega += angularAcceleration * dt;
  state.radialVelocity += radialAcceleration * dt;
  state.angle += state.omega * dt;
  state.length += state.radialVelocity * dt;

  enforceLimits(state);

  const rotationTarget =
    -(state.angle - DYNAMICS.rotationLag * state.omega) * config.rotation;
  const rotationBlend = 1 - Math.exp(-DYNAMICS.rotationResponse * dt);
  state.rot += (rotationTarget - state.rot) * rotationBlend;

  if (
    !Number.isFinite(state.angle) ||
    !Number.isFinite(state.length) ||
    !Number.isFinite(state.omega)
  ) {
    Object.assign(state, createSpiderState());
  }

  state.bobX = SCENE.anchor.x + Math.sin(state.angle) * state.length;
  state.bobY = SCENE.anchor.y + Math.cos(state.angle) * state.length;
}

function enforceLimits(state) {
  if (state.length > ROPE.maxLength) {
    state.length = ROPE.maxLength;
    if (state.radialVelocity > 0) state.radialVelocity = 0;
  } else if (state.length < ROPE.minLength) {
    state.length = ROPE.minLength;
    if (state.radialVelocity < 0) state.radialVelocity = 0;
  }

  if (Math.abs(state.angle) > DYNAMICS.maxAngle) {
    state.angle = clamp(state.angle, -DYNAMICS.maxAngle, DYNAMICS.maxAngle);
    if (state.angle * state.omega > 0) state.omega = 0;
  }

  if (
    !state.dragging &&
    Math.abs(state.angle) < 0.0012 &&
    Math.abs(state.omega) < 0.0012 &&
    Math.abs(state.length - ROPE.restLength) < 0.75 &&
    Math.abs(state.radialVelocity) < 0.75
  ) {
    state.angle = 0;
    state.omega = 0;
    state.length = ROPE.restLength;
    state.radialVelocity = 0;
  }
}

export function renderSpider(
  state,
  character,
  stringPath,
  stringGlow,
  config = PHYSICS_CONFIG
) {
  const bx = state.bobX;
  const by = state.bobY;
  if (!Number.isFinite(bx) || !Number.isFinite(by)) return;

  const dx = bx - SCENE.rest.x;
  const dy = by - SCENE.rest.y;
  const rotationDegrees = (state.rot * 180) / Math.PI;
  character?.setAttribute(
    "transform",
    `translate(${dx} ${dy}) rotate(${rotationDegrees} ${SCENE.rest.x} ${SCENE.rest.y})`
  );

  const ax = SCENE.anchor.x;
  const ay = SCENE.anchor.y;
  const taut = state.length >= ROPE.naturalLength;
  const slack = Math.max(0, ROPE.naturalLength - state.length);
  const sag =
    Math.sqrt(
      Math.max(
        0,
        ROPE.naturalLength * ROPE.naturalLength - state.length * state.length
      )
    ) *
    config.ropeBending *
    0.5;
  const lateral = taut
    ? 0
    : clamp(
        -state.omega * state.length * config.ropeBending * 0.02,
        -12,
        12
      );
  const controlX = (ax + bx) / 2 + lateral;
  const controlY = (ay + by) / 2 + (taut ? 0 : sag);
  const d = `M ${ax} ${ay} Q ${controlX} ${controlY} ${bx} ${by}`;

  stringPath?.setAttribute("d", d);
  stringGlow?.setAttribute("d", d);
}
