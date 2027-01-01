/* =====================================================================
   Bayu Aji Wahyu Utomo — Multi-View Portfolio Logic
   Hash Routing · EN/ID Bilingual · Zero Dependencies
   ===================================================================== */

const EMAIL = "bayuajiwahyuutama@gmail.com";

const I18N = {
  en: {
    "a11y.skip": "Skip to content",
    //"opening.coord": "Purwakarta, ID — Mechatronics & AI",
    "opening.hint": "Portfolio Archive",
    "opening.enter": "Enter",

    "nav.home": "Home",
    "nav.work": "Work",
    "nav.background": "Background",
    "nav.contact": "Contact",

    "home.meta": "Purwakarta, ID — Mechatronics & AI",
    "home.hint": "Drag to look around · Click an object to open",
    "home.statement": "Building industrial control systems, embedded hardware, and practical IoT devices from wiring to firmware.",
    "home.cta": "Explore Work",
    "home.contact": "Get in touch",

    "work.title": "Selected Work",
    "work.sub": "Hardware, embedded systems, and product design projects.",
    "work.filterAll": "All",
    "work.filterIot": "IoT & AI",
    "work.filterRobotics": "Robotics",
    "work.filterUx": "UX & App",
    "work.viewProject": "View project",
    "work.back": "Back to Work",
    "work.problem": "Problem",
    "work.role": "Role",
    "work.outcome": "Outcome",
    "work.figma": "Open in Figma",

    "bg.title": "Background",
    "bg.sub": "Experience, campus leadership, technical skills, and education.",
    "bg.campus": "UPI Purwakarta · GPA 3.75 / 4.00",
    "bg.experience": "Experience",
    "bg.liftechDate": "Jul 2023 – Dec 2023",
    "bg.liftechRole": "Engineering Helper & Inventory Staff Intern — Cikarang Barat",
    "bg.liftechB1": "Assisted senior engineers with preventive maintenance, electrical wiring, and protective cover servicing on industrial lifting systems under safety procedures.",
    "bg.liftechB2": "Took over warehouse inventory tracking and spare-part stock records independently after two weeks of onboarding.",
    "bg.leadership": "Leadership",
    "bg.himaDate": "Feb 2026 – Present",
    "bg.himaRole": "Head of Organizational Resource Development (PSDO)",
    "bg.himaDesc": "Oversees internal member development, performance evaluations, and the METASTRO 2026 cadre program.",
    "bg.bemRole": "Staff, Ministry of Human Resource Development",
    "bg.bemDesc": "Ran monitoring and evaluation reviews and cross-ministry leadership programs for student organizations.",
    "bg.skills": "Skills",
    "bg.skillAuto": "Automation & Electrical",
    "bg.skillEmbedded": "Embedded & IoT",
    "bg.skillCad": "CAD & Interface",
    "bg.education": "Education",
    "bg.upiDate": "2024 – Present",
    "bg.upiDegree": "B.Eng., Mechatronics & Artificial Intelligence — Purwakarta Campus",
    "bg.smkDate": "Jun 2021 – Jul 2024",
    "bg.smkDesc": "Vocational High School — Klaten",

    "contact.kicker": "Purwakarta / Klaten, Indonesia",
    "contact.title": "Let's build something <em class=\"serif-accent\">reliable.</em>",
    "contact.sub": "Available for automation, instrumentation, and embedded systems collaborations or internship opportunities.",
    "contact.emailLabel": "Email",
    "contact.copy": "Copy",
    "contact.linkedinText": "LinkedIn Profile",
    "contact.phoneLabel": "Phone",
    "contact.cvLabel": "Resume",
    "contact.cvText": "Download CV (PDF)",

    "footer.loc": "Klaten, Central Java · Purwakarta Campus",
    "toast.copied": "Email copied"
  },
  id: {
    "a11y.skip": "Lompat ke konten",
    "opening.coord": "Purwakarta, ID — Mekatronika & AI",
    "opening.hint": "Arsip Portofolio",
    "opening.enter": "Masuk",

    "nav.home": "Beranda",
    "nav.work": "Proyek",
    "nav.background": "Profil",
    "nav.contact": "Kontak",

    "home.meta": "Purwakarta, ID — Mekatronika & AI",
    "home.hint": "Geser untuk melihat · Klik objek untuk membuka",
    "home.statement": "Mengerjakan sistem kontrol industri, hardware embedded, dan perangkat IoT dari wiring hingga firmware.",
    "home.cta": "Lihat Proyek",
    "home.contact": "Hubungi saya",

    "work.title": "Proyek Pilihan",
    "work.sub": "Kumpulan proyek hardware, embedded systems, dan desain produk.",
    "work.filterAll": "Semua",
    "work.filterIot": "IoT & AI",
    "work.filterRobotics": "Robotika",
    "work.filterUx": "UX & App",
    "work.viewProject": "Lihat detail",
    "work.back": "Kembali ke Proyek",
    "work.problem": "Masalah",
    "work.role": "Peran",
    "work.outcome": "Hasil",
    "work.figma": "Buka di Figma",

    "bg.title": "Profil",
    "bg.sub": "Pengalaman magang, organisasi kampus, keahlian teknis, dan pendidikan.",
    "bg.campus": "UPI Purwakarta · IPK 3.75 / 4.00",
    "bg.experience": "Pengalaman",
    "bg.liftechDate": "Jul 2023 – Des 2023",
    "bg.liftechRole": "Magang Engineering Helper & Staf Inventaris — Cikarang Barat",
    "bg.liftechB1": "Membantu engineer senior mengerjakan preventive maintenance, wiring listrik, dan perawatan cover pelindung pada alat angkat industri sesuai prosedur K3.",
    "bg.liftechB2": "Menangani pencatatan inventaris gudang dan ketersediaan suku cadang secara mandiri setelah dua minggu masa adaptasi.",
    "bg.leadership": "Organisasi",
    "bg.himaDate": "Feb 2026 – Sekarang",
    "bg.himaRole": "Kepala Departemen PSDO",
    "bg.himaDesc": "Mengelola pengembangan anggota, evaluasi kinerja staf, dan pelaksanaan kaderisasi METASTRO 2026.",
    "bg.bemRole": "Staf Kementerian PSDM",
    "bg.bemDesc": "Menjalankan monitoring dan evaluasi serta kegiatan kepemimpinan lintas kementerian untuk organisasi mahasiswa.",
    "bg.skills": "Keahlian",
    "bg.skillAuto": "Otomasi & Kelistrikan",
    "bg.skillEmbedded": "Embedded & IoT",
    "bg.skillCad": "CAD & Antarmuka",
    "bg.education": "Pendidikan",
    "bg.upiDate": "2024 – Sekarang",
    "bg.upiDegree": "S1 Mekatronika & Kecerdasan Buatan — Kampus Purwakarta",
    "bg.smkDate": "Jun 2021 – Jul 2024",
    "bg.smkDesc": "Sekolah Menengah Kejuruan — Klaten",

    "contact.kicker": "Purwakarta / Klaten, Indonesia",
    "contact.title": "Terbuka untuk kolaborasi dan <em class=\"serif-accent\">peluang magang.</em>",
    "contact.sub": "Bisa diajak diskusi untuk proyek maupun magang di bidang otomasi, instrumentasi, dan embedded systems.",
    "contact.emailLabel": "Email",
    "contact.copy": "Salin",
    "contact.linkedinText": "Profil LinkedIn",
    "contact.phoneLabel": "Telepon",
    "contact.cvLabel": "CV",
    "contact.cvText": "Unduh CV (PDF)",

    "footer.loc": "Klaten, Jawa Tengah · Kampus Purwakarta",
    "toast.copied": "Email disalin"
  }
};

