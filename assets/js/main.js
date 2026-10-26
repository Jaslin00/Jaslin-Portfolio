/**
 * Jaslin Varghese - Professional Portfolio Main Script
 * Smooth animations, spotlight cursor effect, counter, scrollspy, tabs & modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initTypingEffect();
  initCardSpotlight();
  initCounterAnimation();
  initScrollReveal();
  initSkillTabs();
  initContactForm();
  initScrollTop();
});

/* ==========================================================================
   Reading / Scroll Progress Bar
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgressBar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });
}

/* ==========================================================================
   Navbar & Mobile Menu
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scrollspy for active nav link
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        links.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   Dynamic Role Typewriter in Hero
   ========================================================================== */
function initTypingEffect() {
  const typedEl = document.getElementById('typedHeroRole');
  if (!typedEl) return;

  const roles = [
    'Software Developer & Cyber Security Engineer',
    'Full-Stack Python & FastAPI Builder',
    'Network Recon & Threat Defense Analyst',
    'MuLearn Campus Co-Lead'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let speed = 80;

  function type() {
    const current = roles[roleIdx];

    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      speed = 35;
    } else {
      typedEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      speed = 70;
    }

    if (!isDeleting && charIdx === current.length) {
      isDeleting = true;
      speed = 1800; // Pause at end of text
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 350; // Pause before new role
    }

    setTimeout(type, speed);
  }

  setTimeout(type, 500);
}

/* ==========================================================================
   Linear-Style Mouse Spotlight for Cards
   ========================================================================== */
function initCardSpotlight() {
  const cards = document.querySelectorAll('.pro-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================================
   Animated Numbers Counter
   ========================================================================== */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.count-up');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 1500;
          const increment = target / (duration / 25);

          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              counter.textContent = target + suffix;
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(count) + suffix;
            }
          }, 25);
        });
      }
    });
  }, { threshold: 0.3 });

  const metricsStrip = document.querySelector('.metrics-strip');
  if (metricsStrip) {
    observer.observe(metricsStrip);
  }
}

/* ==========================================================================
   Scroll Reveal (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Skills Category Tabs
   ========================================================================== */
function initSkillTabs() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   Toast Notification Utility
   ========================================================================== */
