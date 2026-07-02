// --- SYSTEM CONFIGURATION ---
const TOTAL_FRAMES = 300;
const FRAME_DIRECTORY = 'ezgif-8dd96bcf3ff20214-jpg';
const IMAGES = [];

// Scroll state management
let targetFrame = 0;
let currentFrame = 0;
let isLoaded = false;
let ambientPlaying = false;

// DOM Elements
const preloader = document.getElementById('preloader');
const preloaderPercent = document.getElementById('preloader-percent');
const loaderBarFill = document.getElementById('loader-bar-fill');
const loaderStatus = document.getElementById('loader-status');
const enterBtn = document.getElementById('enter-btn');
const ambientAudio = document.getElementById('ambient-audio');

const canvas = document.getElementById('canvas-animation');
const ctx = canvas.getContext('2d');
const heroContainer = document.getElementById('hero-container');
const frameCounter = document.querySelector('.frame-counter');
const navbar = document.getElementById('navbar');

// Overlay elements
const overlays = {
  1: document.getElementById('overlay-1'),
  2: document.getElementById('overlay-2'),
  3: document.getElementById('overlay-3'),
  4: document.getElementById('overlay-4')
};

// --- PRELOADING SYSTEM ---
function preloadImages() {
  let loadedCount = 0;
  
  const loadingPhrases = [
    'CONNECTING TO CAFE GRID STACKS...',
    'ESTABLISHING ENCRYPTED NEURAL PIPELINE...',
    'DOWNLOADING VISUAL DECK MEMORIES...',
    'COMPILING HOLOGRAPHIC ENVIRONMENT...',
    'SYNCHRONIZING RECEPTOR FRAME BUFFER...',
    'RESOLVING QUANTUM DECK PORTS...',
    'AUTHENTICATING NETRUNNER PRIVILEGES...'
  ];

  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    const frameNumber = String(i).padStart(3, '0');
    img.src = `${FRAME_DIRECTORY}/ezgif-frame-${frameNumber}.jpg`;
    
    img.onload = () => {
      loadedCount++;
      const progress = loadedCount / TOTAL_FRAMES;
      const percentage = Math.round(progress * 100);
      
      preloaderPercent.textContent = `${percentage}%`;
      loaderBarFill.style.width = `${percentage}%`;
      
      const phraseIndex = Math.min(
        Math.floor(progress * loadingPhrases.length),
        loadingPhrases.length - 1
      );
      loaderStatus.textContent = `${loadingPhrases[phraseIndex]} (${loadedCount}/${TOTAL_FRAMES})`;
      
      if (loadedCount === TOTAL_FRAMES) {
        onLoadingComplete();
      }
    };
    
    img.onerror = () => {
      console.warn(`Failed to load frame ${frameNumber}`);
      loadedCount++;
      if (loadedCount === TOTAL_FRAMES) {
        onLoadingComplete();
      }
    };

    IMAGES.push(img);
  }
}

function onLoadingComplete() {
  isLoaded = true;
  loaderStatus.textContent = 'SYSTEM LOAD COMPLETE. UPLINK STABLE.';
  loaderStatus.classList.add('glow-text-cyan');
  
  enterBtn.classList.remove('hidden-btn');
  enterBtn.classList.add('show-btn');
}

// Enter Webpage Action
enterBtn.addEventListener('click', () => {
  preloader.style.opacity = '0';
  preloader.style.visibility = 'hidden';
  
  try {
    ambientAudio.volume = 0.15;
    ambientAudio.play();
    ambientPlaying = true;
  } catch (e) {
    console.log("Audio autoplay blocked by browser policy.");
  }
  
  resizeCanvas();
  drawFrame(0);
  
  requestAnimationFrame(updateAnimationTick);
});

// --- CANVAS RENDERING & SCALING ---
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drawFrame(Math.round(currentFrame));
}

function drawFrame(index) {
  const img = IMAGES[index];
  if (!img || !img.complete) return;
  
  const canvasRatio = canvas.width / canvas.height;
  const imgRatio = 1920 / 1080; 
  
  let drawWidth, drawHeight, drawX, drawY;
  
  if (canvasRatio > imgRatio) {
    drawWidth = canvas.width;
    drawHeight = canvas.width / imgRatio;
    drawX = 0;
    drawY = (canvas.height - drawHeight) / 2;
  } else {
    drawHeight = canvas.height;
    drawWidth = canvas.height * imgRatio;
    drawX = (canvas.width - drawWidth) / 2;
    drawY = 0;
  }
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
}

