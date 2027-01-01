/* =====================================================================
   Bayu Aji Wahyu Utomo — Multi-View Portfolio Logic
   Unified Split-Screen Work Showcase · Hash Routing · EN/ID Bilingual
   ===================================================================== */

const EMAIL = "bayuajiwahyuutama@gmail.com";

const I18N = {
  en: {
    "a11y.skip": "Skip to content",
    "opening.coord": "Purwakarta, ID — Mechatronics & AI",
    "opening.hint": "Portfolio Archive",
    "opening.enter": "Enter",

    "nav.backRoom": "Back to Room",
    "nav.backRoom": "Back to Room",
    "nav.background": "Background",
    "nav.contact": "Contact",

    "home.meta": "Purwakarta, ID — Mechatronics & AI",
    "home.sub": "Mechatronics & AI Student · Automation & IoT",
    "home.hint": "Drag to orbit · Click any labeled object to view details",
    "home.statement": "Building industrial control systems, embedded hardware, and practical IoT devices from wiring to firmware.",
    "home.cta": "Projects",

    "work.title": "Project",
    "work.sub": "4 builds across robotics, embedded IoT, and product design.",
    "work.filterAll": "All",
    "work.filterIot": "IoT & AI",
    "work.filterRobotics": "Robotics",
    "work.filterUx": "UX & App",
    "work.problem": "Problem",
    "work.role": "Role",
    "work.outcome": "Outcome",
    "work.figma": "Open in Figma",
    "work.viewAll": "View all projects",

    "bg.title": "Background",
    "bg.sub": "Mechatronics & AI undergraduate · Klaten / Purwakarta",
    "bg.gpaLabel": "UPI Purwakarta · '24",
    "bg.timeline": "Timeline",
    "bg.experience": "Industrial Experience",
    "bg.liftechDate": "Jul 2023 – Dec 2023",
    "bg.liftechRole": "Engineering Helper Intern & Inventory Staff Intern — Cikarang Barat",
    "bg.liftechB1": "Preventive maintenance, electrical wiring, protective cover servicing, and workplace safety compliance for industrial lifting systems.",
    "bg.liftechB2": "Managed warehouse inventory tracking and spare-part stock independently after a two-week onboarding period.",
    "bg.leadership": "Leadership",
    "bg.himaDate": "Feb 2026 – Dec 2026",
    "bg.himaRole": "Head of HRD (PSDO)",
    "bg.himaDesc": "Internal capacity building, staff evaluations, and METASTRO 2026 cadre onboarding.",
    "bg.bemDate": "Feb 2026 – Dec 2026",
    "bg.bemRole": "Staff, Ministry of HRD (PSDM)",
    "bg.bemDesc": "Monitoring & Evaluation frameworks and cross-ministry leadership initiatives.",
    "bg.skills": "Technical Skills",
    "bg.skillAuto": "Automation & Control",
    "bg.skillMaint": "Maintenance & Operations",
    "bg.skillCad": "Embedded Systems & CAD",
    "bg.focusLabel": "2027 Focus",
    "bg.focusText": "Industrial Automation · Instrumentation · Embedded IoT · Control Systems",
    "bg.orgTitle": "Organizational Experience",
    "bg.bemDur": "1 yr",
    "bg.himaDur": "2 yrs",
    "bg.certsTitle": "Certifications",
    "guide.kicker": "02 / 02 · GUIDE",
    "guide.main": "Click any object or miniature in the room to explore bio, project, and contact details.",
    "guide.chipDrag": "Drag: Orbit",
    "guide.chipScroll": "Scroll: Zoom",
    "guide.chipClick": "Click Object: Open Info",
    "guide.start": "Start Exploring",
    "bg.education": "Education",
    "bg.upiDate": "2024 – Present",
    "bg.upiDegree": "B.Eng., Mechatronics & AI — Purwakarta Campus",
    "bg.smkDate": "Jun 2021 – Jul 2024",
    "bg.smkDesc": "Vocational High School — Klaten",

    "contact.kicker": "Purwakarta / Klaten, Indonesia",
    "contact.title": "Let's build something <em class=\"serif-accent\">reliable.</em>",
    "contact.copy": "Click to copy",
    "contact.cvText": "Download CV (PDF)",

    "footer.loc": "Klaten, Central Java · Purwakarta Campus",
    "toast.copied": "Email copied"
  },
  id: {
    "a11y.skip": "Lompat ke konten",
    "opening.coord": "Purwakarta, ID — Mekatronika & AI",
    "opening.hint": "Arsip Portofolio",
    "opening.enter": "Masuk",

    "nav.backRoom": "Kembali ke Ruang",
    "nav.backRoom": "Kembali ke Ruang",
    "nav.background": "Profil",
    "nav.contact": "Kontak",

    "home.meta": "Purwakarta, ID — Mekatronika & AI",
    "home.sub": "Mahasiswa Mekatronika & AI · Otomasi & IoT",
    "home.hint": "Geser untuk putar · Klik benda berlabel untuk info",
    "home.statement": "Mengerjakan sistem kontrol industri, hardware embedded, dan perangkat IoT dari wiring hingga firmware.",
    "home.cta": "Proyek",

    "work.title": "Project",
    "work.sub": "4 karya di bidang robotika, IoT embedded, dan desain produk.",
    "work.filterAll": "Semua",
    "work.filterIot": "IoT & AI",
    "work.filterRobotics": "Robotika",
    "work.filterUx": "UX & App",
    "work.problem": "Masalah",
    "work.role": "Peran",
    "work.outcome": "Hasil",
    "work.figma": "Buka di Figma",
    "work.viewAll": "Lihat semua proyek",

    "bg.title": "Profil",
    "bg.sub": "Mahasiswa Mekatronika & AI · Klaten / Purwakarta",
    "bg.gpaLabel": "UPI Purwakarta · '24",
    "bg.timeline": "Linimasa",
    "bg.experience": "Pengalaman Industri",
    "bg.liftechDate": "Jul 2023 – Des 2023",
    "bg.liftechRole": "Magang Engineering Helper & Staf Inventaris — Cikarang Barat",
    "bg.liftechB1": "Preventive maintenance, wiring listrik, perawatan cover pelindung, dan kepatuhan K3 pada sistem pengangkat industri.",
    "bg.liftechB2": "Menangani pencatatan inventaris gudang dan ketersediaan suku cadang secara mandiri setelah dua minggu adaptasi.",
    "bg.leadership": "Organisasi",
    "bg.himaDate": "Feb 2026 – Des 2026",
    "bg.himaRole": "Kadep PSDO (HRD)",
    "bg.himaDesc": "Pengembangan anggota, evaluasi kinerja staf, dan kaderisasi METASTRO 2026.",
    "bg.bemDate": "Feb 2026 – Des 2026",
    "bg.bemRole": "Staf Kementerian PSDM",
    "bg.bemDesc": "Kerangka Monitoring & Evaluasi serta inisiatif kepemimpinan lintas kementerian.",
    "bg.skills": "Keahlian Teknis",
    "bg.skillAuto": "Otomasi & Kontrol",
    "bg.skillMaint": "Perawatan & Operasional",
    "bg.skillCad": "Embedded Systems & CAD",
    "bg.focusLabel": "Fokus 2027",
    "bg.focusText": "Otomasi Industri · Instrumentasi · Embedded IoT · Sistem Kontrol",
    "bg.orgTitle": "Pengalaman Organisasi",
    "bg.bemDur": "1 thn",
    "bg.himaDur": "2 thn",
    "bg.certsTitle": "Sertifikasi",
    "guide.kicker": "02 / 02 · PANDUAN",
    "guide.main": "Klik benda atau miniatur di ruangan ini untuk melihat informasi biodata, proyek, dan kontak.",
    "guide.chipDrag": "Geser: Putar Kamera",
    "guide.chipScroll": "Scroll: Zoom",
    "guide.chipClick": "Klik Benda: Buka Info",
    "guide.start": "Mulai Jelajah",
    "bg.education": "Pendidikan",
    "bg.upiDate": "2024 – Sekarang",
    "bg.upiDegree": "S1 Mekatronika & AI — Kampus Purwakarta",
    "bg.smkDate": "Jun 2021 – Jul 2024",
    "bg.smkDesc": "Sekolah Menengah Kejuruan — Klaten",

    "contact.kicker": "Purwakarta / Klaten, Indonesia",
    "contact.title": "Terbuka untuk kolaborasi dan <em class=\"serif-accent\">peluang magang.</em>",
    "contact.copy": "Klik untuk salin",
    "contact.cvText": "Unduh CV (PDF)",

    "footer.loc": "Klaten, Jawa Tengah · Kampus Purwakarta",
    "toast.copied": "Email disalin"
  }
};

