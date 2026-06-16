// ================= DEFAULT PORTFOLIO DATA =================

// Lightweight default SVGs for beautiful initial loading without external files
const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><defs><radialGradient id="g" cx="50%" cy="40%" r="50%"><stop offset="0%" stop-color="%23818cf8"/><stop offset="100%" stop-color="%234338ca"/></radialGradient></defs><rect width="100" height="100" fill="url(%23g)"/><circle cx="50" cy="40" r="18" fill="%23ffffff" opacity="0.95"/><path d="M22,78 C22,60 34,55 50,55 C66,55 78,60 78,78" fill="%23ffffff" opacity="0.95"/><circle cx="50" cy="50" r="48" fill="none" stroke="%23ffffff" stroke-width="2" opacity="0.3"/></svg>`;

const DEFAULT_GALLERY = [
  {
    id: "g1",
    caption: "Rupiwize - Selected in Top 10 Teams at RBIH program",
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23312e81"/><stop offset="100%" stop-color="%231e1b4b"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><circle cx="200" cy="130" r="50" fill="%236366f1" opacity="0.2"/><path d="M180,150 L200,110 L220,150 Z" fill="%23818cf8"/><rect x="195" y="150" width="10" height="20" fill="%23818cf8"/><text x="50%" y="230" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="%23f1f0f7">Rupiwize FinTech</text><text x="50%" y="260" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23b0adc4">Smart Auto-Saving Dashboard</text></svg>`
  },
  {
    id: "g2",
    caption: "IoT Smart LPG System - Live Hardware Testing",
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23064e3b"/><stop offset="100%" stop-color="%23022c22"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><circle cx="200" cy="130" r="50" fill="%2310b981" opacity="0.2"/><circle cx="200" cy="130" r="25" fill="%2334d399"/><text x="50%" y="230" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="%23f1f0f7">Smart LPG IoT</text><text x="50%" y="260" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23b0adc4">ESP32 Sensor Interface</text></svg>`
  },
  {
    id: "g3",
    caption: "AI Resume Builder Interface Demo",
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23581c87"/><stop offset="100%" stop-color="%233b0764"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><circle cx="200" cy="130" r="50" fill="%23a855f7" opacity="0.2"/><rect x="180" y="105" width="40" height="50" rx="3" fill="%23c084fc"/><line x1="190" y1="120" x2="210" y2="120" stroke="%23581c87" stroke-width="3"/><line x1="190" y1="130" x2="210" y2="130" stroke="%23581c87" stroke-width="3"/><line x1="190" y1="140" x2="205" y2="140" stroke="%23581c87" stroke-width="3"/><text x="50%" y="230" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="%23f1f0f7">AI Resume Builder</text><text x="50%" y="260" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23b0adc4">ATS Scoring & Web UI</text></svg>`
  },
  {
    id: "g4",
    caption: "Full Stack Java Certification - Jspiders",
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2378350f"/><stop offset="100%" stop-color="%23451a03"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><circle cx="200" cy="130" r="50" fill="%23f59e0b" opacity="0.2"/><path d="M200,95 L225,145 L175,145 Z" fill="%23fbbf24"/><circle cx="200" cy="140" r="15" fill="%23d97706"/><text x="50%" y="230" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="%23f1f0f7">Java Certificate</text><text x="50%" y="260" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23b0adc4">Jspiders Training Completion</text></svg>`
  }
];

const DEFAULT_STATE = {
  theme: "dark",
  accent: "indigo",
  personal: {
    name: "Priya Prafulla",
    title: "Full Stack Java Developer",
    phone: "+91 90199 75051",
    email: "priyaprafulla31@gmail.com",
    location: "Ramanagara, Karnataka 562159",
    bio: "Entry-level Full Stack Java Developer with practical experience building end-to-end web applications using Core Java, Spring, Servlets, MySQL, HTML, CSS, and JavaScript. Recognized among the Top 10 teams in RBIH’s “100 Fintech Entrepreneurs in 100 Days” program for Rupiwize, a smart auto-saving fintech prototype that addressed Gen Z saving challenges. Strong interest in backend engineering, database design, REST API development, MVC architecture, OOP, and version-controlled application development with a focus on user-centric solutions.",
    linkedin: "https://linkedin.com/in/priya-prafulla-5933bb329",
    github: "https://github.com/priyaprafullaf",
    avatar: DEFAULT_AVATAR
  },
  metrics: {
    education: "B.E",
    cgpa: "8.5",
    projects: "3+",
    rank: "Top 10"
  },
  softSkills: [
    { name: "Articulate Communicator", desc: "Strong executive presence with clear communication.", icon: "fa-comments" },
    { name: "Persuasive Presenter", desc: "Audience-adaptive delivery for pitches and demos.", icon: "fa-chalkboard-user" },
    { name: "Agile & Composed", desc: "Performs under ambiguity and shifting project requirements.", icon: "fa-arrows-spin" },
    { name: "Self-Directed", desc: "Strong bias for ownership, initiative, and proactive problem solving.", icon: "fa-bullseye" },
    { name: "Dependable Collaborator", desc: "High accountability, follow-through, and teamwork orientation.", icon: "fa-users" },
    { name: "Proactive Learner", desc: "Intellectually curious with a focus on continuous tech improvement.", icon: "fa-graduation-cap" }
  ],
  skills: [
    {
      category: "Programming Languages",
      icon: "fa-terminal",
      items: [
        { name: "Java", level: 90 },
        { name: "SQL", level: 85 },
        { name: "JavaScript", level: 80 }
      ]
    },
    {
      category: "Backend Technologies",
      icon: "fa-server",
      items: [
        { name: "JDBC / Servlets", level: 85 },
        { name: "Spring Framework / Spring MVC", level: 80 },
        { name: "Hibernate", level: 75 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      category: "Frontend Technologies",
      icon: "fa-laptop-code",
      items: [
        { name: "HTML5 / CSS3", level: 90 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "React.js", level: 70 }
      ]
    },
    {
      category: "Databases & Tools",
      icon: "fa-database",
      items: [
        { name: "MySQL", level: 85 },
        { name: "Git & GitHub", level: 80 },
        { name: "Eclipse IDE / VS Code", level: 90 },
        { name: "Maven / JUnit", level: 75 }
      ]
    }
  ],
  experience: [
    {
      role: "Full Stack Java Developer Trainee",
      company: "Jspiders, Rajajinagar, Bengaluru",
      date: "Jan 2026 – May 2026",
      bullets: [
        "Built 2 full-stack modules using Core Java, Spring MVC, and MySQL, processing form data across REST API endpoints with under 2s response time.",
        "Translated 2+ feature requirements into backend modules, reducing integration errors by implementing structured MVC layers and reusable service classes.",
        "Resolved 10+ bugs across Spring Servlet and JDBC layers; maintained version history using Git with regular commits across 3 collaborative projects."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering - Computer Science & Engineering",
      college: "Government Engineering College, Ramanagara",
      date: "2022 – 2026",
      bullets: [
        "CGPA: 8.5 / 10",
        "Focused coursework on Software Engineering, Database Systems, Computer Networks, and Object-Oriented Design."
      ]
    }
  ],
  projects: [
    {
      name: "Smart Auto-Saving Banking App (Rupiwize) - Prototype",
      tech: "Java, Spring, MySQL, HTML, CSS, JavaScript",
      visual: DEFAULT_GALLERY[0].url,
      bullets: [
        "Gen Z users often struggle with consistent saving habits, requiring a simple digital tool that supports disciplined financial behavior.",
        "Designed round-off savings, scheduled deposits, and goal-based saving features with an interactive dashboard.",
        "Selected among the Top 10 teams from 7,000+ students across Karnataka in RBIH's '100 Fintech Entrepreneurs in 100 Days' program."
      ]
    },
    {
      name: "Smart LPG Pressure Monitoring System Using IoT",
      tech: "ESP32, HX711, MQ-6, Fire Sensor",
      visual: DEFAULT_GALLERY[1].url,
      bullets: [
        "LPG leakage, pressure variation, and fire hazards pose serious home safety risks that demand early detection.",
        "Designed an IoT monitoring solution integrating ESP32 with HX711 load cell, MQ-6 gas sensor, and fire sensor.",
        "Created a real-time web dashboard for live monitoring and instant alerts, enabling significantly faster response."
      ]
    },
    {
      name: "AI Resume Builder - Internship Project",
      tech: "Java, Spring Framework, MySQL, HTML, CSS, JavaScript",
      visual: DEFAULT_GALLERY[2].url,
      bullets: [
        "Developed a resume-building platform with ATS-based scoring, job-role matching, and live preview functionality.",
        "Implemented using Java, Spring, MySQL, MVC architecture, and JSON-based data flow.",
        "Improved keyword alignment, resume quality, and overall job-readiness for student users."
      ]
    }
  ],
  achievements: [
    { text: "Recognized among the Top 10 teams in RBIH’s '100 Fintech Entrepreneurs in 100 Days' program, selected from over 7,000 innovators.", date: "2025" },
    { text: "Volunteer at HDB Techceleration 2025, Suvarna Vidhana Soudha, Belagavi.", date: "2025" },
    { text: "Winner, District Science Mela for Best AR & VR Scientific Application.", date: "2024" },
    { text: "Secured 1st place in District-Level Elocution Competition.", date: "2025" },
    { text: "Secured 1st place in an analytical case competition for data analysis and presentation.", date: "2025" },
    { text: "Secured 2nd place in an Ideathon conducted at Dayananda Sagar College of Engineering.", date: "2023" }
  ],
  certifications: [
    { title: "Java Full Stack Course", authority: "Jspiders" },
    { title: "Diploma in Computer Science", authority: "NSDC" }
  ],
  gallery: DEFAULT_GALLERY
};

// State Manager
let state = {};

// ================= UTILITIES & PHOTO COMPRESSOR =================

// Loads state from localStorage or fallback to defaults
function initLocalStorage() {
  const localData = localStorage.getItem("priya_portfolio_state");
  if (localData) {
    try {
      state = JSON.parse(localData);
    } catch (e) {
      console.error("Could not parse saved details, resetting", e);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  } else {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

// Saves current state object to localStorage
function saveState() {
  localStorage.setItem("priya_portfolio_state", JSON.stringify(state));
}

// Client-side canvas image compressor to fit 5MB localStorage limits
function compressImage(file, maxWidth = 600, maxHeight = 600, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedBase64);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

// Generates background drifting particle sparks
function createParticles() {
  const container = document.getElementById("particleContainer");
  if (!container) return;
  
  // Clear any existing
  container.innerHTML = "";
  
  const width = window.innerWidth;
  const count = Math.min(Math.floor(width / 35), 45); // Adjust density based on screensize
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "bg-particle";
    
    // Set random values
    const randomLeft = Math.floor(Math.random() * 100);
    const randomDelay = Math.random() * 15;
    const randomDuration = 10 + Math.random() * 10;
    const randomScale = 0.5 + Math.random() * 1.5;
    
    particle.style.left = `${randomLeft}%`;
    particle.style.animationDelay = `${randomDelay}s`;
    particle.style.animationDuration = `${randomDuration}s`;
    particle.style.transform = `scale(${randomScale})`;
    
    container.appendChild(particle);
  }
}

// ================= RENDER ENGINES =================

function renderPortfolio() {
  // Update Theme & Accents
  document.documentElement.setAttribute("data-theme", state.theme);
  document.documentElement.setAttribute("data-accent", state.accent);

  // Theme Panel Buttons State
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-theme") === state.theme);
  });
  document.querySelectorAll(".accent-dot").forEach(dot => {
    dot.classList.toggle("active", dot.getAttribute("data-accent") === state.accent);
  });

  // Hero Section
  document.getElementById("heroName").innerText = state.personal.name;
  document.getElementById("heroTitle").innerText = state.personal.title;
  document.getElementById("heroDesc").innerText = state.personal.bio;
  document.getElementById("profileImage").src = state.personal.avatar;
  
  // Social link hrefs
  document.getElementById("heroLinkedin").href = state.personal.linkedin;
  document.getElementById("heroGithub").href = state.personal.github;
  document.getElementById("heroEmail").href = `mailto:${state.personal.email}`;
  document.getElementById("heroPhone").href = `tel:${state.personal.phone.replace(/\s+/g, '')}`;

  // Footer Logo/Name
  document.getElementById("footerName").innerText = state.personal.name;

  // About Section & Metrics
  document.getElementById("aboutBio").innerText = state.personal.bio;
  document.getElementById("metricEducation").innerText = state.metrics.education;
  document.getElementById("metricCgpa").innerText = state.metrics.cgpa;
  document.getElementById("metricProjects").innerText = state.metrics.projects;
  document.getElementById("metricRank").innerText = state.metrics.rank;

  // Soft Skills Grid
  const softGrid = document.getElementById("softSkillsGrid");
  softGrid.innerHTML = state.softSkills.map(skill => `
    <div class="soft-skill-card glass-card">
      <div class="soft-skill-icon"><i class="fa-solid ${skill.icon}"></i></div>
      <div class="soft-skill-info">
        <h4>${skill.name}</h4>
        <p>${skill.desc}</p>
      </div>
    </div>
  `).join('');

  // Skills
  const skillsContainer = document.getElementById("skillsContainer");
  skillsContainer.innerHTML = state.skills.map(cat => `
    <div class="skills-category-card glass-card">
      <h3><i class="fa-solid ${cat.icon}"></i> ${cat.category}</h3>
      <div class="skills-list">
        ${cat.items.map(skill => `
          <div class="skill-item">
            <div class="skill-info">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-percentage">${skill.level}%</span>
            </div>
            <div class="skill-bar-bg">
              <div class="skill-bar-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Trigger skill bar animations shortly after render
  setTimeout(() => {
    document.querySelectorAll(".skill-bar-fill").forEach(bar => {
      const level = bar.getAttribute("data-level");
      bar.style.width = `${level}%`;
    });
  }, 100);

  // Experience Timeline
  const expTimeline = document.getElementById("exp-timeline");
  expTimeline.innerHTML = state.experience.map((exp, idx) => `
    <div class="timeline-item">
      <div class="timeline-dot"><i class="fa-solid fa-briefcase"></i></div>
      <div class="timeline-card glass-card">
        <span class="timeline-date">${exp.date}</span>
        <h3>${exp.role}</h3>
        <div class="timeline-subtitle">${exp.company}</div>
        <ul>
          ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');

  // Education Timeline
  const eduTimeline = document.getElementById("edu-timeline");
  eduTimeline.innerHTML = state.education.map((edu, idx) => `
    <div class="timeline-item">
      <div class="timeline-dot"><i class="fa-solid fa-graduation-cap"></i></div>
      <div class="timeline-card glass-card">
        <span class="timeline-date">${edu.date}</span>
        <h3>${edu.degree}</h3>
        <div class="timeline-subtitle">${edu.college}</div>
        <ul>
          ${edu.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');

  // Projects Grid
  const projectsContainer = document.getElementById("projectsContainer");
  projectsContainer.innerHTML = state.projects.map(proj => {
    // Generate skill tag list
    const tags = proj.tech.split(',').map(t => t.trim());
    return `
      <div class="project-card glass-card">
        <div class="project-visual">
          <img src="${proj.visual}" alt="${proj.name}">
          <div class="project-tags">
            ${tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="project-info">
          <h3>${proj.name}</h3>
          <ul class="project-bullets">
            ${proj.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }).join('');

  // Gallery Grid
  const galleryContainer = document.getElementById("galleryContainer");
  galleryContainer.innerHTML = state.gallery.map(item => `
    <div class="gallery-item glass-card" data-id="${item.id}">
      <img src="${item.url}" alt="${item.caption}">
      <div class="gallery-overlay">
        <p class="gallery-caption">${item.caption}</p>
      </div>
      <div class="gallery-actions-overlay">
        <button class="gallery-action-btn delete" data-id="${item.id}" title="Remove image">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `).join('');

  // Attach Lightbox Listeners to Grid
  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", (e) => {
      // Avoid firing when clicking action buttons
      if (e.target.closest(".gallery-action-btn")) return;
      
      const itemId = item.getAttribute("data-id");
      const galleryObj = state.gallery.find(g => g.id === itemId);
      if (galleryObj) {
        showLightbox(galleryObj.url, galleryObj.caption);
      }
    });
  });

  // Attach Delete Item listeners
  document.querySelectorAll(".gallery-action-btn.delete").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-id");
      deleteGalleryItem(id);
    });
  });

  // Achievements List
  const achList = document.getElementById("achievementsList");
  achList.innerHTML = state.achievements.map(ach => `
    <div class="achievement-item glass-card">
      <div class="achievement-icon"><i class="fa-solid fa-trophy"></i></div>
      <p>${ach.text}</p>
      <span class="achievement-date">${ach.date}</span>
    </div>
  `).join('');

  // Certifications List
  const certList = document.getElementById("certificationsList");
  certList.innerHTML = state.certifications.map(cert => `
    <div class="certification-item glass-card">
      <div class="certification-info">
        <h4>${cert.title}</h4>
        <p>${cert.authority}</p>
      </div>
      <div class="certification-badge"><i class="fa-solid fa-stamp"></i></div>
    </div>
  `).join('');

  // Contact Info
  document.getElementById("contactEmail").innerText = state.personal.email;
  document.getElementById("contactPhone").innerText = state.personal.phone;
  document.getElementById("contactLocation").innerText = state.personal.location;
  document.getElementById("contactLinkedin").href = state.personal.linkedin;
  document.getElementById("contactGithub").href = state.personal.github;

  // Pre-fill Customizer panel inputs
  fillCustomizerInputs();
}

