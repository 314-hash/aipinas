// Configuration
const TOTAL_FRAMES = 240;
const FRAME_PATH_PREFIX = 'frames/ezgif-frame-';
const FRAME_PATH_SUFFIX = '.jpg';
const LERP_FACTOR = 0.08; // Adjust for smoothness

// State Variables
const images = [];
let loadedCount = 0;
let targetFrame = 0;
let currentFrame = 0;
let isLoaded = false;
let lastDrawnFrame = -1;

// DOM Elements - Canvas
const canvas = document.getElementById('animation-canvas');
const ctx = canvas.getContext('2d');
const loaderOverlay = document.getElementById('loader-overlay');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const scrollIndicator = document.getElementById('scroll-indicator');

// Generate frame URL
function getFrameUrl(index) {
  const paddedIndex = String(index).padStart(3, '0');
  return `${FRAME_PATH_PREFIX}${paddedIndex}${FRAME_PATH_SUFFIX}`;
}

// Preload Images
function preloadImages() {
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = getFrameUrl(i);
    img.onload = () => {
      loadedCount++;
      updateProgress();
    };
    img.onerror = () => {
      console.error(`Failed to load frame: ${getFrameUrl(i)}`);
      loadedCount++;
      updateProgress();
    };
    images.push(img);
  }
}

// Update loading progress UI
function updateProgress() {
  const percent = Math.round((loadedCount / TOTAL_FRAMES) * 100);
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;

  if (loadedCount === TOTAL_FRAMES) {
    onPreloadComplete();
  }
}

// Preload Complete
function onPreloadComplete() {
  isLoaded = true;
  
  setTimeout(() => {
    loaderOverlay.classList.add('fade-out');
    document.body.style.overflow = 'auto'; // Enable scrolling
    
    handleResize();
    drawFrame(0);
    
    requestAnimationFrame(renderLoop);
    // Initialize Scroll Reveal after load
    handleScrollReveal();
  }, 400);
}

// Cover Scale Drawing
function drawImageProp(context, img, x, y, w, h, offsetX = 0.5, offsetY = 0.5) {
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const r = Math.min(w / iw, h / ih);
  
  let nw = iw * r;
  let nh = ih * r;
  let cx, cy, cw, ch;

  if (nw < w) nw = w;
  if (nh < h) nh = h;

  cw = iw * (w / nw);
  ch = ih * (h / nh);

  cx = (iw - cw) * offsetX;
  cy = (ih - ch) * offsetY;

  if (cx < 0) cx = 0;
  if (cy < 0) cy = 0;
  if (cw > iw) cw = iw;
  if (ch > ih) ch = ih;

  context.drawImage(img, cx, cy, cw, ch, x, y, w, h);
}

// Draw Frame
function drawFrame(frameIndex) {
  const roundedIdx = Math.round(frameIndex);
  const img = images[roundedIdx];
  
  if (img && img.complete) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    drawImageProp(ctx, img, 0, 0, canvas.width, canvas.height);
    lastDrawnFrame = roundedIdx;
  }
}

// Scroll Handling
function updateScrollProgress() {
  const scrollTop = window.scrollY || window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight;
  const winHeight = window.innerHeight;
  const maxScroll = docHeight - winHeight;

  if (scrollTop > 80) {
    scrollIndicator.classList.add('hide');
  } else {
    scrollIndicator.classList.remove('hide');
  }

  if (maxScroll <= 0) return;

  const scrollPercent = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
  targetFrame = scrollPercent * (TOTAL_FRAMES - 1);
}

// Scroll Reveal Trigger logic
function handleScrollReveal() {
  const reveals = document.querySelectorAll('.scroll-reveal');
  const triggerBottom = window.innerHeight * 0.88;

  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add('revealed');
    }
  });
}

// Render Loop
function renderLoop() {
  updateScrollProgress();

  const frameDiff = targetFrame - currentFrame;
  
  if (Math.abs(frameDiff) > 0.005) {
    currentFrame += frameDiff * LERP_FACTOR;
    currentFrame = Math.max(0, Math.min(TOTAL_FRAMES - 1, currentFrame));
    
    if (Math.round(currentFrame) !== lastDrawnFrame) {
      drawFrame(currentFrame);
    }
  } else {
    currentFrame = targetFrame;
    if (Math.round(currentFrame) !== lastDrawnFrame) {
      drawFrame(currentFrame);
    }
  }

  handleScrollReveal();
  requestAnimationFrame(renderLoop);
}

