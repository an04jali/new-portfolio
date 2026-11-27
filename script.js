import * as THREE from 'three';

// ========================================
// GLOBAL STATE & CONFIG
// ========================================
const state = {
  cursor: { x: 0, y: 0, targetX: 0, targetY: 0 },
  scrollY: 0,
  isMobile: window.innerWidth <= 768,
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  three: { scene: null, camera: null, renderer: null, particles: null, shapes: [], animationId: null },
  skills: { nodes: [], connections: [], hoveredNode: null, canvas: null, ctx: null, animationId: null },
  github: { repos: [] }
};

// ========================================
// UTILITY FUNCTIONS
// ========================================
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const random = (min, max) => Math.random() * (max - min) + min;

function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// ========================================
// CUSTOM CURSOR
// ========================================
function initCursor() {
  if (state.isMobile || state.prefersReducedMotion) return;

  const cursor = $('#cursor');
  const dot = $('.cursor-dot', cursor);
  const ring = $('.cursor-ring', cursor);

  document.addEventListener('mousemove', (e) => {
    state.cursor.targetX = e.clientX;
    state.cursor.targetY = e.clientY;
  });

  document.addEventListener('mousedown', () => cursor.classList.add('click'));
  document.addEventListener('mouseup', () => cursor.classList.remove('click'));

  // Hover detection for interactive elements
  const interactiveElements = 'a, button, .card-interactive, .project-card, .contact-item, .social-link, .nav-link, .btn, input, textarea';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveElements)) cursor.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveElements)) cursor.classList.remove('hover');
  });

  function animateCursor() {
    state.cursor.x = lerp(state.cursor.x, state.cursor.targetX, 0.2);
    state.cursor.y = lerp(state.cursor.y, state.cursor.targetY, 0.2);
    cursor.style.transform = `translate(${state.cursor.x}px, ${state.cursor.y}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

// ========================================
// THREE.JS HERO SCENE
// ========================================
function initHeroThree() {
  if (state.prefersReducedMotion) return;

  const canvas = $('#hero-canvas');
  if (!canvas) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // Scene
  const scene = new THREE.Scene();

  // Camera
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
  camera.position.set(0, 0, 50);

  // Particle System
  // Removed generic particle system for focused technical visualization
  // The new scene will be managed by enhance.js for realism

  const color1 = new THREE.Color(0x00d4ff);
  const color2 = new THREE.Color(0xa855f7);
  const color3 = new THREE.Color(0x22d3ee);

  for (let i = 0; i < particleCount; i++) {
    const radius = random(15, 50);
    const theta = random(0, Math.PI * 2);
    const phi = Math.acos(random(-1, 1));

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    const colorMix = random(0, 1);
    let color;
    if (colorMix < 0.33) color = color1;
    else if (colorMix < 0.66) color = color2;
    else color = color3;

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    sizes[i] = random(0.5, 2.5);

    velocities[i * 3] = random(-0.005, 0.005);
    velocities[i * 3 + 1] = random(-0.005, 0.005);
    velocities[i * 3 + 2] = random(-0.005, 0.005);
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const particleMaterial = new THREE.PointsMaterial({
    size: 1,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  // Floating Geometric Shapes
  const shapeGeometries = [
    new THREE.OctahedronGeometry(3, 0),
    new THREE.IcosahedronGeometry(2.5, 0),
    new THREE.TetrahedronGeometry(3, 0),
    new THREE.DodecahedronGeometry(2.5, 0)
  ];

  const shapeMaterials = [
    new THREE.MeshPhysicalMaterial({
      color: 0x00d4ff,
      metalness: 0.3,
      roughness: 0.2,
      transmission: 0.3,
      thickness: 0.5,
      transparent: true,
      opacity: 0.4
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      metalness: 0.3,
      roughness: 0.2,
      transmission: 0.3,
      thickness: 0.5,
      transparent: true,
      opacity: 0.4
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      metalness: 0.3,
      roughness: 0.2,
      transmission: 0.3,
      thickness: 0.5,
      transparent: true,
      opacity: 0.4
    })
  ];

  const shapes = [];
  for (let i = 0; i < 8; i++) {
    const geometry = shapeGeometries[Math.floor(random(0, shapeGeometries.length))];
    const material = shapeMaterials[Math.floor(random(0, shapeMaterials.length))].clone();
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(
      random(-25, 25),
      random(-15, 15),
      random(-20, 20)
    );

    mesh.rotation.set(
      random(0, Math.PI * 2),
      random(0, Math.PI * 2),
      random(0, Math.PI * 2)
    );

    mesh.userData = {
      rotationSpeed: {
        x: random(-0.002, 0.002),
        y: random(-0.003, 0.003),
        z: random(-0.001, 0.001)
      },
      floatOffset: random(0, Math.PI * 2),
      floatSpeed: random(0.0005, 0.0015),
      floatAmplitude: random(0.5, 2),
      initialY: mesh.position.y
    };

    shapes.push(mesh);
    scene.add(mesh);
  }

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x00d4ff, 2, 100);
  pointLight1.position.set(20, 20, 20);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xa855f7, 2, 100);
  pointLight2.position.set(-20, -10, 20);
  scene.add(pointLight2);

  const pointLight3 = new THREE.PointLight(0x22d3ee, 1.5, 100);
  pointLight3.position.set(0, 30, -20);
  scene.add(pointLight3);

  // Mouse interaction
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / width) * 2 - 1;
    mouseY = -(e.clientY / height) * 2 + 1;
  });

  // Animation loop
  function animate() {
    state.three.animationId = requestAnimationFrame(animate);

    const time = performance.now() * 0.001;

    // Particles
    const posAttr = particles.geometry.attributes.position;
    const velAttr = velocities;
    for (let i = 0; i < particleCount; i++) {
      posAttr.array[i * 3] += velAttr[i * 3];
      posAttr.array[i * 3 + 1] += velAttr[i * 3 + 1];
      posAttr.array[i * 3 + 2] += velAttr[i * 3 + 2];

      // Boundary check
      const dist = Math.sqrt(
        posAttr.array[i * 3] ** 2 +
        posAttr.array[i * 3 + 1] ** 2 +
        posAttr.array[i * 3 + 2] ** 2
      );
      if (dist > 60) {
        posAttr.array[i * 3] *= 0.95;
        posAttr.array[i * 3 + 1] *= 0.95;
        posAttr.array[i * 3 + 2] *= 0.95;
      }
    }
    posAttr.needsUpdate = true;
    particles.rotation.y += 0.00005;
    particles.rotation.x += 0.00002;

    // Shapes
    shapes.forEach((shape, i) => {
      shape.rotation.x += shape.userData.rotationSpeed.x;
      shape.rotation.y += shape.userData.rotationSpeed.y;
      shape.rotation.z += shape.userData.rotationSpeed.z;

      shape.position.y = shape.userData.initialY +
        Math.sin(time * shape.userData.floatSpeed + shape.userData.floatOffset) *
        shape.userData.floatAmplitude;

      // Subtle mouse follow
      shape.position.x += (mouseX * 5 - shape.position.x) * 0.001;
      shape.position.y += (mouseY * 3 - shape.position.y) * 0.001;
    });

    // Camera subtle movement
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
    camera.position.y += (mouseY * 2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  state.three = { scene, camera, renderer, particles, shapes, animationId: state.three.animationId };
}

// ========================================
// SKILLS CONSTELLATION
// ========================================
const skillCategories = [
  { name: 'Programming', color: '#00d4ff', skills: ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { name: 'Frontend', color: '#a855f7', skills: ['HTML', 'CSS', 'Tailwind CSS', 'React.js', 'Vite'] },
  { name: 'Backend', color: '#22d3ee', skills: ['Node.js', 'Express.js', 'Flask', 'FastAPI'] },
  { name: 'Databases', color: '#f59e0b', skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'] },
  { name: 'AI & ML', color: '#ec4899', skills: ['LLM APIs', 'RAG', 'LangChain', 'LangGraph', 'Gemini', 'Groq', 'FAISS', 'Pinecone'] },
  { name: 'Cloud & DevOps', color: '#14b8a6', skills: ['AWS', 'Docker', 'Kubernetes', 'Git', 'GitHub Actions', 'Render', 'Vercel'] },
  { name: 'Design', color: '#8b5cf6', skills: ['Figma', 'Jupyter Notebook', 'Streamlit'] }
];

function initSkillsConstellation() {
  const canvas = $('#skills-canvas');
  const tooltip = $('#skill-tooltip');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, dpr;

  function resize() {
    dpr = Math.min(window.devicePixelRatio, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    initNodes();
  }

  // Node class
  class Node {
    constructor(x, y, radius, category, skill, index) {
      this.x = x;
      this.y = y;
      this.baseX = x;
      this.baseY = y;
      this.radius = radius;
      this.targetRadius = radius;
      this.category = category;
      this.skill = skill;
      this.index = index;
      this.vx = 0;
      this.vy = 0;
      this.isCategory = !skill;
    }

    update(mouseX, mouseY) {
      // Spring physics for hover effect
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 150;

      if (dist < maxDist) {
        const force = (maxDist - dist) / maxDist * 0.5;
        this.vx -= dx * force * 0.02;
        this.vy -= dy * force * 0.02;
        this.targetRadius = this.radius * 1.5;
      } else {
        this.targetRadius = this.radius;
      }

      // Return to base position
      this.vx += (this.baseX - this.x) * 0.02;
      this.vy += (this.baseY - this.y) * 0.02;

      // Damping
      this.vx *= 0.85;
      this.vy *= 0.85;

      this.x += this.vx;
      this.y += this.vy;
      this.radius = lerp(this.radius, this.targetRadius, 0.1);
    }

    draw(ctx) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

      if (this.isCategory) {
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
        gradient.addColorStop(0, this.category.color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.strokeStyle = this.category.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        ctx.fillStyle = '#fff';
        ctx.font = '600 12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(this.category.name, this.x, this.y - this.radius - 8);
      } else {
        ctx.fillStyle = this.category.color + '40';
        ctx.fill();
        ctx.strokeStyle = this.category.color;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  let nodes = [];
  let connections = [];
  let mouseX = -9999, mouseY = -9999;

  function initNodes() {
    nodes = [];
    connections = [];

    const centerX = width / 2;
    const centerY = height / 2;
    const categoryRadius = Math.min(width, height) * 0.25;

    // Category nodes (outer ring)
    skillCategories.forEach((cat, i) => {
      const angle = (i / skillCategories.length) * Math.PI * 2 - Math.PI / 2;
      const x = centerX + Math.cos(angle) * categoryRadius;
      const y = centerY + Math.sin(angle) * categoryRadius;
      const node = new Node(x, y, 28, cat, null, i);
      node.isCategory = true;
      nodes.push(node);
    });

    // Skill nodes (inner positions)
    let skillIndex = skillCategories.length;
    skillCategories.forEach((cat, catIdx) => {
      const catNode = nodes[catIdx];
      const skillCount = cat.skills.length;
      const skillRadius = Math.min(width, height) * 0.12;

      cat.skills.forEach((skill, sIdx) => {
        const angle = (sIdx / skillCount) * Math.PI * 2;
        const x = catNode.baseX + Math.cos(angle) * skillRadius;
        const y = catNode.baseY + Math.sin(angle) * skillRadius;
        const node = new Node(x, y, 16, cat, skill, skillIndex++);
        nodes.push(node);
        connections.push({ from: catNode, to: node });
      });
    });
  }

  function animate() {
    state.skills.animationId = requestAnimationFrame(animate);

    ctx.clearRect(0, 0, width, height);

    // Draw connections
    ctx.lineWidth = 1;
    connections.forEach(conn => {
      const dx = conn.to.x - conn.from.x;
      const dy = conn.to.y - conn.from.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const opacity = clamp(1 - dist / 200, 0.1, 0.4);

      ctx.beginPath();
      ctx.moveTo(conn.from.x, conn.from.y);
      ctx.lineTo(conn.to.x, conn.to.y);
      ctx.strokeStyle = conn.from.category.color + Math.floor(opacity * 255).toString(16).padStart(2, '0');
      ctx.stroke();
    });

    // Update and draw nodes
    nodes.forEach(node => {
      node.update(mouseX, mouseY);
      node.draw(ctx);
    });
  }

  // Mouse interaction
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    // Tooltip
    let hovered = null;
    for (const node of nodes) {
      if (!node.isCategory) {
        const dx = mouseX - node.x;
        const dy = mouseY - node.y;
        if (dx * dx + dy * dy < node.radius * node.radius * 2) {
          hovered = node;
          break;
        }
      }
    }

    if (hovered) {
      tooltip.textContent = hovered.skill;
      tooltip.style.left = (hovered.x + rect.left + 20) + 'px';
      tooltip.style.top = (hovered.y + rect.top - 10) + 'px';
      tooltip.classList.add('visible');
    } else {
      tooltip.classList.remove('visible');
    }
  });

  canvas.addEventListener('mouseleave', () => {
    mouseX = -9999;
    mouseY = -9999;
    tooltip.classList.remove('visible');
  });

  // Legend
  const legendContainer = $('#skills-legend');
  if (legendContainer) {
    legendContainer.innerHTML = skillCategories.map((cat, i) => `
      <button class="legend-item" data-category="${i}" style="--cat-color: ${cat.color};" aria-label="${cat.name} skills">
        <span class="legend-dot" style="background: ${cat.color};"></span>
        ${cat.name}
      </button>
    `).join('');

    $$('.legend-item', legendContainer).forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.category);
        highlightCategory(idx);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  function highlightCategory(idx) {
    $$('.legend-item', legendContainer).forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });
    // Could add visual highlight on canvas here
  }

  resize();
  animate();

  window.addEventListener('resize', debounce(resize, 100));

  state.skills = { nodes, connections, canvas, ctx, animationId: state.skills.animationId };
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
function initScrollReveal() {
  if (state.prefersReducedMotion) {
    $$('[data-reveal]').forEach(el => el.classList.add('revealed'));
    $$('[data-split]').forEach(splitText);
    return;
  }

  // Split text for word-by-word animation
  function splitText(el) {
    const text = el.textContent.trim();
    const words = text.split(' ');
    el.innerHTML = words.map((word, i) =>
      `<span class="word" style="--d: ${i * 0.05}s">${word}</span>`
    ).join(' ');
  }

  $$('[data-split]').forEach(splitText);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  });

  $$('[data-reveal]').forEach(el => observer.observe(el));
}

// ========================================
// NAVIGATION
// ========================================
function initNavigation() {
  const nav = $('#nav');
  const mobileMenuBtn = $('#mobile-menu-btn');
  const mobileMenu = $('#mobile-menu');
  const navLinks = $$('.nav-link');
  const mobileNavLinks = $$('.mobile-nav-link');

  // Scroll effect
  window.addEventListener('scroll', throttle(() => {
    state.scrollY = window.scrollY;
    nav.classList.toggle('scrolled', state.scrollY > 20);
  }, 16));

  // Mobile menu toggle
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
    mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close mobile menu on link click
  [...navLinks, ...mobileNavLinks].forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Active link on scroll
  const sections = $$('section[id]');
  window.addEventListener('scroll', throttle(() => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, 100));
}

// ========================================
// PROGRESS BAR
// ========================================
function initProgressBar() {
  const progressBar = $('#progress-bar');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / docHeight;
    progressBar.style.transform = `scaleX(${progress})`;
  });
}

// ========================================
// BACK TO TOP
// ========================================
function initBackToTop() {
  const btn = $('#back-to-top');
  window.addEventListener('scroll', throttle(() => {
    btn.classList.toggle('visible', window.scrollY > 300);
    btn.setAttribute('aria-hidden', window.scrollY <= 300);
  }, 100));

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========================================
// CONTACT FORM
// ========================================
function initContactForm() {
  const form = $('#contact-form');
  const submitBtn = $('#submit-btn');
  const btnText = $('.btn-text', submitBtn);
  const btnLoading = $('.btn-loading', submitBtn);
  const successMsg = $('#form-success');
  const errorMsg = $('#form-error');

  if (!form) return;

  // Validation
  const validators = {
    name: (v) => v.trim().length >= 2 || 'Name must be at least 2 characters',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email',
    subject: (v) => v.trim().length >= 5 || 'Subject must be at least 5 characters',
    message: (v) => v.trim().length >= 20 || 'Message must be at least 20 characters'
  };

  function showError(field, message) {
    const input = $(`#${field}`);
    const errorEl = $(`#${field}-error`);
    if (input) input.style.borderColor = '#ef4444';
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
  }

  function clearError(field) {
    const input = $(`#${field}`);
    const errorEl = $(`#${field}-error`);
    if (input) input.style.borderColor = '';
    if (errorEl) errorEl.hidden = true;
  }

  $$('input, textarea', form).forEach(input => {
    input.addEventListener('blur', () => {
      const field = input.name;
      const validator = validators[field];
      if (validator) {
        const result = validator(input.value);
        if (result !== true) showError(field, result);
        else clearError(field);
      }
    });
    input.addEventListener('input', () => clearError(input.name));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all
    let isValid = true;
    Object.keys(validators).forEach(field => {
      const input = $(`#${field}`);
      if (input) {
        const result = validators[field](input.value);
        if (result !== true) {
          showError(field, result);
          isValid = false;
        }
      }
    });

    if (!isValid) return;

    // Submit
    submitBtn.disabled = true;
    btnText.hidden = true;
    btnLoading.hidden = false;
    successMsg.hidden = true;
    errorMsg.hidden = true;

    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      if (typeof Craftable !== 'undefined') {
        await Craftable.submit(form);
      } else {
        // Fallback - simulate success
        await new Promise(r => setTimeout(r, 1000));
      }

      successMsg.hidden = false;
      form.reset();
    } catch (err) {
      errorMsg.textContent = err.message || 'Something went wrong. Please try again.';
      errorMsg.hidden = false;
    } finally {
      submitBtn.disabled = false;
      btnText.hidden = false;
      btnLoading.hidden = true;
    }
  });
}

