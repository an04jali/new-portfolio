// ========================================
// ANIME LAPTOP 3D SCENE & CODE FLOW
// ========================================

(function() {
  'use strict';

  // Initialize when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  async function init() {
    // Create CSS-based visual elements immediately
    createCSSVisuals();
    
    // Initialize mouse trail
    initMouseTrail();
    
    // Initialize code particles
    initCodeParticles();
    
    // Try to enhance with 3D scene
    try {
      await init3DScene();
    } catch (e) {
      console.log('3D scene enhancement skipped:', e.message);
    }
  }

  // ----------------------------------------
  // CSS-BASED VISUAL ELEMENTS (Fallback + Enhancement)
  // ----------------------------------------
  function createCSSVisuals() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    // Create container for all visual effects
    const visualContainer = document.createElement('div');
    visualContainer.className = 'hero-visuals';
    visualContainer.style.cssText = `
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 1;
      overflow: hidden;
    `;

    // Laptop glow
    const laptopGlow = document.createElement('div');
    laptopGlow.className = 'hero-laptop-glow';
    visualContainer.appendChild(laptopGlow);

    // Screen code lines
    const codeOverlay = document.createElement('div');
    codeOverlay.className = 'screen-code-overlay';
    codeOverlay.setAttribute('aria-hidden', 'true');
    const codeLines = [
      'const agent = new Agent({',
      '  model: "gpt-4",',
      '  tools: [search, code],',
      '  memory: vectorStore',
      '});',
      'await agent.run(task);',
      'console.log("✓ Done");'
    ];
    codeLines.forEach(line => {
      const span = document.createElement('span');
      span.className = 'screen-code-line';
      span.textContent = line;
      codeOverlay.appendChild(span);
    });
    visualContainer.appendChild(codeOverlay);

    // Data streams
    for (let i = 0; i < 5; i++) {
      const stream = document.createElement('div');
      stream.className = 'data-stream';
      visualContainer.appendChild(stream);
    }

    // Neural nodes
    for (let i = 0; i < 5; i++) {
      const node = document.createElement('div');
      node.className = 'neural-node';
      visualContainer.appendChild(node);
    }

    // Neural connections (SVG lines)
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.style.cssText = 'position:absolute; inset:0; width:100%; height:100%; pointer-events:none;';
    svg.setAttribute('aria-hidden', 'true');
    
    const connections = [
      { x1: '43%', y1: '43%', x2: '50%', y2: '50%' },
      { x1: '57%', y1: '38%', x2: '50%', y2: '50%' },
      { x1: '50%', y1: '50%', x2: '65%', y2: '43%' },
      { x1: '50%', y1: '50%', x2: '35%', y2: '53%' },
    ];
    
    connections.forEach((conn, i) => {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', conn.x1);
      line.setAttribute('y1', conn.y1);
      line.setAttribute('x2', conn.x2);
      line.setAttribute('y2', conn.y2);
      line.setAttribute('stroke', 'url(#neuralGrad)');
      line.setAttribute('stroke-width', '1.5');
      line.setAttribute('stroke-linecap', 'round');
      line.style.cssText = 'opacity:0.3; filter:drop-shadow(0 0 4px #00d4ff);';
      line.classList.add('neural-connection');
      line.style.animationDelay = `${i * 0.7}s`;
      svg.appendChild(line);
    });

    // Add gradient definition
    const defs = document.createElementNS(svgNS, 'defs');
    const grad = document.createElementNS(svgNS, 'linearGradient');
    grad.setAttribute('id', 'neuralGrad');
    grad.setAttribute('x1', '0%');
    grad.setAttribute('y1', '0%');
    grad.setAttribute('x2', '100%');
    grad.setAttribute('y2', '0%');
    const stop1 = document.createElementNS(svgNS, 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#00d4ff');
    stop1.setAttribute('stop-opacity', '0');
    const stop2 = document.createElementNS(svgNS, 'stop');
    stop2.setAttribute('offset', '50%');
    stop2.setAttribute('stop-color', '#22d3ee');
    stop2.setAttribute('stop-opacity', '0.6');
    const stop3 = document.createElementNS(svgNS, 'stop');
    stop3.setAttribute('offset', '100%');
    stop3.setAttribute('stop-color', '#a855f7');
    stop3.setAttribute('stop-opacity', '0');
    grad.appendChild(stop1);
    grad.appendChild(stop2);
    grad.appendChild(stop3);
    defs.appendChild(grad);
    svg.appendChild(defs);
    visualContainer.appendChild(svg);

    // Floating terminals
    const terminals = [
      '$ npm run dev',
      '$ git commit -m "feat: add AI agent"',
      '$ python app.py --train'
    ];
    terminals.forEach(cmd => {
      const term = document.createElement('div');
      term.className = 'floating-terminal';
      term.textContent = cmd;
      term.setAttribute('aria-hidden', 'true');
      visualContainer.appendChild(term);
    });

    // Keyboard glow
    const kbGlow = document.createElement('div');
    kbGlow.className = 'keyboard-glow';
    visualContainer.appendChild(kbGlow);

    hero.appendChild(visualContainer);
  }

  // ----------------------------------------
  // MOUSE CURSOR TRAIL
  // ----------------------------------------
  function initMouseTrail() {
    const trails = [];
    const maxTrails = 15;
    let lastTrailTime = 0;

    document.addEventListener('mousemove', (e) => {
      const now = performance.now();
      if (now - lastTrailTime < 30) return; // Throttle
      lastTrailTime = now;

      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = (e.clientX - 4) + 'px';
      trail.style.top = (e.clientY - 4) + 'px';
      document.body.appendChild(trail);

      trails.push(trail);
      if (trails.length > maxTrails) {
        const old = trails.shift();
        old.remove();
      }

      setTimeout(() => trail.remove(), 400);
    });
  }

  // ----------------------------------------
  // FLOATING CODE PARTICLES
  // ----------------------------------------
  function initCodeParticles() {
    const container = document.createElement('div');
    container.className = 'code-particles';
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);

    const codeSnippets = [
      'function()', 'import React', 'model.invoke()', 'git commit',
      'const agent =', 'await fetch()', 'async/await', 'try/catch',
      'useState()', 'useEffect()', 'createContext', 'memo()',
      'interface {}', 'type Props', 'export default', 'className',
      'onClick={()=>}', 'setLoading()', 'dispatch()', 'reducer()',
      'vectorStore', 'embedding()', 'similarity()', 'retrieve()',
      'langChain', 'langGraph', 'tool.call()', 'agent.run()',
      'FAISS.index', 'pinecone.upsert', 'groq.chat()', 'gemini.pro()',
      'docker build', 'kubectl apply', 'aws deploy', 'vercel --prod',
      'SELECT * FROM', 'INSERT INTO', 'CREATE INDEX', 'JOIN ON',
      'interface{}', 'struct{}', 'func main()', 'go run',
      'public static', 'private void', 'System.out', 'new Thread',
      '#include <', 'std::vector', 'auto ptr =', 'co_await'
    ];

    const particleCount = 30;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      createParticle();
    }

    function createParticle() {
      const particle = document.createElement('span');
      particle.className = 'code-particle';
      particle.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      
      // Random horizontal position
      particle.style.left = Math.random() * 100 + 'vw';
      // Random drift
      particle.style.setProperty('--drift', (Math.random() - 0.5) * 200 + 'px');
      // Random animation duration
      particle.style.animationDuration = (20 + Math.random() * 15) + 's';
      // Random delay
      particle.style.animationDelay = Math.random() * 5 + 's';
      
      container.appendChild(particle);
      particles.push(particle);

      // Recycle particle
      particle.addEventListener('animationiteration', () => {
        particle.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.setProperty('--drift', (Math.random() - 0.5) * 200 + 'px');
      });

      // Cleanup old particles
      if (particles.length > particleCount) {
        const old = particles.shift();
        old.remove();
      }
    }
  }

  // ----------------------------------------
  // 3D SCENE ENHANCEMENT (using craft3d hook)
  // ----------------------------------------
  async function init3DScene() {
    // Wait for craft3d to be ready
    if (!window.craft3d) {
      throw new Error('craft3d not available');
    }

    const { THREE, scene, renderer, camera } = await window.craft3d.ready();
    
    // Create laptop group
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(3, -1, -2);
    laptopGroup.rotation.y = -0.3;
    scene.add(laptopGroup);

    // Laptop base (keyboard area)
    const baseGeo = new THREE.BoxGeometry(2.2, 0.08, 1.5);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0a0f1a,
      metalness: 0.8,
      roughness: 0.2,
      envMapIntensity: 1.5
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.04;
    laptopGroup.add(base);

    // Keyboard keys glow
    const keysGeo = new THREE.PlaneGeometry(2, 1.3);
    const keysMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.05,
      side: THREE.DoubleSide
    });
    const keys = new THREE.Mesh(keysGeo, keysMat);
    keys.position.set(0, 0.02, 0);
    keys.rotation.x = -Math.PI / 2;
    laptopGroup.add(keys);

    // Animate keyboard glow
    let keyPhase = 0;
    window.craft3d.onFrame((dt) => {
      keyPhase += dt * 0.5;
      keysMat.opacity = 0.03 + Math.sin(keyPhase) * 0.02;
    });

    // Laptop screen
    const screenGeo = new THREE.BoxGeometry(2, 1.3, 0.06);
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x051020,
      metalness: 0.9,
      roughness: 0.1,
      envMapIntensity: 1
    });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 0.69, -0.72);
    screen.rotation.x = -0.2;
    laptopGroup.add(screen);

    // Screen display (emissive)
    const displayGeo = new THREE.PlaneGeometry(1.85, 1.15);
    const displayMat = new THREE.MeshBasicMaterial({
      color: 0x001a2e,
      transparent: true,
      opacity: 0.95,
      side: THREE.FrontSide
    });
    const display = new THREE.Mesh(displayGeo, displayMat);
    display.position.set(0, 0.69, -0.685);
    display.rotation.x = -0.2;
    laptopGroup.add(display);

    // Screen glow
    const glowGeo = new THREE.PlaneGeometry(2.1, 1.4);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.set(0, 0.69, -0.67);
    glow.rotation.x = -0.2;
    laptopGroup.add(glow);

    // Animate screen glow
    let glowPhase = 0;
    window.craft3d.onFrame((dt) => {
      glowPhase += dt * 0.7;
      glowMat.opacity = 0.06 + Math.sin(glowPhase) * 0.03;
    });

    // Mouse
    const mouseGeo = new THREE.CapsuleGeometry(0.35, 0.5, 8, 16);
    const mouseMat = new THREE.MeshStandardMaterial({
      color: 0x1a1f2e,
      metalness: 0.6,
      roughness: 0.3,
      envMapIntensity: 1
    });
    const mouse = new THREE.Mesh(mouseGeo, mouseMat);
    mouse.position.set(2.8, -0.02, 0);
    mouse.rotation.x = Math.PI / 2;
    laptopGroup.add(mouse);

    // Mouse light trail (particles)
    const trailParticles = [];
    const trailCount = 20;
    const trailGeo = new THREE.SphereGeometry(0.02, 8, 8);
    
    for (let i = 0; i < trailCount; i++) {
      const trailMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.55, 1, 0.6),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const particle = new THREE.Mesh(trailGeo, trailMat);
      particle.userData = { life: 0, maxLife: 0 };
      scene.add(particle);
      trailParticles.push(particle);
    }

    let trailIndex = 0;
    let lastMousePos = new THREE.Vector2();

    // Track mouse for trail
    document.addEventListener('mousemove', (e) => {
      lastMousePos.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    });

    // Raycast to get 3D mouse position near laptop
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.02);

    window.craft3d.onFrame((dt) => {
      // Animate trail particles
      trailParticles.forEach(p => {
        if (p.userData.life > 0) {
          p.userData.life -= dt;
          const t = 1 - p.userData.life / p.userData.maxLife;
          p.material.opacity = (1 - t) * 0.8;
          p.scale.setScalar(1 - t * 0.5);
        }
      });

      // Spawn new trail particle near mouse
      if (Math.random() < 0.3) {
        raycaster.setFromCamera(lastMousePos, camera);
        const intersect = new THREE.Vector3();
        if (raycaster.ray.intersectPlane(plane, intersect)) {
          // Check if near laptop area
          const dist = intersect.distanceTo(laptopGroup.position);
          if (dist < 4) {
            const p = trailParticles[trailIndex];
            p.position.copy(intersect);
            p.position.y += 0.05;
            p.userData.life = 0.8;
            p.userData.maxLife = 0.8;
            p.material.opacity = 0.8;
            p.scale.setScalar(1);
            trailIndex = (trailIndex + 1) % trailCount;
          }
        }
      }

      // Subtle laptop float
      const time = performance.now() * 0.001;
      laptopGroup.position.y = -1 + Math.sin(time * 0.5) * 0.03;
      laptopGroup.rotation.z = Math.sin(time * 0.3) * 0.01;
    });

    // Data flow particles from screen
    const flowParticles = [];
    const flowCount = 50;
    const flowGeo = new THREE.SphereGeometry(0.015, 6, 6);
    
    for (let i = 0; i < flowCount; i++) {
      const hue = 0.5 + Math.random() * 0.1; // cyan to blue
      const flowMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(hue, 1, 0.6),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const particle = new THREE.Mesh(flowGeo, flowMat);
      particle.userData = { 
        progress: Math.random(),
        speed: 0.3 + Math.random() * 0.5,
        offset: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.3,
          0
        )
      };
      scene.add(particle);
      flowParticles.push(particle);
    }

    window.craft3d.onFrame((dt) => {
      flowParticles.forEach(p => {
        p.userData.progress += dt * p.userData.speed;
        if (p.userData.progress > 1) p.userData.progress = 0;

        const t = p.userData.progress;
        // Flow from screen outward in curves
        const start = new THREE.Vector3(0, 0.69, -0.68);
        const end = new THREE.Vector3(
          (Math.sin(t * Math.PI * 2) * 3) + p.userData.offset.x,
          (Math.cos(t * Math.PI) * 2) + 0.5 + p.userData.offset.y,
          -0.68 - t * 4 + p.userData.offset.z
        );
        
        p.position.lerpVectors(start, end, t);
        
        // Opacity pulse
        p.material.opacity = Math.sin(t * Math.PI) * 0.6;
        p.scale.setScalar(0.5 + Math.sin(t * Math.PI) * 0.5);
      });
    });

    // Neural network nodes
    const nodeCount = 12;
    const nodes = [];
    const nodeGeo = new THREE.SphereGeometry(0.04, 12, 12);
    
    for (let i = 0; i < nodeCount; i++) {
      const hue = 0.52 + (i / nodeCount) * 0.15;
      const nodeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(hue, 1, 0.55),
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(
        (Math.random() - 0.5) * 6 + 3,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3 - 2
      );
      node.userData = {
        basePos: node.position.clone(),
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 0.5
      };
      scene.add(node);
      nodes.push(node);
    }

    // Connections between nodes
    const connectionGeo = new THREE.BufferGeometry();
    const connectionPositions = [];
    const connectionIndices = [];
    
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (Math.random() < 0.3) {
          const idx = connectionPositions.length / 3;
          connectionPositions.push(0, 0, 0, 0, 0, 0);
          connectionIndices.push(idx, idx + 1);
        }
      }
    }
    
    connectionGeo.setAttribute('position', new THREE.Float32BufferAttribute(connectionPositions, 3));
    connectionGeo.setIndex(connectionIndices);
    
    const connectionMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const connections = new THREE.LineSegments(connectionGeo, connectionMat);
    scene.add(connections);

    window.craft3d.onFrame((dt) => {
      const time = performance.now() * 0.001;
      const positions = connectionGeo.attributes.position.array;
      let idx = 0;
      
      nodes.forEach((node, i) => {
        // Float animation
        node.userData.phase += dt * node.userData.speed;
        node.position.x = node.userData.basePos.x + Math.sin(node.userData.phase) * 0.15;
        node.position.y = node.userData.basePos.y + Math.cos(node.userData.phase * 0.7) * 0.1;
        node.position.z = node.userData.basePos.z + Math.sin(node.userData.phase * 0.5) * 0.1;
        
        // Pulse
        const pulse = 0.8 + Math.sin(node.userData.phase * 2) * 0.2;
        node.scale.setScalar(pulse);
        node.material.opacity = 0.5 + Math.sin(node.userData.phase * 3) * 0.2;
      });

      // Update connections
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const dist = nodes[i].position.distanceTo(nodes[j].position);
          if (dist < 2.5) {
            positions[idx * 3] = nodes[i].position.x;
            positions[idx * 3 + 1] = nodes[i].position.y;
            positions[idx * 3 + 2] = nodes[i].position.z;
            positions[idx * 3 + 3] = nodes[j].position.x;
            positions[idx * 3 + 4] = nodes[j].position.y;
            positions[idx * 3 + 5] = nodes[j].position.z;
            
            // Animate connection opacity
            connectionMat.opacity = 0.1 + Math.sin(time * 2 + i + j) * 0.05;
            idx++;
          }
        }
      }
      connectionGeo.attributes.position.needsUpdate = true;
    });

    // Floating code snippets in 3D
    const codeTexts = [
      'function()', 'import React', 'model.invoke()', 'git commit',
      'async/await', 'const agent', 'vectorStore', 'langGraph'
    ];
    
    const textSprites = [];
    const loader = new THREE.TextureLoader();
    
    // Create canvas texture for text
    function createTextTexture(text) {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(0, 212, 255, 0)';
      ctx.fillRect(0, 0, 256, 64);
      ctx.font = 'bold 28px "JetBrains Mono", monospace';
      ctx.fillStyle = '#00d4ff';
      ctx.shadowColor = '#00d4ff';
      ctx.shadowBlur = 10;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 128, 32);
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    for (let i = 0; i < 8; i++) {
      const texture = createTextTexture(codeTexts[i % codeTexts.length]);
      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(1.2, 0.3, 1);
      sprite.position.set(
        (Math.random() - 0.5) * 5 + 3,
        (Math.random() - 0.5) * 2 + 0.5,
        (Math.random() - 0.5) * 3 - 1
      );
      sprite.userData = {
        basePos: sprite.position.clone(),
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.4,
        rotationSpeed: (Math.random() - 0.5) * 0.5
      };
      scene.add(sprite);
      textSprites.push(sprite);
    }

    window.craft3d.onFrame((dt) => {
      textSprites.forEach((sprite, i) => {
        sprite.userData.phase += dt * sprite.userData.speed;
        sprite.position.x = sprite.userData.basePos.x + Math.sin(sprite.userData.phase) * 0.3;
        sprite.position.y = sprite.userData.basePos.y + Math.cos(sprite.userData.phase * 0.8) * 0.2;
        sprite.position.z = sprite.userData.basePos.z + Math.sin(sprite.userData.phase * 0.6) * 0.3;
        sprite.material.opacity = 0.4 + Math.sin(sprite.userData.phase * 2) * 0.2;
        sprite.material.rotation += dt * sprite.userData.rotationSpeed;
      });
    });

    console.log('✨ Anime laptop 3D scene initialized');
  }
})();
