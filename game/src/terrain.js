// 3D procedural canyon terrain, runway, and target rings
import { PALETTE, RUNWAY, RINGS } from './config.js';

export function createTerrainMesh(gl) {
  const positions = [];
  const normals = [];
  const colors = [];

  const gridSizeX = 40;
  const gridSizeZ = 80;
  const spacing = 100;
  const startX = -gridSizeX * spacing * 0.5;
  const startZ = -1500;

  function getHeight(x, z) {
    const canyonWidth = 320;
    const distFromCenter = Math.abs(x);
    let h = 0;
    if (distFromCenter > canyonWidth) {
      const cliff = (distFromCenter - canyonWidth) * 0.6;
      h = cliff + Math.sin(x * 0.005) * 80 + Math.cos(z * 0.004) * 90;
    } else {
      h = Math.sin(z * 0.003) * 15;
    }
    return Math.max(0, h);
  }

  for (let iz = 0; iz < gridSizeZ; iz++) {
    for (let ix = 0; ix < gridSizeX; ix++) {
      const x0 = startX + ix * spacing;
      const z0 = startZ + iz * spacing;
      const x1 = x0 + spacing;
      const z1 = z0 + spacing;

      const y00 = getHeight(x0, z0);
      const y10 = getHeight(x1, z0);
      const y01 = getHeight(x0, z1);
      const y11 = getHeight(x1, z1);

      function getColor(y) {
        if (y < 40) return PALETTE.terrainLow;
        if (y < 280) return PALETTE.terrainHigh;
        return PALETTE.terrainPeak;
      }

      // Triangle 1: (x0, y00, z0) -> (x0, y01, z1) -> (x1, y10, z0)
      addTri(
        [x0, y00, z0], [x0, y01, z1], [x1, y10, z0],
        getColor(y00), getColor(y01), getColor(y10)
      );

      // Triangle 2: (x1, y10, z0) -> (x0, y01, z1) -> (x1, y11, z1)
      addTri(
        [x1, y10, z0], [x0, y01, z1], [x1, y11, z1],
        getColor(y10), getColor(y01), getColor(y11)
      );
    }
  }

  // Add asphalt runway
  const rx0 = RUNWAY.startX - RUNWAY.width * 0.5;
  const rx1 = RUNWAY.startX + RUNWAY.width * 0.5;
  const rz0 = RUNWAY.startZ;
  const rz1 = RUNWAY.startZ + RUNWAY.length;
  const ry = RUNWAY.startY;

  addTri(
    [rx0, ry, rz0], [rx0, ry, rz1], [rx1, ry, rz0],
    [0.15, 0.16, 0.18], [0.15, 0.16, 0.18], [0.15, 0.16, 0.18]
  );
  addTri(
    [rx1, ry, rz0], [rx0, ry, rz1], [rx1, ry, rz1],
    [0.15, 0.16, 0.18], [0.15, 0.16, 0.18], [0.15, 0.16, 0.18]
  );

  // Add target rings geometry
  for (const ring of RINGS) {
    const segments = 16;
    const r = ring.radius;
    const tubeR = 3;
    for (let i = 0; i < segments; i++) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1) / segments) * Math.PI * 2;
      const px0 = ring.x + Math.cos(a0) * r;
      const py0 = ring.y + Math.sin(a0) * r;
      const px1 = ring.x + Math.cos(a1) * r;
      const py1 = ring.y + Math.sin(a1) * r;

      addTri(
        [px0, py0, ring.z - tubeR], [px0, py0, ring.z + tubeR], [px1, py1, ring.z - tubeR],
        [0.2, 0.9, 0.4], [0.2, 0.9, 0.4], [0.2, 0.9, 0.4]
      );
      addTri(
        [px1, py1, ring.z - tubeR], [px0, py0, ring.z + tubeR], [px1, py1, ring.z + tubeR],
        [0.2, 0.9, 0.4], [0.2, 0.9, 0.4], [0.2, 0.9, 0.4]
      );
    }
  }

  function addTri(p0, p1, p2, c0, c1, c2) {
    const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
    const bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
    let nx = ay * bz - az * by;
    let ny = az * bx - ax * bz;
    let nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz);
    if (len > 0) { nx /= len; ny /= len; nz /= len; }

    positions.push(...p0, ...p1, ...p2);
    normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    colors.push(...c0, ...c1, ...c2);
  }

  const posBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

  const normBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normals), gl.STATIC_DRAW);

  const colBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

  return { posBuf, normBuf, colBuf, count: positions.length / 3 };
}
