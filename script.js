// =========================================================
// KONFIGURASI MEDIA (Ganti path di bawah jika foto/CV siap)
// Biarkan "" jika masih memakai diagram SVG & inisial default
// =========================================================
const SITE_MEDIA = {
  email: "bayuajiwahyuutama@gmail.com",
  profilePhoto: "assets/profile.jfif",
  cvPdfPath: "assets/CV_Bayu_Aji_Wahyu_Utomo.pdf",
  lineFollowerPhoto: "assets/line-follower.jfif",
  iotPondPhoto: "assets/iot-pond.jfif"
};

// =========================================================
// KAMUS BAHASA (EN / ID)s
// =========================================================
const I18N = {
  en: {
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.role": "Mechatronics & AI Student — Industrial Automation, PLC & Embedded Systems",
    "hero.summary": "Fifth-semester engineering student at Universitas Pendidikan Indonesia (Purwakarta) with hands-on industrial internship experience in electrical wiring, preventive maintenance, and warehouse inventory tracking. Focused on building practical control and hardware systems that work reliably on the floor.",
    "hero.ctaProjects": "View Projects",
    "hero.ctaCopy": "Copy Email",
    "hero.ctaCv": "CV (PDF)",

    "spec.eyebrow": "RECRUITER SNAPSHOT",
    "spec.target": "Automation & Instrumentation",
    "spec.universityLabel": "University",
    "spec.gpaLabel": "GPA",
    "spec.coreLabel": "Core Focus",
    "spec.coreValue": "PLC, Wiring, IoT",
    "spec.industryLabel": "Past Intern",
    "spec.print": "Print Summary",

    "projects.kicker": "01 / SELECTED WORK",
    "projects.title": "Hardware & Automation Projects",
    "projects.sub": "Click any project to inspect my role, hardware scope, and system block diagram.",
    "projects.inspect": "View details",
    "projects.tabAll": "All",
    "projects.tabIot": "IoT & AI",
    "projects.tabRobotics": "Robotics",
    "projects.tabUx": "UX & App",

    "diagram.chassisLabel": "CONCEPT SKETCH · CHASSIS",
    "diagram.iotLabel": "SYSTEM BLOCK · BEST OF THE BEST",

    "p1.roleTag": "Chassis & Hardware",
    "p1.desc": "Designed the physical chassis structure and carried out hardware mounting and component installation to keep wiring tidy, weight balanced, and mechanical alignment steady during operation.",

    "p2.awardTag": "Best of the Best Award",
    "p2.desc": "Built an automated monitoring and actuation prototype for catfish and pangasius ponds combining water quality sensors, Arduino Uno, ESP32, DC motor actuators, and a live monitoring dashboard.",

    "p3.roleTag": "Best Project Award",
    "p3.desc": "A wearable emergency-alert wristband that detects SOS hand gestures directly on an ESP32-S3 using a Random Forest TinyML model (0.9297 F1-Score), verified by MAX30102 heart-rate gating and synced in real time to a React caregiver dashboard via Firebase.",

    "p4.roleTag": "IoT & UX Research",
    "p4.desc": "An integrated Smart Reading Lamp (ESP32-CAM, LED, white noise) and gamified mobile app designed to reduce digital distractions for students, achieving a 92.8% SUS usability score.",

    "exp.kicker": "02 / TRACK RECORD",
    "exp.title": "Experience & Leadership",
    "exp.industrialLabel": "Industrial Experience",
    "exp.leadershipLabel": "Leadership & Organizational Highlights",

    "exp.liftechRole": "Engineering Helper Intern & Inventory Staff Intern",
    "exp.liftechB1": "Assisted senior engineers in executing preventive maintenance, electrical wiring, and protective cover servicing for industrial lifting systems in compliance with workplace safety standards.",
    "exp.liftechB2": "Managed end-to-end warehouse inventory operations, component tracking, and stock availability independently after a two-week onboarding period to support smooth maintenance and production workflows.",

    "exp.himaRole": "Head of Human Resource Development Department",
    "exp.himaDesc": "Led the HRD department (PSDO) in internal member capacity building, staff performance evaluations, and directing the METASTRO 2026 cadre onboarding program to foster team synergy.",

    "exp.bemRole": "Staff of Ministry of Human Resource Development",
    "exp.bemDesc": "Designed and implemented Monitoring and Evaluation frameworks alongside cross-ministry leadership initiatives to assess and strengthen organizational performance across campus student bodies.",

    "skills.kicker": "03 / CAPABILITIES",
    "skills.title": "Technical Skills",
    "skills.cat1": "Automation & Control",
    "skills.cat2": "Maintenance & Operations",
    "skills.cat3": "Embedded Systems & CAD",

    "edu.kicker": "04 / EDUCATION",
    "edu.title": "Academic Background",
    "edu.degree": "Bachelor of Engineering, Mechatronics and Artificial Intelligence — Purwakarta Campus",
    "edu.courseLabel": "Relevant Coursework",

    "contact.kicker": "05 / GET IN TOUCH",
    "contact.title": "Open to engineering collaborations and new opportunities.",
    "contact.sub": "Always excited to build, learn, and contribute to meaningful projects. Feel free to reach out directly via email or LinkedIn.",
    "contact.copyEmail": "Copy Email",

    "footer.note": "Klaten, Central Java · Purwakarta Campus",

    "toast.copied": "Email copied to clipboard",
    "toast.cvHint": "Drop your PDF into assets/ and set cvPdfPath in script.js",
    "modal.overviewLabel": "Overview",
    "modal.roleLabel": "My Contribution",
    "modal.stackLabel": "Tools & Components"
  },
  id: {
    "nav.projects": "Proyek",
    "nav.experience": "Pengalaman",
    "nav.skills": "Keahlian",
    "nav.education": "Pendidikan",
    "nav.contact": "Kontak",

    "hero.role": "Mahasiswa Mekatronika & AI — Otomasi Industri, PLC & Embedded Systems",
    "hero.summary": "Mahasiswa semester 5 Universitas Pendidikan Indonesia (Purwakarta) dengan pengalaman magang industri di bidang electrical wiring, preventive maintenance, dan pencatatan inventaris gudang. Berfokus membangun sistem kontrol dan perangkat keras yang rapi serta andal di lapangan.",
    "hero.ctaProjects": "Lihat Proyek",
    "hero.ctaCopy": "Salin Email",
    "hero.ctaCv": "CV (PDF)",

    "spec.eyebrow": "RINGKASAN KANDIDAT",
    "spec.target": "Otomasi & Instrumentasi",
    "spec.universityLabel": "Kampus",
    "spec.gpaLabel": "IPK",
    "spec.coreLabel": "Fokus Utama",
    "spec.coreValue": "PLC, Wiring, IoT",
    "spec.industryLabel": "Magang Industri",
    "spec.print": "Cetak Ringkasan",

    "projects.kicker": "01 / KARYA PILIHAN",
    "projects.title": "Proyek Hardware & Otomasi",
    "projects.sub": "Klik proyek untuk melihat peran teknis, ruang lingkup komponen, dan diagram blok sistem.",
    "projects.inspect": "Lihat detail",
    "projects.tabAll": "Semua",
    "projects.tabIot": "IoT & AI",
    "projects.tabRobotics": "Robotika",
    "projects.tabUx": "UX & App",

    "diagram.chassisLabel": "SKETSA KONSEP · SASIS",
    "diagram.iotLabel": "BLOK SISTEM · BEST OF THE BEST",

    "p1.roleTag": "Sasis & Hardware",
    "p1.desc": "Merancang struktur sasis fisik serta mengerjakan pemasangan hardware dan komponen agar jalur kabel rapi, keseimbangan bobot terjaga, dan konstruksi tetap kokoh saat berjalan.",

    "p2.awardTag": "Best of the Best Award",
    "p2.desc": "Mengembangkan prototipe pemantauan dan aktuasi kualitas air otomatis untuk budidaya lele dan patin menggunakan sensor kualitas air, Arduino Uno, ESP32, aktuator motor DC, dan dashboard real-time.",

    "p3.roleTag": "Best Project Award",
    "p3.desc": "Gelang pintar darurat yang mendeteksi gestur tangan SOS langsung pada ESP32-S3 menggunakan model TinyML Random Forest (F1-Score 0,9297), terverifikasi detak jantung MAX30102, dan terhubung real-time ke dashboard caregiver React melalui Firebase.",

    "p4.roleTag": "IoT & Riset UX",
    "p4.desc": "Ekosistem Smart Reading Lamp (ESP32-CAM, LED, white noise) dan aplikasi mobile gamifikasi untuk mengurangi distraksi digital mahasiswa, meraih skor usability SUS 92,8%.",

    "exp.kicker": "02 / REKAM JEJAK",
    "exp.title": "Pengalaman & Kepemimpinan",
    "exp.industrialLabel": "Pengalaman Industri",
    "exp.leadershipLabel": "Pengalaman Organisasi & Kepemimpinan",

    "exp.liftechRole": "Engineering Helper Intern & Inventory Staff Intern",
    "exp.liftechB1": "Membantu engineer senior dalam preventive maintenance, electrical wiring, dan perawatan cover pelindung pada sistem pengangkat industri sesuai standar keselamatan kerja.",
    "exp.liftechB2": "Mengelola operasional inventaris gudang dari hulu ke hilir, pelacakan komponen, dan ketersediaan stok secara mandiri setelah dua minggu masa adaptasi.",

    "exp.himaRole": "Kepala Departemen PSDO (HRD)",
    "exp.himaDesc": "Memimpin departemen PSDO dalam pengembangan kapasitas anggota, evaluasi kinerja staf, serta mengarahkan program kaderisasi METASTRO 2026 guna membangun sinergi tim.",

    "exp.bemRole": "Staf Kementerian PSDM (HRD)",
    "exp.bemDesc": "Merancang dan menjalankan kerangka Monitoring dan Evaluasi serta inisiatif kepemimpinan lintas kementerian untuk meningkatkan kinerja organisasi mahasiswa.",

    "skills.kicker": "03 / KEMAMPUAN",
    "skills.title": "Keahlian Teknis",
    "skills.cat1": "Otomasi & Kontrol",
    "skills.cat2": "Perawatan & Operasional",
    "skills.cat3": "Embedded Systems & CAD",

    "edu.kicker": "04 / PENDIDIKAN",
    "edu.title": "Latar Belakang Akademik",
    "edu.degree": "S1 Mekatronika dan Kecerdasan Buatan — Kampus Purwakarta",
    "edu.courseLabel": "Mata Kuliah Relevan",

    "contact.kicker": "05 / HUBUNGI SAYA",
    "contact.title": "Terbuka untuk kolaborasi teknik dan peluang baru.",
    "contact.sub": "Selalu antusias untuk membangun, belajar, dan berkontribusi dalam proyek yang bermakna. Silakan hubungi langsung melalui email atau LinkedIn.",
    "contact.copyEmail": "Salin Email",

    "footer.note": "Klaten, Jawa Tengah · Kampus Purwakarta",

    "toast.copied": "Email berhasil disalin",
    "toast.cvHint": "Simpan PDF CV di folder assets/ lalu isi cvPdfPath di script.js",
    "modal.overviewLabel": "Ringkasan",
    "modal.roleLabel": "Kontribusi Saya",
    "modal.stackLabel": "Alat & Komponen"
  }
};