// ========================================
// GITHUB REPOS
// ========================================
async function initGitHubRepos() {
  const container = $('#github-repos');
  if (!container) return;

  // Featured repos from the user's profile
  const featuredRepos = [
    { name: 'CYBERNOVA-AI', description: 'Full-stack AI-powered SaaS platform with multiple intelligent tools', language: 'JavaScript', stars: 1, url: 'https://github.com/an04jali/CYBERNOVA-AI', demo: 'https://cybernova-ai-tysk.vercel.app/' },
    { name: 'chatbot-genai', description: 'AI-Powered DSA Instructor Chatbot', language: 'Python', stars: 0, url: 'https://github.com/an04jali/chatbot-genai' },
    { name: 'DocAppointment', description: 'Doctor appointment booking system built with React.js', language: 'JavaScript', stars: 1, url: 'https://github.com/an04jali/DocAppointment' },
    { name: 'GenAI-RAG-Agent', description: 'Generative AI RAG Agent implementation', language: 'JavaScript', stars: 1, url: 'https://github.com/an04jali/GenAI-RAG-Agent' },
    { name: 'Pdf-Reader-Gen-AI-Project', description: 'PDF Reader with Generative AI capabilities', language: 'JavaScript', stars: 0, url: 'https://github.com/an04jali/Pdf-Reader-Gen-AI-Project' }
  ];

  container.innerHTML = featuredRepos.map(repo => `
    <article class="card card-interactive p-5 repo-card" data-reveal="fade-up" role="listitem">
      <div class="flex items-start justify-between gap-4 mb-3">
        <div>
          <h3 class="font-display text-fluid-lg font-normal text-text">${repo.name}</h3>
          <p class="text-fluid-sm text-textMuted mt-1">${repo.description}</p>
        </div>
        ${repo.language ? `<span class="tech-tag" style="background: ${getLanguageColor(repo.language)}20; border-color: ${getLanguageColor(repo.language)}; color: ${getLanguageColor(repo.language)};">${repo.language}</span>` : ''}
      </div>
      <div class="flex items-center gap-4 text-fluid-xs text-textMuted mb-4">
        <span class="flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${repo.stars}
        </span>
      </div>
      <div class="flex items-center gap-3 pt-3 border-t border-border">
        <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass group">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
          Code
        </a>
        ${repo.demo ? `
        <a href="${repo.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary group">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Demo
        </a>` : `
        <button class="btn btn-sm btn-disabled" disabled>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Demo
        </button>`}
      </div>
    </article>
  `).join('');
}

