/**
 * BH Teja - ECE Portfolio & Research Website Interaction Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollReveal();
  initSpotlightCards();
  initProjectFilters();
  initSkillProjectLinkage();
  initContactForm();
  initCircuitSimulation();
});

/* ==========================================================================
   1. Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-item');

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Navigation Active State on Scroll
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href').slice(1) === current) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   2. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length === 0) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed to keep layout light
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   3. Spotlight Card Hover Effect (Mouse Glow)
   ========================================================================== */
function initSpotlightCards() {
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================================
   4. Project Category Filtering
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length === 0 || projectCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active filter button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px) scale(0.98)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // match transition
        }
      });
    });
  });
}

/* ==========================================================================
   5. Interactive Skill-to-Project Highlights
   ========================================================================== */
function initSkillProjectLinkage() {
  const skillTags = document.querySelectorAll('.skill-tag');
  const projectCards = document.querySelectorAll('.project-card');

  skillTags.forEach(tag => {
    const category = tag.getAttribute('data-skill');

    tag.addEventListener('mouseenter', () => {
      projectCards.forEach(card => {
        const cardCats = card.getAttribute('data-category').split(' ');
        if (cardCats.includes(category)) {
          card.style.borderColor = 'var(--accent-green)';
          card.style.boxShadow = '0 0 25px rgba(112, 224, 0, 0.15)';
        } else {
          card.style.opacity = '0.3';
        }
      });
    });

    tag.addEventListener('mouseleave', () => {
      projectCards.forEach(card => {
        card.style.borderColor = 'var(--border-color)';
        card.style.boxShadow = '';
        card.style.opacity = '1';
      });
    });

    // Clicking toggles a persistent focus
    tag.addEventListener('click', () => {
      const isHighlighted = tag.classList.contains('highlighted');
      
      skillTags.forEach(t => t.classList.remove('highlighted'));
      projectCards.forEach(card => {
        card.style.borderColor = 'var(--border-color)';
        card.style.boxShadow = '';
        card.style.opacity = '1';
      });

      if (!isHighlighted) {
        tag.classList.add('highlighted');
        projectCards.forEach(card => {
          const cardCats = card.getAttribute('data-category').split(' ');
          if (cardCats.includes(category)) {
            card.style.borderColor = 'var(--accent-green)';
            card.style.boxShadow = '0 0 25px rgba(112, 224, 0, 0.2)';
          } else {
            card.style.opacity = '0.25';
          }
        });
      }
    });
  });
}


/* ==========================================================================
   7. Contact Form Handling
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animate Submit Button
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    
    submitBtn.innerHTML = `Sending... <span class="spinner"></span>`;
    submitBtn.disabled = true;

    // Simulate Network Request
    setTimeout(() => {
      submitBtn.innerHTML = `Message Sent!`;
      submitBtn.style.backgroundColor = 'transparent';
      submitBtn.style.color = 'var(--accent-green)';
      submitBtn.style.borderColor = 'var(--accent-green)';
      
      status.style.display = 'block';
      status.style.color = 'var(--accent-green)';
      
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
        submitBtn.style = '';
        status.style.display = 'none';
      }, 4000);
    }, 1500);
  });
}

/* ==========================================================================
   8. ECE Interactive Circuit & Fault Localization Simulation
   ========================================================================== */