// =========================================================
// DETAIL MODAL PROYEK
// =========================================================
const PROJECT_DETAILS = {
  "line-follower": {
    date: "December 2026",
    title: "Line Follower Robot",
    badge: { en: "Chassis & Hardware", id: "Sasis & Hardware" },
    mediaId: "media-line-follower",
    overview: {
      en: "A mobile robot project built to follow a marked track autonomously. My focus covered the mechanical chassis layout and hands-on physical hardware installation.",
      id: "Proyek robot bergerak untuk mengikuti jalur secara otomatis. Fokus pengerjaan saya berada pada perancangan tata letak sasis mekanis dan pemasangan perangkat keras fisik."
    },
    bullets: {
      en: [
        "Designed the chassis structure to accommodate electronic modules, wiring clearance, and stable wheel alignment.",
        "Handled physical hardware installation and mounting so every component sat securely without interfering with track movement."
      ],
      id: [
        "Merancang struktur sasis agar modul elektronik, ruang jalur kabel, dan kesejajaran roda tertata rapi.",
        "Menangani pemasangan serta perakitan hardware fisik agar setiap komponen terpasang kuat dan stabil saat melaju."
      ]
    },
    tags: ["Chassis Design", "Hardware Installation", "Mechanical Assembly", "CAD Layout"],
    tipImage: {
      src: "assets/line-follower-chassis.jpg",
      alt: "Line Follower Robot 3D CAD Chassis Model",
      caption: {
        en: "3D CAD Model — Chassis Design (SolidCraft)",
        id: "Model 3D CAD — Desain Sasis (SolidCraft)"
      }
    }
  },
  "iot-pond": {
    date: "January 2026",
    title: "IoT Pond Water Quality Monitoring & Control System",
    badge: { en: "Best of the Best Award", id: "Best of the Best Award" },
    mediaId: "media-iot-pond",
    overview: {
      en: "Automated water quality monitoring and actuation prototype designed for freshwater aquaculture (catfish and pangasius), awarded 'Best of the Best' in Sensors & Transducers and AI & Data Analytics.",
      id: "Prototipe pemantauan dan aktuasi kualitas air otomatis untuk budidaya lele dan patin yang meraih penghargaan 'Best of the Best' pada mata kuliah Sensors & Transducers serta AI & Data Analytics."
    },
    bullets: {
      en: [
        "Integrated water quality sensors with Arduino Uno and ESP32 microcontrollers to read pond parameters continuously.",
        "Connected DC motor actuators for automated corrective action alongside a real-time digital monitoring dashboard.",
        "Earned the 'Best of the Best' Project Award in Sensors & Transducers and AI & Data Analytics."
      ],
      id: [
        "Mengintegrasikan sensor kualitas air dengan Arduino Uno dan ESP32 untuk membaca kondisi kolam secara terus-menerus.",
        "Menghubungkan aktuator motor DC untuk respons otomatis serta menampilkan data melalui dashboard digital real-time.",
        "Meraih penghargaan proyek 'Best of the Best' di mata kuliah Sensors & Transducers dan AI & Data Analytics."
      ]
    },
    tags: ["Arduino Uno", "ESP32", "Water Quality Sensors", "DC Motor Actuators", "Monitoring Dashboard"],
    tipImages: [
      {
        src: "assets/iot-pond-prototype.jpg",
        alt: "IoT Pond Water Quality Monitoring Prototype and Live Dashboard",
        caption: {
          en: "Hardware Prototype & Live Dashboard",
          id: "Prototipe Hardware & Dashboard Real-time"
        }
      },
      {
        src: "assets/iot-pond-award.jpg",
        alt: "Best of the Best Project UAS Award Certificate",
        caption: {
          en: "Best of the Best — Project UAS Award",
          id: "Penghargaan Best of the Best — Project UAS"
        }
      }
    ]
  },
  "helpband": {
    date: "2026",
    title: "HelpBand — Smart SOS Gesture Wristband",
    badge: { en: "Best Project Award", id: "Best Project Award" },
    mediaId: "media-helpband",
    overview: {
      en: "A screenless wearable safety wristband designed for emergencies when a user—especially elderly or vulnerable individuals—cannot reach a phone or press a button. By combining on-device TinyML gesture recognition with physiological heart-rate verification and IoT cloud alerting, HelpBand triggers fast local feedback and notifies caregivers in real time.",
      id: "Gelang pintar tanpa layar untuk kondisi darurat ketika pengguna—terutama lansia atau kelompok rentan—tidak mampu menjangkau ponsel atau menekan tombol bantuan. Dengan menggabungkan deteksi gestur TinyML langsung di perangkat, verifikasi detak jantung, dan notifikasi IoT, HelpBand memberikan respons lokal cepat sekaligus mengirim peringatan real-time ke caregiver."
    },
    bullets: {
      en: [
        "Collected and preprocessed SOS gesture and normal-activity datasets from 11 subjects to train a lightweight Random Forest model (21.62 KB) achieving a 0.9297 cross-validation F1-Score.",
        "Deployed TinyML classification directly on the ESP32-S3 SuperMini using GY-87 IMU (MPU6050 + HMC5883L) data with Triple Wrist Twist detection and 2-window temporal smoothing for offline inference.",
        "Added secondary false-alarm prevention via MAX30102 heart-rate inertial gating and TTP223 touch control, paired with active buzzer and vibration motor feedback powered by a 1S LiPo battery.",
        "Integrated Firebase Realtime Database (HTTPS/REST API & ArduinoOTA) with a React + Vite caregiver web dashboard for real-time monitoring and instant SOS alert notifications."
      ],
      id: [
        "Mengumpulkan dan mengolah dataset gestur SOS serta aktivitas normal dari 11 subjek untuk melatih model Random Forest ringan (21,62 KB) dengan capaian CV F1-Score 0,9297.",
        "Menjalankan klasifikasi TinyML secara lokal (offline) pada ESP32-S3 SuperMini menggunakan sensor IMU GY-87 (MPU6050 + HMC5883L), deteksi Triple Wrist Twist, dan 2-window temporal smoothing.",
        "Menerapkan pencegahan alarm palsu melalui verifikasi detak jantung MAX30102 (inertial gating) dan sensor sentuh TTP223, lengkap dengan respons buzzer aktif dan motor getar bertenaga baterai LiPo 1S.",
        "Mengintegrasikan Firebase Realtime Database (HTTPS/REST API & ArduinoOTA) dengan dashboard web caregiver berbasis React + Vite untuk pemantauan dan notifikasi darurat SOS secara real-time."
      ]
    },
    tags: [
      "ESP32-S3 SuperMini",
      "TinyML / Random Forest",
      "GY-87 IMU",
      "MAX30102",
      "TTP223 Touch",
      "Firebase RTDB",
      "React + Vite",
      "ArduinoOTA"
    ],
    tipImages: [
      {
        src: "assets/helpband-architecture.jpg",
        alt: "HelpBand IoT & TinyML System Architecture Diagram",
        caption: {
          en: "System Architecture — 4-Layer IoT & TinyML Stack",
          id: "Arsitektur Sistem — 4 Lapisan IoT & TinyML"
        }
      },
      {
        src: "assets/helpband-award.jpg",
        alt: "HelpBand Best Project 2026 Award Certificate",
        caption: {
          en: "Best Project 2026 — IoT x Machine Learning",
          id: "Best Project 2026 — IoT x Machine Learning"
        }
      },
      {
        src: "assets/helpband-team.jpg",
        alt: "HelpBand Team Award Presentation",
        caption: {
          en: "Team & Award Presentation",
          id: "Dokumentasi Tim & Penghargaan"
        }
      },
      {
        src: "assets/helpband-prototype.jpg",
        alt: "HelpBand Wristband Prototype Hardware Close-Up",
        caption: {
          en: "Hardware Close-Up — MAX30102 Sensor Slot",
          id: "Detail Hardware — Slot Sensor MAX30102"
        }
      }
    ]
  },
  "jejak-baca": {
    date: "2026",
    title: "Jejak Baca — Smart Reading Lamp & App",
    badge: { en: "IoT & UX Research", id: "IoT & Riset UX" },
    mediaId: "media-jejak-baca",
    overview: {
      en: "A student reading-focus ecosystem that pairs a portable Smart Reading Lamp with a gamified mobile app to reduce digital distractions and eye strain. Built using a Design Thinking workflow grounded in a 59-respondent survey (71.1% experienced screen eye fatigue, 64.4% needed a quieter environment, and 47.5% reported frequent digital distraction).",
      id: "Ekosistem pendukung fokus membaca mahasiswa yang menggabungkan Smart Reading Lamp portabel dengan aplikasi mobile gamifikasi untuk mengurangi distraksi digital dan kelelahan mata. Dikembangkan dengan metode Design Thinking berdasarkan survei terhadap 59 responden (71,1% mengalami kelelahan mata, 64,4% membutuhkan lingkungan tenang, dan 47,5% sering terdistraksi secara digital)."
    },
    bullets: {
      en: [
        "Engineered a portable, clip-on Smart Reading Lamp combining an ESP32-CAM, mini camera, adjustable LED, potentiometer, white noise module, switch, and battery inside a compact folding arm mount.",
        "Implemented automatic physical page-turn tracking via the lamp's camera synced in real time to the Jejak Baca app, eliminating manual logging.",
        "Designed a full reading ecosystem featuring daily streaks, levels and badges, synced e-book/audiobook playback, local reader communities, and quiet-place recommendations.",
        "Evaluated through user testing with strong outcomes: 71% improvement in reading quality, 85% increase in reading interest, and a 92.8% System Usability Scale (SUS) score."
      ],
      id: [
        "Merancang Smart Reading Lamp portabel berpenjepit buku yang mengintegrasikan ESP32-CAM, kamera mini, LED, potensiometer, modul white noise, saklar, dan baterai pada tangkai lipat.",
        "Menghadirkan pelacakan halaman otomatis melalui kamera pada lampu yang langsung tersinkronisasi secara real-time ke aplikasi Jejak Baca tanpa pencatatan manual.",
        "Membangun ekosistem aplikasi lengkap berisi sistem streak dan gamifikasi, baca digital & audiobook lanjutan halaman fisik, komunitas pembaca lokal, serta rekomendasi tempat membaca yang tenang.",
        "Diuji kepada pengguna dengan hasil kuat: peningkatan kualitas membaca 71%, peningkatan minat membaca 85%, dan skor System Usability Scale (SUS) 92,8%."
      ]
    },
    tags: [
      "ESP32-CAM",
      "Camera Mini",
      "LED & Potentiometer",
      "White Noise",
      "Design Thinking",
      "Gamification App"
    ],
    externalLinks: [
      {
        href: "https://www.figma.com/design/WfrZJ1zjIK4waM3PdRcnSM/readingfootprint?node-id=0-1&t=KTq0QhZANlfQ11f2-1",
        label: {
          en: "Open in Figma",
          id: "Buka di Figma"
        }
      }
    ],
    tipImages: [
      {
        src: "assets/jejakbaca-team.jpg",
        alt: "Jejak Baca Team Documentation Photo",
        full: true,
        caption: {
          en: "Team Documentation — Jejak Baca Project",
          id: "Dokumentasi Tim — Proyek Jejak Baca"
        }
      },
      {
        src: "assets/jejakbaca-infographic.jpg",
        alt: "Jejak Baca Complete Project Infographic",
        full: true,
        natural: true,
        caption: {
          en: "Full Project Infographic — Method, Hardware & Impact (SUS 92.8%)",
          id: "Infografis Lengkap — Metode, Hardware & Dampak (SUS 92,8%)"
        }
      }
    ]
  }
};