// Populates customizer inputs with current state data
function fillCustomizerInputs() {
  document.getElementById("editName").value = state.personal.name;
  document.getElementById("editTitle").value = state.personal.title;
  document.getElementById("editPhone").value = state.personal.phone;
  document.getElementById("editEmail").value = state.personal.email;
  document.getElementById("editLocation").value = state.personal.location;
  document.getElementById("editBio").value = state.personal.bio;
  document.getElementById("editMetricEdu").value = state.metrics.education;
  document.getElementById("editMetricCgpa").value = state.metrics.cgpa;
  document.getElementById("editLinkedin").value = state.personal.linkedin;
  document.getElementById("editGithub").value = state.personal.github;
}

// ================= VISUAL LIGHTBOX =================

function showLightbox(src, caption) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  lightboxImg.src = src;
  lightboxCaption.innerText = caption;
  lightbox.classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

// ================= CUSTOMIZER SYSTEM HANDLERS =================

function openCustomizer() {
  document.getElementById("customizerPanel").classList.add("open");
  document.getElementById("customizerOverlay").classList.add("open");
}

function closeCustomizer() {
  document.getElementById("customizerPanel").classList.remove("open");
  document.getElementById("customizerOverlay").classList.remove("open");
}

function applyThemeChange(theme) {
  state.theme = theme;
  saveState();
  renderPortfolio();
}

