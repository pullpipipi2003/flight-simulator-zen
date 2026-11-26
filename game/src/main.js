// Main 3D simulation loop and WebGL scene coordinator for ZenithFlight
import { STEP, PALETTE } from './config.js';
import { Mat4, Vec3 } from './math3d.js';
import { initGL } from './gl.js';
import { createTerrainMesh } from './terrain.js';
import { createAircraftMesh } from './aircraft.js';
import { createHUD } from './hud.js';
import { createInput } from './input.js';
import { createWorld } from './world.js';
import { stageFlightShot } from './shots.js';

const canvas3d = document.getElementById('canvas3d');
const hudCanvas = document.getElementById('hudCanvas');

const { gl, program } = initGL(canvas3d);
const terrain = createTerrainMesh(gl);
const aircraft = createAircraftMesh(gl);
const hud = createHUD(hudCanvas);
const input = createInput();
const world = createWorld();

const uProj = gl.getUniformLocation(program, 'uProjection');
const uView = gl.getUniformLocation(program, 'uView');
const uModel = gl.getUniformLocation(program, 'uModel');
const uSunDir = gl.getUniformLocation(program, 'uSunDir');
const uFogColor = gl.getUniformLocation(program, 'uFogColor');

const aPos = gl.getAttribLocation(program, 'aPosition');
const aNorm = gl.getAttribLocation(program, 'aNormal');
const aCol = gl.getAttribLocation(program, 'aColor');

gl.enableVertexAttribArray(aPos);
gl.enableVertexAttribArray(aNorm);
gl.enableVertexAttribArray(aCol);

const projMat = new Mat4();
const viewMat = new Mat4();
const modelMat = new Mat4();

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas3d.width = w;
  canvas3d.height = h;
  gl.viewport(0, 0, w, h);
  hud.resize(w, h);
  projMat.perspective((55 * Math.PI) / 180, w / h, 1.0, 6000.0);
}
window.addEventListener('resize', resize);
resize();

// Check for shot query parameter
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');

if (shotName) {
  stageFlightShot(world, shotName);
  renderFrame();
  window.__shotReady = true;
} else {
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    if (input.takeToggleCamera()) {
      world.state.cameraMode = world.state.cameraMode === 'chase' ? 'cockpit' : 'chase';
    }
    if (input.takeReset()) {
      world.reset();
    }

    world.step(dt, input.keys);
    renderFrame();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function renderFrame() {
  const state = world.state;

  gl.clearColor(PALETTE.fogColor[0], PALETTE.fogColor[1], PALETTE.fogColor[2], 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

  gl.useProgram(program);
  gl.uniform3fv(uSunDir, new Float32Array(PALETTE.sunDir));
  gl.uniform3fv(uFogColor, new Float32Array(PALETTE.fogColor));
  gl.uniformMatrix4fv(uProj, false, projMat.elements);

  // Setup camera
  const cp = Math.cos(state.pitch);
  const sp = Math.sin(state.pitch);
  const cy = Math.cos(state.yaw);
  const sy = Math.sin(state.yaw);

  const fwd = new Vec3(sy * cp, sp, cy * cp).normalize();
  const up = new Vec3(0, 1, 0);

  let eye;
  let target;

  if (state.cameraMode === 'chase') {
    eye = new Vec3(
      state.pos.x - fwd.x * 28,
      state.pos.y - fwd.y * 28 + 6,
      state.pos.z - fwd.z * 28
    );
    target = new Vec3(state.pos.x + fwd.x * 30, state.pos.y + fwd.y * 30, state.pos.z + fwd.z * 30);
  } else {
    eye = new Vec3(state.pos.x + fwd.x * 1.5, state.pos.y + 1.2, state.pos.z + fwd.z * 1.5);
    target = new Vec3(state.pos.x + fwd.x * 100, state.pos.y + fwd.y * 100, state.pos.z + fwd.z * 100);
  }

  viewMat.lookAt(eye, target, up);
  gl.uniformMatrix4fv(uView, false, viewMat.elements);

  // Draw terrain
  modelMat.identity();
  gl.uniformMatrix4fv(uModel, false, modelMat.elements);
  drawMesh(terrain);

  // Draw aircraft (chase camera only)
  if (state.cameraMode === 'chase') {
    modelMat.identity();
    const te = modelMat.elements;
    
    // Euler angles rotation: yaw, pitch, roll
    const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
    const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
    const cr = Math.cos(state.roll), sr = Math.sin(state.roll);

    te[0] = cy * cr + sy * sp * sr;
    te[1] = cp * sr;
    te[2] = -sy * cr + cy * sp * sr;
    te[3] = 0;

    te[4] = -cy * sr + sy * sp * cr;
    te[5] = cp * cr;
    te[6] = sy * sr + cy * sp * cr;
    te[7] = 0;

    te[8] = sy * cp;
    te[9] = -sp;
    te[10] = cy * cp;
    te[11] = 0;

    te[12] = state.pos.x;
    te[13] = state.pos.y;
    te[14] = state.pos.z;
    te[15] = 1;

    gl.uniformMatrix4fv(uModel, false, modelMat.elements);
    drawMesh(aircraft);
  }

  // Render HUD
  hud.render(state);
}

function drawMesh(mesh) {
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.posBuf);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normBuf);
  gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.colBuf);
  gl.vertexAttribPointer(aCol, 3, gl.FLOAT, false, 0, 0);

  gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
}