// --- SCROLL ANIMATION SYSTEM ---
function calculateScrollProgress() {
  if (!isLoaded) return;
  
  const rect = heroContainer.getBoundingClientRect();
  const scrollableDistance = heroContainer.scrollHeight - window.innerHeight;
  const scrolled = -rect.top;
  
  let progress = scrolled / scrollableDistance;
  progress = Math.max(0, Math.min(1, progress));
  
  targetFrame = Math.floor(progress * (TOTAL_FRAMES - 1));
}

function updateAnimationTick() {
  const diff = targetFrame - currentFrame;
  
  if (Math.abs(diff) > 0.01) {
    currentFrame += diff * 0.12; 
    currentFrame = Math.max(0, Math.min(TOTAL_FRAMES - 1, currentFrame));
    
    const activeIndex = Math.round(currentFrame);
    drawFrame(activeIndex);
    
    frameCounter.textContent = `FRAME: ${String(activeIndex + 1).padStart(3, '0')}/${TOTAL_FRAMES}`;
    
    updateTextOverlays(activeIndex);
  }
  
  requestAnimationFrame(updateAnimationTick);
}

// --- OVERLAY FADE & NAVIGATION TOGGLE ---
function updateTextOverlays(frame) {
  const zones = {
    1: { start: 0, end: 60 },
    2: { start: 80, end: 140 },
    3: { start: 160, end: 220 },
    4: { start: 240, end: 295 }
  };
  
  for (const id in zones) {
    const zone = zones[id];
    const element = overlays[id];
    
    if (frame >= zone.start && frame <= zone.end) {
      if (!element.classList.contains('active')) {
        element.classList.add('active');
      }
    } else {
      if (element.classList.contains('active')) {
        element.classList.remove('active');
      }
    }
  }

  // Handle sticky top navigation bar fading (only show past transition zone)
  if (frame >= 240) {
    navbar.classList.remove('hidden');
    navbar.style.opacity = '1';
  } else {
    navbar.style.opacity = '0';
    setTimeout(() => {
      if (currentFrame < 240) {
        navbar.classList.add('hidden');
      }
    }, 300);
  }
}

window.addEventListener('scroll', calculateScrollProgress);
window.addEventListener('resize', resizeCanvas);


// --- INTERACTIVE HACKING TERMINAL ---
const terminalInput = document.getElementById('terminal-input');
const terminalHistory = document.getElementById('terminal-history');

const terminalCommands = {
  help: () => {
    return `<p class="term-cyan">AVAILABLE FILES / COMMANDS:</p>
            <p> - <span class="term-highlight">help</span>: Displays this command manual.</p>
            <p> - <span class="term-highlight">about</span>: Details the background origin of NEON RIFT.</p>
            <p> - <span class="term-highlight">menu</span>: Displays the cafe specialties.</p>
            <p> - <span class="term-highlight">hack</span>: Decrypts security protocols to uncover system benefits.</p>
            <p> - <span class="term-highlight">clear</span>: Wipes the screen buffer.</p>`;
  },
  about: () => {
    return `<p class="term-green">NEON RIFT CAFE EST. 2092</p>
            <p>Founded by rogue Netrunners as an encrypted physical node in Sector 9. We serve liquid stimulants to digital pioneers. We respect privacy, air-gapped terminal ports, and high-frequency beans.</p>`;
  },
  menu: () => {
    return `<p class="term-cyan">>>> HIGH-FREQUENCY RECTIFIED stimulants:</p>
            <p>1. Neural Overdrive Espresso [STIM_01] - ₡12.50 (Active)</p>
            <p>2. Liquid Nitrogen Cold Brew [COOL_04] - ₡14.00 (Active)</p>
            <p>3. Subdermal Cyber Chai [BIO_09] - ₡16.50 (Active)</p>
            <p>4. Glitch Matcha Cheesecake [SOLID_02] - ₡18.00 (Active)</p>
            <p>5. Quantum Nectar [PORT_01] - ₡12.50 (Imported)</p>`;
  },
  clear: () => {
    terminalHistory.innerHTML = '';
    return '';
  }
};

