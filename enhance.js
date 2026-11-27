import * as THREE from 'three';

const { scene, renderer, camera } = await window.craft3d.ready();

// ========================================
// DEVELOPER WORKSTATION 3D SCENE
// Built entirely with Three.js primitives
// ========================================

const workstationGroup = new THREE.Group();
workstationGroup.name = 'DeveloperWorkstation';
scene.add(workstationGroup);

// Materials
const laptopBodyMat = new THREE.MeshStandardMaterial({
  color: 0x0d1117,
  roughness: 0.3,
  metalness: 0.7,
  envMapIntensity: 1.2
});

const laptopScreenMat = new THREE.MeshStandardMaterial({
  color: 0x0d1117,
  roughness: 0.1,
  metalness: 0.9,
  envMapIntensity: 1.5
});

const keyboardMat = new THREE.MeshStandardMaterial({
  color: 0x161b22,
  roughness: 0.5,
  metalness: 0.3
});

const keyMat = new THREE.MeshStandardMaterial({
  color: 0x21262d,
  roughness: 0.4,
  metalness: 0.2
});

const mouseMat = new THREE.MeshStandardMaterial({
  color: 0x161b22,
  roughness: 0.3,
  metalness: 0.6
});

const glowMat = (color, intensity = 1) => new THREE.MeshBasicMaterial({
  color,
  transparent: true,
  opacity: intensity * 0.15,
  depthWrite: false
});

// ========================================
// LAPTOP BASE
// ========================================
const baseGeo = new THREE.BoxGeometry(22, 1.2, 14);
baseGeo.translate(0, -0.6, 0);
const laptopBase = new THREE.Mesh(baseGeo, laptopBodyMat);
laptopBase.castShadow = true;
laptopBase.receiveShadow = true;
workstationGroup.add(laptopBase);

// Keyboard area
const kbGeo = new THREE.BoxGeometry(20, 0.4, 7);
kbGeo.translate(0, 0.2, -1.5);
const keyboardBase = new THREE.Mesh(kbGeo, keyboardMat);
keyboardBase.castShadow = true;
workstationGroup.add(keyboardBase);

// Keys (simplified grid)
const keyGeo = new THREE.BoxGeometry(0.7, 0.3, 0.7);
for (let row = 0; row < 5; row++) {
  for (let col = 0; col < 14; col++) {
    const key = new THREE.Mesh(keyGeo, keyMat);
    key.position.set(
      -9.5 + col * 1.4,
      0.55,
      -5 + row * 1.4
    );
    key.castShadow = true;
    workstationGroup.add(key);
  }
}

// Space bar
const spaceGeo = new THREE.BoxGeometry(5, 0.3, 1.2);
const spaceKey = new THREE.Mesh(spaceGeo, keyMat);
spaceKey.position.set(0, 0.55, 2);
spaceKey.castShadow = true;
workstationGroup.add(spaceKey);

// ========================================
// LAPTOP SCREEN
// ========================================
const screenGeo = new THREE.BoxGeometry(20, 12.5, 0.4);
screenGeo.translate(0, 6.25, 7.2);
const laptopScreen = new THREE.Mesh(screenGeo, laptopScreenMat);
laptopScreen.castShadow = true;
laptopScreen.receiveShadow = true;
workstationGroup.add(laptopScreen);

// Screen bezel
const bezelGeo = new THREE.BoxGeometry(20.8, 13.3, 0.5);
bezelGeo.translate(0, 6.25, 7.0);
const bezelMat = new THREE.MeshStandardMaterial({
  color: 0x0d1117,
  roughness: 0.2,
  metalness: 0.8
});
const bezel = new THREE.Mesh(bezelGeo, bezelMat);
workstationGroup.add(bezel);

// Screen content plane (where code will be projected via CSS)
const screenContentGeo = new THREE.PlaneGeometry(18.5, 11.5);
const screenContentMat = new THREE.MeshBasicMaterial({
  color: 0x0d1117,
  transparent: true,
  opacity: 0.95
});
const screenContent = new THREE.Mesh(screenContentGeo, screenContentMat);
screenContent.position.set(0, 6.25, 7.45);
screenContent.name = 'ScreenContent';
workstationGroup.add(screenContent);