window.showToast = function (message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  const icon = type === 'success' ? '✓' : type === 'warn' ? '⚠' : 'ℹ';
  toast.innerHTML = `<span style="color: #38bdf8; font-weight: bold;">${icon}</span> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
};

/* ==========================================================================
   Clipboard Helpers
   ========================================================================== */
window.copyToClipboard = function (text, label) {
  navigator.clipboard.writeText(text).then(
    () => {
      window.showToast(`${label} copied to clipboard!`, 'success');
    },
    () => {
      window.showToast(`Failed to copy ${label}`, 'warn');
    }
  );
};

/* ==========================================================================
   Contact Form Handler
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim();
    const email = document.getElementById('senderEmail')?.value.trim();
    const subject = document.getElementById('emailSubject')?.value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('emailMessage')?.value.trim();

    if (!name || !email || !message) {
      window.showToast('Please fill out all required fields.', 'warn');
      return;
    }

    const mailtoUri = `mailto:jaslinvp2004@gmail.com?subject=${encodeURIComponent(
      `[Portfolio] ${subject} - from ${name}`
    )}&body=${encodeURIComponent(`Sender: ${name} (${email})\n\nMessage:\n${message}`)}`;

    window.location.href = mailtoUri;
    window.showToast('Message formatted! Opening your email client...', 'success');
    form.reset();
  });
}

/* ==========================================================================
   Scroll to Top
   ========================================================================== */
function initScrollTop() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   Project Architecture & Local Run Specs Modal
   ========================================================================== */
const projectSpecs = {
  bugtriage: {
    title: 'AI-Powered Bug Triaging System — Architecture & Run Specs',
    badges: ['FastAPI', 'PyTorch DistilBERT', 'Zero-Shot NLP', 'PostgreSQL', 'WebSockets', 'GitHub API'],
    desc: 'An automated local microservice architecture. The inference engine classifies bug descriptions in ~180ms and streams real-time developer assignments via WebSockets.',
    commands: `# 1. Clone repository & configure virtual environment
git clone https://github.com/Jaslin00/ai-bug-triaging-system.git
cd ai-bug-triaging-system
python -m venv venv
venv\\Scripts\\activate            # On Windows (or source venv/bin/activate on Linux)

# 2. Install ML & backend dependencies
pip install -r requirements.txt

# 3. Configure local environment variables (.env)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/triage_db
MODEL_NAME=distilbert-base-uncased

# 4. Start local FastAPI asynchronous server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

# 5. Access Interactive Documentation:
# Swagger UI: http://127.0.0.1:8000/docs
# WebSocket stream: ws://127.0.0.1:8000/ws/triage`
  },

  eventhub: {
    title: 'EventHub (College Event Management System) — Specs',
    badges: ['Python Backend', 'PostgreSQL', 'RBAC Security', 'JavaScript', 'HTML5/CSS3'],
    desc: 'Centralized symposium management platform with role-based access for organizers, student registration verification, and live competition scoreboard sync.',
    commands: `# 1. Clone repository
git clone https://github.com/Jaslin00/EventHub.git
cd EventHub

# 2. Setup Python environment & install requirements
python -m venv venv
venv\\Scripts\\activate            # On Windows
pip install -r requirements.txt

# 3. Setup local PostgreSQL database & run schema migrations
python manage.py migrate
python manage.py createsuperuser  # Create organizer/admin credentials

# 4. Run local server
python manage.py runserver 127.0.0.1:8000

# 5. Open student portal at http://127.0.0.1:8000
# Organizer Dashboard at http://127.0.0.1:8000/admin`
  },

  recon: {
    title: 'Network Recon & Threat Audit Lab — Execution Guide',
    badges: ['Kali Linux', 'Wireshark', 'Nmap', 'Hydra', 'Autopsy', 'Steganography'],
    desc: 'Simulated penetration testing testbed designed for practicing host discovery, packet inspection, phishing risk evaluation, and authentication auditing in controlled environments.',
    commands: `# 1. Network Reconnaissance & Port Enumeration
sudo nmap -sS -sV -O -T4 192.168.1.0/24 -oN scan_report.txt

# 2. Wireshark Packet Capture & Traffic Inspection
tshark -i eth0 -f "tcp port 80 or tcp port 443" -w session_capture.pcap

# 3. Steganographic Analysis on suspect payload images
steghide extract -sf suspicious_image.png

# 4. Password Auditing in controlled test environment
hydra -l admin -P /usr/share/wordlists/rockyou.txt 192.168.1.14 ssh`
  }
};

window.openRunModal = function (projectKey) {
  const modal = document.getElementById('runSpecsModal');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');

  if (!modal || !projectSpecs[projectKey]) return;

  const data = projectSpecs[projectKey];

  titleEl.innerHTML = `<i class="fa-solid fa-server" style="color: #38bdf8;"></i> ${data.title}`;

  let badgeHtml = data.badges
    .map((b) => `<span class="stack-item" style="background: rgba(99, 102, 241, 0.12); border-color: rgba(99, 102, 241, 0.3); color: #a5b4fc; font-size: 0.78rem;">${b}</span>`)
    .join('');

  bodyEl.innerHTML = `
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;">${badgeHtml}</div>
    <p style="margin-bottom: 1rem; color: #cbd5e1; font-size: 0.95rem; line-height: 1.6;">${data.desc}</p>
    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.25rem;">
      <span style="font-size: 0.8rem; color: #38bdf8; text-transform: uppercase; font-weight: 600; letter-spacing: 0.04em;">
        <i class="fa-solid fa-terminal"></i> Execution Commands
      </span>
      <button class="copy-chip" onclick="copyToClipboard(document.getElementById('modalCodeSnippet').innerText, 'Setup commands')">
        <i class="fa-regular fa-copy"></i> Copy Code
      </button>
    </div>
    <pre class="terminal-spec-snippet" id="modalCodeSnippet"><code>${data.commands}</code></pre>
    <div style="margin-top: 1.25rem; text-align: right;">
      <a href="https://github.com/Jaslin00" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.85rem; padding: 0.5rem 1rem;">
        <i class="fa-brands fa-github"></i> View GitHub Repositories
      </a>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeRunModal = function () {
  const modal = document.getElementById('runSpecsModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.closeRunModal();
  }
});