// Resize Canvas
function handleResize() {
  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  
  if (isLoaded) {
    drawFrame(currentFrame);
  }
}

window.addEventListener('resize', handleResize);
document.body.style.overflow = 'hidden';

// --- INTERACTIVE WIDGETS LOGIC ---

// 1. Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const themeIcon = themeToggle.querySelector('.nav-icon');

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-theme');
  if (isLight) {
    themeLabel.textContent = 'Corporate';
    themeIcon.setAttribute('data-lucide', 'sun');
  } else {
    themeLabel.textContent = 'Midnight';
    themeIcon.setAttribute('data-lucide', 'moon');
  }
  // Re-generate icons from Lucide CDN
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

// 2. Speed Concept Widget Rewrite
const adConcepts = {
  ecommerce: [
    {
      topic: "Eco-Friendly Footwear AD",
      hook: "🚨 STOP SCROLLING: Why 87% of sneaker heads are switching to biodegradable knit!",
      direction: "Fast-cut ultra-HD macro zoom on recycled material knitting structure, dissolving to active footsteps walking down a modern sunny high-street.",
      voiceover: "Energetic and crisp: 'The shoes of the decade are finally here. Meet the AI-optimized knit, ready to outlast your daily run...'"
    },
    {
      topic: "Luxury Watch Storytelling AD",
      hook: "⏱️ Time isn't money. Time is the legacy you leave behind.",
      direction: "Elegant low-key cinematic lighting. Golden dust floating over sleek obsidian hands spinning clockwise. Smooth high-contrast transition.",
      voiceover: "Warm, deep, baritone, highly premium: 'Handcrafted. AI-optimized. Designed for the global visionaries.'"
    }
  ],
  coffeeshop: [
    {
      topic: "Artisanal Brew Concept AD",
      hook: "☕ Morning coffee tastes exactly like a morning chore. Till you experience the gold roast.",
      direction: "Extreme slow-motion drop of golden roasted espresso dripping into a clear crystal cup. Wispy white stem rising toward a sunny geometric backdrop.",
      voiceover: "Cozy, organic, whisper-intimate: 'Fresh, local, and roasted to absolute science. Tap for your nearest AI PINAS local partner.'"
    },
    {
      topic: "Barako Blend Promo AD",
      hook: "🇵🇭 Real strength isn't imported. It's grown in the highlands of Batangas.",
      direction: "Slow motion steam rising from a clay mug, framed by dark oak table lines. Graphic overlays showing GCash discount checkout.",
      voiceover: "Warm, welcoming, conversational: 'Savor the authentic taste of home. Get free shipping on Batangas roasts this week.'"
    }
  ],
  startup: [
    {
      topic: "AI Platform Software AD",
      hook: "💡 Your teams are wasting 14 hours every single week on manual formatting. Here is how to end it.",
      direction: "Fast split-screen. Screaming chaotic charts on the left, instantly transforming to beautiful streamlined minimalist graphs gliding beautifully on the right.",
      voiceover: "Professional, confident, sharp: 'Next-generation intelligence shouldn\'t be slow. Unlock automated growth mechanics in seconds.'"
    },
    {
      topic: "SaaS Automation AD",
      hook: "📊 Running a startup with spreadsheets is like building a house with glue. Time to upgrade.",
      direction: "Brutalist grid layout on mobile frame displaying automated workflow nodes lighting up in red, yellow, and blue sequence.",
      voiceover: "Energetic, bold: 'Stop typing, start scaling. Turn manual data pipelines into automated conversions today.'"
    }
  ]
};

let currentCategory = 'ecommerce';
let currentConceptIdx = 0;
let isRewriting = false;

const conceptBoard = document.getElementById('concept-board');
const conceptTopic = document.getElementById('concept-topic');
const conceptHook = document.getElementById('concept-hook');
const conceptDirection = document.getElementById('concept-direction');
const conceptVoiceover = document.getElementById('concept-voiceover');
const rewriteBtn = document.getElementById('rewrite-concept-btn');
const rewriteIcon = document.getElementById('rewrite-icon');

function updateConceptUI() {
  const activeArr = adConcepts[currentCategory];
  const concept = activeArr[currentConceptIdx % activeArr.length];
  
  conceptTopic.textContent = concept.topic;
  conceptHook.textContent = concept.hook;
  conceptDirection.textContent = concept.direction;
  conceptVoiceover.textContent = concept.voiceover;
}