// ========================================
// MOUSE
// ========================================
const mouseGroup = new THREE.Group();
const mouseBodyGeo = new THREE.CapsuleGeometry(1.8, 2.5, 8, 16);
const mouseBody = new THREE.Mesh(mouseBodyGeo, mouseMat);
mouseBody.rotation.x = -Math.PI / 2;
mouseBody.position.y = 0.8;
mouseBody.castShadow = true;
mouseGroup.add(mouseBody);

// Mouse sensor light
const sensorGeo = new THREE.CircleGeometry(0.3, 16);
const sensorMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.8 });
const sensor = new THREE.Mesh(sensorGeo, sensorMat);
sensor.rotation.x = -Math.PI / 2;
sensor.position.y = 0.81;
mouseGroup.add(sensor);

mouseGroup.position.set(14, 0, 2);
workstationGroup.add(mouseGroup);

// ========================================
// LIGHT STREAMS / DATA FLOW
// ========================================
const streamGroup = new THREE.Group();
workstationGroup.add(streamGroup);

// Curved light beams from screen
function createLightStream(startX, startY, startZ, endX, endY, endZ, color, points = 20) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(startX, startY, startZ),
    new THREE.Vector3(startX + (Math.random() - 0.5) * 4, startY + 3, startZ - 3),
    new THREE.Vector3(endX, endY, endZ)
  ]);

  const tubeGeo = new THREE.TubeGeometry(curve, points, 0.08, 8, false);
  const tubeMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.4,
    depthWrite: false
  });
  const tube = new THREE.Mesh(tubeGeo, tubeMat);
  streamGroup.add(tube);
  return { tube, curve, progress: Math.random() };
}

// Create multiple streams
const streams = [];
const streamColors = [0x00d4ff, 0x22d3ee, 0x06b6d4, 0xa855f7];
for (let i = 0; i < 8; i++) {
  const angle = (i / 8) * Math.PI * 2;
  const radius = 12 + Math.random() * 8;
  streams.push(createLightStream(
    0, 6, 7.5,
    Math.cos(angle) * radius,
    6 + (Math.random() - 0.5) * 8,
    7.5 - radius * 0.5,
    streamColors[i % streamColors.length]
  ));
}

// Flowing particles along streams
const particleGeo = new THREE.SphereGeometry(0.12, 8, 8);
const streamParticles = [];
streams.forEach((stream, i) => {
  for (let j = 0; j < 5; j++) {
    const pMat = new THREE.MeshBasicMaterial({
      color: streamColors[i % streamColors.length],
      transparent: true,
      opacity: 0.8
    });
    const particle = new THREE.Mesh(particleGeo, pMat);
    particle.userData = { streamIndex: i, progress: j / 5, speed: 0.0008 + Math.random() * 0.001 };
    streamGroup.add(particle);
    streamParticles.push(particle);
  }
});

// ========================================
// NETWORK NODES (AI CONNECTIONS)
// ========================================
const nodeGroup = new THREE.Group();
workstationGroup.add(nodeGroup);

const nodes = [];
const connections = [];

function createNode(x, y, z, size = 0.35, color = 0x00d4ff) {
  const geo = new THREE.IcosahedronGeometry(size, 1);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.5,
    roughness: 0.2,
    metalness: 0.8
  });
  const node = new THREE.Mesh(geo, mat);
  node.position.set(x, y, z);
  node.userData = { baseY: y, phase: Math.random() * Math.PI * 2, pulseSpeed: 0.002 + Math.random() * 0.003 };
  nodeGroup.add(node);
  nodes.push(node);
  return node;
}

// Create network nodes around laptop
createNode(-10, 8, 5, 0.4, 0x00d4ff);
createNode(12, 10, 2, 0.35, 0x22d3ee);
createNode(-8, 12, -2, 0.3, 0xa855f7);
createNode(15, 5, -5, 0.35, 0x06b6d4);
createNode(-12, 3, 8, 0.3, 0x22d3ee);
createNode(8, 14, 5, 0.25, 0xa855f7);

// Connections between nodes
function connectNodes(a, b, color = 0x00d4ff) {
  const points = [
    a.position.clone(),
    new THREE.Vector3(
      (a.position.x + b.position.x) / 2 + (Math.random() - 0.5) * 2,
      (a.position.y + b.position.y) / 2 + 2,
      (a.position.z + b.position.z) / 2
    ),
    b.position.clone()
  ];
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, 20, 0.04, 8, false);
  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.25,
    depthWrite: false
  });
  const line = new THREE.Mesh(geo, mat);
  line.userData = { curve, progress: 0, speed: 0.0005 + Math.random() * 0.0008 };
  nodeGroup.add(line);
  connections.push(line);
}