const PROJECTS = [
  {
    slug: "line-follower",
    index: "01",
    category: "robotics",
    year: "2026",
    title: "Line Follower Robot",
    note: { en: "Chassis & CAD", id: "Sasis & CAD" },
    highlight: false,
    cover: "assets/line-follower.jfif",
    coverPos: "center 55%",
    lead: {
      en: "Autonomous track-following robot focused on structural chassis layout and clean component installation.",
      id: "Robot pengikut garis dengan fokus pengerjaan pada struktur sasis dan perakitan hardware."
    },
    problem: {
      en: "Loose mounting and uneven weight distribution caused unstable cornering and messy wiring across electronics bays.",
      id: "Posisi komponen yang kurang presisi membuat bobot tidak seimbang dan jalur kabel rawan mengganggu pergerakan."
    },
    role: {
      en: "Modeled the chassis in SolidCraft with dedicated sensor and controller mounts, then completed physical assembly and cable routing.",
      id: "Membuat model sasis di SolidCraft lengkap dengan dudukan sensor serta modul kontrol, lalu mengerjakan perakitan fisik dan penataan kabel."
    },
    outcome: {
      en: "Produced a rigid, balanced frame with clear wiring clearance and consistent wheel alignment.",
      id: "Menghasilkan rangka kokoh dan seimbang dengan ruang kabel lega serta posisi roda yang sejajar."
    },
    tags: ["SolidCraft CAD", "Chassis Design", "Hardware Mounting", "Mechanical Assembly"],
    gallery: [
      {
        src: "assets/line-follower-chassis.jpg",
        caption: { en: "3D CAD chassis model (SolidCraft)", id: "Model 3D CAD sasis (SolidCraft)" },
        full: true
      }
    ]
  },
  {
    slug: "iot-pond",
    index: "02",
    category: "iot",
    year: "2026",
    title: "IoT Pond Water Quality",
    note: { en: "Best of the Best", id: "Best of the Best" },
    highlight: true,
    cover: "assets/iot-pond.jfif",
    coverPos: "center 72%",
    lead: {
      en: "Automated water quality sensing, DC motor actuation, and live monitoring for catfish and pangasius ponds.",
      id: "Prototipe pemantauan dan kontrol otomatis kualitas air untuk budidaya lele dan patin."
    },
    problem: {
      en: "Manual water quality checks in freshwater ponds are inconsistent and slow to catch drops in pond conditions.",
      id: "Pengecekan kualitas air kolam secara manual memakan waktu dan sering terlambat mendeteksi penurunan kondisi air."
    },
    role: {
      en: "Integrated water quality sensors with Arduino Uno and ESP32, connected DC motor actuators for automated response, and linked live readings to a monitoring dashboard.",
      id: "Mengintegrasikan sensor kualitas air ke Arduino Uno dan ESP32, menghubungkan aktuator motor DC untuk respons otomatis, serta mengirim data ke dashboard pemantauan."
    },
    outcome: {
      en: "Named Best of the Best Project in Sensors & Transducers and AI & Data Analytics.",
      id: "Meraih predikat Best of the Best Project pada mata kuliah Sensors & Transducers serta AI & Data Analytics."
    },
    tags: ["Arduino Uno", "ESP32", "Water Quality Sensors", "DC Motor", "Dashboard"],
    gallery: [
      {
        src: "assets/iot-pond-prototype.jpg",
        caption: { en: "Hardware prototype and live dashboard", id: "Prototipe alat dan dashboard real-time" }
      },
      {
        src: "assets/iot-pond-award.jpg",
        caption: { en: "Best of the Best award certificate", id: "Sertifikat Best of the Best" }
      }
    ]
  },
  {
    slug: "helpband",
    index: "03",
    category: "iot",
    year: "2026",
    title: "HelpBand",
    note: { en: "0.9297 F1-Score · Best Project", id: "0.9297 F1-Score · Best Project" },
    highlight: true,
    cover: "assets/helpband-poster.jpg",
    coverPos: "center",
    lead: {
      en: "Smart SOS gesture wristband executing Random Forest inference offline on ESP32-S3 with heart-rate gating.",
      id: "Gelang pintar SOS yang menjalankan model Random Forest secara lokal di ESP32-S3 dengan cek detak jantung."
    },
    problem: {
      en: "Elderly and vulnerable users often cannot unlock a phone or locate a physical panic button during sudden emergencies.",
      id: "Lansia maupun kelompok rentan sering kesulitan membuka ponsel atau mencari tombol darurat saat keadaan mendesak."
    },
    role: {
      en: "Collected gesture data from 11 subjects, trained a 21.62 KB Random Forest model on ESP32-S3 SuperMini using GY-87 IMU data, added MAX30102 heart-rate gating, and wired buzzer/vibration feedback with Firebase RTDB sync.",
      id: "Mengambil data gestur dari 11 subjek, melatih model Random Forest 21,62 KB pada ESP32-S3 SuperMini dengan IMU GY-87, menambahkan cek detak jantung MAX30102, serta merakit buzzer, motor getar, dan sinkronisasi Firebase RTDB."
    },
    outcome: {
      en: "Reached a 0.9297 CV F1-Score with offline inference and won Best Project 2026 in IoT x Machine Learning.",
      id: "Mencapai CV F1-Score 0,9297 secara offline dan meraih penghargaan Best Project 2026 mata kuliah IoT x Machine Learning."
    },
    tags: ["ESP32-S3", "Random Forest", "GY-87 IMU", "MAX30102", "TTP223", "Firebase RTDB", "React + Vite"],
    gallery: [
      {
        src: "assets/helpband-architecture.jpg",
        caption: { en: "System architecture — 4-layer IoT & TinyML stack", id: "Arsitektur sistem — 4 lapisan IoT & TinyML" }
      },
      {
        src: "assets/helpband-award.jpg",
        caption: { en: "Best Project 2026 certificate", id: "Sertifikat Best Project 2026" }
      },
      {
        src: "assets/helpband-team.jpg",
        caption: { en: "Team presentation", id: "Dokumentasi tim" }
      },
      {
        src: "assets/helpband-prototype.jpg",
        caption: { en: "Hardware close-up — MAX30102 sensor slot", id: "Detail casing — slot sensor MAX30102" }
      }
    ]
  },
  {
    slug: "jejak-baca",
    index: "04",
    category: "ux",
    year: "2026",
    title: "Jejak Baca",
    note: { en: "92.8% SUS", id: "92.8% SUS" },
    highlight: false,
    cover: "assets/jejakbaca-infographic.jpg",
    coverPos: "top center",
    figmaUrl: "https://www.figma.com/design/WfrZJ1zjIK4waM3PdRcnSM/readingfootprint?node-id=0-1&t=KTq0QhZANlfQ11f2-1",
    lead: {
      en: "Clip-on reading lamp with ESP32-CAM page tracking paired with a gamified reading habit app.",
      id: "Ekosistem lampu baca jepit dengan kamera pelacak halaman ESP32-CAM dan aplikasi kebiasaan membaca."
    },
    problem: {
      en: "Surveyed 59 students: 71.1% reported eye strain from screens, 64.4% wanted a quieter environment, and 47.5% faced frequent digital distraction.",
      id: "Dari survei 59 responden, 71,1% cepat lelah menatap layar, 64,4% butuh suasana lebih tenang, dan 47,5% sering terdistraksi ponsel."
    },
    role: {
      en: "Built the clip-on lamp hardware (ESP32-CAM, mini camera, LED, potentiometer, white noise module) and shaped the app flow for page tracking, streaks, audiobooks, and reading spot discovery.",
      id: "Merancang hardware lampu jepit (ESP32-CAM, kamera mini, LED, potensiometer, white noise) dan alur aplikasi untuk pelacakan halaman, streak, audiobook, dan rekomendasi tempat baca."
    },
    outcome: {
      en: "User testing recorded a 92.8% SUS usability score, with reported gains in reading quality (+71%) and interest (+85%).",
      id: "Pengujian pengguna mencatat skor SUS 92,8%, peningkatan kualitas membaca 71%, dan minat membaca 85%."
    },
    tags: ["ESP32-CAM", "Camera Mini", "LED & White Noise", "Design Thinking", "Figma"],
    gallery: [
      {
        src: "assets/jejakbaca-team.jpg",
        caption: { en: "Team documentation", id: "Dokumentasi tim" },
        full: true
      },
      {
        src: "assets/jejakbaca-infographic.jpg",
        caption: { en: "Full project infographic", id: "Infografis lengkap proyek" },
        full: true
      }
    ]
  }
];

