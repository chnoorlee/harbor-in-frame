// Street furniture, doors and terrain use world units. Character modelling uses
// a roughly two-unit authoring rig; keep every camera/physics length in sync.
export const CHARACTER_SCALE = .34;
export const CHARACTER_UNIT = CHARACTER_SCALE / .98;
export const BODY_HEIGHT = 2.15 * CHARACTER_UNIT;
export const BODY_HALF_WIDTH = .46 * CHARACTER_UNIT;
export const STEP_HEIGHT = .10;
export const COLLISION_HEIGHT = .64;
export const COLLISION_RADIUS = .085;
export const NAVIGATION_RADIUS = .095;
export const CAMERA_NEAR = .035;
export const CAMERA_CLEARANCE = .065;
export const CAMERA_MIN_DISTANCE = .8 * CHARACTER_UNIT;
export const FERRY_CAMERA_ELEVATION = .70;
export const WALK_SPEED = 4.2 * CHARACTER_UNIT;
export const RUN_SPEED = 6.1 * CHARACTER_UNIT;
export const INTERACTION_DISTANCE = 1.05;
export const RESIDENT_OFFSET = .035;