function initCircuitSimulation() {
  const canvas = document.getElementById('circuitCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  
  // Set Canvas internal resolution
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }
  
  resize();
  window.addEventListener('resize', resize);

  // Simulation State
  let faultState = {
    active: false,
    localized: false,
    timer: 0,
    x: 0,
    y: 0,
    message: ''
  };

  // Node placements scaled by canvas dimensions
  function getNodes() {
    const w = canvas.width;
    const h = canvas.height;
    return {
      source: { x: w * 0.1, y: h * 0.5 },
      resistor: { x: w * 0.3, y: h * 0.5 },
      branch: { x: w * 0.45, y: h * 0.5 },
      branchUp: { x: w * 0.6, y: h * 0.25 },
      branchDown: { x: w * 0.6, y: h * 0.75 },
      merge: { x: w * 0.75, y: h * 0.5 },
      load: { x: w * 0.9, y: h * 0.5 }
    };
  }

  // Particle (Electron) stream setup
  let particles = [];
  const particleCount = 20;

  function createParticles() {
    particles = [];
    const nodes = getNodes();
    for (let i = 0; i < particleCount; i++) {
      // Pick random initial segment path
      particles.push({
        progress: Math.random(),
        speed: 0.003 + Math.random() * 0.004,
        pathType: Math.random() > 0.5 ? 'up' : 'down'
      });
    }
  }

  createParticles();

  // Draw Component Utilities
  function drawResistor(ctx, x, y) {
    ctx.beginPath();
    ctx.moveTo(x - 20, y);
    ctx.lineTo(x - 12, y);
    
    // Zigzag
    ctx.lineTo(x - 9, y - 8);
    ctx.lineTo(x - 3, y + 8);
    ctx.lineTo(x + 3, y - 8);
    ctx.lineTo(x + 9, y + 8);
    
    ctx.lineTo(x + 12, y);
    ctx.lineTo(x + 20, y);
    ctx.strokeStyle = 'var(--text-secondary)';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.font = '9px Fira Code';
    ctx.fillStyle = 'var(--text-muted)';
    ctx.fillText('R1', x - 5, y - 12);
  }

  function drawCapacitor(ctx, x, y) {
    // Vertical plates
    ctx.beginPath();
    ctx.moveTo(x - 20, y);
    ctx.lineTo(x - 4, y);
    ctx.moveTo(x + 20, y);
    ctx.lineTo(x + 4, y);
    ctx.strokeStyle = 'var(--text-secondary)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 4, y - 12);
    ctx.lineTo(x - 4, y + 12);
    ctx.moveTo(x + 4, y - 12);
    ctx.lineTo(x + 4, y + 12);
    ctx.strokeStyle = 'var(--text-primary)';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    ctx.font = '9px Fira Code';
    ctx.fillStyle = 'var(--text-muted)';
    ctx.fillText('C1', x - 5, y - 16);
  }

  function drawDiode(ctx, x, y) {
    ctx.beginPath();
    ctx.moveTo(x - 20, y);
    ctx.lineTo(x - 8, y);
    ctx.moveTo(x + 20, y);
    ctx.lineTo(x + 8, y);
    ctx.strokeStyle = 'var(--text-secondary)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Triangle
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 8);
    ctx.lineTo(x + 6, y);
    ctx.lineTo(x - 8, y + 8);
    ctx.closePath();
    ctx.fillStyle = 'var(--bg-tertiary)';
    ctx.strokeStyle = 'var(--text-secondary)';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    // Line bar
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 8);
    ctx.lineTo(x + 6, y + 8);
    ctx.strokeStyle = 'var(--text-primary)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = '9px Fira Code';
    ctx.fillStyle = 'var(--text-muted)';
    ctx.fillText('D1', x - 5, y - 12);
  }

  function drawSensorNode(ctx, x, y, label, isActive) {
    ctx.beginPath();
    ctx.circle = ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = isActive ? 'var(--accent-bright)' : 'var(--bg-primary)';
    ctx.strokeStyle = isActive ? 'var(--accent-green)' : 'var(--border-color)';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    ctx.font = '8px Fira Code';
    ctx.fillStyle = isActive ? 'var(--accent-bright)' : 'var(--text-muted)';
    ctx.fillText(label, x - 12, y + 15);
  }

  // Animation Loop
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const nodes = getNodes();

    // 1. Draw grid backdrop lines
    ctx.strokeStyle = 'rgba(112, 224, 0, 0.03)';
    ctx.lineWidth = 1;
    const gridSize = 20;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // 2. Draw Circuit Wires
    ctx.lineWidth = 2;
    
    // Main Source to Resistor
    ctx.beginPath();
    ctx.moveTo(nodes.source.x, nodes.source.y);
    ctx.lineTo(nodes.resistor.x - 20, nodes.resistor.y);
    ctx.strokeStyle = 'var(--border-color)';
    ctx.stroke();

    // Resistor to Branch
    ctx.beginPath();
    ctx.moveTo(nodes.resistor.x + 20, nodes.resistor.y);
    ctx.lineTo(nodes.branch.x, nodes.branch.y);
    ctx.stroke();

    // Top branch path (diode/upper wire)
    ctx.beginPath();
    ctx.moveTo(nodes.branch.x, nodes.branch.y);
    ctx.lineTo(nodes.branch.x, nodes.branchUp.y);
    ctx.lineTo(nodes.branchUp.x - 20, nodes.branchUp.y);
    ctx.strokeStyle = (faultState.active && !faultState.localized) ? 'rgba(255, 95, 86, 0.4)' : 'var(--border-color)';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(nodes.branchUp.x + 20, nodes.branchUp.y);
    ctx.lineTo(nodes.merge.x, nodes.branchUp.y);
    ctx.lineTo(nodes.merge.x, nodes.merge.y);
    ctx.strokeStyle = (faultState.active && !faultState.localized) ? 'rgba(255, 95, 86, 0.4)' : 'var(--border-color)';
    ctx.stroke();

    // Bottom branch path (capacitor/lower wire)
    ctx.beginPath();
    ctx.moveTo(nodes.branch.x, nodes.branch.y);
    ctx.lineTo(nodes.branch.x, nodes.branchDown.y);
    ctx.lineTo(nodes.branchDown.x - 20, nodes.branchDown.y);
    ctx.strokeStyle = (faultState.active && faultState.localized) ? 'rgba(255, 95, 86, 0.5)' : 'var(--border-color)';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(nodes.branchDown.x + 20, nodes.branchDown.y);
    ctx.lineTo(nodes.merge.x, nodes.branchDown.y);
    ctx.strokeStyle = (faultState.active && faultState.localized) ? 'rgba(255, 95, 86, 0.5)' : 'var(--border-color)';
    ctx.stroke();

    // Merge to Output Load
    ctx.beginPath();
    ctx.moveTo(nodes.merge.x, nodes.merge.y);
    ctx.lineTo(nodes.load.x, nodes.load.y);
    ctx.strokeStyle = 'var(--border-color)';
    ctx.stroke();

    // 3. Draw Physical Components
    drawResistor(ctx, nodes.resistor.x, nodes.resistor.y);
    drawDiode(ctx, nodes.branchUp.x, nodes.branchUp.y);
    drawCapacitor(ctx, nodes.branchDown.x, nodes.branchDown.y);

    // Sensor pins
    drawSensorNode(ctx, nodes.branch.x, nodes.branch.y, 'IN', faultState.active);
    drawSensorNode(ctx, nodes.merge.x, nodes.merge.y, 'OUT', faultState.active);

    // 4. Update and Draw Flowing Electrons (Particles)
    particles.forEach(p => {
      p.progress += p.speed;
      if (p.progress > 1) {
        p.progress = 0;
        p.pathType = Math.random() > 0.5 ? 'up' : 'down';
      }

      let px = 0;
      let py = 0;

      // Map progress to coordinates along segments
      const progVal = p.progress;

      if (progVal < 0.25) {
        // Source to Resistor
        const t = progVal / 0.25;
        px = nodes.source.x + t * (nodes.resistor.x - nodes.source.x);
        py = nodes.source.y;
      } else if (progVal < 0.35) {
        // Resistor to Branch Node
        const t = (progVal - 0.25) / 0.1;
        px = nodes.resistor.x + t * (nodes.branch.x - nodes.resistor.x);
        py = nodes.source.y;
      } else if (progVal < 0.75) {
        // Traverses branch
        const t = (progVal - 0.35) / 0.40;
        if (p.pathType === 'up') {
          // Up branch coordinates
          if (t < 0.3) {
            px = nodes.branch.x;
            py = nodes.branch.y - (t / 0.3) * (nodes.branch.y - nodes.branchUp.y);
          } else if (t < 0.7) {
            const t2 = (t - 0.3) / 0.4;
            px = nodes.branch.x + t2 * (nodes.merge.x - nodes.branch.x);
            py = nodes.branchUp.y;
          } else {
            const t3 = (t - 0.7) / 0.3;
            px = nodes.merge.x;
            py = nodes.branchUp.y + t3 * (nodes.merge.y - nodes.branchUp.y);
          }
        } else {
          // Down branch coordinates
          if (t < 0.3) {
            px = nodes.branch.x;
            py = nodes.branch.y + (t / 0.3) * (nodes.branchDown.y - nodes.branch.y);
          } else {
            const t2 = (t - 0.3) / 0.7;
            px = nodes.branch.x + t2 * (nodes.merge.x - nodes.branch.x);
            py = nodes.branchDown.y;
          }
        }
      } else {
        // Merge node to Load
        const t = (progVal - 0.75) / 0.25;
        px = nodes.merge.x + t * (nodes.load.x - nodes.merge.x);
        py = nodes.load.y;
      }

      // Draw particle electron
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      
      // If fault is active and electron is inside the faulty branch, make it look unstable/red
      if (faultState.active) {
        if (!faultState.localized && p.pathType === 'up' && progVal > 0.35 && progVal < 0.75) {
          ctx.fillStyle = '#ff5f56';
          ctx.shadowColor = '#ff5f56';
          ctx.shadowBlur = 8;
        } else if (faultState.localized && p.pathType === 'down' && progVal > 0.35 && progVal < 0.75) {
          ctx.fillStyle = '#ff5f56';
          ctx.shadowColor = '#ff5f56';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = 'var(--accent-bright)';
          ctx.shadowBlur = 0;
        }
      } else {
        ctx.fillStyle = 'var(--accent-green)';
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // 5. Draw Simulated Screen Status (Fault localization feedback overlay)
    if (faultState.active) {
      faultState.timer--;
      
      if (faultState.timer <= 0) {
        faultState.active = false;
      }

      // Display Status details inside canvas
      ctx.fillStyle = 'rgba(6, 12, 9, 0.85)';
      ctx.fillRect(10, canvas.height - 35, canvas.width - 20, 25);
      ctx.strokeStyle = faultState.localized ? 'var(--accent-green)' : '#ff5f56';
      ctx.lineWidth = 1;
      ctx.strokeRect(10, canvas.height - 35, canvas.width - 20, 25);

      ctx.font = '8.5px Fira Code';
      ctx.fillStyle = faultState.localized ? 'var(--accent-bright)' : '#ff5f56';
      ctx.fillText(faultState.message, 18, canvas.height - 18);
    } else {
      // Default screen status
      ctx.fillStyle = 'rgba(6, 12, 9, 0.7)';
      ctx.fillRect(10, canvas.height - 25, canvas.width - 20, 20);
      ctx.font = '8px Fira Code';
      ctx.fillStyle = 'var(--text-muted)';
      ctx.fillText('[SYSTEM ACTIVE] - Click circuit to inject fault anomalies.', 18, canvas.height - 12);
    }

    // Loop
    requestAnimationFrame(draw);
  }

  // Trigger Fault injection on canvas click (interactive micro-interaction!)
  canvas.addEventListener('click', (e) => {
    if (faultState.active) return; // Wait until cycle ends
    
    // Choose fault type: Branch 1 or Branch 2
    const isLowerBranch = Math.random() > 0.5;
    
    faultState.active = true;
    faultState.localized = false;
    faultState.timer = 280; // duration frames (~4-5 seconds)
    faultState.message = 'ANOMALY DETECTED: Phase fault on branch line...';

    // Phase 2: Run "ML model" correction in middle of timer
    setTimeout(() => {
      if (faultState.active) {
        faultState.localized = true;
        faultState.message = isLowerBranch 
          ? 'ML CLASSIFIER: Fault localized at Node [C1] (Accuracy: 99.4%)'
          : 'ML CLASSIFIER: Fault localized at Node [D1] (Accuracy: 98.7%)';
      }
    }, 1500);
  });

  // Start Animation
  draw();
}