let currentLang = localStorage.getItem("portfolio-lang") || "en";
let currentFilter = "all";
let currentView = "home";
let selectedSlug = PROJECTS[0].slug;
let singleProjectMode = false;

function applyLanguage(lang) {
  currentLang = lang === "id" ? "id" : "en";
  localStorage.setItem("portfolio-lang", currentLang);
  document.documentElement.lang = currentLang;

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] === undefined) return;
    if (key === "contact.title") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.lang === currentLang);
  });

  renderWorkSplit();
  if (window.Workshop3D && typeof window.Workshop3D.setLanguage === "function") {
    window.Workshop3D.setLanguage(currentLang);
  }
}

function attachImgFallback(img, label) {
  img.addEventListener("error", () => {
    const fallback = document.createElement("div");
    fallback.className = "media-fallback";
    fallback.textContent = label || "Image unavailable";
    img.replaceWith(fallback);
  });
}

function renderWorkSplit() {
  const indexEl = document.getElementById("workIndex");
  const showcaseEl = document.getElementById("workShowcase");
  if (!indexEl || !showcaseEl) return;

  const filtered = PROJECTS.filter(
    (p) => currentFilter === "all" || p.category === currentFilter
  );

  if (filtered.length > 0 && !filtered.some((p) => p.slug === selectedSlug)) {
    selectedSlug = filtered[0].slug;
  }

  indexEl.innerHTML = "";
  filtered.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `work-index-item${p.slug === selectedSlug ? " is-active" : ""}`;
    btn.innerHTML = `
      <div class="work-index-top">
        <span class="work-index-num">${p.index}</span>
        <span class="work-note ${p.highlight ? "" : "work-note-neutral"}">${p.note[currentLang]}</span>
      </div>
      <span class="work-index-name">${p.title}</span>
    `;
    btn.addEventListener("click", () => {
      if (selectedSlug === p.slug) return;
      selectedSlug = p.slug;
      renderWorkSplit();
    });
    indexEl.appendChild(btn);
  });

  const active = filtered.find((p) => p.slug === selectedSlug) || PROJECTS[0];
  const dict = I18N[currentLang];
  const figmaHtml = active.figmaUrl
    ? `<a class="text-link" href="${active.figmaUrl}" target="_blank" rel="noopener noreferrer">${dict["work.figma"]} ↗</a>`
    : "";

  const galleryHtml = active.gallery
    .map(
      (g) => `
      <figure class="gallery-item${g.full ? " is-full" : ""}">
        <img src="${g.src}" alt="${g.caption[currentLang]}" />
        <figcaption class="gallery-caption">${g.caption[currentLang]}</figcaption>
      </figure>`
    )
    .join("");

  showcaseEl.classList.remove("is-swapping");
  void showcaseEl.offsetWidth;
  showcaseEl.classList.add("is-swapping");

  const workSplit = document.querySelector(".work-split");
  const workHead = document.querySelector("#panel-work .modal-head");
  if (workSplit) workSplit.classList.toggle("is-single", singleProjectMode);
  if (workHead) workHead.classList.toggle("is-single", singleProjectMode);

  const viewAllHtml = singleProjectMode
    ? `<button type="button" class="view-all-link" id="viewAllProjectsBtn">← ${dict["work.viewAll"]}</button>`
    : "";

  showcaseEl.innerHTML = `
    ${viewAllHtml}
    <div class="showcase-cover">
      <img src="${active.cover}" alt="${active.title}" style="object-position: ${active.coverPos}" />
    </div>
    <div class="showcase-head">
      <h2 class="showcase-title">${active.title}</h2>
      <span class="work-note ${active.highlight ? "" : "work-note-neutral"}">${active.note[currentLang]}</span>
    </div>
    <p class="showcase-lead">${active.lead[currentLang]}</p>

    <div class="detail-breakdown">
      <div>
        <h3 class="detail-col-label">${dict["work.problem"]}</h3>
        <p class="detail-col-text">${active.problem[currentLang]}</p>
      </div>
      <div>
        <h3 class="detail-col-label">${dict["work.role"]}</h3>
        <p class="detail-col-text">${active.role[currentLang]}</p>
      </div>
      <div>
        <h3 class="detail-col-label">${dict["work.outcome"]}</h3>
        <p class="detail-col-text">${active.outcome[currentLang]}</p>
      </div>
    </div>

    <div class="detail-tools-row">
      <ul class="detail-tags">
        ${active.tags.map((t) => `<li>${t}</li>`).join("")}
      </ul>
      ${figmaHtml}
    </div>

    <div class="detail-gallery">${galleryHtml}</div>
  `;

  const viewAllBtn = document.getElementById("viewAllProjectsBtn");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      singleProjectMode = false;
      window.location.hash = "#/work";
      renderWorkSplit();
    });
  }

  showcaseEl.querySelectorAll("img").forEach((img) => {
    attachImgFallback(img, img.alt);
  });
}

