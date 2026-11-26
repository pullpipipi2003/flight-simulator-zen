// 3D vector, matrix and quaternion operations for ZenithFlight
export class Vec3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
  clone() { return new Vec3(this.x, this.y, this.z); }
  add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
  sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
  scale(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
  length() { return Math.hypot(this.x, this.y, this.z); }
  normalize() {
    const len = this.length();
    if (len > 0.00001) this.scale(1 / len);
    return this;
  }
  dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
  cross(v) {
    const x = this.y * v.z - this.z * v.y;
    const y = this.z * v.x - this.x * v.z;
    const z = this.x * v.y - this.y * v.x;
    return new Vec3(x, y, z);
  }
}

export class Mat4 {
  constructor() {
    this.elements = new Float32Array(16);
    this.identity();
  }
  identity() {
    const te = this.elements;
    te[0] = 1; te[4] = 0; te[8] = 0;  te[12] = 0;
    te[1] = 0; te[5] = 1; te[9] = 0;  te[13] = 0;
    te[2] = 0; te[6] = 0; te[10] = 1; te[14] = 0;
    te[3] = 0; te[7] = 0; te[11] = 0; te[15] = 1;
    return this;
  }
  perspective(fovY, aspect, near, far) {
    const f = 1 / Math.tan(fovY / 2);
    const nf = 1 / (near - far);
    const te = this.elements;
    te[0] = f / aspect; te[4] = 0; te[8] = 0;                     te[12] = 0;
    te[1] = 0;          te[5] = f; te[9] = 0;                     te[13] = 0;
    te[2] = 0;          te[6] = 0; te[10] = (far + near) * nf;     te[14] = 2 * far * near * nf;
    te[3] = 0;          te[7] = 0; te[11] = -1;                   te[15] = 0;
    return this;
  }
  lookAt(eye, center, up) {
    const z = new Vec3(eye.x - center.x, eye.y - center.y, eye.z - center.z).normalize();
    const x = up.cross(z).normalize();
    const y = z.cross(x).normalize();
    const te = this.elements;
    te[0] = x.x; te[4] = x.y; te[8] = x.z;   te[12] = -x.dot(eye);
    te[1] = y.x; te[5] = y.y; te[9] = y.z;   te[13] = -y.dot(eye);
    te[2] = z.x; te[6] = z.y; te[10] = z.z;  te[14] = -z.dot(eye);
    te[3] = 0;   te[7] = 0;   te[11] = 0;    te[15] = 1;
    return this;
  }
  multiply(m) {
    const a = this.elements;
    const b = m.elements;
    const out = new Float32Array(16);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        out[j * 4 + i] =
          a[i] * b[j * 4] +
          a[4 + i] * b[j * 4 + 1] +
          a[8 + i] * b[j * 4 + 2] +
          a[12 + i] * b[j * 4 + 3];
      }
    }
    this.elements.set(out);
    return this;
  }
}
