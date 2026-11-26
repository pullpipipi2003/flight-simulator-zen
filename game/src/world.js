// Flight dynamics simulation world, aerodynamic forces, ring triggers, collision checks
import { FLIGHT, RINGS } from './config.js';
import { Vec3 } from './math3d.js';

export function createWorld() {
  const state = {
    pos: new Vec3(0, 100, -1100),
    vel: new Vec3(0, 0, 80),
    pitch: 0.05,
    roll: 0,
    yaw: 0,
    speed: 80,
    throttle: 0.75,
    cameraMode: 'chase',
    score: 0,
    ringsCleared: 0,
    totalRings: RINGS.length,
    crashed: false,
    rings: RINGS.map(r => ({ ...r })),
  };

  function reset() {
    state.pos.set(0, 100, -1100);
    state.vel.set(0, 0, 80);
    state.pitch = 0.05;
    state.roll = 0;
    state.yaw = 0;
    state.speed = 80;
    state.throttle = 0.75;
    state.score = 0;
    state.ringsCleared = 0;
    state.crashed = false;
    for (const r of state.rings) r.hit = false;
  }

  function step(dt, keys) {
    if (state.crashed) return;

    // Throttle control
    if (keys.throttleUp) state.throttle = Math.min(1.0, state.throttle + 0.4 * dt);
    if (keys.throttleDown) state.throttle = Math.max(0.0, state.throttle - 0.4 * dt);

    // Target airspeed based on throttle
    const targetSpeed = FLIGHT.minSpeed + state.throttle * (FLIGHT.maxSpeed - FLIGHT.minSpeed);
    state.speed += (targetSpeed - state.speed) * 1.5 * dt;

    // Flight surface controls
    if (keys.pitchUp) state.pitch += FLIGHT.pitchRate * dt;
    if (keys.pitchDown) state.pitch -= FLIGHT.pitchRate * dt;
    if (keys.rollLeft) state.roll -= FLIGHT.rollRate * dt;
    if (keys.rollRight) state.roll += FLIGHT.rollRate * dt;
    if (keys.yawLeft) state.yaw -= FLIGHT.yawRate * dt;
    if (keys.yawRight) state.yaw += FLIGHT.yawRate * dt;

    // Natural bank-to-turn coupling
    state.yaw += Math.sin(state.roll) * 0.4 * dt;

    // Calculate heading vector
    const cp = Math.cos(state.pitch);
    const sp = Math.sin(state.pitch);
    const cy = Math.cos(state.yaw);
    const sy = Math.sin(state.yaw);

    const fwdX = sy * cp;
    const fwdY = sp;
    const fwdZ = cy * cp;

    state.pos.x += fwdX * state.speed * dt;
    state.pos.y += fwdY * state.speed * dt;
    state.pos.z += fwdZ * state.speed * dt;

    // Check ring navigation targets
    for (const ring of state.rings) {
      if (ring.hit) continue;
      const dx = state.pos.x - ring.x;
      const dy = state.pos.y - ring.y;
      const dz = state.pos.z - ring.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < ring.radius + 15) {
        ring.hit = true;
        state.ringsCleared++;
        state.score += 500;
      }
    }

    // Ground collision
    if (state.pos.y < 5) {
      state.pos.y = 5;
      if (state.speed > 70) {
        state.crashed = true;
      }
    }
  }

  return { state, reset, step };
}