// =========================================================
// LOGIKA INTERAKSI
// =========================================================
let currentLang = localStorage.getItem("portfolio-lang") || "en";
const root = document.documentElement;

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio-lang", lang);
  root.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.lang === lang);
  });
}

function copyEmail() {
  const email = SITE_MEDIA.email;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(() => {
      showToast(I18N[currentLang]["toast.copied"]);
    }).catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "absolute";
  input.style.left = "-9999px";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);
  showToast(I18N[currentLang]["toast.copied"]);
}

function applyOptionalMedia() {
  if (SITE_MEDIA.profilePhoto) {
    const slot = document.getElementById("avatarSlot");
    if (slot) {
      slot.innerHTML = `<img src="${SITE_MEDIA.profilePhoto}" alt="Bayu Aji Wahyu Utomo" />`;
    }
  }
  if (SITE_MEDIA.lineFollowerPhoto) {
    const el = document.getElementById("media-line-follower");
    if (el) {
      el.innerHTML = `<img class="real-photo" src="${SITE_MEDIA.lineFollowerPhoto}" alt="Line Follower Robot" />`;
    }
  }
  if (SITE_MEDIA.iotPondPhoto) {
    const el = document.getElementById("media-iot-pond");
    if (el) {
      el.innerHTML = `<img class="real-photo" src="${SITE_MEDIA.iotPondPhoto}" alt="IoT Pond Water Quality Monitoring Prototype" />`;
    }
  }
}

