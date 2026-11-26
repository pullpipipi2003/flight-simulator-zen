// WebGL initialization and shader compilation for ZenithFlight
export function initGL(canvas) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
  if (!gl) throw new Error('WebGL not supported');

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);

  const vsSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec3 aColor;

    uniform mat4 uProjection;
    uniform mat4 uView;
    uniform mat4 uModel;
    uniform vec3 uSunDir;

    varying vec3 vColor;
    varying float vFog;

    void main() {
      vec4 worldPos = uModel * vec4(aPosition, 1.0);
      vec4 viewPos = uView * worldPos;
      gl_Position = uProjection * viewPos;

      vec3 worldNormal = normalize((uModel * vec4(aNormal, 0.0)).xyz);
      float diff = max(dot(worldNormal, normalize(uSunDir)), 0.15);
      vColor = aColor * (diff * 0.85 + 0.25);

      float dist = length(viewPos.xyz);
      vFog = clamp((dist - 300.0) / 4500.0, 0.0, 1.0);
    }
  `;

  const fsSource = `
    precision mediump float;
    varying vec3 vColor;
    varying float vFog;
    uniform vec3 uFogColor;

    void main() {
      vec3 finalColor = mix(vColor, uFogColor, vFog);
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

  const program = createProgram(gl, vsSource, fsSource);
  return { gl, program };
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error('Shader compile failed: ' + info);
  }
  return shader;
}

function createProgram(gl, vsSource, fsSource) {
  const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error('Program link failed: ' + gl.getProgramInfoLog(prog));
  }
  return prog;
}