const PROJECTS = [
  {
    slug: "helpband",
    category: "iot",
    year: "2026",
    title: "HelpBand",
    note: { en: "Best Project 2026", id: "Best Project 2026" },
    highlight: true,
    cover: "assets/helpband-poster.jpg",
    coverPos: "center",
    summary: {
      en: "Wristband that detects SOS hand gestures offline on an ESP32-S3 with heart-rate gating.",
      id: "Gelang pendeteksi gestur darurat SOS secara lokal di ESP32-S3 dengan cek detak jantung."
    },
    lead: {
      en: "Smart SOS gesture wristband built for emergencies when a user cannot reach a phone or press a button.",
      id: "Gelang pintar SOS untuk kondisi darurat ketika pengguna tidak sempat menjangkau ponsel atau menekan tombol."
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
    slug: "iot-pond",
    category: "iot",
    year: "2026",
    title: "IoT Pond Water Quality",
    note: { en: "Best of the Best", id: "Best of the Best" },
    highlight: true,
    cover: "assets/iot-pond.jfif",
    coverPos: "center 72%",
    summary: {
      en: "Automated water quality sensing, DC motor actuation, and live monitoring for fish ponds.",
      id: "Pemantauan kualitas air, aktuasi motor DC otomatis, dan dashboard real-time untuk kolam ikan."
    },
    lead: {
      en: "Prototype monitoring and actuation system for catfish and pangasius ponds.",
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
    slug: "jejak-baca",
    category: "ux",
    year: "2026",
    title: "Jejak Baca",
    note: { en: "92.8% SUS", id: "92.8% SUS" },
    highlight: false,
    cover: "assets/jejakbaca-infographic.jpg",
    coverPos: "top center",
    figmaUrl: "https://www.figma.com/design/WfrZJ1zjIK4waM3PdRcnSM/readingfootprint?node-id=0-1&t=KTq0QhZANlfQ11f2-1",
    summary: {
      en: "Clip-on reading lamp with ESP32-CAM page tracking paired with a habit app.",
      id: "Lampu baca jepit dengan kamera pelacak halaman ESP32-CAM dan aplikasi kebiasaan membaca."
    },
    lead: {
      en: "Smart reading lamp and mobile app ecosystem built to cut digital distraction during study sessions.",
      id: "Ekosistem lampu baca pintar dan aplikasi mobile untuk mengurangi distraksi digital saat membaca."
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
  },
  {
    slug: "line-follower",
    category: "robotics",
    year: "2026",
    title: "Line Follower Robot",
    note: { en: "Chassis & CAD", id: "Sasis & CAD" },
    highlight: false,
    cover: "assets/line-follower.jfif",
    coverPos: "center 55%",
    summary: {
      en: "Mechanical chassis layout, 3D CAD modeling, and tidy hardware mounting for track running.",
      id: "Desain sasis 3D CAD dan pemasangan komponen yang rapi agar robot stabil di lintasan."
    },
    lead: {
      en: "Autonomous track-following robot with a focus on structural chassis layout and component installation.",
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
  }
];

let currentLang = localStorage.getItem("portfolio-lang") || "en";
let currentFilter = "all";
let currentView = "home";
let currentSlug = null;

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

  renderWorkGrid();
  if (currentView === "detail" && currentSlug) {
    renderProjectDetail(currentSlug);
  }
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

function renderWorkGrid() {
  const grid = document.getElementById("workGrid");
  if (!grid) return;

  const list = PROJECTS.filter(
    (p) => currentFilter === "all" || p.category === currentFilter
  );

  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "work-card";
    card.addEventListener("click", () => {
      window.location.hash = `#/work/${p.slug}`;
    });

    card.innerHTML = `
      <div class="work-card-media">
        <img src="${p.cover}" alt="${p.title}" style="object-position: ${p.coverPos}" />
      </div>
      <div class="work-card-body">
        <div class="work-card-meta">
          <span class="mono-meta">${p.year}</span>
          <span class="work-note ${p.highlight ? "" : "work-note-neutral"}">${p.note[currentLang]}</span>
        </div>
        <h2 class="work-card-title">${p.title}</h2>
        <p class="work-card-summary">${p.summary[currentLang]}</p>
        <div class="work-card-foot">
          <span>${I18N[currentLang]["work.viewProject"]}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    `;

    attachImgFallback(card.querySelector("img"), p.title);
    grid.appendChild(card);
  });
}

function renderProjectDetail(slug) {
  const container = document.getElementById("detailContainer");
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!container || !project) {
    window.location.hash = "#/work";
    return;
  }

  const dict = I18N[currentLang];
  const figmaHtml = project.figmaUrl
    ? `<a class="text-link" href="${project.figmaUrl}" target="_blank" rel="noopener noreferrer">${dict["work.figma"]} ↗</a>`
    : "";

  const galleryHtml = project.gallery
    .map(
      (g) => `
      <figure class="gallery-item${g.full ? " is-full" : ""}">
        <img src="${g.src}" alt="${g.caption[currentLang]}" />
        <figcaption class="gallery-caption">${g.caption[currentLang]}</figcaption>
      </figure>`
    )
    .join("");

  container.innerHTML = `
    <a href="#/work" class="detail-back">← ${dict["work.back"]}</a>

    <header class="detail-head">
      <div class="detail-meta-row">
        <span class="mono-meta">${project.year}</span>
        <span class="work-note ${project.highlight ? "" : "work-note-neutral"}">${project.note[currentLang]}</span>
      </div>
      <h1 class="detail-title">${project.title}</h1>
      <p class="detail-lead">${project.lead[currentLang]}</p>
    </header>

    <div class="detail-cover">
      <img src="${project.cover}" alt="${project.title}" style="object-position: ${project.coverPos}" />
    </div>

    <div class="detail-breakdown">
      <div>
        <h2 class="detail-col-label">${dict["work.problem"]}</h2>
        <p class="detail-col-text">${project.problem[currentLang]}</p>
      </div>
      <div>
        <h2 class="detail-col-label">${dict["work.role"]}</h2>
        <p class="detail-col-text">${project.role[currentLang]}</p>
      </div>
      <div>
        <h2 class="detail-col-label">${dict["work.outcome"]}</h2>
        <p class="detail-col-text">${project.outcome[currentLang]}</p>
      </div>
    </div>

    <div class="detail-tools-row">
      <ul class="detail-tags">
        ${project.tags.map((t) => `<li>${t}</li>`).join("")}
      </ul>
      ${figmaHtml}
    </div>

    <div class="detail-gallery">${galleryHtml}</div>
  `;

  container.querySelectorAll("img").forEach((img) => {
    attachImgFallback(img, img.alt);
  });
}

function showView(viewName, slug = null) {
  currentView = viewName;
  currentSlug = slug;

  if (viewName === "detail" && slug) {
    renderProjectDetail(slug);
  }

  document.querySelectorAll(".view").forEach((el) => {
    const match = el.dataset.view === viewName;
    el.hidden = !match;
    el.classList.remove("is-entering");
    if (match) {
      void el.offsetWidth;
      el.classList.add("is-entering");
    }
  });

  const navKey = viewName === "detail" ? "work" : viewName;
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("is-active", a.dataset.nav === navKey);
  });

  window.scrollTo({ top: 0, behavior: "instant" });
  closeMobileMenu();

  if (window.Workshop3D) {
    if (viewName === "home") {
      window.Workshop3D.resume();
      window.Workshop3D.resetCamera();
    } else {
      window.Workshop3D.pause();
    }
  }
}

