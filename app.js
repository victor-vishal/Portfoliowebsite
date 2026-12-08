/* ==========================================================================
   VISHAL PANDEY // RETRO GAMING PORTFOLIO LOGIC & DATA
   Grounded strictly in Vishal Pandey Resume.pdf
   ========================================================================== */

(() => {
  "use strict";

  const RESUME_SUMMARY =
    "Third-year B.Tech student (Computer Science, Data Science) with a working foundation in C++ (STL), Python and OOPs, and hands-on project experience across Python, web development and AWS. Strengthening DSA and DBMS through daily practice pushed to GitHub. Seeking an internship to apply my skills and keep growing.";

  const SKILLS = [
    // Programming
    {
      name: "C++ (STL)",
      category: "programming",
      catLabel: "PROGRAMMING",
      glyph: "⚔",
      rank: "CORE",
      desc: "Working foundation in C++ and Standard Template Library, applied in daily DSA practice pushed to GitHub.",
      tags: ["Programming", "DSA", "STL"],
    },
    {
      name: "Python (NumPy, Pandas)",
      category: "programming",
      catLabel: "PROGRAMMING",
      glyph: "🐍",
      rank: "CORE",
      desc: "Used across data science coursework, automation, and real-time computer vision in Hand Gesture Control.",
      tags: ["Programming", "NumPy", "Pandas"],
    },
    // Core CS
    {
      name: "OOPs",
      category: "core",
      catLabel: "CORE CS",
      glyph: "◈",
      rank: "CORE",
      desc: "Object-oriented programming principles applied across C++ and Python development.",
      tags: ["Core CS", "C++", "Python"],
    },
    {
      name: "DSA",
      category: "core",
      catLabel: "CORE CS",
      glyph: "❖",
      rank: "DAILY",
      desc: "Strengthening Data Structures & Algorithms through daily problem solving pushed to GitHub.",
      tags: ["Core CS", "GitHub Daily"],
    },
    {
      name: "DBMS",
      category: "core",
      catLabel: "CORE CS",
      glyph: "⛁",
      rank: "DAILY",
      desc: "Database Management Systems strengthened through daily practice and applied in SECMS and focusFlow.",
      tags: ["Core CS", "Databases"],
    },
    {
      name: "Operating Systems",
      category: "core",
      catLabel: "CORE CS",
      glyph: "⚙",
      rank: "CS",
      desc: "Core Computer Science foundation in operating systems concepts from B.Tech CS curriculum.",
      tags: ["Core CS", "Systems"],
    },
    {
      name: "Software Engineering",
      category: "core",
      catLabel: "CORE CS",
      glyph: "📐",
      rank: "CS",
      desc: "Core Computer Science foundation in software engineering practices and structured project builds.",
      tags: ["Core CS", "Lifecycle"],
    },
    // Web & Design
    {
      name: "HTML & CSS",
      category: "web",
      catLabel: "WEB & DESIGN",
      glyph: "🧱",
      rank: "BUILD",
      desc: "Semantic web layout and responsive styling used to craft web applications including Weather App.",
      tags: ["Web & Design", "Frontend"],
    },
    {
      name: "Figma & UI/UX Design",
      category: "web",
      catLabel: "WEB & DESIGN",
      glyph: "🎨",
      rank: "DESIGN",
      desc: "Interface prototyping and UI/UX design, reinforced by the VisionCraft UI/UX Bootcamp Certificate of Excellence.",
      tags: ["Web & Design", "VisionCraft"],
    },
    // Project Exposure
    {
      name: "JavaScript",
      category: "exposure",
      catLabel: "PROJECT EXPOSURE",
      glyph: "⚡",
      rank: "PROJ",
      desc: "Client-side scripting and live API integration demonstrated in the OpenWeather-powered Weather App.",
      tags: ["Project Exposure", "REST APIs"],
    },
    {
      name: "PHP & XAMPP",
      category: "exposure",
      catLabel: "PROJECT EXPOSURE",
      glyph: "🐘",
      rank: "PROJ",
      desc: "Server-side web application development used to build SECMS – College Management System on XAMPP.",
      tags: ["Project Exposure", "SECMS"],
    },
    {
      name: "OpenCV & MediaPipe",
      category: "exposure",
      catLabel: "PROJECT EXPOSURE",
      glyph: "👁",
      rank: "CV",
      desc: "Real-time webcam hand-gesture recognition pipeline combined with PyAutoGUI in Hand Gesture Control.",
      tags: ["Project Exposure", "Computer Vision"],
    },
    {
      name: "AWS (S3, Lambda)",
      category: "exposure",
      catLabel: "PROJECT EXPOSURE",
      glyph: "☁",
      rank: "CLOUD",
      desc: "Static hosting on AWS S3 and serverless Lambda functions processing student records in focusFlow.",
      tags: ["Project Exposure", "focusFlow"],
    },
    {
      name: "REST APIs",
      category: "exposure",
      catLabel: "PROJECT EXPOSURE",
      glyph: "🔌",
      rank: "API",
      desc: "Fetching and handling live JSON responses from external endpoints such as OpenWeather API.",
      tags: ["Project Exposure", "Weather App"],
    },
    // Tools
    {
      name: "Git & GitHub",
      category: "tools",
      catLabel: "TOOLS",
      glyph: "⎇",
      rank: "DAILY",
      desc: "Version control and daily DSA/DBMS practice tracking pushed to github.com/victor-vishal.",
      tags: ["Tools", "Version Control"],
    },
    {
      name: "VS Code",
      category: "tools",
      catLabel: "TOOLS",
      glyph: "⌨",
      rank: "EQUIP",
      desc: "Primary code editor for C++, Python, web development, and project builds.",
      tags: ["Tools", "IDE"],
    },
    {
      name: "Google Stitch & Figma",
      category: "tools",
      catLabel: "TOOLS",
      glyph: "✦",
      rank: "TOOL",
      desc: "UI ideation and visual design workflow tools used alongside web development.",
      tags: ["Tools", "UI/UX"],
    },
    {
      name: "MS Office & Filmora",
      category: "tools",
      catLabel: "TOOLS",
      glyph: "🎬",
      rank: "TOOL",
      desc: "Documentation, presentations, and video editing toolkit for academic and project delivery.",
      tags: ["Tools", "Productivity"],
    },
    // AI-Assisted Development
    {
      name: "Antigravity IDE",
      category: "ai",
      catLabel: "AI-ASSISTED DEV",
      glyph: "🚀",
      rank: "AI",
      desc: "Agentic AI-assisted IDE used to accelerate coding, debugging, and project workflows.",
      tags: ["AI-Assisted Development"],
    },
    {
      name: "Gemini",
      category: "ai",
      catLabel: "AI-ASSISTED DEV",
      glyph: "✧",
      rank: "AI",
      desc: "AI assistant used for technical exploration, problem breakdown, and code iteration.",
      tags: ["AI-Assisted Development"],
    },
    {
      name: "Claude & ChatGPT",
      category: "ai",
      catLabel: "AI-ASSISTED DEV",
      glyph: "🤖",
      rank: "AI",
      desc: "AI coding and reasoning assistants leveraged in modern AI-assisted development workflows.",
      tags: ["AI-Assisted Development"],
    },
  ];

  const PROJECTS = [
    {
      code: "MISSION 01",
      title: "Hand Gesture Control",
      subtitle: "Real-Time Computer Vision Controller",
      summary:
        "Controls computer actions through real-time hand-gesture recognition from a webcam feed.",
      stack: ["Python", "OpenCV", "MediaPipe", "NumPy", "PyAutoGUI"],
      status: "CLEARED",
      art: `<svg viewBox="0 0 16 16" width="44" height="44" shape-rendering="crispEdges">
        <rect x="7" y="2" width="2" height="6" fill="#38f98a"/>
        <rect x="4" y="4" width="2" height="5" fill="#38f98a"/>
        <rect x="10" y="3" width="2" height="6" fill="#38f98a"/>
        <rect x="12" y="5" width="2" height="5" fill="#36e2f8"/>
        <rect x="4" y="9" width="9" height="5" fill="#ffd447"/>
        <rect x="2" y="8" width="2" height="3" fill="#ffd447"/>
      </svg>`,
    },
    {
      code: "MISSION 02",
      title: "focusFlow – Pomodoro Suite + Student Record Uploader",
      subtitle: "Serverless AWS Productivity & Data Suite",
      summary:
        "Learning project: Pomodoro productivity suite hosted on AWS S3, with Lambda functions processing student records and storing them in an AWS database.",
      stack: ["AWS S3", "AWS Lambda", "AWS Database"],
      status: "CLEARED",
      art: `<svg viewBox="0 0 16 16" width="44" height="44" shape-rendering="crispEdges">
        <rect x="4" y="3" width="8" height="3" fill="#36e2f8"/>
        <rect x="2" y="5" width="12" height="3" fill="#36e2f8"/>
        <rect x="5" y="9" width="6" height="5" fill="#ffd447"/>
        <rect x="7" y="10" width="2" height="3" fill="#0a0c16"/>
        <rect x="9" y="11" width="2" height="1" fill="#ff4f6d"/>
      </svg>`,
    },
    {
      code: "MISSION 03",
      title: "SECMS – College Management System",
      subtitle: "Campus Web Application",
      summary:
        "College management web application built in PHP and run on a local XAMPP server.",
      stack: ["PHP", "XAMPP"],
      status: "CLEARED",
      art: `<svg viewBox="0 0 16 16" width="44" height="44" shape-rendering="crispEdges">
        <rect x="2" y="5" width="12" height="2" fill="#ffd447"/>
        <rect x="4" y="3" width="8" height="2" fill="#ffd447"/>
        <rect x="3" y="7" width="2" height="6" fill="#9d7bff"/>
        <rect x="7" y="7" width="2" height="6" fill="#9d7bff"/>
        <rect x="11" y="7" width="2" height="6" fill="#9d7bff"/>
        <rect x="2" y="13" width="12" height="2" fill="#38f98a"/>
      </svg>`,
    },
    {
      code: "MISSION 04",
      title: "Weather App",
      subtitle: "Live REST API Forecast Client",
      summary:
        "Simple weather web app that fetches live weather data from the OpenWeather API.",
      stack: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
      status: "CLEARED",
      art: `<svg viewBox="0 0 16 16" width="44" height="44" shape-rendering="crispEdges">
        <rect x="3" y="3" width="5" height="5" fill="#ffd447"/>
        <rect x="6" y="7" width="7" height="4" fill="#eef2ff"/>
        <rect x="4" y="8" width="9" height="4" fill="#36e2f8"/>
        <rect x="5" y="13" width="1" height="2" fill="#36e2f8"/>
        <rect x="8" y="13" width="1" height="2" fill="#36e2f8"/>
        <rect x="11" y="13" width="1" height="2" fill="#36e2f8"/>
      </svg>`,
    },
  ];

  const CERTIFICATIONS = [
    {
      title: "Web Development Workshop",
      org: "ITM Gwalior, conducted at VED Foundation",
      status: "JUN 2026",
      badgeClass: "tag-green",
      icon: "🏆",
    },
    {
      title: "UI/UX Bootcamp – Certificate of Excellence",
      org: "VisionCraft",
      status: "MAY 2025",
      badgeClass: "tag-gold",
      icon: "🎖",
    },
    {
      title: "Google Cloud Skills Boost – Arcade Program",
      org: "Google Cloud Skills Boost",
      status: "IN PROGRESS",
      badgeClass: "tag-cyan",
      icon: "☁",
    },
    {
      title: "Deloitte Data Analytics Job Simulation",
      org: "Virtual simulation; data visualization in Tableau",
      status: "COMPLETED",
      badgeClass: "tag-green",
      icon: "📊",
    },
    {
      title: "Programming Fundamentals using Python",
      org: "Certification",
      status: "COMPLETED",
      badgeClass: "tag-green",
      icon: "🐍",
    },
    {
      title: "C Programming Comprehensive Training Bundle",
      org: "Training Bundle",
      status: "COMPLETED",
      badgeClass: "tag-green",
      icon: "⚙",
    },
  ];

  /* --------------------------------------------------------------------------
     8-BIT WEB AUDIO CHIPTUNE SYNTHESIZER (NO EXTERNAL ASSETS)
     -------------------------------------------------------------------------- */
  let sfxEnabled = false;
  let audioCtx = null;

  function playTone(freq, duration = 0.07, type = "square", volume = 0.05) {
    if (!sfxEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(volume, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors on restricted environments
    }
  }

  function playCoinSfx() {
    playTone(987.77, 0.06, "square", 0.04);
    setTimeout(() => playTone(1318.51, 0.12, "square", 0.04), 55);
  }

  function playHitSfx() {
    playTone(180, 0.14, "sawtooth", 0.05);
  }

  function playPowerupSfx() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.08, "square", 0.045), i * 65);
    });
  }

  /* --------------------------------------------------------------------------
     TOAST HELPER
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* --------------------------------------------------------------------------
     THEME, CRT & SFX CONTROLS
     -------------------------------------------------------------------------- */
  const THEMES = [
    { id: "arcade", label: "NEON" },
    { id: "snes", label: "SNES" },
    { id: "pocket", label: "POCKET" },
  ];
  let themeIdx = 0;

  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const crtToggle = document.getElementById("crtToggle");
  const crtLabel = document.getElementById("crtLabel");
  const sfxToggle = document.getElementById("sfxToggle");
  const sfxLabel = document.getElementById("sfxLabel");

  themeToggle?.addEventListener("click", () => {
    themeIdx = (themeIdx + 1) % THEMES.length;
    const next = THEMES[themeIdx];
    document.documentElement.setAttribute("data-theme", next.id);
    if (themeLabel) themeLabel.textContent = next.label;
    playTone(660, 0.06);
    showToast(`PALETTE SWITCHED TO ${next.label}`);
  });

  crtToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-crt") === "on";
    const next = current ? "off" : "on";
    document.documentElement.setAttribute("data-crt", next);
    if (crtLabel) crtLabel.textContent = next.toUpperCase();
    crtToggle.setAttribute("aria-pressed", String(!current));
    playTone(540, 0.05);
  });

  sfxToggle?.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    if (sfxLabel) sfxLabel.textContent = sfxEnabled ? "ON" : "OFF";
    sfxToggle.setAttribute("aria-pressed", String(sfxEnabled));
    if (sfxEnabled) playCoinSfx();
  });

  /* --------------------------------------------------------------------------
     MOBILE MENU & SCROLL SPY
     -------------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  mobileMenuBtn?.addEventListener("click", () => {
    const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
    if (mobileNav) mobileNav.hidden = expanded;
    playTone(480, 0.05);
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileNav) mobileNav.hidden = true;
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  const navChips = Array.from(document.querySelectorAll(".nav-chip"));
  const sections = navChips
    .map((chip) => document.getElementById(chip.dataset.section))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navChips.forEach((c) =>
              c.classList.toggle("active", c.dataset.section === entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* --------------------------------------------------------------------------
     RPG DIALOG TYPEWRITER
     -------------------------------------------------------------------------- */
  const dialogTextEl = document.getElementById("rpgDialogText");
  const replayTypeBtn = document.getElementById("replayTypeBtn");
  let typeTimer = null;

  function runTypewriter() {
    if (!dialogTextEl) return;
    clearInterval(typeTimer);
    let idx = 0;
    dialogTextEl.textContent = "";
    typeTimer = setInterval(() => {
      idx += 3;
      dialogTextEl.textContent = RESUME_SUMMARY.slice(0, idx);
      if (idx >= RESUME_SUMMARY.length) {
        dialogTextEl.textContent = RESUME_SUMMARY;
        clearInterval(typeTimer);
      }
    }, 18);
  }

  replayTypeBtn?.addEventListener("click", () => {
    playTone(587.33, 0.06);
    runTypewriter();
  });

  /* --------------------------------------------------------------------------
     SKILL INVENTORY RENDERER & INSPECTOR
     -------------------------------------------------------------------------- */
  const skillGrid = document.getElementById("skillGrid");
  const filterTabs = document.querySelectorAll("[data-skill-filter]");
  const inspectorCat = document.getElementById("inspectorCat");
  const inspectorIcon = document.getElementById("inspectorIcon");
  const inspectorTitle = document.getElementById("inspectorTitle");
  const inspectorDesc = document.getElementById("inspectorDesc");
  const inspectorMeta = document.getElementById("inspectorMeta");

  let activeFilter = "all";
  let selectedSkillName = SKILLS[0].name;

  function inspectSkill(skill) {
    selectedSkillName = skill.name;
    if (inspectorCat) inspectorCat.textContent = skill.catLabel;
    if (inspectorIcon) inspectorIcon.textContent = skill.glyph;
    if (inspectorTitle) inspectorTitle.textContent = skill.name;
    if (inspectorDesc) inspectorDesc.textContent = skill.desc;
    if (inspectorMeta) {
      inspectorMeta.innerHTML = skill.tags
        .map((t) => `<span class="loot-pill">${t}</span>`)
        .join("");
    }
    document.querySelectorAll(".skill-slot").forEach((el) => {
      el.classList.toggle("selected", el.dataset.name === skill.name);
    });
  }

  function renderSkills() {
    if (!skillGrid) return;
    const filtered =
      activeFilter === "all"
        ? SKILLS
        : SKILLS.filter((s) => s.category === activeFilter);

    skillGrid.innerHTML = "";
    filtered.forEach((skill) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `skill-slot${skill.name === selectedSkillName ? " selected" : ""}`;
      btn.dataset.name = skill.name;
      btn.innerHTML = `
        <div class="slot-top">
          <span class="slot-glyph" aria-hidden="true">${skill.glyph}</span>
          <span>${skill.rank}</span>
        </div>
        <div class="slot-name">${skill.name}</div>
        <div class="slot-cat">${skill.catLabel}</div>
      `;
      btn.addEventListener("click", () => {
        playTone(740, 0.05);
        inspectSkill(skill);
      });
      skillGrid.appendChild(btn);
    });

    if (filtered.length && !filtered.some((s) => s.name === selectedSkillName)) {
      inspectSkill(filtered[0]);
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFilter = tab.dataset.skillFilter || "all";
      filterTabs.forEach((t) => t.classList.toggle("active", t === tab));
      playTone(620, 0.05);
      renderSkills();
    });
  });

  renderSkills();
  inspectSkill(SKILLS[0]);

  /* --------------------------------------------------------------------------
     QUEST LOG (PROJECTS) & MISSION MODAL
     -------------------------------------------------------------------------- */
  const questsGrid = document.getElementById("questsGrid");
  const questModal = document.getElementById("questModal");
  const modalCode = document.getElementById("modalCode");
  const modalArt = document.getElementById("modalArt");
  const modalTitle = document.getElementById("modalTitle");
  const modalRole = document.getElementById("modalRole");
  const modalSummary = document.getElementById("modalSummary");
  const modalStack = document.getElementById("modalStack");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");

  function openQuestModal(project) {
    if (!questModal) return;
    if (modalCode) modalCode.textContent = `${project.code} // ${project.status}`;
    if (modalArt) modalArt.innerHTML = project.art;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalRole) modalRole.textContent = project.subtitle;
    if (modalSummary) modalSummary.textContent = project.summary;
    if (modalStack) {
      modalStack.innerHTML = project.stack
        .map((tech) => `<span class="loot-pill">${tech}</span>`)
        .join("");
    }
    questModal.hidden = false;
    closeModalBtn?.focus();
    playCoinSfx();
  }

  function closeQuestModal() {
    if (!questModal) return;
    questModal.hidden = true;
    playTone(440, 0.05);
  }

  closeModalBtn?.addEventListener("click", closeQuestModal);
  modalDoneBtn?.addEventListener("click", closeQuestModal);
  questModal?.addEventListener("click", (e) => {
    if (e.target === questModal) closeQuestModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && questModal && !questModal.hidden) {
      closeQuestModal();
    }
  });

  if (questsGrid) {
    PROJECTS.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "pixel-panel quest-card";
      card.innerHTML = `
        <div class="panel-title-bar">
          <span>${proj.code}</span>
          <span class="tag-green">${proj.status}</span>
        </div>
        <div class="quest-head">
          <div class="quest-art" aria-hidden="true">${proj.art}</div>
          <div>
            <h3 class="quest-title">${proj.title}</h3>
            <p class="quest-subtitle">${proj.subtitle}</p>
          </div>
        </div>
        <div class="quest-body">
          <p class="quest-desc">${proj.summary}</p>
          <div class="stack-pills">
            ${proj.stack.map((s) => `<span class="loot-pill">${s}</span>`).join("")}
          </div>
          <div class="quest-footer">
            <button class="arcade-btn primary small inspect-quest-btn" type="button">MISSION BRIEF</button>
            <a href="https://github.com/victor-vishal" target="_blank" rel="noopener noreferrer" class="arcade-btn small">GITHUB ↗</a>
          </div>
        </div>
      `;
      card.querySelector(".inspect-quest-btn")?.addEventListener("click", () => {
        openQuestModal(proj);
      });
      questsGrid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     TROPHY ROOM (CERTIFICATIONS)
     -------------------------------------------------------------------------- */
  const trophiesGrid = document.getElementById("trophiesGrid");
  if (trophiesGrid) {
    CERTIFICATIONS.forEach((cert) => {
      const card = document.createElement("article");
      card.className = "pixel-panel trophy-card";
      card.innerHTML = `
        <div class="trophy-top">
          <span class="trophy-icon" aria-hidden="true">${cert.icon}</span>
          <span class="${cert.badgeClass}">${cert.status}</span>
        </div>
        <h3 class="trophy-title">${cert.title}</h3>
        <p class="trophy-org">${cert.org}</p>
      `;
      trophiesGrid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     COPY EMAIL & COMMS DISPATCH
     -------------------------------------------------------------------------- */
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      playCoinSfx();
      showToast(`${label} COPIED TO CLIPBOARD!`);
    } catch {
      showToast(`COPY FAILED — VALUE: ${text}`);
    }
  }

  document.getElementById("copyEmailHero")?.addEventListener("click", () => {
    copyText("victorvishal12@gmail.com", "EMAIL");
  });

  document.getElementById("copyEmailContact")?.addEventListener("click", () => {
    copyText("victorvishal12@gmail.com", "EMAIL");
  });

  const commsForm = document.getElementById("commsForm");
  const copyMsgBtn = document.getElementById("copyMsgBtn");

  function buildMessagePayload() {
    const name = document.getElementById("senderName")?.value.trim() || "Player";
    const subject =
      document.getElementById("senderSubject")?.value.trim() || "Portfolio Inquiry";
    const msg = document.getElementById("senderMessage")?.value.trim() || "";
    return { name, subject, msg };
  }

  commsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, subject, msg } = buildMessagePayload();
    const mailtoUrl = `mailto:victorvishal12@gmail.com?subject=${encodeURIComponent(
      `[Portfolio] ${subject} - from ${name}`
    )}&body=${encodeURIComponent(`Hi Vishal,\n\n${msg}\n\n— ${name}`)}`;
    playPowerupSfx();
    window.location.href = mailtoUrl;
    showToast("LAUNCHING EMAIL CLIENT...");
  });

  copyMsgBtn?.addEventListener("click", () => {
    const { name, subject, msg } = buildMessagePayload();
    if (!msg) {
      showToast("WRITE A TRANSMISSION FIRST!");
      return;
    }
    copyText(`To: victorvishal12@gmail.com\nSubject: ${subject}\nFrom: ${name}\n\n${msg}`, "MESSAGE");
  });

  /* --------------------------------------------------------------------------
     PLAYABLE MINI-GAME: BYTE RUNNER (HTML5 CANVAS)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById("arcadeCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const gameScoreEl = document.getElementById("gameScore");
  const gameHighScoreEl = document.getElementById("gameHighScore");
  const gameLivesEl = document.getElementById("gameLives");
  const gameOverlay = document.getElementById("gameOverlay");
  const overlayTitle = gameOverlay?.querySelector(".overlay-title");
  const gameStartBtn = document.getElementById("gameStartBtn");
  const overlayStartBtn = document.getElementById("overlayStartBtn");
  const moveLeftBtn = document.getElementById("moveLeftBtn");
  const moveRightBtn = document.getElementById("moveRightBtn");

  const HIGH_KEY = "vishal_retro_high_score";
  let highScore = Number(localStorage.getItem(HIGH_KEY) || "0");
  if (gameHighScoreEl) gameHighScoreEl.textContent = String(highScore).padStart(3, "0");

  const game = {
    running: false,
    score: 0,
    lives: 3,
    playerX: 356,
    playerW: 48,
    playerH: 26,
    speed: 6.5,
    keys: { left: false, right: false },
    items: [],
    spawnTimer: 0,
    rafId: null,
  };

  function updateGameHud() {
    if (gameScoreEl) gameScoreEl.textContent = String(game.score).padStart(3, "0");
    if (gameHighScoreEl) gameHighScoreEl.textContent = String(highScore).padStart(3, "0");
    if (gameLivesEl) {
      gameLivesEl.textContent = "♥".repeat(Math.max(0, game.lives)) || "---";
    }
  }

  function spawnItem() {
    if (!canvas) return;
    const roll = Math.random();
    let kind = "coin";
    if (roll > 0.72) kind = "bug";
    else if (roll > 0.56) kind = "gem";

    game.items.push({
      x: 20 + Math.random() * (canvas.width - 40),
      y: -18,
      size: 20,
      vy: 2.6 + Math.min(3.5, game.score / 120) + Math.random() * 1.4,
      kind,
    });
  }

  function drawScene() {
    if (!ctx || !canvas) return;
    ctx.fillStyle = "#060811";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle pixel stars
    ctx.fillStyle = "rgba(54, 226, 248, 0.25)";
    for (let x = 24; x < canvas.width; x += 64) {
      ctx.fillRect(x, (x * 7) % (canvas.height - 50), 2, 2);
    }

    // Floor line
    ctx.fillStyle = "#38f98a";
    ctx.fillRect(0, canvas.height - 16, canvas.width, 4);

    // Draw player (Pixel Hero Ship / Catcher)
    const py = canvas.height - 46;
    ctx.fillStyle = "#5e43f3";
    ctx.fillRect(game.playerX, py + 8, game.playerW, 14);
    ctx.fillStyle = "#36e2f8";
    ctx.fillRect(game.playerX + 8, py, game.playerW - 16, 10);
    ctx.fillStyle = "#ffd447";
    ctx.fillRect(game.playerX + 18, py + 12, 12, 6);

    // Draw falling items
    game.items.forEach((it) => {
      if (it.kind === "coin") {
        ctx.fillStyle = "#ffd447";
        ctx.fillRect(it.x, it.y, it.size, it.size);
        ctx.fillStyle = "#fff2a6";
        ctx.fillRect(it.x + 5, it.y + 4, 4, 12);
      } else if (it.kind === "gem") {
        ctx.fillStyle = "#36e2f8";
        ctx.fillRect(it.x + 4, it.y, 12, 20);
        ctx.fillRect(it.x, it.y + 4, 20, 12);
        ctx.fillStyle = "#eef2ff";
        ctx.fillRect(it.x + 7, it.y + 6, 4, 4);
      } else {
        // Red Bug Gremlin
        ctx.fillStyle = "#ff4f6d";
        ctx.fillRect(it.x + 2, it.y + 4, 16, 14);
        ctx.fillRect(it.x, it.y + 8, 20, 6);
        ctx.fillStyle = "#060811";
        ctx.fillRect(it.x + 5, it.y + 8, 3, 3);
        ctx.fillRect(it.x + 12, it.y + 8, 3, 3);
      }
    });
  }

  function stepGame() {
    if (!game.running || !canvas) return;

    if (game.keys.left) game.playerX -= game.speed;
    if (game.keys.right) game.playerX += game.speed;
    game.playerX = Math.max(8, Math.min(canvas.width - game.playerW - 8, game.playerX));

    game.spawnTimer += 1;
    if (game.spawnTimer >= 34) {
      game.spawnTimer = 0;
      spawnItem();
    }

    const py = canvas.height - 46;
    for (let i = game.items.length - 1; i >= 0; i -= 1) {
      const it = game.items[i];
      it.y += it.vy;

      const hitPlayer =
        it.x < game.playerX + game.playerW &&
        it.x + it.size > game.playerX &&
        it.y + it.size > py &&
        it.y < py + game.playerH;

      if (hitPlayer) {
        if (it.kind === "bug") {
          game.lives -= 1;
          playHitSfx();
        } else {
          game.score += it.kind === "gem" ? 25 : 10;
          if (game.score > highScore) {
            highScore = game.score;
            localStorage.setItem(HIGH_KEY, String(highScore));
          }
          playCoinSfx();
        }
        game.items.splice(i, 1);
        updateGameHud();

        if (game.lives <= 0) {
          endGame();
          return;
        }
      } else if (it.y > canvas.height) {
        game.items.splice(i, 1);
      }
    }

    drawScene();
    game.rafId = requestAnimationFrame(stepGame);
  }

  function startGame() {
    if (!canvas) return;
    cancelAnimationFrame(game.rafId);
    game.running = true;
    game.score = 0;
    game.lives = 3;
    game.items = [];
    game.spawnTimer = 0;
    game.playerX = canvas.width / 2 - game.playerW / 2;
    if (gameOverlay) gameOverlay.hidden = true;
    updateGameHud();
    playPowerupSfx();
    game.rafId = requestAnimationFrame(stepGame);
  }

  function endGame() {
    game.running = false;
    cancelAnimationFrame(game.rafId);
    drawScene();
    if (overlayTitle) {
      overlayTitle.textContent = `GAME OVER // SCORE: ${game.score}`;
    }
    if (overlayStartBtn) overlayStartBtn.textContent = "PLAY AGAIN";
    if (gameOverlay) gameOverlay.hidden = false;
  }

  gameStartBtn?.addEventListener("click", startGame);
  overlayStartBtn?.addEventListener("click", startGame);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") game.keys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") game.keys.right = true;
  });

  document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") game.keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") game.keys.right = false;
  });

  function bindHoldButton(btn, dir) {
    if (!btn) return;
    const set = (val) => {
      game.keys[dir] = val;
    };
    btn.addEventListener("mousedown", () => set(true));
    btn.addEventListener("mouseup", () => set(false));
    btn.addEventListener("mouseleave", () => set(false));
    btn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      set(true);
    }, { passive: false });
    btn.addEventListener("touchend", () => set(false));
  }

  bindHoldButton(moveLeftBtn, "left");
  bindHoldButton(moveRightBtn, "right");
  drawScene();

  /* --------------------------------------------------------------------------
     KONAMI CODE EASTER EGG (↑ ↑ ↓ ↓ ← → ← → B A)
     -------------------------------------------------------------------------- */
  const KONAMI = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  let konamiPos = 0;

  document.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === KONAMI[konamiPos]) {
      konamiPos += 1;
      if (konamiPos === KONAMI.length) {
        konamiPos = 0;
        if (!sfxEnabled) {
          sfxEnabled = true;
          if (sfxLabel) sfxLabel.textContent = "ON";
          sfxToggle?.setAttribute("aria-pressed", "true");
        }
        playPowerupSfx();
        highScore = Math.max(highScore, 999);
        localStorage.setItem(HIGH_KEY, String(highScore));
        updateGameHud();
        showToast("KONAMI UNLOCKED! +999 XP & HIGH SCORE BOOST!");
      }
    } else {
      konamiPos = key === KONAMI[0] ? 1 : 0;
    }
  });
})();
