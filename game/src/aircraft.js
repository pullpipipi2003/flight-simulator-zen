// 3D jet aircraft mesh (fuselage, delta wings, twin canted vertical stabilizers, canopy)
export function createAircraftMesh(gl) {
  const positions = [];
  const normals = [];
  const colors = [];

  function addTri(p0, p1, p2, color) {
    const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
    const bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
    let nx = ay * bz - az * by;
    let ny = az * bx - ax * bz;
    let nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz);
    if (len > 0) { nx /= len; ny /= len; nz /= len; }

    positions.push(...p0, ...p1, ...p2);
    normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    colors.push(...color, ...color, ...color);
  }

  const cBody = [0.85, 0.88, 0.92];
  const cDark = [0.25, 0.28, 0.35];
  const cGlass = [0.20, 0.50, 0.85];
  const cBurner = [0.95, 0.40, 0.10];

  // Nose & Fuselage
  addTri([0, 0, 7.0], [-1.2, 0, 1.0], [1.2, 0, 1.0], cBody);
  addTri([0, 0, 7.0], [0, 1.2, 1.0], [-1.2, 0, 1.0], cBody);
  addTri([0, 0, 7.0], [1.2, 0, 1.0], [0, 1.2, 1.0], cBody);
  addTri([0, 0, 7.0], [0, -0.8, 1.0], [1.2, 0, 1.0], cDark);
  addTri([0, 0, 7.0], [-1.2, 0, 1.0], [0, -0.8, 1.0], cDark);

  // Main Body
  addTri([-1.2, 0, 1.0], [0, 1.2, 1.0], [-1.0, 0.8, -5.0], cBody);
  addTri([0, 1.2, 1.0], [1.2, 0, 1.0], [1.0, 0.8, -5.0], cBody);
  addTri([0, 1.2, 1.0], [1.0, 0.8, -5.0], [-1.0, 0.8, -5.0], cBody);
  addTri([-1.2, 0, 1.0], [-1.0, -0.7, -5.0], [0, -0.8, 1.0], cDark);
  addTri([1.2, 0, 1.0], [0, -0.8, 1.0], [1.0, -0.7, -5.0], cDark);

  // Canopy Glass
  addTri([0, 1.4, 2.2], [-0.7, 0.8, 0.2], [0.7, 0.8, 0.2], cGlass);
  addTri([0, 1.4, 2.2], [0, 0.5, 3.8], [-0.7, 0.8, 0.2], cGlass);
  addTri([0, 1.4, 2.2], [0.7, 0.8, 0.2], [0, 0.5, 3.8], cGlass);

  // Left Delta Wing
  addTri([-1.0, 0.2, 0.5], [-8.5, 0.1, -4.5], [-1.0, 0.2, -4.8], cBody);
  addTri([-1.0, 0.0, -4.8], [-8.5, 0.0, -4.5], [-1.0, 0.0, 0.5], cDark);

  // Right Delta Wing
  addTri([1.0, 0.2, 0.5], [1.0, 0.2, -4.8], [8.5, 0.1, -4.5], cBody);
  addTri([1.0, 0.0, -4.8], [1.0, 0.0, 0.5], [8.5, 0.0, -4.5], cDark);

  // Left Vertical Tail Fin
  addTri([-0.8, 0.7, -3.2], [-1.4, 2.8, -5.2], [-0.8, 0.7, -5.2], cDark);
  addTri([-0.8, 0.7, -5.2], [-1.4, 2.8, -5.2], [-0.8, 0.7, -3.2], cDark);

  // Right Vertical Tail Fin
  addTri([0.8, 0.7, -3.2], [0.8, 0.7, -5.2], [1.4, 2.8, -5.2], cDark);
  addTri([0.8, 0.7, -5.2], [0.8, 0.7, -3.2], [1.4, 2.8, -5.2], cDark);

  // Engine Afterburner Nozzles
  addTri([-0.5, 0.2, -5.1], [0.5, 0.2, -5.1], [0.0, -0.4, -5.1], cBurner);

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