// Rewrite animation
rewriteBtn.addEventListener('click', () => {
  if (isRewriting) return;
  isRewriting = true;
  
  rewriteIcon.classList.add('animate-spin');
  conceptBoard.style.opacity = '0.3';
  
  setTimeout(() => {
    currentConceptIdx++;
    updateConceptUI();
    
    rewriteIcon.classList.remove('animate-spin');
    conceptBoard.style.opacity = '1';
    isRewriting = false;
  }, 600);
});

// Category Switcher
document.querySelectorAll('.speed-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.speed-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    
    currentCategory = e.target.getAttribute('data-cat');
    currentConceptIdx = 0;
    updateConceptUI();
  });
});

// 3. Region Targets Widget
const globalRegions = [
  { name: 'Manila HQ', reach: '5.2M+', conversion: '6.8%', retention: '85%' },
  { name: 'Cebu District', reach: '2.8M+', conversion: '5.9%', retention: '78%' },
  { name: 'Davao Capital', reach: '2.4M+', conversion: '5.5%', retention: '81%' },
  { name: 'Iloilo Hub', reach: '1.9M+', conversion: '5.1%', retention: '83%' },
];

document.querySelectorAll('.region-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.region-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    
    const idx = parseInt(e.target.getAttribute('data-idx'));
    const reg = globalRegions[idx];
    
    document.getElementById('region-name').textContent = reg.name;
    document.getElementById('region-reach').textContent = reg.reach;
    document.getElementById('region-conversion').textContent = reg.conversion;
    document.getElementById('region-retention').textContent = reg.retention;
  });
});

// 4. Performance Slider & Dynamic SVG Path Update
const ctrSlider = document.getElementById('ctr-factor-slider');
const ctrFactorDisplay = document.getElementById('ctr-factor-display');
const ctrLiftBadge = document.getElementById('ctr-lift-badge');
const chartAreaPath = document.getElementById('chart-area-path');
const chartLinePath = document.getElementById('chart-line-path');
const chartDot = document.getElementById('chart-dot');

function updatePerformanceChart(factor) {
  // Update text
  ctrFactorDisplay.textContent = `${factor.toFixed(1)}x`;
  const liftPercent = Math.round(factor * 32);
  ctrLiftBadge.textContent = `⚡ +${liftPercent}% Lift`;
  
  // Update SVG curve dynamically based on factor
  // Coordinates are mapped between X: 0-100, Y: 0-40 (lower Y = higher curve)
  const yCtrl = Math.max(0, 40 - (factor * 13));
  const yMid = Math.max(0, 40 - (factor * 18));
  const yEnd = Math.max(0, 40 - (factor * 32));
  
  const lineD = `M 0 40 Q 25 ${yCtrl} 50 ${yMid} T 100 ${yEnd}`;
  const areaD = `${lineD} L 100 40 Z`;
  
  chartLinePath.setAttribute('d', lineD);
  chartAreaPath.setAttribute('d', areaD);
  chartDot.setAttribute('cy', yEnd);
}

ctrSlider.addEventListener('input', (e) => {
  const val = parseFloat(e.target.value);
  updatePerformanceChart(val);
});

// 5. How It Works Sandbox Phone Stepper
let activeStep = 1;
const totalSteps = 4;
const typedInput = document.getElementById('phone-textarea-input');
const bottomPreviewTitle = document.getElementById('phone-bottom-title');
const stepsList = document.querySelectorAll('.step-control-card');
const screenViews = document.querySelectorAll('.screen-view');
const stepCounterText = document.getElementById('phone-step-counter');
const nextStepTrigger = document.getElementById('phone-next-step-trigger');

