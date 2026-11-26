export const PHYSICS_CONFIG = {
  elasticity: 0.14,
  stiffness: 0.83,
  damping: 0.26,
  gravity: 1,
  ropeLength: 117,
  mass: 1,
  rotation: 1,
  ropeBending: 0.67,
  idleSway: 0,
};

export const SCENE = {
  viewBoxWidth: 640,
  viewBoxHeight: 900,
  anchor: { x: 320, y: -18 },
  rest: { x: 320, y: 250 },
};

const REFERENCE_ROPE_LENGTH = 143;
const GRAVITY_PER_UNIT = 1300;
const SPRING_PER_UNIT = 1200;
const SPRING_DAMPING_RATIO = 1.15;
const AIR_PER_UNIT = 5.5;
const POINTER_ANGLE_STIFFNESS = 2500;
const POINTER_RADIUS_STIFFNESS = 6000;
const ROTATION_RESPONSE = 16;
const ROTATION_LAG = 0.06;
const SOFT_ANGLE_DEGREES = 70;
const MAX_ANGLE_DEGREES = 82;
const SOFT_STOP_STIFFNESS = 260;
const SOFT_STOP_DAMPING = 26;
const RADIAL_LIMIT_MARGIN = 12;
const RADIAL_LIMIT_STIFFNESS = 700;
const RADIAL_LIMIT_DAMPING = 60;

const restingRope = Math.hypot(
  SCENE.rest.x - SCENE.anchor.x,
  SCENE.rest.y - SCENE.anchor.y
);

export const ROPE_SCALE = restingRope / REFERENCE_ROPE_LENGTH;

const NATURAL_LENGTH = PHYSICS_CONFIG.ropeLength * ROPE_SCALE;
const GRAVITY_ACCELERATION = PHYSICS_CONFIG.gravity * GRAVITY_PER_UNIT;
const SPRING_STIFFNESS = PHYSICS_CONFIG.stiffness * SPRING_PER_UNIT;
const SPRING_DAMPING =
  2 *
  Math.sqrt(SPRING_STIFFNESS * PHYSICS_CONFIG.mass) *
  SPRING_DAMPING_RATIO;
const AIR_DAMPING = PHYSICS_CONFIG.damping * AIR_PER_UNIT;
const REST_LENGTH =
  NATURAL_LENGTH + GRAVITY_ACCELERATION / SPRING_STIFFNESS;

export const ROPE = {
  restingLength: restingRope,
  naturalLength: NATURAL_LENGTH,
  restLength: REST_LENGTH,
  maxLength: NATURAL_LENGTH * (1 + PHYSICS_CONFIG.elasticity),
  minLength: NATURAL_LENGTH * 0.4,
};

export const HANG = {
  x: SCENE.anchor.x,
  y: SCENE.anchor.y + REST_LENGTH,
};

export const RESTING_PATH = `M ${SCENE.anchor.x} ${SCENE.anchor.y} Q ${
  SCENE.anchor.x
} ${(SCENE.anchor.y + HANG.y) / 2} ${HANG.x} ${HANG.y}`;

export const DYNAMICS = {
  gravity: GRAVITY_ACCELERATION,
  springStiffness: SPRING_STIFFNESS,
  springDamping: SPRING_DAMPING,
  airDamping: AIR_DAMPING,
  pointerAngleStiffness: POINTER_ANGLE_STIFFNESS,
  pointerAngleDamping:
    2 * Math.sqrt(POINTER_ANGLE_STIFFNESS * PHYSICS_CONFIG.mass),
  pointerRadiusStiffness: POINTER_RADIUS_STIFFNESS,
  pointerRadiusDamping:
    2 * Math.sqrt(POINTER_RADIUS_STIFFNESS * PHYSICS_CONFIG.mass),
  rotationResponse: ROTATION_RESPONSE / PHYSICS_CONFIG.mass,
  rotationLag: ROTATION_LAG,
  softAngle: (SOFT_ANGLE_DEGREES * Math.PI) / 180,
  maxAngle: (MAX_ANGLE_DEGREES * Math.PI) / 180,
  softStopStiffness: SOFT_STOP_STIFFNESS,
  softStopDamping: SOFT_STOP_DAMPING,
  radialLimitMargin: RADIAL_LIMIT_MARGIN,
  radialLimitStiffness: RADIAL_LIMIT_STIFFNESS,
  radialLimitDamping: RADIAL_LIMIT_DAMPING,
  maxOmega: 2.4,
  maxRadialVelocity: 1500,
};