function applyAccentChange(accent) {
  state.accent = accent;
  saveState();
  renderPortfolio();
}

function saveCustomizerData() {
  // Update state properties from panel inputs
  state.personal.name = document.getElementById("editName").value.trim() || state.personal.name;
  state.personal.title = document.getElementById("editTitle").value.trim() || state.personal.title;
  state.personal.phone = document.getElementById("editPhone").value.trim() || state.personal.phone;
  state.personal.email = document.getElementById("editEmail").value.trim() || state.personal.email;
  state.personal.location = document.getElementById("editLocation").value.trim() || state.personal.location;
  state.personal.bio = document.getElementById("editBio").value.trim() || state.personal.bio;
  
  state.metrics.education = document.getElementById("editMetricEdu").value.trim() || state.metrics.education;
  state.metrics.cgpa = document.getElementById("editMetricCgpa").value.trim() || state.metrics.cgpa;
  
  state.personal.linkedin = document.getElementById("editLinkedin").value.trim() || state.personal.linkedin;
  state.personal.github = document.getElementById("editGithub").value.trim() || state.personal.github;

  saveState();
  renderPortfolio();
  closeCustomizer();
  
  alert("Portfolio changes applied successfully!");
}

function resetConfigToDefaults() {
  if (confirm("Are you sure you want to restore the factory default settings? All custom uploads, gallery pictures, and modifications will be cleared.")) {
    localStorage.removeItem("priya_portfolio_state");
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState();
    renderPortfolio();
    closeCustomizer();
    alert("Reset completed successfully!");
  }
}