function setStep(stepNum) {
  activeStep = stepNum;
  
  // Highlight card
  stepsList.forEach(card => {
    const cardStep = parseInt(card.getAttribute('data-step'));
    if (cardStep === activeStep) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
  
  // Switch phone screen
  screenViews.forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(`phone-screen-${activeStep}`).classList.add('active');
  
  // Update step status text
  stepCounterText.textContent = `STEP 0${activeStep} / 04`;
}

// Click vertical cards
stepsList.forEach(card => {
  card.addEventListener('click', () => {
    const step = parseInt(card.getAttribute('data-step'));
    setStep(step);
  });
});

// Next step bottom trigger
nextStepTrigger.addEventListener('click', () => {
  const nextStep = activeStep < totalSteps ? activeStep + 1 : 1;
  setStep(nextStep);
});

// Sync textarea with bottom preview label
typedInput.addEventListener('input', (e) => {
  let text = e.target.value;
  if (text.length > 30) {
    text = text.substring(0, 30) + '...';
  }
  bottomPreviewTitle.textContent = text || ' mango shake promo...';
});

// Vibrancy slider on screen 3
const vibrancySlider = document.getElementById('vibrancy-slider');
const vibrancyDisplay = document.getElementById('vibrancy-value-display');
vibrancySlider.addEventListener('input', (e) => {
  vibrancyDisplay.textContent = `${e.target.value * 10}%`;
});

// Submit/export simulation on screen 4
const actionBtn = document.getElementById('phone-action-btn');
actionBtn.addEventListener('click', () => {
  actionBtn.textContent = '🎉 COMPILING...';
  actionBtn.style.opacity = '0.7';
  
  setTimeout(() => {
    actionBtn.textContent = '🚀 RUN ADS CAMPAIGN';
    actionBtn.style.opacity = '1';
  }, 1800);
});

// 6. Video Showcase Player Simulation
const showcaseVideos = {
  'vid-1': {
    tagline: 'Grown in Benguet. Roasted in Manila. AI Optimized.',
    quote: 'Bakith nga ba nagkakagulong lahat sa Kapeng Tagalog na ito? ☕'
  },
  'vid-2': {
    tagline: 'Island culture in high-definition native format.',
    quote: 'Your dream beach outfit doesn\'t rely on massive price titles. 🌊'
  },
  'vid-3': {
    tagline: 'Sari-Sari inventory tracking made extremely fast.',
    quote: '14 hours manual inventory, transformed into 2-seconds with AI. 📈'
  }
};

document.querySelectorAll('.btn-play-trigger').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const activeBtn = e.currentTarget;
    const vidId = activeBtn.getAttribute('data-vid');
    const playerCard = document.getElementById(vidId);
    const indicator = document.getElementById(`sim-indicator-${vidId}`);
    const taglineDisplay = document.getElementById(`tagline-${vidId}`);
    const playLabel = activeBtn.querySelector('.play-btn-label');
    const playIcon = activeBtn.querySelector('.play-btn-icon');
    
    const isPlaying = indicator.classList.toggle('active');
    activeBtn.classList.toggle('active');
    
    if (isPlaying) {
      taglineDisplay.textContent = `"${showcaseVideos[vidId].quote}"`;
      playLabel.textContent = 'Stop Simulation';
      playIcon.setAttribute('data-lucide', 'pause');
      
      // Auto stop after 5s
      setTimeout(() => {
        if (indicator.classList.contains('active')) {
          indicator.classList.remove('active');
          activeBtn.classList.remove('active');
          taglineDisplay.textContent = showcaseVideos[vidId].tagline;
          playLabel.textContent = 'Watch Demo Ad';
          playIcon.setAttribute('data-lucide', 'play');
          if (window.lucide) window.lucide.createIcons();
        }
      }, 5000);
    } else {
      taglineDisplay.textContent = showcaseVideos[vidId].tagline;
      playLabel.textContent = 'Watch Demo Ad';
      playIcon.setAttribute('data-lucide', 'play');
    }
    
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
});

// 7. Video Showcase Category Filter
document.querySelectorAll('.showcase-tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.showcase-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    
    const filter = e.target.getAttribute('data-filter');
    const videoCards = document.querySelectorAll('.video-card');
    
    videoCards.forEach(card => {
      // Hide all streaming indicators when changing sectors
      const ind = card.querySelector('.player-simulation-indicator');
      const btn = card.querySelector('.btn-play-trigger');
      const tagline = card.querySelector('.video-tagline');
      const vidId = card.id;
      
      ind.classList.remove('active');
      btn.classList.remove('active');
      tagline.textContent = showcaseVideos[vidId].tagline;
      btn.querySelector('.play-btn-label').textContent = 'Watch Demo Ad';
      btn.querySelector('.play-btn-icon').setAttribute('data-lucide', 'play');
      
      const sector = card.getAttribute('data-sector');
      if (filter === 'all' || sector === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
    
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
});

// Initialize widgets and icons
updateConceptUI();
updatePerformanceChart(1.2);
if (window.lucide) {
  window.lucide.createIcons();
}
preloadImages();
