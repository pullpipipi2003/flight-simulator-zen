// Screenshot staging helper for deterministic test renders
import { Vec3 } from './math3d.js';

export function stageFlightShot(world, name) {
  world.reset();
  const state = world.state;

  if (name === 'start') {
    // 1-start.jpg: Cover image - Runway takeoff with instrument lights & runway ahead
    state.pos.set(0, 8, -1150);
    state.speed = 45;
    state.throttle = 1.0;
    state.pitch = 0.08;
    state.roll = 0.0;
    state.yaw = 0.0;
    state.cameraMode = 'chase';
  } else if (name === 'play') {
    // 2-play.jpg: Flight over canyon chasing rings with full HUD
    state.pos.set(80, 210, 50);
    state.speed = 135;
    state.throttle = 0.85;
    state.pitch = 0.02;
    state.roll = 0.15;
    state.yaw = 0.08;
    state.ringsCleared = 1;
    state.score = 500;
    state.cameraMode = 'chase';
  } else if (name === 'cockpit' || name === 'end') {
    // 3-cockpit.jpg / 3-end.jpg: Direct cockpit POV with canopy struts and target ring dead ahead
    state.pos.set(-140, 195, 750);
    state.speed = 150;
    state.throttle = 0.90;
    state.pitch = -0.04;
    state.roll = -0.12;
    state.yaw = -0.10;
    state.ringsCleared = 2;
    state.score = 1000;
    state.cameraMode = 'cockpit';
  }
}