function openProjectModal(projectId) {
  const data = PROJECT_DETAILS[projectId];
  if (!data) return;
  const modal = document.getElementById("projectModal");
  document.getElementById("modalDate").textContent = data.date;
  document.getElementById("modalBadge").textContent = data.badge[currentLang];
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalOverviewLabel").textContent = I18N[currentLang]["modal.overviewLabel"];
  document.getElementById("modalRoleLabel").textContent = I18N[currentLang]["modal.roleLabel"];
  document.getElementById("modalStackLabel").textContent = I18N[currentLang]["modal.stackLabel"];
  document.getElementById("modalOverview").textContent = data.overview[currentLang];

  const sourceMedia = document.getElementById(data.mediaId);
  const modalVisual = document.getElementById("modalVisual");
  if (sourceMedia) {
    let clonedHtml = sourceMedia.innerHTML;
    clonedHtml = clonedHtml
      .replaceAll('id="smallGrid1"', 'id="modalGrid1"')
      .replaceAll("url(#smallGrid1)", "url(#modalGrid1)")
      .replaceAll('id="smallGrid2"', 'id="modalGrid2"')
      .replaceAll("url(#smallGrid2)", "url(#modalGrid2)")
      .replaceAll('id="arrowHead"', 'id="modalArrowHead"')
      .replaceAll("url(#arrowHead)", "url(#modalArrowHead)");
    modalVisual.innerHTML = clonedHtml;
  } else {
    modalVisual.innerHTML = "";
  }

  const bulletsEl = document.getElementById("modalBullets");
  bulletsEl.innerHTML = "";
  data.bullets[currentLang].forEach((b) => {
    const li = document.createElement("li");
    li.textContent = b;
    bulletsEl.appendChild(li);
  });

  const tagsEl = document.getElementById("modalTags");
  tagsEl.innerHTML = "";
  data.tags.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    tagsEl.appendChild(li);
  });

  const actionsEl = document.getElementById("modalActions");
  if (actionsEl) {
    if (data.externalLinks && data.externalLinks.length > 0) {
      actionsEl.innerHTML = data.externalLinks
        .map(
          (link) => `
        <a class="btn btn-secondary modal-ext-btn" href="${link.href}" target="_blank" rel="noopener noreferrer">
          <span>${link.label[currentLang]}</span>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8"></path>
          </svg>
        </a>`
        )
        .join("");
      actionsEl.hidden = false;
    } else {
      actionsEl.innerHTML = "";
      actionsEl.hidden = true;
    }
  }

  const tipEl = document.getElementById("modalTip");
  if (data.tipImages && data.tipImages.length > 0) {
    tipEl.className = "modal-tip modal-tip-media modal-tip-grid";
    tipEl.innerHTML = data.tipImages
      .map(
        (img) => `
      <figure class="modal-tip-item${img.full ? " modal-tip-item--full" : ""}${img.natural ? " modal-tip-item--natural" : ""}">
        <img src="${img.src}" alt="${img.alt}" />
        <figcaption class="modal-tip-caption">${img.caption[currentLang]}</figcaption>
      </figure>`
      )
      .join("");
  } else if (data.tipImage) {
    tipEl.className = "modal-tip modal-tip-media";
    tipEl.innerHTML = `<img src="${data.tipImage.src}" alt="${data.tipImage.alt}" /><p class="modal-tip-caption">${data.tipImage.caption[currentLang]}</p>`;
  } else {
    tipEl.className = "modal-tip";
    tipEl.textContent = data.tip ? data.tip[currentLang] : "";
  }
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  applyOptionalMedia();

  // Snappy editorial opening intro
  const intro = document.getElementById("pageIntro");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (intro && !prefersReduced) {
    setTimeout(() => {
      intro.classList.add("is-done");
      document.body.classList.add("intro-ready");
      setTimeout(() => intro.remove(), 600);
    }, 850);
  } else {
    if (intro) intro.remove();
    document.body.classList.add("intro-ready");
  }

  // Click ripple interaction on buttons & tabs
  if (!prefersReduced) {
    document.addEventListener("click", (e) => {
      const target = e.target.closest(".btn, .project-tab, .chip-btn, .icon-btn");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    });
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "id" : "en");
  });

  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("copyEmailHero").addEventListener("click", copyEmail);
  document.getElementById("copyEmailFooter").addEventListener("click", copyEmail);

  document.getElementById("printBtn").addEventListener("click", () => window.print());

  document.getElementById("cvDownloadBtn").addEventListener("click", (e) => {
    if (!SITE_MEDIA.cvPdfPath) {
      e.preventDefault();
      showToast(I18N[currentLang]["toast.cvHint"]);
    } else {
      e.currentTarget.setAttribute("href", SITE_MEDIA.cvPdfPath);
      e.currentTarget.setAttribute("download", "CV_Bayu_Aji_Wahyu_Utomo.pdf");
    }
  });

  document.querySelectorAll(".project-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      document.querySelectorAll(".project-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".project-card").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });

  document.querySelectorAll(".project-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
  });

  document.getElementById("modalClose").addEventListener("click", closeProjectModal);
  document.getElementById("projectModal").addEventListener("click", (e) => {
    if (e.target.id === "projectModal") closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // Subtle luxury effects: scroll progress bar + cursor spotlight
  if (!prefersReduced) {
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(
        ".project-card, .timeline-card, .skill-card, .edu-card, .profile-card, .contact-box"
      );
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  // Subtle editorial scroll-reveal
  const revealTargets = document.querySelectorAll(
    ".section-head, .project-card, .timeline-card, .skill-card, .edu-card, .contact-box"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealTargets.forEach((el) => {
      el.classList.add("reveal-on-scroll");
      observer.observe(el);
    });
  }
});