function updateHeaderForView() {
  // Floating chrome stays minimal on the full-screen 3D room
}

let activePanelKey = null;
let closeTimer = null;

function openOverlay(panelKey) {
  const scrim = document.getElementById("overlayScrim");
  const targetPanel = document.getElementById(`panel-${panelKey}`);
  if (!scrim || !targetPanel) return;

  clearTimeout(closeTimer);
  activePanelKey = panelKey;

  document.querySelectorAll(".glass-modal").forEach((m) => {
    const isTarget = m === targetPanel;
    m.hidden = !isTarget;
    m.classList.remove("is-open");
  });

  scrim.hidden = false;
  scrim.style.pointerEvents = "auto";
  scrim.setAttribute("aria-hidden", "false");
  void scrim.offsetWidth;
  scrim.classList.add("is-open");
  requestAnimationFrame(() => {
    targetPanel.classList.add("is-open");
  });

  if (window.Workshop3D && typeof window.Workshop3D.setOverlayOpen === "function") {
    window.Workshop3D.setOverlayOpen(true, panelKey);
  }
}

function closeOverlay() {
  const scrim = document.getElementById("overlayScrim");
  if (!scrim || scrim.hidden) return;

  activePanelKey = null;
  document.querySelectorAll(".glass-modal").forEach((m) => m.classList.remove("is-open"));
  scrim.classList.remove("is-open");
  scrim.style.pointerEvents = "none";
  scrim.setAttribute("aria-hidden", "true");

  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    scrim.hidden = true;
    document.querySelectorAll(".glass-modal").forEach((m) => {
      m.hidden = true;
    });
  }, 260);

  if (window.Workshop3D && typeof window.Workshop3D.setOverlayOpen === "function") {
    window.Workshop3D.setOverlayOpen(false, null);
  }
}