connectNodes(nodes[0], nodes[1], 0x00d4ff);
connectNodes(nodes[1], nodes[2], 0x22d3ee);
connectNodes(nodes[2], nodes[3], 0xa855f7);
connectNodes(nodes[3], nodes[4], 0x06b6d4);
connectNodes(nodes[4], nodes[5], 0x22d3ee);
connectNodes(nodes[5], nodes[0], 0xa855f7);
connectNodes(nodes[0], nodes[3], 0x00d4ff);
connectNodes(nodes[1], nodes[4], 0x22d3ee);

// Connection flow particles
const connParticles = [];
connections.forEach((conn, i) => {
  for (let j = 0; j < 3; j++) {
    const pMat = new THREE.MeshBasicMaterial({
      color: [0x00d4ff, 0x22d3ee, 0xa855f7][i % 3],
      transparent: true,
      opacity: 0.9
    });
    const particle = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), pMat);
    particle.userData = { connIndex: i, progress: j / 3, speed: conn.userData.speed };
    nodeGroup.add(particle);
    connParticles.push(particle);
  }
});

// ========================================
// FLOATING CODE SNIPPETS
// ========================================
const snippetGroup = new THREE.Group();
workstationGroup.add(snippetGroup);

const snippets = [
  'function()', 'import React', 'model.invoke()',
  'git commit', 'async/await', 'const data =',
  'fetch()', 'useEffect()', 'try/catch',
  'interface {}', 'type Props =', 'export default'
];

snippets.forEach((text, i) => {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(13, 17, 23, 0.8)';
  ctx.fillRect(0, 0, 256, 64);
  ctx.font = 'bold 28px "JetBrains Mono", monospace';
  ctx.fillStyle = '#00d4ff';
  ctx.textAlign = 'center';
  ctx.fillText(text, 128, 40);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const geo = new THREE.PlaneGeometry(4, 1);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(
    (Math.random() - 0.5) * 20,
    4 + Math.random() * 8,
    (Math.random() - 0.5) * 10 - 5
  );
  mesh.rotation.y = (Math.random() - 0.5) * 0.5;
  mesh.userData = {
    floatSpeed: 0.0005 + Math.random() * 0.001,
    floatOffset: Math.random() * Math.PI * 2,
    rotateSpeed: (Math.random() - 0.5) * 0.0003
  };
  snippetGroup.add(mesh);
});

// ========================================
// TERMINAL PANELS (floating near laptop)
// ========================================
const terminalGroup = new THREE.Group();
workstationGroup.add(terminalGroup);

const terminals = [
  { text: 'npm run dev', x: -14, y: 3, z: 5 },
  { text: 'git commit -m "feat"', x: -14, y: 1.5, z: 5 },
  { text: 'python app.py', x: -14, y: 0, z: 5 },
  { text: 'docker build .', x: -14, y: -1.5, z: 5 }
];

terminals.forEach((term, i) => {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 48;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(13, 17, 23, 0.9)';
  ctx.fillRect(0, 0, 320, 48);
  ctx.strokeStyle = '#00d4ff';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, 320, 48);
  ctx.font = '16px "JetBrains Mono", monospace';
  ctx.fillStyle = '#22d3ee';
  ctx.fillText('> ' + term.text, 12, 30);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const geo = new THREE.PlaneGeometry(5, 0.75);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(term.x, term.y, term.z);
  mesh.rotation.y = -0.3;
  mesh.userData = { floatSpeed: 0.0003, floatOffset: i * 0.5 };
  terminalGroup.add(mesh);
});

// ========================================
// MOUSE TRAIL EFFECT
// ========================================
const trailGroup = new THREE.Group();
workstationGroup.add(trailGroup);

const trailPoints = [];
for (let i = 0; i < 20; i++) {
  const geo = new THREE.SphereGeometry(0.15 - i * 0.006, 8, 8);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.6 - i * 0.025,
    depthWrite: false
  });
  const point = new THREE.Mesh(geo, mat);
  point.visible = false;
  trailGroup.add(point);
  trailPoints.push(point);
}