function getLanguageColor(lang) {
  const colors = {
    'JavaScript': '#f1e05a',
    'Python': '#3572A5',
    'TypeScript': '#2b7489',
    'CSS': '#563d7c',
    'HTML': '#e34c26'
  };
  return colors[lang] || '#8b9ab8';
}

// ========================================
// RESUME DOWNLOAD
// ========================================
function initResumeDownload() {
  // Create a simple PDF resume blob for download
  const resumeLinks = $$('a[download]');
  resumeLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // If no actual PDF exists, create a simple text-based resume
      if (link.getAttribute('href') === 'assets/resume.pdf') {
        e.preventDefault();
        generateResumePDF();
      }
    });
  });
}

function generateResumePDF() {
  const resumeContent = `
AARTI SINGH
Computer Science Engineer | Full Stack Developer | AI Enthusiast
Email: aarti.singhh1518@gmail.com | GitHub: github.com/an04jali
LinkedIn: linkedin.com/in/aarti-singh-355b7b1a3

EDUCATION
Madan Mohan Malaviya University of Technology
B.Tech - Computer Science and Engineering (2023-2027)
CGPA: 7.62

TECHNICAL SKILLS
Programming: C++, Java, Python, JavaScript, TypeScript, SQL
Frontend: HTML, CSS, Tailwind CSS, React.js, Vite
Backend: Node.js, Express.js, Flask, FastAPI
Databases: MongoDB, MySQL, PostgreSQL, SQLite
AI & ML: LLM APIs, RAG, LangChain, LangGraph, Gemini, Groq, FAISS, Pinecone
Cloud & DevOps: AWS (EC2, S3, Lambda, DynamoDB), Docker, Kubernetes, Git, GitHub Actions, Render, Vercel
Design: Figma, Jupyter Notebook, Streamlit

FEATURED PROJECTS
1. CYBERNOVA AI - Full Stack AI SaaS Platform
   Tech: React.js, Tailwind CSS, Node.js, Express.js, MongoDB, Clerk, Groq API, Vercel, Render
   Features: AI Article Writer, Blog Title Generator, AI Image Generation, Background Removal,
   Object Removal, Resume Reviewer, ATS Resume Scorer, AI Mock Interview, Job Application Assistant

2. J D MATCHER - AI-Powered Resume-Job Matching
   Tech: React.js, Node.js, Express.js, MongoDB, LLM APIs
   Features: Resume upload, Job description analysis, AI-powered matching, Structured feedback

3. FLOWSENTRY - Agentic MCP Compatibility System
   Tech: Python, LangGraph, MCP, Agentic AI, Pytest
   Features: MCP tool schema snapshotting, Breaking change detection, Workflow dependency analysis,
   Agentic impact investigation, Migration suggestions, Regression testing

EXPERIENCE
Business Operations Intern - MNB Research (2024)
- Market research and competitive analysis
- Lead generation and business strategy
- Operations management and process optimization

Freelance Frontend Developer - Prescripto (2024)
- Built responsive doctor appointment booking system with React.js & Tailwind CSS
- Implemented patient-doctor scheduling, availability management, notifications

ACHIEVEMENTS
- CodeChef Rating: 1416 (3★ Coder)
- Codeforces Rating: 823
- National-level Volleyball Participation
- Rajya Puraskar Award in Scouts and Guides
  `.trim();

  const blob = new Blob([resumeContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Aarti_Singh_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ========================================
// PARTICLE BACKGROUND (CSS-based fallback)
// ========================================
function initParticleBackground() {
  // Additional subtle particles using CSS animations
  // Already handled by CSS keyframes and background glows
}

// ========================================
// INITIALIZATION
// ========================================
async function init() {
  // Wait for DOM
  if (document.readyState === 'loading') {
    await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
  }

  // Initialize all modules
  initCursor();
  initHeroThree();
  initSkillsConstellation();
  initScrollReveal();
  initNavigation();
  initProgressBar();
  initBackToTop();
  initContactForm();
  initGitHubRepos();
  initResumeDownload();
  initParticleBackground();

  // Hide loading screen if exists
  const loader = $('.loading-screen');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 500);
  }

  // Announce ready
  console.log('🚀 Aarti Singh Portfolio initialized');
}

// Start
init();

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (state.three.animationId) cancelAnimationFrame(state.three.animationId);
  if (state.skills.animationId) cancelAnimationFrame(state.skills.animationId);
  if (state.three.renderer) state.three.renderer.dispose();
});