// Exports configuration as a downloaded JSON file
function exportStateConfig() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `priya_portfolio_backup_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Handles files uploading for backup restore
function importStateConfig(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const importedData = JSON.parse(evt.target.result);
      
      // Simple validity check
      if (importedData.personal && importedData.skills && importedData.gallery) {
        state = importedData;
        saveState();
        renderPortfolio();
        alert("Configuration restored successfully!");
        closeCustomizer();
      } else {
        alert("Error: Selected JSON file does not appear to be a valid backup configuration.");
      }
    } catch (err) {
      alert("Error: Failed to parse backup file.");
      console.error(err);
    }
  };
  reader.readAsText(file);
}

// ================= DYNAMIC GALLERY CONTROLS =================

function openGalleryModal() {
  document.getElementById("galleryModal").classList.add("open");
}

function closeGalleryModal() {
  document.getElementById("galleryModal").classList.remove("open");
  document.getElementById("galleryAddForm").reset();
  document.getElementById("uploadFileName").innerText = "No file chosen";
}

async function handleNewGalleryItemSubmit(e) {
  e.preventDefault();
  
  const fileInput = document.getElementById("galleryImageUpload");
  const captionInput = document.getElementById("galleryImageCaption");
  const submitBtn = document.getElementById("gallerySubmitBtn");

  if (!fileInput.files || fileInput.files.length === 0) {
    alert("Please select an image file first.");
    return;
  }

  const file = fileInput.files[0];
  const caption = captionInput.value.trim();

  try {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Compressing Image...`;

    // Process & compress uploaded image using Canvas Helper
    const compressedBase64 = await compressImage(file, 600, 600, 0.7);

    // Create a new gallery record
    const newItem = {
      id: "g_" + Date.now(),
      caption: caption,
      url: compressedBase64
    };

    // Push into State and Save
    state.gallery.push(newItem);
    saveState();
    
    // Refresh page layout
    renderPortfolio();
    closeGalleryModal();
    alert("Successfully added new picture to gallery!");
  } catch (error) {
    console.error("Image uploading/compression failed:", error);
    alert("Failed to process image file. Ensure it is a valid format.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<i class="fa-solid fa-circle-check"></i> Add Photo`;
  }
}