let mousePos = new THREE.Vector2(0, 0);
document.addEventListener('mousemove', (e) => {
  mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
  mousePos.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

// ========================================
// POSITION WORKSTATION (RIGHT SIDE)
// ========================================
workstationGroup.position.set(8, -2, -5);
workstationGroup.rotation.y = -0.15;

// ========================================
// ANIMATION LOOP
// ========================================
let time = 0;
window.craft3d.onFrame((dt) => {
  time += dt;

  // Subtle laptop float
  workstationGroup.position.y = -2 + Math.sin(time * 0.3) * 0.15;
  workstationGroup.rotation.y = -0.15 + Math.sin(time * 0.15) * 0.02;

  // Screen content subtle glow pulse
  const screenContent = workstationGroup.getObjectByName('ScreenContent');
  if (screenContent) {
    screenContent.material.opacity = 0.95 + Math.sin(time * 2) * 0.03;
  }

  // Animate light streams
  streams.forEach((stream, i) => {
    stream.progress += 0.0015 * (1 + i * 0.1);
    if (stream.progress > 1) stream.progress -= 1;
    // Tube geometry doesn't easily animate, so we rely on particles
  });

  // Stream particles
  streamParticles.forEach(p => {
    const stream = streams[p.userData.streamIndex];
    p.userData.progress += p.userData.speed * 60 * dt;
    if (p.userData.progress > 1) p.userData.progress -= 1;
    const pos = stream.curve.getPointAt(p.userData.progress);
    p.position.copy(pos);
    p.material.opacity = 0.8 * (1 - Math.abs(p.userData.progress - 0.5) * 2);
  });

  // Network nodes pulse
  nodes.forEach(node => {
    node.userData.phase += node.userData.pulseSpeed * 60 * dt;
    node.position.y = node.userData.baseY + Math.sin(node.userData.phase) * 0.15;
    node.scale.setScalar(1 + Math.sin(node.userData.phase * 2) * 0.05);
    node.material.emissiveIntensity = 0.5 + Math.sin(node.userData.phase * 3) * 0.2;
  });

  // Connection particles
  connParticles.forEach(p => {
    const conn = connections[p.userData.connIndex];
    p.userData.progress += p.userData.speed * 60 * dt;
    if (p.userData.progress > 1) p.userData.progress -= 1;
    const pos = conn.userData.curve.getPointAt(p.userData.progress);
    p.position.copy(pos);
    p.material.opacity = 0.9 * (1 - Math.abs(p.userData.progress - 0.5) * 1.5);
  });

  // Floating snippets
  snippetGroup.children.forEach(snippet => {
    snippet.userData.floatOffset += snippet.userData.floatSpeed * 60 * dt;
    snippet.position.y += Math.sin(snippet.userData.floatOffset) * 0.02;
    snippet.rotation.y += snippet.userData.rotateSpeed * 60 * dt;
  });

  // Terminal panels float
  terminalGroup.children.forEach(term => {
    term.userData.floatOffset += term.userData.floatSpeed * 60 * dt;
    term.position.y += Math.sin(term.userData.floatOffset) * 0.01;
  });

  // Mouse trail follows cursor (projected to 3D)
  const rayOrigin = new THREE.Vector3();
  const rayDir = new THREE.Vector3();
  rayOrigin.setFromMatrixPosition(camera.matrixWorld);
  rayDir.set(mousePos.x, mousePos.y, 0.5).unproject(camera).sub(rayOrigin).normalize();

  // Intersect with a plane at laptop height
  const planeY = workstationGroup.position.y + 1;
  const t = (planeY - rayOrigin.y) / rayDir.y;
  if (t > 0) {
    const intersect = rayOrigin.clone().add(rayDir.multiplyScalar(t));
    // Update trail
    trailPoints.forEach((point, i) => {
      point.visible = true;
      const delay = i * 0.05;
      point.position.lerp(intersect, 0.15 - delay);
      point.material.opacity = (0.6 - i * 0.025) * (1 - i / 20);
    });
  }

  // Camera subtle parallax
  camera.position.x += (mousePos.x * 1.5 - camera.position.x) * 0.02;
  camera.position.y += (-mousePos.y * 1.5 - camera.position.y) * 0.02;
  camera.lookAt(workstationGroup.position);
});

// Handle resize
window.addEventListener('resize', () => {
  // Renderer resize handled by main script
});

console.log('✅ Developer workstation 3D scene loaded');
