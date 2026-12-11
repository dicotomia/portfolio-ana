/**
 * WINDOWS XP 3D PIPES (TUBERÍAS 3D) SCREENSAVER
 * Faithful hardware-accelerated WebGL recreation of the classic Windows XP pipes.scr
 * 100% Original Vector / Procedural 3D Geometry & WebGL Blinn-Phong Shaders
 * Author: Ana Isabel Navarro Jiménez
 */

(function () {
  'use strict';

  // Palette of authentic Windows XP 3D Pipes colors
  const PIPE_COLORS = [
    [0.88, 0.14, 0.14], // Red
    [0.12, 0.58, 0.95], // Cobalt Blue
    [0.18, 0.82, 0.28], // Lime Green
    [0.96, 0.82, 0.12], // Chrome Yellow
    [0.12, 0.88, 0.88], // Cyan
    [0.86, 0.16, 0.86], // Magenta
    [0.96, 0.48, 0.10], // Orange
    [0.82, 0.84, 0.88], // Silver / Chrome
    [0.65, 0.35, 0.85]  // Violet
  ];

  // Grid directions (+X, -X, +Y, -Y, +Z, -Z)
  const DIRS = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1]
  ];

  // 3D Matrix Math Helpers
  function mat4Create() {
    return new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4Perspective(out, fovy, aspect, near, far) {
    const f = 1.0 / Math.tan(fovy / 2);
    const nf = 1 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = (2 * far * near) * nf; out[15] = 0;
    return out;
  }

  function mat4LookAt(out, eye, center, up) {
    let x0, x1, x2, y0, y1, y2, z0, z1, z2, len;
    let eyex = eye[0], eyey = eye[1], eyez = eye[2];
    let upx = up[0], upy = up[1], upz = up[2];
    let centerx = center[0], centery = center[1], centerz = center[2];

    z0 = eyex - centerx; z1 = eyey - centery; z2 = eyez - centerz;
    len = 1 / Math.hypot(z0, z1, z2);
    z0 *= len; z1 *= len; z2 *= len;

    x0 = upy * z2 - upz * z1; x1 = upz * z0 - upx * z2; x2 = upx * z1 - upy * z0;
    len = Math.hypot(x0, x1, x2);
    if (!len) { x0 = 0; x1 = 0; x2 = 0; }
    else { len = 1 / len; x0 *= len; x1 *= len; x2 *= len; }

    y0 = z1 * x2 - z2 * x1; y1 = z2 * x0 - z0 * x2; y2 = z0 * x1 - z1 * x0;
    len = Math.hypot(y0, y1, y2);
    if (!len) { y0 = 0; y1 = 0; y2 = 0; }
    else { len = 1 / len; y0 *= len; y1 *= len; y2 *= len; }

    out[0] = x0; out[1] = y0; out[2] = z0; out[3] = 0;
    out[4] = x1; out[5] = y1; out[6] = z1; out[7] = 0;
    out[8] = x2; out[9] = y2; out[10] = z2; out[11] = 0;
    out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
    out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
    out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
    out[15] = 1;
    return out;
  }

  function mat3FromMat4(out, a) {
    out[0] = a[0]; out[1] = a[1]; out[2] = a[2];
    out[3] = a[4]; out[4] = a[5]; out[5] = a[6];
    out[6] = a[8]; out[7] = a[9]; out[8] = a[10];
    return out;
  }

  function mat3Invert(out, a) {
    let a00 = a[0], a01 = a[1], a02 = a[2];
    let a10 = a[3], a11 = a[4], a12 = a[5];
    let a20 = a[6], a21 = a[7], a22 = a[8];
    let b01 = a22 * a11 - a12 * a21;
    let b11 = -a22 * a10 + a12 * a20;
    let b21 = a21 * a10 - a11 * a20;
    let det = a00 * b01 + a01 * b11 + a02 * b21;
    if (!det) return null;
    det = 1.0 / det;
    out[0] = b01 * det;
    out[1] = (-a22 * a01 + a02 * a21) * det;
    out[2] = (a12 * a01 - a02 * a11) * det;
    out[3] = b11 * det;
    out[4] = (a22 * a00 - a02 * a20) * det;
    out[5] = (-a12 * a00 + a02 * a10) * det;
    out[6] = b21 * det;
    out[7] = (-a21 * a00 + a01 * a20) * det;
    out[8] = (a11 * a00 - a01 * a10) * det;
    return out;
  }

  function mat3Transpose(out, a) {
    let a01 = a[1], a02 = a[2], a12 = a[5];
    out[1] = a[3]; out[2] = a[6];
    out[3] = a01; out[5] = a[7];
    out[6] = a02; out[7] = a12;
    return out;
  }

  // Cross product
  function cross(out, a, b) {
    out[0] = a[1] * b[2] - a[2] * b[1];
    out[1] = a[2] * b[0] - a[0] * b[2];
    out[2] = a[0] * b[1] - a[1] * b[0];
    return out;
  }

  function normalize3(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  // WebGL Shaders
  const VS_SOURCE = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec3 aColor;

    uniform mat4 uProjection;
    uniform mat4 uView;
    uniform mat3 uNormalMatrix;

    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vPosition;

    void main() {
      vec4 viewPos = uView * vec4(aPosition, 1.0);
      vPosition = viewPos.xyz;
      vNormal = normalize(uNormalMatrix * aNormal);
      vColor = aColor;
      gl_Position = uProjection * viewPos;
    }
  `;

  const FS_SOURCE = `
    precision mediump float;

    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vPosition;

    void main() {
      vec3 norm = normalize(vNormal);
      // Luces direccionales tipo OpenGL Lights de Windows XP
      vec3 light1 = normalize(vec3(0.55, 0.75, 0.85));
      vec3 light2 = normalize(vec3(-0.6, -0.4, -0.5));
      vec3 viewDir = normalize(-vPosition);

      // Luz ambiente
      vec3 ambient = vColor * 0.28;

      // Difusa primaria
      float diff1 = max(dot(norm, light1), 0.0);
      vec3 diffuse1 = vColor * diff1 * 0.72;

      // Luz de relleno para profundidad
      float diff2 = max(dot(norm, light2), 0.0);
      vec3 diffuse2 = vColor * diff2 * 0.22;

      // Reflejo especular brillante (plástico / metal cromado XP)
      vec3 half1 = normalize(light1 + viewDir);
      float specAngle = max(dot(norm, half1), 0.0);
      float spec = pow(specAngle, 32.0) * 0.65;
      vec3 specular = vec3(1.0, 1.0, 1.0) * spec;

      gl_FragColor = vec4(ambient + diffuse1 + diffuse2 + specular, 1.0);
    }
  `;

  // State
  let gl = null;
  let canvas = null;
  let program = null;
  let attribs = {};
  let uniforms = {};
  let vBuffer = null, nBuffer = null, cBuffer = null, iBuffer = null;

  let vertices = [];
  let normals = [];
  let colors = [];
  let indices = [];

  let grid = {};
  const GRID_W = 16, GRID_H = 12, GRID_D = 12;
  const CELL_SIZE = 1.0;
  const PIPE_RADIUS = 0.18;
  const BEND_RADIUS = 0.45;

  let activePipes = [];
  let totalSegments = 0;
  const MAX_TOTAL_SEGMENTS = 210;

  let camAngle = 0;
  let animId = null;
  let ssTimer = null;
  let isRunning = false;
  let stepCounter = 0;

  // Geometry Generators
  function addCylinder(vertices, normals, colors, indices, p1, p2, radius, color, radialSegs) {
    radialSegs = radialSegs || 16;
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], dz = p2[2] - p1[2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.0001) return;

    const dir = [dx / len, dy / len, dz / len];
    let up = Math.abs(dir[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const side = normalize3(cross([], dir, up));
    const perp = normalize3(cross([], side, dir));

    const baseIndex = vertices.length / 3;

    for (let i = 0; i <= radialSegs; i++) {
      const angle = (i / radialSegs) * Math.PI * 2;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const nx = side[0] * cosA + perp[0] * sinA;
      const ny = side[1] * cosA + perp[1] * sinA;
      const nz = side[2] * cosA + perp[2] * sinA;

      vertices.push(p1[0] + nx * radius, p1[1] + ny * radius, p1[2] + nz * radius);
      normals.push(nx, ny, nz);
      colors.push(color[0], color[1], color[2]);

      vertices.push(p2[0] + nx * radius, p2[1] + ny * radius, p2[2] + nz * radius);
      normals.push(nx, ny, nz);
      colors.push(color[0], color[1], color[2]);
    }

    for (let i = 0; i < radialSegs; i++) {
      const i0 = baseIndex + i * 2;
      const i1 = baseIndex + i * 2 + 1;
      const i2 = baseIndex + (i + 1) * 2;
      const i3 = baseIndex + (i + 1) * 2 + 1;

      indices.push(i0, i1, i2);
      indices.push(i2, i1, i3);
    }
  }

  function addSphere(vertices, normals, colors, indices, center, radius, color, rings, sectors) {
    rings = rings || 10;
    sectors = sectors || 14;
    const baseIndex = vertices.length / 3;

    for (let r = 0; r <= rings; r++) {
      const phi = (r / rings) * Math.PI;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);

      for (let s = 0; s <= sectors; s++) {
        const theta = (s / sectors) * Math.PI * 2;
        const sinTheta = Math.sin(theta);
        const cosTheta = Math.cos(theta);

        const nx = cosTheta * sinPhi;
        const ny = cosPhi;
        const nz = sinTheta * sinPhi;

        vertices.push(center[0] + nx * radius, center[1] + ny * radius, center[2] + nz * radius);
        normals.push(nx, ny, nz);
        colors.push(color[0], color[1], color[2]);
      }
    }

    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < sectors; s++) {
        const first = baseIndex + r * (sectors + 1) + s;
        const second = first + sectors + 1;

        indices.push(first, second, first + 1);
        indices.push(second, second + 1, first + 1);
      }
    }
  }

  function addElbow(vertices, normals, colors, indices, corner, d1, d2, bendRadius, pipeRadius, color) {
    const arcSegs = 8;
    const radialSegs = 14;
    const cX = corner[0] - d1[0] * bendRadius + d2[0] * bendRadius;
    const cY = corner[1] - d1[1] * bendRadius + d2[1] * bendRadius;
    const cZ = corner[2] - d1[2] * bendRadius + d2[2] * bendRadius;
    const center = [cX, cY, cZ];

    const rotAxis = normalize3(cross([], d1, d2));
    const baseIndex = vertices.length / 3;

    for (let a = 0; a <= arcSegs; a++) {
      const angle = (a / arcSegs) * (Math.PI / 2);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const posX = center[0] + (d1[0] * sinA - d2[0] * (1 - cosA)) * bendRadius;
      const posY = center[1] + (d1[1] * sinA - d2[1] * (1 - cosA)) * bendRadius;
      const posZ = center[2] + (d1[2] * sinA - d2[2] * (1 - cosA)) * bendRadius;

      const tanX = d1[0] * cosA + d2[0] * sinA;
      const tanY = d1[1] * cosA + d2[1] * sinA;
      const tanZ = d1[2] * cosA + d2[2] * sinA;
      const tangent = normalize3([tanX, tanY, tanZ]);

      const rad1 = rotAxis;
      const rad2 = normalize3(cross([], tangent, rad1));

      for (let s = 0; s <= radialSegs; s++) {
        const phi = (s / radialSegs) * Math.PI * 2;
        const nx = rad1[0] * Math.cos(phi) + rad2[0] * Math.sin(phi);
        const ny = rad1[1] * Math.cos(phi) + rad2[1] * Math.sin(phi);
        const nz = rad1[2] * Math.cos(phi) + rad2[2] * Math.sin(phi);

        vertices.push(posX + nx * pipeRadius, posY + ny * pipeRadius, posZ + nz * pipeRadius);
        normals.push(nx, ny, nz);
        colors.push(color[0], color[1], color[2]);
      }
    }

    for (let a = 0; a < arcSegs; a++) {
      for (let s = 0; s < radialSegs; s++) {
        const i0 = baseIndex + a * (radialSegs + 1) + s;
        const i1 = baseIndex + (a + 1) * (radialSegs + 1) + s;
        const i2 = i0 + 1;
        const i3 = i1 + 1;

        indices.push(i0, i1, i2);
        indices.push(i2, i1, i3);
      }
    }
  }

  function addTeapotEasterEgg(vertices, normals, colors, indices, center, scale, color) {
    addSphere(vertices, normals, colors, indices, center, scale * 1.1, color, 8, 12);
    addSphere(vertices, normals, colors, indices, [center[0], center[1] + scale * 0.9, center[2]], scale * 0.6, color, 6, 10);
    addSphere(vertices, normals, colors, indices, [center[0], center[1] + scale * 1.4, center[2]], scale * 0.22, [1.0, 0.85, 0.2], 5, 8);
    addCylinder(vertices, normals, colors, indices,
      [center[0] + scale * 0.7, center[1], center[2]],
      [center[0] + scale * 1.8, center[1] + scale * 0.8, center[2]],
      scale * 0.28, color, 10);
    addCylinder(vertices, normals, colors, indices,
      [center[0] - scale * 0.7, center[1] + scale * 0.6, center[2]],
      [center[0] - scale * 1.4, center[1], center[2]],
      scale * 0.2, color, 8);
    addCylinder(vertices, normals, colors, indices,
      [center[0] - scale * 1.4, center[1], center[2]],
      [center[0] - scale * 0.7, center[1] - scale * 0.5, center[2]],
      scale * 0.2, color, 8);
  }

  function addFlange(vertices, normals, colors, indices, pos, dir, radius, color) {
    const halfWidth = 0.05;
    const p1 = [pos[0] - dir[0] * halfWidth, pos[1] - dir[1] * halfWidth, pos[2] - dir[2] * halfWidth];
    const p2 = [pos[0] + dir[0] * halfWidth, pos[1] + dir[1] * halfWidth, pos[2] + dir[2] * halfWidth];
    addCylinder(vertices, normals, colors, indices, p1, p2, radius * 1.25, color, 14);
  }

  function gridKey(x, y, z) {
    return `${x},${y},${z}`;
  }

  function toWorld(gx, gy, gz) {
    return [
      (gx - GRID_W / 2 + 0.5) * CELL_SIZE,
      (gy - GRID_H / 2 + 0.5) * CELL_SIZE,
      (gz - GRID_D / 2 + 0.5) * CELL_SIZE
    ];
  }

  function inBounds(gx, gy, gz) {
    return gx >= 0 && gx < GRID_W && gy >= 0 && gy < GRID_H && gz >= 0 && gz < GRID_D;
  }

  function initGL() {
    canvas = document.getElementById('screensaver');
    if (!canvas) return false;

    gl = canvas.getContext('webgl', { antialias: true, alpha: false, depth: true }) ||
         canvas.getContext('experimental-webgl');
    if (!gl) return false;

    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, VS_SOURCE);
    gl.compileShader(vs);

    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, FS_SOURCE);
    gl.compileShader(fs);

    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('WebGL link failed', gl.getProgramInfoLog(program));
      return false;
    }

    gl.useProgram(program);

    attribs = {
      position: gl.getAttribLocation(program, 'aPosition'),
      normal: gl.getAttribLocation(program, 'aNormal'),
      color: gl.getAttribLocation(program, 'aColor')
    };

    uniforms = {
      projection: gl.getUniformLocation(program, 'uProjection'),
      view: gl.getUniformLocation(program, 'uView'),
      normalMatrix: gl.getUniformLocation(program, 'uNormalMatrix')
    };

    vBuffer = gl.createBuffer();
    nBuffer = gl.createBuffer();
    cBuffer = gl.createBuffer();
    iBuffer = gl.createBuffer();

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clearColor(0.0, 0.0, 0.0, 1.0);

    return true;
  }

  function resetScene() {
    grid = {};
    vertices = [];
    normals = [];
    colors = [];
    indices = [];
    activePipes = [];
    totalSegments = 0;

    spawnPipe();
    spawnPipe();
  }

  function spawnPipe() {
    let attempts = 0;
    let gx = 0, gy = 0, gz = 0;

    while (attempts < 60) {
      gx = Math.floor(Math.random() * (GRID_W - 4)) + 2;
      gy = Math.floor(Math.random() * (GRID_H - 4)) + 2;
      gz = Math.floor(Math.random() * (GRID_D - 4)) + 2;
      if (!grid[gridKey(gx, gy, gz)]) break;
      attempts++;
    }

    const color = PIPE_COLORS[Math.floor(Math.random() * PIPE_COLORS.length)];
    const dir = DIRS[Math.floor(Math.random() * DIRS.length)];

    grid[gridKey(gx, gy, gz)] = true;

    const worldP = toWorld(gx, gy, gz);
    addSphere(vertices, normals, colors, indices, worldP, PIPE_RADIUS * 1.3, color, 8, 12);
    addFlange(vertices, normals, colors, indices, worldP, dir, PIPE_RADIUS, color);

    activePipes.push({
      gx, gy, gz,
      dir,
      color,
      len: 0,
      maxLen: 32 + Math.floor(Math.random() * 24)
    });
  }

  function stepPipe(p) {
    const prevGx = p.gx;
    const prevGy = p.gy;
    const prevGz = p.gz;
    const prevDir = p.dir;

    let nextGx = prevGx + prevDir[0];
    let nextGy = prevGy + prevDir[1];
    let nextGz = prevGz + prevDir[2];

    let mustTurn = !inBounds(nextGx, nextGy, nextGz) || grid[gridKey(nextGx, nextGy, nextGz)] || (Math.random() < 0.28);
    let newDir = prevDir;

    if (mustTurn) {
      const candidates = [];
      DIRS.forEach(d => {
        if (d[0] * prevDir[0] + d[1] * prevDir[1] + d[2] * prevDir[2] === 0) {
          const testX = prevGx + d[0];
          const testY = prevGy + d[1];
          const testZ = prevGz + d[2];
          if (inBounds(testX, testY, testZ) && !grid[gridKey(testX, testY, testZ)]) {
            candidates.push(d);
          }
        }
      });

      if (candidates.length > 0) {
        newDir = candidates[Math.floor(Math.random() * candidates.length)];
      } else {
        const capPos = toWorld(prevGx, prevGy, prevGz);
        addSphere(vertices, normals, colors, indices, capPos, PIPE_RADIUS * 1.3, p.color, 8, 12);
        addFlange(vertices, normals, colors, indices, capPos, prevDir, PIPE_RADIUS, p.color);
        return false;
      }
    }

    p.gx += newDir[0];
    p.gy += newDir[1];
    p.gz += newDir[2];
    p.dir = newDir;
    p.len++;
    totalSegments++;

    grid[gridKey(p.gx, p.gy, p.gz)] = true;

    const pStart = toWorld(prevGx, prevGy, prevGz);
    const pEnd = toWorld(p.gx, p.gy, p.gz);

    if (newDir[0] !== prevDir[0] || newDir[1] !== prevDir[1] || newDir[2] !== prevDir[2]) {
      if (Math.random() < 0.02) {
        addTeapotEasterEgg(vertices, normals, colors, indices, pStart, PIPE_RADIUS * 1.6, [0.95, 0.78, 0.25]);
      } else if (Math.random() < 0.65) {
        addElbow(vertices, normals, colors, indices, pStart, prevDir, newDir, BEND_RADIUS, PIPE_RADIUS, p.color);
      } else {
        addSphere(vertices, normals, colors, indices, pStart, PIPE_RADIUS * 1.35, p.color, 8, 12);
        addFlange(vertices, normals, colors, indices, pStart, prevDir, PIPE_RADIUS, p.color);
      }
    }

    addCylinder(vertices, normals, colors, indices, pStart, pEnd, PIPE_RADIUS, p.color, 14);

    if (p.len >= p.maxLen) {
      addSphere(vertices, normals, colors, indices, pEnd, PIPE_RADIUS * 1.3, p.color, 8, 12);
      addFlange(vertices, normals, colors, indices, pEnd, newDir, PIPE_RADIUS, p.color);
      return false;
    }

    return true;
  }

  function updateBuffers() {
    gl.bindBuffer(gl.ARRAY_BUFFER, vBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, nBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normals), gl.DYNAMIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, cBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.DYNAMIC_DRAW);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.DYNAMIC_DRAW);
  }

  function render() {
    if (!isRunning) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const displayW = Math.floor(window.innerWidth * dpr);
    const displayH = Math.floor(window.innerHeight * dpr);

    if (canvas.width !== displayW || canvas.height !== displayH) {
      canvas.width = displayW;
      canvas.height = displayH;
      gl.viewport(0, 0, displayW, displayH);
    }

    stepCounter++;
    if (stepCounter % 2 === 0) {
      for (let i = activePipes.length - 1; i >= 0; i--) {
        const alive = stepPipe(activePipes[i]);
        if (!alive) {
          activePipes.splice(i, 1);
          spawnPipe();
        }
      }

      if (totalSegments >= MAX_TOTAL_SEGMENTS) {
        resetScene();
      }

      updateBuffers();
    }

    camAngle += 0.0035;
    const camDist = 18.5;
    const eye = [
      Math.sin(camAngle) * camDist,
      Math.sin(camAngle * 0.6) * 5.0 + 3.0,
      Math.cos(camAngle) * camDist
    ];
    const center = [0, 0, 0];
    const up = [0, 1, 0];

    const projMat = mat4Create();
    mat4Perspective(projMat, Math.PI / 4, canvas.width / canvas.height, 0.5, 100);

    const viewMat = mat4Create();
    mat4LookAt(viewMat, eye, center, up);

    const normalMat = new Float32Array(9);
    mat3FromMat4(normalMat, viewMat);
    mat3Invert(normalMat, normalMat);
    if (normalMat) mat3Transpose(normalMat, normalMat);

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    if (indices.length > 0) {
      gl.useProgram(program);

      gl.uniformMatrix4fv(uniforms.projection, false, projMat);
      gl.uniformMatrix4fv(uniforms.view, false, viewMat);
      gl.uniformMatrix3fv(uniforms.normalMatrix, false, normalMat);

      gl.bindBuffer(gl.ARRAY_BUFFER, vBuffer);
      gl.enableVertexAttribArray(attribs.position);
      gl.vertexAttribPointer(attribs.position, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, nBuffer);
      gl.enableVertexAttribArray(attribs.normal);
      gl.vertexAttribPointer(attribs.normal, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, cBuffer);
      gl.enableVertexAttribArray(attribs.color);
      gl.vertexAttribPointer(attribs.color, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuffer);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    }

    animId = requestAnimationFrame(render);
  }

  function startScreensaver() {
    if (isRunning) return;
    const sc = document.getElementById('screensaver');
    if (!sc) return;

    sc.classList.add('active');
    isRunning = true;

    if (!gl) {
      const ok = initGL();
      if (!ok) return;
    }

    resetScene();
    updateBuffers();
    animId = requestAnimationFrame(render);
  }

  function stopScreensaver() {
    if (!isRunning) return;
    isRunning = false;
    if (animId) cancelAnimationFrame(animId);
    animId = null;

    const sc = document.getElementById('screensaver');
    if (sc) sc.classList.remove('active');
  }

  const IDLE_TIME_MS = 60000; // 60 segundos de inactividad

  function resetScreensaverTimer() {
    clearTimeout(ssTimer);
    ssTimer = setTimeout(() => {
      startScreensaver();
    }, IDLE_TIME_MS);
  }

  ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'].forEach(ev => {
    document.addEventListener(ev, () => {
      if (isRunning) stopScreensaver();
      resetScreensaverTimer();
    }, { passive: true });
  });

  window.startScreensaver = startScreensaver;
  window.stopScreensaver = stopScreensaver;
  window.previewScreensaver = startScreensaver;
  window.resetScreensaverTimer = resetScreensaverTimer;

  resetScreensaverTimer();

})();