function parseRoute() {
  const hash = window.location.hash || "#/home";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

  if (parts.length === 0 || parts[0] === "home") {
    showView("home");
  } else if (parts[0] === "work" && parts[1]) {
    showView("detail", parts[1]);
  } else if (parts[0] === "work") {
    showView("work");
  } else if (parts[0] === "background") {
    showView("background");
  } else if (parts[0] === "contact") {
    showView("contact");
  } else {
    showView("home");
  }
}

function closeMobileMenu() {
  const nav = document.getElementById("navLinks");
  const btn = document.getElementById("menuToggle");
  if (nav && btn) {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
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
  const enterBtn = document.getElementById("openingEnter");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = sessionStorage.getItem("portfolio-opening-seen") === "1";

  if (!screen || prefersReduced || seen) {
    if (screen) screen.remove();
    return;
  }

  screen.hidden = false;
  document.body.classList.add("opening-active");

  let closed = false;
  const dismiss = () => {
    if (closed) return;
    closed = true;
    sessionStorage.setItem("portfolio-opening-seen", "1");
    screen.classList.add("is-closing");
    document.body.classList.remove("opening-active");
    setTimeout(() => screen.remove(), 760);
  };

  const timer = setTimeout(dismiss, 2800);

  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      clearTimeout(timer);
      dismiss();
    });
  }

  window.addEventListener(
    "keydown",
    (e) => {
      if (closed) return;
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        clearTimeout(timer);
        dismiss();
      }
    },
    { once: true }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  parseRoute();
  initOpening();

  const profileThumb = document.getElementById("profileThumb");
  if (profileThumb) {
    attachImgFallback(profileThumb, "BA");
  }

  window.addEventListener("hashchange", parseRoute);

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "id" : "en");
  });

  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".filter-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-link").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderWorkGrid();
    });
  });

  document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);
});