function showView(viewName) {
  currentView = viewName;
  const brand = document.getElementById("headerBrand");
  const backBtn = document.getElementById("boardBackBtn");
  const overlay = document.getElementById("homeOverlay");

  if (viewName === "background") {
    // Direct 3D camera zoom-in to the styrofoam pinboard (NO pop-up overlay!)
    closeOverlay();
    if (brand) brand.hidden = true;
    if (backBtn) backBtn.hidden = false;
    if (overlay) overlay.classList.remove("is-revealed");
    if (window.Workshop3D && typeof window.Workshop3D.focusBoard === "function") {
      window.Workshop3D.focusBoard(true);
    }
    return;
  }

  if (brand) brand.hidden = false;
  if (backBtn) backBtn.hidden = true;
  if (window.Workshop3D && typeof window.Workshop3D.focusBoard === "function") {
    window.Workshop3D.focusBoard(false);
  }

  if (viewName === "home") {
    closeOverlay();
    if (overlay && document.body.classList.contains("intro-landed")) {
      overlay.classList.add("is-revealed");
    }
  } else {
    openOverlay(viewName);
  }
}

function parseRoute() {
  const hash = window.location.hash || "#/home";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

  if (parts.length === 0 || parts[0] === "home") {
    showView("home");
  } else if (parts[0] === "work") {
    if (parts[1] && PROJECTS.some((p) => p.slug === parts[1])) {
      selectedSlug = parts[1];
      singleProjectMode = true;
      currentFilter = "all";
      document.querySelectorAll(".filter-link").forEach((b) => {
        const active = b.dataset.filter === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
    } else {
      singleProjectMode = false;
    }
    renderWorkSplit();
    showView("work");
  } else if (parts[0] === "background") {
    showView("background");
  } else if (parts[0] === "contact") {
    showView("contact");
  } else {
    showView("home");
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function copyEmail() {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => showToast(I18N[currentLang]["toast.copied"]))
      .catch(() => fallbackCopy(EMAIL));
  } else {
    fallbackCopy(EMAIL);
  }
}

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "absolute";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
  showToast(I18N[currentLang]["toast.copied"]);
}

function initOpening() {
  const screen = document.getElementById("openingScreen");
  const titleWrap = document.getElementById("openingTitleWrap");
  const titleEl = document.getElementById("openingTitle");
  const motesEl = document.getElementById("openingMotes");
  const orb = document.getElementById("openingEnter");
  const orbProgress = document.getElementById("orbProgress");
  const orbPct = document.getElementById("orbPct");
  const overlay = document.getElementById("homeOverlay");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  const revealHome = () => {
    document.body.classList.add("intro-landed");
    if (overlay) overlay.classList.add("is-revealed");
    if (currentView === "home" && typeof window.showInteractiveGuide === "function") {
      window.showInteractiveGuide();
    }
  };

  document.body.dataset.introPhase = "scene1";

  if (!screen || prefersReduced) {
    if (screen) screen.remove();
    revealHome();
    return;
  }

  // Generate 12 ultra-soft warm dust-mote specks
  if (motesEl) {
    for (let i = 0; i < 12; i++) {
      const speck = document.createElement("span");
      speck.className = "mote";
      const size = 2 + Math.random() * 4;
      speck.style.width = `${size}px`;
      speck.style.height = `${size}px`;
      speck.style.left = `${8 + Math.random() * 84}%`;
      speck.style.top = `${12 + Math.random() * 76}%`;
      speck.style.opacity = `${(0.18 + Math.random() * 0.32).toFixed(2)}`;
      speck.style.setProperty("--dur", `${(12 + Math.random() * 12).toFixed(1)}s`);
      speck.style.setProperty("--dx", `${(Math.random() * 34 - 17).toFixed(0)}px`);
      speck.style.setProperty("--dy", `${(Math.random() * -30 - 10).toFixed(0)}px`);
      motesEl.appendChild(speck);
    }
  }

  // Circular SVG arc progress (0 -> 100%)
  const CIRC = 2 * Math.PI * 51;
  let pct = 0;
  let ready = false;
  const setProgress = (val) => {
    pct = Math.max(pct, Math.min(100, Math.round(val)));
    if (orbProgress) {
      orbProgress.style.strokeDashoffset = `${(CIRC * (1 - pct / 100)).toFixed(2)}`;
    }
    if (orbPct) orbPct.textContent = `${String(pct).padStart(2, "0")}%`;
    if (pct >= 100 && !ready) {
      ready = true;
      if (orb) orb.classList.add("is-ready");
    }
  };

  const progStart = performance.now();
  const progDur = 1100;
  const tickProgress = (now) => {
    if (ready) return;
    const t = Math.min((now - progStart) / progDur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    setProgress(eased * 100);
    if (t < 1) requestAnimationFrame(tickProgress);
  };
  requestAnimationFrame(tickProgress);

  window.addEventListener("workshop3d-ready", () => setProgress(100), { once: true });

  // Subtle 3D foreground tilt + metallic title sheen + magnetic orb (desktop only)
  let closed = false;
  let tiltRaf = 0;
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;

  const onMove = (e) => {
    if (closed) return;
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;

    if (titleEl) {
      const sheen = 30 + (e.clientX / window.innerWidth) * 40;
      titleEl.style.setProperty("--sheen-a", `${Math.max(0, sheen - 45).toFixed(0)}%`);
      titleEl.style.setProperty("--sheen-b", `${sheen.toFixed(0)}%`);
    }

    if (orb) {
      const r = orb.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        orb.style.transform = `translate(${(dx * 0.16).toFixed(1)}px, ${(dy * 0.16).toFixed(1)}px)`;
      } else {
        orb.style.transform = "";
      }
    }
  };

  if (isFinePointer) {
    window.addEventListener("mousemove", onMove, { passive: true });
    const animateTilt = () => {
      if (closed) return;
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (titleWrap) {
        titleWrap.style.transform = `rotateY(${(cx * -6).toFixed(2)}deg) rotateX(${(cy * 5).toFixed(2)}deg) translate3d(${(cx * -10).toFixed(1)}px, ${(cy * -6).toFixed(1)}px, 0)`;
      }
      tiltRaf = requestAnimationFrame(animateTilt);
    };
    tiltRaf = requestAnimationFrame(animateTilt);
  }

  // Tell 3D scene we are in establishing drift mode
  if (window.Workshop3D && typeof window.Workshop3D.setIntroMode === "function") {
    window.Workshop3D.setIntroMode(true);
  }

  const dismiss = () => {
    if (closed) return;
    closed = true;
    clearTimeout(autoTimer);
    cancelAnimationFrame(tiltRaf);
    window.removeEventListener("mousemove", onMove);
    if (orb) orb.style.transform = "";
    if (titleWrap) titleWrap.style.transform = "";

    setProgress(100);
    document.body.dataset.introPhase = "entering";
    screen.classList.add("is-closing");

    if (window.Workshop3D && typeof window.Workshop3D.setIntroMode === "function") {
      window.Workshop3D.setIntroMode(false);
    }
    if (window.Workshop3D && typeof window.Workshop3D.playIntroDolly === "function") {
      window.Workshop3D.playIntroDolly();
    }

    let revealed = false;
    const finishReveal = () => {
      if (revealed) return;
      revealed = true;
      revealHome();
    };
    window.addEventListener("workshop3d-walkin-settled", finishReveal, { once: true });
    setTimeout(finishReveal, 5100); // safe fallback: settleEnd (4700ms) + 400ms
    setTimeout(() => screen.remove(), 950);
  };

  // Auto-enter after 3.2 seconds, or immediately on any click / key press
  const autoTimer = setTimeout(dismiss, 3200);
  screen.addEventListener("click", dismiss);

  window.addEventListener(
    "keydown",
    () => {
      if (closed) return;
      dismiss();
    },
    { once: true }
  );
}

window.openBackgroundDossier = function (sectionId) {
  openOverlay("background");
  const body = document.querySelector("#panel-background .glass-modal-body");
  if (!body) return;
  if (!sectionId) {
    body.scrollTop = 0;
    return;
  }
  setTimeout(() => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 160);
};

window.showInteractiveGuide = function () {
  const layer = document.getElementById("guideLayer");
  if (!layer) return;
  document.body.dataset.introPhase = "scene2";
  layer.hidden = false;
  if (window.Workshop3D && typeof window.Workshop3D.setGuideVisible === "function") {
    window.Workshop3D.setGuideVisible(true);
  }
};

window.hideInteractiveGuide = function () {
  const layer = document.getElementById("guideLayer");
  if (layer) layer.hidden = false;
  if (document.body.dataset.introPhase === "done") return;
  document.body.dataset.introPhase = "done";
  // Keep 3D beacon tags alive in the room; CSS hides only the guide card & vignette.
};

function closeDossierOrHome() {
  if (activePanelKey === "background" && currentView === "background") {
    closeOverlay();
    return;
  }
  window.location.hash = "#/home";
}

// Centralized logo asset map (swap paths or extensions here)
const LOGO_ASSETS = {
  upi: "assets/logos/upi.png",
  smk: "assets/logos/smk-leonardo.png",
  hima: "assets/logos/himatronika.jpg",
  bem: "assets/logos/bem-rema.jpg",
  metastro: "assets/logos/metastro.png",
  plkm: "assets/logos/plkm.png"
};

function initPopupLogos() {
  document.querySelectorAll(".logo-slot").forEach((slot) => {
    const key = slot.dataset.logo;
    const mono = slot.dataset.mono || "";
    const src = LOGO_ASSETS[key];
    if (!src) {
      slot.textContent = mono;
      return;
    }
    const img = document.createElement("img");
    img.src = src;
    img.alt = mono;
    img.addEventListener("error", () => {
      slot.textContent = mono;
    });
    slot.innerHTML = "";
    slot.appendChild(img);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  initPopupLogos();
  parseRoute();
  initOpening();

  const profileThumb = document.getElementById("profileThumb");
  if (profileThumb) {
    attachImgFallback(profileThumb, "BA");
  }

  window.addEventListener("hashchange", parseRoute);

  // Overlay close interactions: × button, Esc key, clicking blurred scrim
  document.querySelectorAll("[data-close-overlay]").forEach((btn) => {
    btn.addEventListener("click", closeDossierOrHome);
  });

  const scrim = document.getElementById("overlayScrim");
  if (scrim) {
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) {
        closeDossierOrHome();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.hideInteractiveGuide();
      if (activePanelKey) {
        closeDossierOrHome();
      } else if (currentView === "background") {
        window.location.hash = "#/home";
      }
    }
  });

  const guideDismiss = document.getElementById("guideDismiss");
  if (guideDismiss) {
    guideDismiss.addEventListener("click", window.hideInteractiveGuide);
  }

  const guideReplayBtn = document.getElementById("guideReplayBtn");
  if (guideReplayBtn) {
    guideReplayBtn.addEventListener("click", () => {
      if (currentView !== "home") {
        window.location.hash = "#/home";
        setTimeout(window.showInteractiveGuide, 500);
      } else {
        window.showInteractiveGuide();
      }
    });
  }

  const boardBackBtn = document.getElementById("boardBackBtn");
  if (boardBackBtn) {
    boardBackBtn.addEventListener("click", () => {
      window.location.hash = "#/home";
    });
  }

  // Minimal HR Quick-Jump Bar
  document.querySelectorAll("#hrQuickBar [data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.hideInteractiveGuide();
      const target = btn.getAttribute("data-jump");
      if (target) window.location.hash = target;
    });
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "id" : "en");
  });

  document.querySelectorAll(".filter-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-link").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderWorkSplit();
    });
  });

  document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);

  // Subtle warm tungsten cursor light follower (desktop only)
  const cursorGlow = document.getElementById("cursorGlow");
  if (
    cursorGlow &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    let gx = -999;
    let gy = -999;
    let tx = -999;
    let ty = -999;
    let started = false;

    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!started) {
          started = true;
          gx = tx;
          gy = ty;
          cursorGlow.classList.add("is-active");
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      cursorGlow.classList.remove("is-active");
    });
    document.addEventListener("mouseenter", () => {
      if (started) cursorGlow.classList.add("is-active");
    });

    const tickGlow = () => {
      gx += (tx - gx) * 0.14;
      gy += (ty - gy) * 0.14;
      cursorGlow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
      requestAnimationFrame(tickGlow);
    };
    requestAnimationFrame(tickGlow);
  }
});