// Core command runner function (shared by keyboard and HTML clicks)
function runTerminalCommand(command) {
  const cleanCmd = command.trim().toLowerCase();
  
  // Print prompt line
  const promptLine = document.createElement('p');
  promptLine.innerHTML = `<span class="term-prompt">netrunner@rift.sys:~#</span> <span style="color:#fff">${cleanCmd}</span>`;
  terminalHistory.appendChild(promptLine);
  
  // Parse command
  if (cleanCmd === 'hack') {
    executeDecryption();
  } else if (terminalCommands[cleanCmd]) {
    const output = terminalCommands[cleanCmd]();
    if (output) {
      const outputLine = document.createElement('div');
      outputLine.innerHTML = output;
      terminalHistory.appendChild(outputLine);
    }
  } else {
    const errLine = document.createElement('p');
    errLine.innerHTML = `<span class="term-magenta">ERR: Command "${cleanCmd}" unrecognized. Type "help" for local operations.</span>`;
    terminalHistory.appendChild(errLine);
  }
  
  // Scroll terminal
  const body = document.querySelector('.terminal-body');
  body.scrollTop = body.scrollHeight;
}

// Attach listener to input element
terminalInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const val = terminalInput.value;
    terminalInput.value = '';
    if (val.trim() === '') return;
    runTerminalCommand(val);
  }
});

// Global bridge helper to trigger commands from order layout
window.executeTermCommand = function(cmd) {
  const termSection = document.getElementById('terminal-section');
  if (termSection) {
    termSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      runTerminalCommand(cmd);
    }, 600);
  }
};

// Decryption Animation Simulation
function executeDecryption() {
  terminalInput.disabled = true;
  terminalInput.placeholder = 'DECRYPTING SECURE MATRIX...';
  
  const hackSteps = [
    { text: '>>> INITIATING DECRYPT SEQUENCE ON IP 192.168.88.254...', delay: 300, type: 'green' },
    { text: '>>> FLOODING MEMORY REGISTER... BUFF_OVERFLOW EXPLORED.', delay: 800, type: 'green' },
    { text: '>>> ACCESSING LOCAL SECURE DATABASE FILE [PROMO_KEYS.DB]', delay: 1400, type: 'green' },
    { text: '>>> SECURE HASH DETECTED: 0x8F9E2A... SOLVING ALGORITHM...', delay: 2000, type: 'cyan' },
    { text: '>>> [SUCCESS] DECRYPTION PROTOCOL COMPLETE. DECK KEY EXTRACTED.', delay: 2700, type: 'green' },
    { text: '>>> CODE IDENTIFIED: <span class="term-highlight" style="color:#ffee00">RIFT_RUNNER_20</span>', delay: 3200, type: 'cyan' },
    { text: '>>> INFO: Enter this code in your reservation to receive 20% discount on cognitive stimulation fees.', delay: 3500, type: 'magenta' }
  ];
  
  hackSteps.forEach((step) => {
    setTimeout(() => {
      const line = document.createElement('p');
      line.innerHTML = step.text;
      
      if (step.type === 'green') line.className = 'term-green';
      if (step.type === 'cyan') line.className = 'term-cyan';
      if (step.type === 'magenta') line.className = 'term-magenta';
      
      terminalHistory.appendChild(line);
      const body = document.querySelector('.terminal-body');
      body.scrollTop = body.scrollHeight;
    }, step.delay);
  });
  
  setTimeout(() => {
    terminalInput.disabled = false;
    terminalInput.placeholder = '';
    terminalInput.focus();
  }, 3800);
}

// --- RESERVATION FORM ---
const bookingForm = document.getElementById('booking-form');
const successOverlay = document.getElementById('reservation-success');
const successAlias = document.getElementById('success-alias');
const successNode = document.getElementById('success-node');
const successDuration = document.getElementById('success-duration');
const resetBtn = document.getElementById('success-reset-btn');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const submitBtn = bookingForm.querySelector('.submit-btn');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="btn-text text-blink">ENCRYPTING & UPLOADING DATA BLOCK...</span>';
  
  setTimeout(() => {
    const alias = document.getElementById('alias-input').value;
    const nodeEl = document.getElementById('deck-select');
    const nodeText = nodeEl.options[nodeEl.selectedIndex].text;
    const durationEl = document.getElementById('duration-select');
    const durationText = durationEl.options[durationEl.selectedIndex].text;
    
    successAlias.textContent = alias;
    successNode.textContent = nodeText;
    successDuration.textContent = durationText;
    
    successOverlay.classList.remove('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
  }, 1600);
});

resetBtn.addEventListener('click', () => {
  bookingForm.reset();
  successOverlay.classList.add('hidden');
});