function deleteGalleryItem(id) {
  if (confirm("Are you sure you want to remove this item from your gallery?")) {
    state.gallery = state.gallery.filter(item => item.id !== id);
    saveState();
    renderPortfolio();
  }
}

// Handles user profile pic upload
async function handleProfilePicUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const loaderWrapper = document.getElementById("profileImageWrapper");
    loaderWrapper.style.opacity = "0.7";

    // Compress to 300x300 for avatars to save memory
    const compressedBase64 = await compressImage(file, 300, 300, 0.85);

    state.personal.avatar = compressedBase64;
    saveState();
    renderPortfolio();
    
    loaderWrapper.style.opacity = "1";
    alert("Profile picture updated successfully!");
  } catch (err) {
    console.error("Profile picture update failed:", err);
    alert("Could not load image file.");
  }
}

// ================= EVENT LISTENER INITIALIZATION =================

document.addEventListener("DOMContentLoaded", () => {
  // Init local storage configuration
  initLocalStorage();
  
  // Render portfolio components
  renderPortfolio();
  
  // Spawn particles
  createParticles();
  window.addEventListener("resize", createParticles);

  // Navbar Scroll Styling
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Dynamic Navigation Active Highlight Tracker
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    let currentSectionId = "home";
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      if (window.scrollY >= secTop) {
        currentSectionId = sec.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
    });
  });

  // Mobile Menu Toggle Button
  const menuToggle = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinksContainer.classList.toggle("open");
    const isOpen = navLinksContainer.classList.contains("open");
    menuToggle.innerHTML = isOpen ? `<i class="fa-solid fa-xmark"></i>` : `<i class="fa-solid fa-bars"></i>`;
  });

  // Close Mobile Menu on Link Clicks
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
      menuToggle.innerHTML = `<i class="fa-solid fa-bars"></i>`;
    });
  });

  // Lightbox Modal Controls
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox" || e.target.id === "lightboxClose") {
      closeLightbox();
    }
  });

  // Customizer Drawer Triggers
  document.getElementById("customizerOpen").addEventListener("click", openCustomizer);
  document.getElementById("customizerClose").addEventListener("click", closeCustomizer);
  document.getElementById("customizerOverlay").addEventListener("click", closeCustomizer);

  // Theme Toggler Header Button
  document.getElementById("themeToggle").addEventListener("click", () => {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    applyThemeChange(nextTheme);
  });

  // Theme Panel Buttons
  document.getElementById("btnThemeDark").addEventListener("click", () => applyThemeChange("dark"));
  document.getElementById("btnThemeLight").addEventListener("click", () => applyThemeChange("light"));

  // Accent Color Picker Trigger
  document.querySelectorAll(".accent-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      applyAccentChange(dot.getAttribute("data-accent"));
    });
  });

  // Save/Reset Customizer Panel Trigger
  document.getElementById("customizerSaveBtn").addEventListener("click", saveCustomizerData);
  document.getElementById("btnResetConfig").addEventListener("click", resetConfigToDefaults);

  // Backup / Restore Data Listeners
  document.getElementById("btnExportConfig").addEventListener("click", exportStateConfig);
  document.getElementById("btnTriggerConfigImport").addEventListener("click", () => {
    document.getElementById("importConfigInput").click();
  });
  document.getElementById("importConfigInput").addEventListener("change", importStateConfig);

  // Timeline Tab Switcher
  document.querySelectorAll(".timeline-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".timeline-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".timeline-content").forEach(tc => tc.classList.remove("active"));

      tab.classList.add("active");
      const targetId = tab.getAttribute("data-target");
      document.getElementById(targetId).classList.add("active");
    });
  });

  // Gallery Modal Triggers
  document.getElementById("galleryAddBtn").addEventListener("click", openGalleryModal);
  document.getElementById("galleryModalClose").addEventListener("click", closeGalleryModal);
  document.getElementById("galleryModal").addEventListener("click", (e) => {
    if (e.target.id === "galleryModal" || e.target.id === "galleryModalClose") {
      closeGalleryModal();
    }
  });

  // Gallery File Picker Dropzone Layout Interaction
  const dropzone = document.getElementById("galleryDropzone");
  const fileInput = document.getElementById("galleryImageUpload");
  const fileNameDisplay = document.getElementById("uploadFileName");

  dropzone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      fileNameDisplay.innerText = fileInput.files[0].name;
    }
  });

  // Dropzone drag-over feedback
  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      fileNameDisplay.innerText = e.dataTransfer.files[0].name;
    }
  });

  // Gallery Addition Form Submit
  document.getElementById("galleryAddForm").addEventListener("submit", handleNewGalleryItemSubmit);

  // Profile Picture Upload Handler
  document.getElementById("profileUpload").addEventListener("change", handleProfilePicUpload);

  // Contact Form Submission Handler
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("formName").value.trim();
    const email = document.getElementById("formEmail").value.trim();
    const subject = document.getElementById("formSubject").value.trim();
    const message = document.getElementById("formMessage").value.trim();

    alert(`Thank you, ${name}! Your message regarding "${subject}" has been successfully logged (demo submit). Priya will get in touch with you shortly.`);
    document.getElementById("contactForm").reset();
  });
});