// --- STITCH CATEGORIES CONNECTOR ---
// Bind sidebar filters to type queries in the terminal
document.querySelectorAll('#order aside button').forEach(button => {
  button.addEventListener('click', () => {
    const categoryName = button.querySelector('span:last-child').textContent.trim();
    
    // Add feedback click animation
    button.classList.add('scale-95');
    setTimeout(() => button.classList.remove('scale-95'), 100);

    const termSection = document.getElementById('terminal-section');
    if (termSection) {
      termSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        // Print database search feedback line
        const promptLine = document.createElement('p');
        promptLine.innerHTML = `<span class="term-prompt">netrunner@rift.sys:~#</span> <span style="color:#ffee00">db_query --cat="${categoryName.toUpperCase()}"</span>`;
        terminalHistory.appendChild(promptLine);

        const resultLine = document.createElement('p');
        if (categoryName.toLowerCase() === 'drinks') {
          resultLine.innerHTML = `<span class="term-green">>>> [SUCCESS] 5 RECORD ITEMS DECRYPTED IN DRINKS SECTION. DISCOVER INTEGRATED CATALOG IN PORT NODES.</span>`;
        } else {
          resultLine.innerHTML = `<span class="term-magenta">>>> [INFO] SEARCH RETURNED 0 RESULTS. MAIN LINK STACKS ARE OUT-OF-STOCK FOR SECTOR: ${categoryName.toUpperCase()}.</span>`;
        }
        terminalHistory.appendChild(resultLine);
        
        const body = document.querySelector('.terminal-body');
        body.scrollTop = body.scrollHeight;
      }, 600);
    }
  });
});

// --- THREE.JS WEBGL BACKGROUND SHADER ---
function initBackgroundShader() {
  const bgCanvas = document.getElementById('bg-canvas');
  if (bgCanvas && typeof THREE !== 'undefined') {
    const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
    bgRenderer.setPixelRatio(window.devicePixelRatio);
    
    const resizeBg = () => {
      bgRenderer.setSize(window.innerWidth, window.innerHeight);
      if (bgUniforms) bgUniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };
    
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    
    const bgUniforms = {
      u_time: { value: 0.0 },
      u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      u_mouse: { value: new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2) }
    };
    
    const bgMaterial = new THREE.ShaderMaterial({
      uniforms: bgUniforms,
      vertexShader: `
        varying vec2 v_texCoord;
        void main() {
          v_texCoord = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 v_texCoord;
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform vec2 u_mouse;
        
        float noise(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }
        
        void main() {
          vec2 uv = v_texCoord;
          vec2 mouse = u_mouse / u_resolution;
          
          // Deep charcoal base
          vec3 color = vec3(0.04, 0.04, 0.06);
          
          // Moving organic "digital smoke" flow
          float flow = sin(uv.x * 3.0 + u_time * 0.4) * cos(uv.y * 2.0 - u_time * 0.2);
          float flow2 = sin(uv.y * 4.0 - u_time * 0.3) * cos(uv.x * 3.0 + u_time * 0.5);
          
          // Electric blue and neon purple pulses
          vec3 blue = vec3(0.0, 0.5, 1.0) * (0.5 + 0.5 * sin(u_time * 0.6 + flow * 5.0));
          vec3 purple = vec3(0.6, 0.0, 1.0) * (0.5 + 0.5 * cos(u_time * 0.5 + flow2 * 4.0));
          
          // Mouse interaction glow
          float dist = length(uv - mouse);
          float glow = smoothstep(0.35, 0.0, dist) * 0.12;
          vec3 mouseGlow = vec3(0.0, 0.95, 1.0) * glow;
          
          color += (blue * 0.08) + (purple * 0.08);
          color += mouseGlow;
          
          // Subtle CRT screen scanline
          float scanline = sin(uv.y * 900.0) * 0.015;
          color -= scanline;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `
    });
    
    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMaterial);
    bgScene.add(bgMesh);
    
    window.addEventListener('resize', resizeBg);
    resizeBg();
    
    window.addEventListener('mousemove', (e) => {
      bgUniforms.u_mouse.value.set(e.clientX, window.innerHeight - e.clientY);
    });
    
    const animateBg = (time) => {
      bgUniforms.u_time.value = time * 0.001;
      bgRenderer.render(bgScene, bgCamera);
      requestAnimationFrame(animateBg);
    };
    requestAnimationFrame(animateBg);
  }
}

// --- AUDIO FALLBACK TRIGGERS ---
document.body.addEventListener('click', () => {
  if (isLoaded && !ambientPlaying) {
    try {
      ambientAudio.volume = 0.15;
      ambientAudio.play();
      ambientPlaying = true;
    } catch (e) {
      // Ignore audio block errors
    }
  }
}, { once: true });

// --- BOOT SYSTEM ---
window.onload = () => {
  preloadImages();
  initBackgroundShader(); // Initialize the shader immediately to beautify the loading screen
};
