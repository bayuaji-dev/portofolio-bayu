/* =====================================================================
   Bayu Aji Wahyu Utomo — Symmetric Full-Screen 3D Dark Studio
   3 Interactive Stations · Raised 3D Styrofoam Pinboard (EN/ID)
   Three.js ES Modules CDN · Zero Build · GitHub Pages Compatible
   ===================================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Dead-center architectural framing around X = 0 (fits floor robot on right cleanly)
const DEFAULT_CAM_POS = new THREE.Vector3(0.85, 2.86, 6.85);
const DEFAULT_TARGET = new THREE.Vector3(0.05, 1.52, -0.52);
const INTRO_CAM_POS = new THREE.Vector3(2.0, 3.85, 8.6);

// Readable dark architectural finishes (no pure-black void)
const COLORS = {
  bg: 0x161614,
  wall: 0x2b2a27,
  floor: 0x22221f,
  slat: 0x24211d,
  graphite: 0x1e2022,
  metalLight: 0x3b3e42,
  brass: 0xc88a4b,
  brassGlow: 0xe2a566,
  terracotta: 0x9e5940,
  foam: 0xcfc9bc,
  coolRim: 0xaab8c8
};

function canUseWebGL() {
  try {
    const test = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (test.getContext("webgl2") || test.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function showFallback() {
  const stage = document.getElementById("workshopStage");
  const fallback = document.getElementById("homeFallback");
  if (stage) stage.hidden = true;
  if (fallback) fallback.hidden = false;
}

/* =====================================================================
   Procedural CanvasTextures (Wood, Foam, Monitor, Cutting Mat)
   ===================================================================== */
function makePlasterTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#2b2a27";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * c.height;
    const r = 0.7 + Math.random() * 1.6;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,250,240,0.03)" : "rgba(0,0,0,0.045)";
    ctx.fillRect(x, y, r, r);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeTrackPadTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#181816";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "rgba(236, 232, 225, 0.78)";
  ctx.lineWidth = 10;
  ctx.setLineDash([28, 18]);
  ctx.beginPath();
  ctx.moveTo(40, 320);
  ctx.bezierCurveTo(160, 290, 190, 110, 472, 74);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeWoodTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#382b22";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 2) {
    const v = Math.sin(y * 0.12) * 6 + Math.random() * 6;
    ctx.fillStyle = `rgb(${56 + v}, ${43 + v * 0.8}, ${34 + v * 0.6})`;
    ctx.fillRect(0, y, c.width, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeFoamTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#cfc9bc";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * c.height;
    const r = 0.6 + Math.random() * 1.4;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,252,245,0.22)" : "rgba(110,102,90,0.12)";
    ctx.fillRect(x, y, r, r);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeMonitorTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 288;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#141412";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = "rgba(236, 232, 225, 0.08)";
  ctx.fillRect(0, 0, c.width, 28);
  ctx.fillStyle = "#C88A4B";
  ctx.fillRect(18, 10, 8, 8);
  ctx.fillStyle = "#ECE8E1";
  ctx.font = "600 18px monospace";
  ctx.fillText("01 / SELECTED WORK", 28, 72);
  ctx.fillStyle = "#C88A4B";
  ctx.fillRect(28, 88, 175, 2);
  const items = [
    "01  Line Follower Robot",
    "02  IoT Pond Water Quality",
    "03  HelpBand — TinyML SOS",
    "04  Jejak Baca — Smart Lamp"
  ];
  ctx.font = "400 14px monospace";
  items.forEach((line, i) => {
    ctx.fillStyle = i === 2 ? "#C88A4B" : "rgba(236, 232, 225, 0.8)";
    ctx.fillText(line, 28, 128 + i * 32);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeCuttingMatTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1b1c1a";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "rgba(236, 232, 225, 0.1)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= c.width; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, c.height);
    ctx.stroke();
  }
  for (let y = 0; y <= c.height; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(c.width, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

/* =====================================================================
   High-Resolution Bilingual Pinboard Card CanvasTextures
   ===================================================================== */
const CARD_CONTENT = {
  en: {
    header: {
      title: "BAYU AJI WAHYU UTOMO",
      accent: "MECHATRONICS & AI",
      lines: ["Klaten, Central Java", "UPI Purwakarta Campus", "Open for Internship"]
    },
    edu: {
      title: "EDUCATION",
      accent: "2021 – PRESENT",
      lines: [
        "UPI Purwakarta (2024–Now)",
        "B.Eng. Mechatronics & AI",
        "GPA  3.75 / 4.00",
        "SMK LEONARDO (2021–2024)",
        "Vocational High School"
      ]
    },
    intern: {
      title: "INDUSTRIAL INTERN",
      accent: "JUL – DEC 2023",
      lines: [
        "PT Liftech Abdi Perkasa",
        "Engineering Helper &",
        "Inventory Staff Intern",
        "· Electrical wiring & PM",
        "· Safety & stock tracking"
      ]
    },
    lead: {
      title: "LEADERSHIP",
      accent: "FEB – DEC 2026",
      lines: [
        "HIMATRONIKA-AI",
        "Head of HRD (PSDO)",
        "METASTRO 2026",
        "BEM REMA UPI Purwakarta",
        "HRD / PSDM Staff · Monev"
      ]
    },
    skills: {
      title: "TECHNICAL SKILLS",
      accent: "TOOLKIT",
      lines: [
        "· PLC & Electrical Wiring",
        "· Sensors & Actuators",
        "· PM & Troubleshooting",
        "· Arduino Uno & ESP32",
        "· Fusion 360 & SolidWorks"
      ]
    },
    goals: {
      title: "FOCUS / GOALS",
      accent: "2027",
      lines: [
        "Industrial Automation",
        "Instrumentation",
        "Embedded IoT Systems",
        "Practical Control"
      ]
    }
  },
  id: {
    header: {
      title: "BAYU AJI WAHYU UTOMO",
      accent: "MEKATRONIKA & AI",
      lines: ["Klaten, Jawa Tengah", "Kampus UPI Purwakarta", "Terbuka untuk Magang"]
    },
    edu: {
      title: "PENDIDIKAN",
      accent: "2021 – SEKARANG",
      lines: [
        "UPI Purwakarta (2024–Skgr)",
        "S1 Mekatronika & AI",
        "IPK  3.75 / 4.00",
        "SMK LEONARDO (2021–2024)",
        "SMK · Klaten"
      ]
    },
    intern: {
      title: "MAGANG INDUSTRI",
      accent: "JUL – DES 2023",
      lines: [
        "PT Liftech Abdi Perkasa",
        "Engineering Helper &",
        "Staf Inventaris",
        "· Wiring & preventive maint.",
        "· K3 & pencatatan stok"
      ]
    },
    lead: {
      title: "ORGANISASI",
      accent: "FEB – DES 2026",
      lines: [
        "HIMATRONIKA-AI",
        "Kadep PSDO (HRD)",
        "METASTRO 2026",
        "BEM REMA UPI Purwakarta",
        "Staf PSDM · Monev"
      ]
    },
    skills: {
      title: "KEAHLIAN TEKNIS",
      accent: "TOOLKIT",
      lines: [
        "· PLC & Wiring Listrik",
        "· Sensor & Aktuator",
        "· PM & Troubleshooting",
        "· Arduino Uno & ESP32",
        "· Fusion 360 & SolidWorks"
      ]
    },
    goals: {
      title: "FOKUS / TARGET",
      accent: "2027",
      lines: [
        "Otomasi Industri",
        "Instrumentasi",
        "Embedded IoT",
        "Sistem Kontrol Praktis"
      ]
    }
  }
};

function drawCardCanvas(data, { bg = "#f3efe6", sticky = false }, maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 360;
  const ctx = c.getContext("2d");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle paper border
  ctx.strokeStyle = sticky ? "rgba(90, 62, 28, 0.22)" : "rgba(35, 32, 28, 0.14)";
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, c.width - 20, c.height - 20);

  // Accent header tag
  ctx.fillStyle = sticky ? "#5b3b16" : "#C88A4B";
  ctx.font = "600 18px monospace";
  ctx.fillText(data.accent, 34, 58);

  // Title
  ctx.fillStyle = "#181715";
  ctx.font = "700 30px sans-serif";
  ctx.fillText(data.title, 34, 102);

  // Hairline rule
  ctx.fillStyle = sticky ? "rgba(90, 62, 28, 0.35)" : "rgba(24, 23, 21, 0.18)";
  ctx.fillRect(34, 120, c.width - 68, 2);

  // Body lines
  ctx.fillStyle = sticky ? "#2b1f10" : "#2e2b27";
  ctx.font = "500 24px sans-serif";
  data.lines.forEach((line, i) => {
    ctx.fillText(line, 34, 168 + i * 38);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function initWorkshop() {
  const stage = document.getElementById("workshopStage");
  const canvas = document.getElementById("workshopCanvas");
  const tooltip = document.getElementById("workshopTooltip");
  if (!stage || !canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !canUseWebGL()) {
    showFallback();
    return;
  }

  const isMobile = window.innerWidth < 768;
  let activeLang = localStorage.getItem("portfolio-lang") || "en";
  let running = false;
  let rafId = 0;
  let hoveredStation = null;
  let flyingTo = null;
  let overlayOpen = false;
  let introMode = false;
  let boardMode = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.bg);
  // Distant linear fog so the studio never drops into a black void
  scene.fog = new THREE.Fog(COLORS.bg, 14, 26);

  const initW = stage.clientWidth || window.innerWidth;
  const initH = stage.clientHeight || window.innerHeight;
  const camera = new THREE.PerspectiveCamera(38, initW / Math.max(initH, 1), 0.1, 45);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initW, initH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.38;
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 2.0;
  controls.maxDistance = 9.5;
  controls.minPolarAngle = 0.4;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.minAzimuthAngle = -0.52;
  controls.maxAzimuthAngle = 0.52;
  controls.target.copy(DEFAULT_TARGET);
  controls.update();

  // =================================================================
  // Balanced Architectural Studio Lighting
  // =================================================================
  const BASE_HEMI = 1.18;
  const BASE_FILL = 0.85;
  const hemi = new THREE.HemisphereLight(0xefe7da, 0x42464d, BASE_HEMI);
  scene.add(hemi);

  const frontFill = new THREE.DirectionalLight(0xeef2f6, BASE_FILL);
  frontFill.position.set(4.8, 4.6, 5.2);
  scene.add(frontFill);

  const rimLight = new THREE.DirectionalLight(COLORS.coolRim, 0.72);
  rimLight.position.set(-5.0, 4.5, 3.2);
  scene.add(rimLight);

  // Downward tungsten desk lamp SpotLight
  const lampSpot = new THREE.SpotLight(0xffbc78, 22, 12, Math.PI / 3.5, 0.74, 1.3);
  lampSpot.position.set(1.38, 2.0, -0.46);
  lampSpot.target.position.set(0.25, 0.95, -0.22);
  lampSpot.castShadow = !isMobile;
  lampSpot.shadow.mapSize.set(2048, 2048);
  lampSpot.shadow.bias = -0.0004;
  lampSpot.shadow.normalBias = 0.03;
  scene.add(lampSpot);
  scene.add(lampSpot.target);

  // Soft downward grazing shelf SpotLight (wide angle, decay: 2, gentle intensity)
  const shelfSpot = new THREE.SpotLight(0xffcf94, 4.5, 4.8, Math.PI / 2.2, 0.92, 2);
  shelfSpot.position.set(-2.05, 2.68, -1.05);
  shelfSpot.target.position.set(-2.05, 2.08, -1.35);
  scene.add(shelfSpot);
  scene.add(shelfSpot.target);

  // Dedicated reading fill light in front of the styrofoam pinboard
  const boardReadLight = new THREE.PointLight(0xfff1dc, 1.2, 5.5, 1.6);
  boardReadLight.position.set(0.25, 2.48, 0.35);
  scene.add(boardReadLight);

  // Dynamic hover focus light
  const hoverSpot = new THREE.PointLight(COLORS.brassGlow, 0, 3.0, 2);
  scene.add(hoverSpot);

  // =================================================================
  // Materials
  // =================================================================
  const plasterTex = makePlasterTexture(maxAniso);
  const wallMat = new THREE.MeshStandardMaterial({
    map: plasterTex,
    bumpMap: plasterTex,
    bumpScale: 0.011,
    roughness: 0.92,
    metalness: 0.0
  });
  const floorMat = new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.9, metalness: 0.04 });
  const slatMat = new THREE.MeshStandardMaterial({ color: COLORS.slat, roughness: 0.88, metalness: 0.04 });
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture(maxAniso), roughness: 0.65, metalness: 0.06 });
  const graphiteMat = new THREE.MeshStandardMaterial({ color: COLORS.graphite, roughness: 0.44, metalness: 0.72 });
  const metalLightMat = new THREE.MeshStandardMaterial({ color: COLORS.metalLight, roughness: 0.38, metalness: 0.76 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: COLORS.brass,
    roughness: 0.32,
    metalness: 0.78,
    emissive: COLORS.brass,
    emissiveIntensity: 0.14
  });

  // =================================================================
  // Wide Symmetric Architectural Studio Room
  // =================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 6.2, 0.18), wallMat);
  backWall.position.set(0, 3.1, -1.68);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.2, 12), wallMat);
  leftWall.position.set(-4.6, 3.1, 4.2);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.2, 12), wallMat);
  rightWall.position.set(4.6, 3.1, 4.2);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // Subtle vertical acoustic slats cleanly forward from back wall (z front = -1.59)
  const slatGeo = new THREE.BoxGeometry(0.062, 4.2, 0.032);
  for (let i = 0; i < 8; i++) {
    const sL = new THREE.Mesh(slatGeo, slatMat);
    sL.position.set(-3.8 + i * 0.2, 2.2, -1.545);
    scene.add(sL);
    const sR = new THREE.Mesh(slatGeo, slatMat);
    sR.position.set(2.4 + i * 0.2, 2.2, -1.545);
    scene.add(sR);
  }

  // Non-overlapping corner baseboards
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(9.02, 0.12, 0.045), graphiteMat);
  bbBack.position.set(0, 0.06, -1.565);
  scene.add(bbBack);
  const bbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.12, 11.8), graphiteMat);
  bbLeft.position.set(-4.485, 0.06, 4.35);
  scene.add(bbLeft);
  const bbRight = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.12, 11.8), graphiteMat);
  bbRight.position.set(4.485, 0.06, 4.35);
  scene.add(bbRight);

  // =================================================================
  // Centered Workbench, Shelf, Chair & Non-Clickable Props
  // =================================================================
  const desk = new THREE.Group();
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.1, 1.48), woodMat);
  deskTop.position.set(0, 0.92, -0.52);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  desk.add(deskTop);

  [
    [-1.62, 0.45, -1.12],
    [1.62, 0.45, -1.12],
    [-1.62, 0.45, 0.08],
    [1.62, 0.45, 0.08]
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.9, 0.068), graphiteMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    desk.add(leg);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.03, 0.078), brassMat);
    cap.position.set(x, 0.85, z);
    desk.add(cap);
  });
  scene.add(desk);

  // Cutting mat + keyboard + mouse
  const mat = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.7),
    new THREE.MeshStandardMaterial({ map: makeCuttingMatTexture(maxAniso), roughness: 0.88 })
  );
  mat.rotation.x = -Math.PI / 2;
  mat.position.set(-0.22, 0.972, -0.26);
  mat.receiveShadow = true;
  scene.add(mat);

  const kb = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.024, 0.2), graphiteMat);
  kb.position.set(-0.22, 0.985, -0.2);
  kb.castShadow = true;
  scene.add(kb);

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.026, 0.14), metalLightMat);
  mouse.position.set(0.28, 0.985, -0.18);
  mouse.castShadow = true;
  scene.add(mouse);

  // Minimalist dark graphite studio chair centered slightly angled
  const chair = new THREE.Group();
  chair.position.set(-0.18, 0, 0.84);
  chair.rotation.y = 0.22;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.56), graphiteMat);
  seat.position.y = 0.5;
  seat.castShadow = true;
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.06), graphiteMat);
  backrest.position.set(0, 0.8, 0.25);
  backrest.rotation.x = -0.08;
  backrest.castShadow = true;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.46, 12), metalLightMat);
  stem.position.y = 0.25;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), graphiteMat);
  base.position.y = 0.02;
  chair.add(seat, backrest, stem, base);
  scene.add(chair);

  // Side shelf (left of pinboard) with flat backing strip clear of slats
  const shelfBacking = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.34, 0.025), graphiteMat);
  shelfBacking.position.set(-2.05, 2.0, -1.515);
  scene.add(shelfBacking);

  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.06, 0.44), woodMat);
  shelf.position.set(-2.05, 2.08, -1.29);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  scene.add(shelf);

  [-2.62, -1.48].forEach((bx) => {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.34), brassMat);
    bracket.position.set(bx, 1.95, -1.34);
    scene.add(bracket);
  });

  // Soft under-shelf LED strip cleanly separated below shelf
  const shelfLed = new THREE.Mesh(
    new THREE.BoxGeometry(1.26, 0.012, 0.018),
    new THREE.MeshStandardMaterial({ color: 0xffc88a, emissive: 0xc88a4b, emissiveIntensity: 1.0 })
  );
  shelfLed.position.set(-2.05, 2.042, -1.47);
  scene.add(shelfLed);

  // Stacked notebooks on desk right (decorative)
  const nb1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.028, 0.24), metalLightMat);
  nb1.position.set(1.06, 0.984, -0.94);
  nb1.rotation.y = -0.14;
  const nb2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.024, 0.22), graphiteMat);
  nb2.position.set(1.06, 1.01, -0.94);
  nb2.rotation.y = 0.08;
  scene.add(nb1, nb2);

  // =================================================================
  // 3 Interactive Stations (Monitor, Styrofoam Pinboard, Contact Card)
  // =================================================================
  const stations = [];
  const pinCardGroups = [];

  function registerStation(group, { route, title, preview, focusPos, focusTarget, lightPos, isBoard = false }) {
    const meshes = [];
    group.traverse((child) => {
      if (child.isMesh) {
        if (!child.userData.keepSharedMat) {
          child.material = child.material.clone();
        }
        child.castShadow = true;
        child.receiveShadow = true;
        meshes.push(child);
      }
    });
    const entry = {
      group,
      meshes,
      baseY: group.position.y,
      route,
      title,
      preview,
      focusPos: focusPos.clone(),
      focusTarget: focusTarget.clone(),
      lightPos: lightPos.clone(),
      baseEmissive: meshes.map((m) => m.material.emissiveIntensity || 0),
      hoverAmount: 0,
      isBoard
    };
    meshes.forEach((m) => {
      m.userData.station = entry;
    });
    stations.push(entry);
    scene.add(group);
    return entry;
  }

  // Station 1: Workbench Monitor -> #/work (pop-up)
  const monitor = new THREE.Group();
  monitor.position.set(-0.22, 0.97, -0.76);
  const monBase = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.026, 0.26), graphiteMat);
  monBase.position.y = 0.013;
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.32, 0.055), graphiteMat);
  monStand.position.set(0, 0.17, -0.05);
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.68, 0.04), graphiteMat);
  monFrame.position.set(0, 0.56, 0);
  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.09, 0.61),
    new THREE.MeshStandardMaterial({
      map: makeMonitorTexture(maxAniso),
      emissive: 0x3b2c1d,
      emissiveIntensity: 0.45,
      roughness: 0.3
    })
  );
  monScreen.position.set(0, 0.56, 0.023);
  monitor.add(monBase, monStand, monFrame, monScreen);
  registerStation(monitor, {
    route: "#/work",
    title: { en: "01 · Projects", id: "01 · Proyek" },
    preview: { en: "4 builds — Robotics, IoT & AI", id: "4 karya — Robotika, IoT & AI" },
    focusPos: new THREE.Vector3(-0.18, 1.62, 1.25),
    focusTarget: new THREE.Vector3(-0.22, 1.52, -0.76),
    lightPos: new THREE.Vector3(-0.22, 1.85, -0.2)
  });

  // Station 2: Wide 3D Styrofoam Pinboard -> #/background (clean Z separation, zero z-fighting!)
  const board = new THREE.Group();
  board.position.set(0.25, 2.66, -1.5);

  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.56, 0.05), graphiteMat);
  boardFrame.position.z = 0.0;
  const foamBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.54, 1.42, 0.022),
    new THREE.MeshStandardMaterial({ map: makeFoamTexture(maxAniso), roughness: 0.96, metalness: 0.0 })
  );
  foamBack.position.z = 0.038;
  const boardLedge = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.04, 0.1), graphiteMat);
  boardLedge.position.set(0, -0.74, 0.072);
  board.add(boardFrame, foamBack, boardLedge);

  // Top rail warm LED grazing strip strictly forward in Z
  const topLed = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 0.012, 0.018),
    new THREE.MeshStandardMaterial({ color: 0xffd19c, emissive: 0xc88a4b, emissiveIntensity: 1.25 })
  );
  topLed.position.set(0, 0.74, 0.082);
  board.add(topLed);

  // Centralized logo config for 3D pinboard CanvasTextures
  const LOGO_CONFIG = {
    upi: { src: "assets/logos/upi.png", mono: "UPI" },
    smk: { src: "assets/logos/smk-leonardo.png", mono: "SL" },
    hima: { src: "assets/logos/himatronika.jpg", mono: "HM" },
    bem: { src: "assets/logos/bem-rema.jpg", mono: "BR" },
    metastro: { src: "assets/logos/metastro.png", mono: "MT" },
    plkm: { src: "assets/logos/plkm.png", mono: "PLKM" }
  };
  const loadedLogos = {};

  function toGrayscaleCanvas(img) {
    const oc = document.createElement("canvas");
    oc.width = img.naturalWidth || 64;
    oc.height = img.naturalHeight || 64;
    const octx = oc.getContext("2d");
    octx.drawImage(img, 0, 0, oc.width, oc.height);
    try {
      const id = octx.getImageData(0, 0, oc.width, oc.height);
      const d = id.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
        d[i] = g;
        d[i + 1] = g;
        d[i + 2] = g;
      }
      octx.putImageData(id, 0, 0);
    } catch {
      // Cross-origin or empty fallback: return untouched image canvas
    }
    return oc;
  }

  function drawMonoLogo(ctx, key, x, y, size) {
    const entry = loadedLogos[key];
    const mono = (LOGO_CONFIG[key] && LOGO_CONFIG[key].mono) || "";
    if (entry && entry.canvas) {
      const w = entry.canvas.width;
      const h = entry.canvas.height;
      const ratio = w / Math.max(h, 1);
      let dw = size;
      let dh = size;
      if (ratio > 1) dh = size / ratio;
      else dw = size * ratio;
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.drawImage(entry.canvas, x + (size - dw) / 2, y + (size - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = "rgba(23, 22, 20, 0.28)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, size, size);
      ctx.fillStyle = "rgba(23, 22, 20, 0.62)";
      ctx.font = `600 ${Math.max(8, Math.round(size * 0.34))}px 'IBM Plex Mono', monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(mono, x + size / 2, y + size / 2 + 0.5);
      ctx.restore();
    }
  }

  Object.keys(LOGO_CONFIG).forEach((key) => {
    const im = new Image();
    im.onload = () => {
      loadedLogos[key] = { canvas: toGrayscaleCanvas(im) };
      refreshBoardTextures();
    };
    im.onerror = () => {
      loadedLogos[key] = { canvas: null };
    };
    im.src = LOGO_CONFIG[key].src;
  });

  // ONE Single Creative Editorial Dossier Sheet (compact, centered on board)
  const SHEET_W = 1.24;
  const SHEET_H = 0.7;
  const portraitImg = new Image();
  portraitImg.crossOrigin = "anonymous";
  let portraitLoaded = false;

  function drawEditorialDossierCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 1280;
    c.height = 716;
    const ctx = c.getContext("2d");
    const isId = lang === "id";

    // Archival ivory paper base
    ctx.fillStyle = "#EFEAE0";
    ctx.fillRect(0, 0, c.width, c.height);

    // Ultra-subtle drafting grid
    ctx.strokeStyle = "rgba(23, 22, 20, 0.045)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= c.width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, c.height);
      ctx.stroke();
    }
    for (let y = 0; y <= c.height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(c.width, y);
      ctx.stroke();
    }

    // Outer hairline margin
    ctx.strokeStyle = "rgba(23, 22, 20, 0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 30, c.width - 64, c.height - 60);

    // Top masthead band
    ctx.fillStyle = "#171614";
    ctx.font = "700 44px 'DM Sans', sans-serif";
    ctx.fillText("BAYU AJI WAHYU UTOMO", 64, 98);

    ctx.fillStyle = "#5C5852";
    ctx.font = "500 20px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "MEKATRONIKA & AI  ·  DOSSIER" : "MECHATRONICS & AI  ·  DOSSIER", 64, 134);

    // GPA callout box
    ctx.strokeStyle = "#C88A4B";
    ctx.lineWidth = 2;
    ctx.strokeRect(868, 56, 210, 82);
    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText("UPI '24", 888, 86);
    ctx.fillStyle = "#171614";
    ctx.font = "700 32px 'DM Sans', sans-serif";
    ctx.fillText("GPA 3.75", 888, 124);

    // Square portrait (top-right) with BA monogram fallback
    const px = 1104;
    const py = 54;
    const ps = 108;
    ctx.fillStyle = "#171614";
    ctx.fillRect(px, py, ps, ps);
    if (portraitLoaded && portraitImg.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(px, py, ps, ps);
      ctx.clip();
      ctx.filter = "grayscale(100%) contrast(1.06)";
      const ratio = portraitImg.naturalWidth / portraitImg.naturalHeight;
      let dw = ps;
      let dh = ps;
      if (ratio > 1) dw = ps * ratio;
      else dh = ps / ratio;
      ctx.drawImage(portraitImg, px - (dw - ps) / 2, py - (dh - ps) / 2, dw, dh);
      ctx.restore();
    } else {
      ctx.fillStyle = "#EFEAE0";
      ctx.font = "700 38px 'DM Sans', sans-serif";
      ctx.fillText("BA", px + 30, py + 68);
    }

    // Divider under masthead
    ctx.fillStyle = "#171614";
    ctx.fillRect(64, 174, c.width - 128, 2);

    // LEFT COLUMN (~38%): Vertical Timeline Rail
    const railX = 88;
    ctx.strokeStyle = "rgba(23, 22, 20, 0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(railX, 240);
    ctx.lineTo(railX, 588);
    ctx.stroke();

    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "LINIMASA" : "TIMELINE", 64, 214);

    const timeline = isId
      ? [
          ["2021–24", "SMK LEONARDO", "Klaten"],
          ["2023", "PT Liftech Abdi Perkasa", "Magang Helper & Inventaris"],
          ["2024–Skrg", "UPI Purwakarta", "Mekatronika & AI · IPK 3.75"],
          ["2026", "HIMATRONIKA-AI & BEM", "Kadep PSDO · Staf PSDM"]
        ]
      : [
          ["2021–24", "SMK LEONARDO", "Vocational High School"],
          ["2023", "PT Liftech Abdi Perkasa", "Engineering & Inventory Intern"],
          ["2024–Now", "UPI Purwakarta", "Mechatronics & AI · GPA 3.75"],
          ["2026", "HIMATRONIKA-AI & BEM", "Head of HRD · PSDM Staff"]
        ];

    timeline.forEach(([yr, title, sub], i) => {
      const y = 256 + i * 102;
      ctx.fillStyle = "#C88A4B";
      ctx.beginPath();
      ctx.arc(railX, y - 6, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#5C5852";
      ctx.font = "500 15px 'IBM Plex Mono', monospace";
      ctx.fillText(yr, railX + 26, y - 10);

      ctx.fillStyle = "#171614";
      ctx.font = "700 22px 'DM Sans', sans-serif";
      ctx.fillText(title, railX + 26, y + 18);
      if (i === 0) drawMonoLogo(ctx, "smk", railX + 290, y - 4, 24);
      if (i === 2) drawMonoLogo(ctx, "upi", railX + 290, y - 4, 24);

      ctx.fillStyle = "#5C5852";
      ctx.font = "400 17px 'DM Sans', sans-serif";
      ctx.fillText(sub, railX + 26, y + 42);
    });

    // Vertical divider separating columns
    ctx.fillStyle = "rgba(23, 22, 20, 0.14)";
    ctx.fillRect(500, 200, 1.5, 420);

    // RIGHT COLUMN (~62%): Summary, 3-Group Skills Matrix & 2027 Focus
    const rx = 538;
    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "RINGKASAN" : "SUMMARY", rx, 214);

    ctx.fillStyle = "#2A2825";
    ctx.font = "400 22px 'DM Sans', sans-serif";
    if (isId) {
      ctx.fillText("Mahasiswa Mekatronika & AI dengan pengalaman magang", rx, 250);
      ctx.fillText("wiring listrik, preventive maintenance, dan inventaris.", rx, 280);
    } else {
      ctx.fillText("Mechatronics & AI student with industrial internship", rx, 250);
      ctx.fillText("experience in wiring, maintenance, and inventory ops.", rx, 280);
    }

    // 3-Group Technical Skills Matrix
    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "KEAHLIAN TEKNIS" : "TECHNICAL SKILLS", rx, 344);

    const groups = [
      [isId ? "Otomasi & Kontrol" : "Automation & Control", "PLC · Wiring · Sensors & Actuators"],
      [isId ? "Perawatan & Ops" : "Maintenance & Ops", "PM · K3 Safety · Troubleshooting · Inventory"],
      ["Embedded & CAD", "Arduino · ESP32 · Fusion 360 · SolidWorks"]
    ];
    groups.forEach(([label, items], i) => {
      const gy = 382 + i * 58;
      ctx.fillStyle = "rgba(23, 22, 20, 0.12)";
      ctx.fillRect(rx, gy - 24, 676, 1);
      ctx.fillStyle = "#171614";
      ctx.font = "700 19px 'DM Sans', sans-serif";
      ctx.fillText(label, rx, gy + 4);
      ctx.fillStyle = "#5C5852";
      ctx.font = "400 18px 'DM Sans', sans-serif";
      ctx.fillText(items, rx + 230, gy + 4);
    });

    // Warm Amber 2027 Focus Highlight Strip
    ctx.fillStyle = "rgba(200, 138, 75, 0.18)";
    ctx.fillRect(rx, 540, 676, 74);
    ctx.fillStyle = "#C88A4B";
    ctx.fillRect(rx, 540, 5, 74);
    ctx.font = "600 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "FOKUS 2027" : "2027 FOCUS", rx + 20, 568);
    ctx.fillStyle = "#171614";
    ctx.font = "600 20px 'DM Sans', sans-serif";
    ctx.fillText("Industrial Automation · Instrumentation · Embedded IoT · Control", rx + 20, 598);

    // Bottom Registration Strip
    ctx.fillStyle = "rgba(23, 22, 20, 0.14)";
    ctx.fillRect(64, 636, c.width - 128, 1.5);
    ctx.fillStyle = "#5C5852";
    ctx.font = "500 16px 'IBM Plex Mono', monospace";
    ctx.fillText("Klaten / Purwakarta", 64, 668);
    ctx.fillStyle = "#C88A4B";
    const cue = isId ? "KLIK UNTUK DETAIL LENGKAP ↗" : "CLICK SHEET FOR FULL DOSSIER ↗";
    ctx.fillText(cue, c.width - 64 - ctx.measureText(cue).width, 668);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  const sheetGroup = new THREE.Group();
  sheetGroup.position.set(-0.56, 0.0, 0.072);
  sheetGroup.rotation.z = -0.015; // subtle hand-pinned tilt

  const sheetFaceMat = new THREE.MeshStandardMaterial({
    map: drawEditorialDossierCanvas(activeLang),
    roughness: 0.96,
    metalness: 0.0
  });
  const sheetEdgeMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.95 });
  const sheetMesh = new THREE.Mesh(
    new THREE.BoxGeometry(SHEET_W, SHEET_H, 0.014),
    [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetFaceMat, sheetEdgeMat]
  );
  sheetMesh.userData.keepSharedMat = true;
  sheetMesh.userData.isDossierSheet = true;
  sheetGroup.add(sheetMesh);

  // 2 Brass pushpins at top corners
  [-SHEET_W / 2 + 0.09, SHEET_W / 2 - 0.09].forEach((px) => {
    const pin = new THREE.Mesh(
      new THREE.SphereGeometry(0.024, 14, 14),
      new THREE.MeshStandardMaterial({ color: COLORS.brass, roughness: 0.3, metalness: 0.85 })
    );
    pin.position.set(px, SHEET_H / 2 - 0.065, 0.022);
    sheetGroup.add(pin);
  });

  // 2 Subtle translucent masking tape tabs at bottom corners
  [
    [-SHEET_W / 2 + 0.11, -SHEET_H / 2 + 0.04, -0.45],
    [SHEET_W / 2 - 0.11, -SHEET_H / 2 + 0.04, 0.45]
  ].forEach(([tx, ty, rot]) => {
    const tape = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.045, 0.004),
      new THREE.MeshStandardMaterial({ color: 0xe8dfd0, transparent: true, opacity: 0.56, roughness: 0.9 })
    );
    tape.position.set(tx, ty, 0.012);
    tape.rotation.z = rot;
    sheetGroup.add(tape);
  });

  board.add(sheetGroup);

  // =================================================================
  // New Top-Right Sheet: Organizational Experience (Pengalaman Organisasi)
  // =================================================================
  function drawOrgSheetCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 512;
    const ctx = c.getContext("2d");
    const isId = lang === "id";

    ctx.fillStyle = "#EFEAE0";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(23, 22, 20, 0.045)";
    ctx.lineWidth = 1;
    for (let y = 0; y <= c.height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(c.width, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(23, 22, 20, 0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, c.width - 40, c.height - 40);

    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "PENGALAMAN ORGANISASI" : "ORGANIZATIONAL EXPERIENCE", 38, 56);
    ctx.fillStyle = "#171614";
    ctx.fillRect(38, 70, c.width - 76, 1.5);

    drawMonoLogo(ctx, "bem", 38, 86, 28);
    ctx.fillStyle = "#171614";
    ctx.font = "700 20px 'DM Sans', sans-serif";
    ctx.fillText("BEM REMA Kampus UPI di Purwakarta", 76, 108);
    ctx.fillStyle = "#C88A4B";
    ctx.font = "500 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "1 thn" : "1 yr", c.width - 105, 108);

    ctx.fillStyle = "#2E2B27";
    ctx.font = "500 16px 'DM Sans', sans-serif";
    ctx.fillText("· Organizational Resource Development  (Feb 2026 – Present)", 46, 138);
    ctx.fillText("· Chief Executive  (Apr 2026 – May 2026)", 46, 166);

    ctx.fillStyle = "rgba(23, 22, 20, 0.12)";
    ctx.fillRect(38, 190, c.width - 76, 1);

    drawMonoLogo(ctx, "hima", 38, 206, 28);
    ctx.fillStyle = "#171614";
    ctx.font = "700 20px 'DM Sans', sans-serif";
    ctx.fillText("HIMATRONIKA-AI", 76, 228);
    ctx.fillStyle = "#C88A4B";
    ctx.font = "500 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "2 thn" : "2 yrs", c.width - 105, 228);

    const himaRoles = [
      { text: "Head of Organizational Resource Dev.  (Feb 2026 – Dec 2026)", logo: null },
      { text: "Steering Committee – METASTRO 2026  (Jun 2026 – Oct 2026)", logo: "metastro" },
      { text: "Staff of Organizational Development  (Jan 2025 – Jan 2026)", logo: null },
      { text: "Chief Executive – METASTRO 2025  (Jun 2025 – Oct 2025)", logo: "metastro" },
      { text: "Event Staff – Trisula Suaka 2025  (Apr 2025 – Jun 2025)", logo: null },
      { text: "Event Staff – Algoritmia 2.0  (Jan 2025 – Mar 2025)", logo: null },
      { text: "PLKM", logo: "plkm" }
    ];
    ctx.fillStyle = "#2E2B27";
    ctx.font = "500 16px 'DM Sans', sans-serif";
    himaRoles.forEach((r, i) => {
      const ry = 258 + i * 30;
      if (r.logo) {
        drawMonoLogo(ctx, r.logo, 46, ry - 14, 18);
        ctx.fillText(r.text, 72, ry);
      } else {
        ctx.fillText(`· ${r.text}`, 46, ry);
      }
    });

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  const orgGroup = new THREE.Group();
  orgGroup.position.set(0.64, 0.28, 0.082);
  orgGroup.rotation.z = 0.021;
  const orgFaceMat = new THREE.MeshStandardMaterial({
    map: drawOrgSheetCanvas(activeLang),
    roughness: 0.96,
    metalness: 0.0
  });
  const orgMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 0.68, 0.014),
    [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, orgFaceMat, sheetEdgeMat]
  );
  orgMesh.userData.keepSharedMat = true;
  orgMesh.userData.sheetTarget = "bg-org";
  orgGroup.add(orgMesh);
  [-0.42, 0.42].forEach((px) => {
    const pin = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 12, 12),
      new THREE.MeshStandardMaterial({ color: COLORS.brass, roughness: 0.3, metalness: 0.85 })
    );
    pin.position.set(px, 0.29, 0.022);
    orgGroup.add(pin);
  });
  board.add(orgGroup);

  // =================================================================
  // New Bottom-Right Sheet: Certifications (Sertifikasi)
  // =================================================================
  function drawCertSheetCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 384;
    const ctx = c.getContext("2d");
    const isId = lang === "id";

    ctx.fillStyle = "#E7DFCF";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(23, 22, 20, 0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, c.width - 40, c.height - 40);

    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "SERTIFIKASI" : "CERTIFICATIONS", 40, 62);
    ctx.fillStyle = "#171614";
    ctx.fillRect(40, 78, c.width - 80, 1.5);

    const certs = [
      "Electrical Concepts",
      "Introduction To Sensors",
      "SQL and Relational Databases 101",
      "Overview of AI — Certificate of Completion"
    ];
    certs.forEach((title, i) => {
      const y = 132 + i * 56;
      ctx.fillStyle = "#C88A4B";
      ctx.font = "700 22px monospace";
      ctx.fillText("✓", 42, y);
      ctx.fillStyle = "#171614";
      ctx.font = "600 24px 'DM Sans', sans-serif";
      ctx.fillText(title, 82, y);
    });

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  const certEdgeMat = new THREE.MeshStandardMaterial({ color: 0xcfc4b0, roughness: 0.95 });
  const certGroup = new THREE.Group();
  certGroup.position.set(0.64, -0.38, 0.088);
  certGroup.rotation.z = -0.026;
  const certFaceMat = new THREE.MeshStandardMaterial({
    map: drawCertSheetCanvas(activeLang),
    roughness: 0.96,
    metalness: 0.0
  });
  const certMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 0.51, 0.014),
    [certEdgeMat, certEdgeMat, certEdgeMat, certEdgeMat, certFaceMat, certEdgeMat]
  );
  certMesh.userData.keepSharedMat = true;
  certMesh.userData.sheetTarget = "bg-certs";
  certGroup.add(certMesh);

  const certPin = new THREE.Mesh(
    new THREE.SphereGeometry(0.02, 12, 12),
    new THREE.MeshStandardMaterial({ color: COLORS.brass, roughness: 0.3, metalness: 0.85 })
  );
  certPin.position.set(0, 0.215, 0.022);
  certGroup.add(certPin);

  [
    [-0.43, -0.22, -0.45],
    [0.43, -0.22, 0.45]
  ].forEach(([tx, ty, rot]) => {
    const tape = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.036, 0.004),
      new THREE.MeshStandardMaterial({ color: 0xe8dfd0, transparent: true, opacity: 0.54, roughness: 0.9 })
    );
    tape.position.set(tx, ty, 0.012);
    tape.rotation.z = rot;
    certGroup.add(tape);
  });
  board.add(certGroup);

  function refreshBoardTextures() {
    const oldMain = sheetFaceMat.map;
    sheetFaceMat.map = drawEditorialDossierCanvas(activeLang);
    sheetFaceMat.needsUpdate = true;
    if (oldMain) oldMain.dispose();

    const oldOrg = orgFaceMat.map;
    orgFaceMat.map = drawOrgSheetCanvas(activeLang);
    orgFaceMat.needsUpdate = true;
    if (oldOrg) oldOrg.dispose();

    const oldCert = certFaceMat.map;
    certFaceMat.map = drawCertSheetCanvas(activeLang);
    certFaceMat.needsUpdate = true;
    if (oldCert) oldCert.dispose();
  }

  portraitImg.onload = () => {
    portraitLoaded = true;
    refreshBoardTextures();
  };
  portraitImg.src = "assets/profile.jfif";

  registerStation(board, {
    route: "#/background",
    title: { en: "02 · Background", id: "02 · Profil" },
    preview: { en: "Zoom in on dossier sheet", id: "Zoom ke lembar profil" },
    focusPos: new THREE.Vector3(0.25, 2.66, 1.32),
    focusTarget: new THREE.Vector3(0.25, 2.66, -1.5),
    lightPos: new THREE.Vector3(0.25, 2.66, -0.45),
    isBoard: true
  });

  // =================================================================
  // 4 Direct Clickable 3D Project Props
  // =================================================================
  // Project Prop 1: Line Follower Robot on curved floor track pad (right of desk)
  const trackPad = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.016, 0.88),
    new THREE.MeshStandardMaterial({ map: makeTrackPadTexture(maxAniso), roughness: 0.92 })
  );
  trackPad.position.set(2.38, 0.008, -0.15);
  trackPad.rotation.y = -0.18;
  trackPad.receiveShadow = true;
  scene.add(trackPad);

  const lfProp = new THREE.Group();
  lfProp.position.set(2.32, 0.016, -0.12);
  lfProp.rotation.y = -0.42;
  const lfPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.34), metalLightMat);
  lfPlate.position.y = 0.055;
  const lfPcb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.2), graphiteMat);
  lfPcb.position.set(0, 0.09, -0.03);
  const lfArrayBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.024, 0.06), graphiteMat);
  lfArrayBar.position.set(0, 0.035, 0.21);
  for (let i = -2; i <= 2; i++) {
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 10), brassMat);
    dot.position.set(i * 0.068, 0.05, 0.21);
    lfProp.add(dot);
  }
  const lfWheelGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.045, 18);
  lfWheelGeo.rotateZ(Math.PI / 2);
  const lfHubGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.05, 12);
  lfHubGeo.rotateZ(Math.PI / 2);
  [-0.25, 0.25].forEach((wx) => {
    const wh = new THREE.Mesh(lfWheelGeo, graphiteMat);
    wh.position.set(wx, 0.065, -0.04);
    const hb = new THREE.Mesh(lfHubGeo, brassMat);
    hb.position.set(wx, 0.065, -0.04);
    lfProp.add(wh, hb);
  });
  lfProp.add(lfPlate, lfPcb, lfArrayBar);
  registerStation(lfProp, {
    route: "#/work/line-follower",
    title: { en: "Line Follower Robot", id: "Line Follower Robot" },
    preview: { en: "Chassis & SolidCraft CAD", id: "Sasis & CAD SolidCraft" },
    focusPos: new THREE.Vector3(2.25, 0.85, 1.35),
    focusTarget: new THREE.Vector3(2.32, 0.08, -0.12),
    lightPos: new THREE.Vector3(2.32, 0.55, 0.15)
  });

  // Project Prop 2: IoT Pond Water Quality (left wall shelf — tank + probe + ESP32 box)
  const pondProp = new THREE.Group();
  pondProp.position.set(-2.05, 2.11, -1.27);
  const tankOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.28, 0.3),
    new THREE.MeshStandardMaterial({
      color: 0x3b4d52,
      transparent: true,
      opacity: 0.42,
      roughness: 0.18,
      metalness: 0.1
    })
  );
  tankOuter.position.set(-0.22, 0.14, 0);
  const waterBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.18, 0.26),
    new THREE.MeshStandardMaterial({
      color: 0x2f5f66,
      transparent: true,
      opacity: 0.65,
      roughness: 0.22
    })
  );
  waterBlock.position.set(-0.22, 0.1, 0);
  const probe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 10), brassMat);
  probe1.position.set(-0.12, 0.24, 0.04);
  const probe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 10), metalLightMat);
  probe2.position.set(-0.22, 0.23, -0.04);
  const espBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), graphiteMat);
  espBox.position.set(0.28, 0.11, 0);
  const statusLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0x52c87e, emissive: 0x38b366, emissiveIntensity: 1.8 })
  );
  statusLed.position.set(0.18, 0.16, 0.115);
  const dcMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 14), metalLightMat);
  dcMotor.rotation.z = Math.PI / 2;
  dcMotor.position.set(0.28, 0.275, 0);
  pondProp.add(tankOuter, waterBlock, probe1, probe2, espBox, statusLed, dcMotor);
  registerStation(pondProp, {
    route: "#/work/iot-pond",
    title: { en: "IoT Pond Water Quality", id: "IoT Pond Water Quality" },
    preview: { en: "Best of the Best · Sensors & Control", id: "Best of the Best · Sensor & Kontrol" },
    focusPos: new THREE.Vector3(-1.85, 2.52, -0.05),
    focusTarget: new THREE.Vector3(-2.05, 2.26, -1.27),
    lightPos: new THREE.Vector3(-2.05, 2.55, -0.85)
  });

  // Project Prop 3: HelpBand Miniature Wristwatch (resting on desk left, matching real prototype)
  const bandProp = new THREE.Group();
  bandProp.position.set(-1.24, 0.97, -0.32);
  bandProp.rotation.y = 0.55;

  // Wide woven matte-black velcro strap loop (wristwatch silhouette)
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.94, metalness: 0.04 });
  const strapGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.072, 32, 1, true);
  strapGeo.rotateX(Math.PI / 2);
  strapGeo.scale(1.18, 0.82, 1);
  const bStrapOuter = new THREE.Mesh(strapGeo, strapMat);
  bStrapOuter.position.set(0, 0.1, 0);
  bStrapOuter.material.side = THREE.DoubleSide;

  // Curved inner strap thickness ring so it reads solid from every angle
  const strapEdgeGeo = new THREE.TorusGeometry(0.115, 0.008, 8, 32);
  strapEdgeGeo.scale(1.18, 0.82, 1);
  const bStrapFront = new THREE.Mesh(strapEdgeGeo, strapMat);
  bStrapFront.position.set(0, 0.1, 0.036);
  const bStrapBack = new THREE.Mesh(strapEdgeGeo, strapMat);
  bStrapBack.position.set(0, 0.1, -0.036);

  // Screenless rectangular slate-blue top housing (3D-printed PLA look)
  const blueShellMat = new THREE.MeshStandardMaterial({ color: 0x3b5873, roughness: 0.68, metalness: 0.08 });
  const whiteBaseMat = new THREE.MeshStandardMaterial({ color: 0xe6e2da, roughness: 0.78, metalness: 0.02 });
  const bShell = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.068, 0.11), blueShellMat);
  bShell.position.set(0, 0.212, 0);

  // White bottom base plate housing the MAX30102 optical sensor
  const bWhiteBase = new THREE.Mesh(new THREE.BoxGeometry(0.162, 0.018, 0.106), whiteBaseMat);
  bWhiteBase.position.set(0, 0.172, 0);

  // Tiny recessed MAX30102 sensor window under the white plate
  const bSensor = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.006, 0.034), graphiteMat);
  bSensor.position.set(0.005, 0.162, 0);

  // Side slide switch + USB-C port detail on blue shell
  const bSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.008), metalLightMat);
  bSwitch.position.set(-0.038, 0.214, 0.058);
  const bUsbC = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.01, 0.008), new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.4 }));
  bUsbC.position.set(0.032, 0.214, 0.058);

  // Subtle brass LED dot on top-left corner
  const bLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.006, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xffc88a, emissive: 0xc88a4b, emissiveIntensity: 1.5 })
  );
  bLed.position.set(-0.05, 0.247, 0.025);

  bandProp.add(bStrapOuter, bStrapFront, bStrapBack, bShell, bWhiteBase, bSensor, bSwitch, bUsbC, bLed);
  registerStation(bandProp, {
    route: "#/work/helpband",
    title: { en: "HelpBand", id: "HelpBand" },
    preview: { en: "0.9297 F1-Score · TinyML SOS", id: "0.9297 F1-Score · TinyML SOS" },
    focusPos: new THREE.Vector3(-0.96, 1.46, 0.58),
    focusTarget: new THREE.Vector3(-1.24, 1.12, -0.32),
    lightPos: new THREE.Vector3(-1.24, 1.45, -0.04)
  });

  // Project Prop 4: Jejak Baca (articulated reading lamp + open book + clip-on ESP32-CAM)
  const jejakProp = new THREE.Group();
  jejakProp.position.set(1.42, 0.97, -0.46);
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.042, 22), graphiteMat);
  lBase.position.y = 0.021;
  const lArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.72, 12), metalLightMat);
  lArm1.position.set(0.04, 0.38, -0.03);
  lArm1.rotation.z = -0.22;
  const lArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.5, 12), metalLightMat);
  lArm2.position.set(-0.08, 0.84, 0.02);
  lArm2.rotation.z = 0.78;
  const lShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 20, 1, true), graphiteMat);
  lShade.position.set(-0.22, 0.98, 0.04);
  lShade.rotation.z = 0.45;
  const lBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffe0b2, emissive: 0xffaa52, emissiveIntensity: 2.3, roughness: 0.2 })
  );
  lBulb.position.set(-0.2, 0.93, 0.04);
  // Open hardcover book underneath light cone
  const bookCover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.018, 0.32), graphiteMat);
  bookCover.position.set(-0.46, 0.009, 0.14);
  const pageLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.21, 0.022, 0.29),
    new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94 })
  );
  pageLeft.position.set(-0.57, 0.024, 0.14);
  pageLeft.rotation.z = 0.04;
  const pageRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.21, 0.022, 0.29),
    new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94 })
  );
  pageRight.position.set(-0.35, 0.024, 0.14);
  pageRight.rotation.z = -0.04;
  // Tiny clip-on ESP32-CAM folding arm
  const camArm = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.16, 0.022), brassMat);
  camArm.position.set(-0.46, 0.09, -0.01);
  camArm.rotation.x = 0.28;
  const camHead = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.048, 0.045), graphiteMat);
  camHead.position.set(-0.46, 0.16, 0.02);
  camHead.rotation.x = 0.55;
  jejakProp.add(lBase, lArm1, lArm2, lShade, lBulb, bookCover, pageLeft, pageRight, camArm, camHead);
  registerStation(jejakProp, {
    route: "#/work/jejak-baca",
    title: { en: "Jejak Baca", id: "Jejak Baca" },
    preview: { en: "92.8% SUS · Smart Reading Lamp", id: "92.8% SUS · Lampu Baca Pintar" },
    focusPos: new THREE.Vector3(1.12, 1.88, 1.05),
    focusTarget: new THREE.Vector3(1.05, 1.24, -0.32),
    lightPos: new THREE.Vector3(1.0, 1.55, -0.05)
  });

  // Station 3: Metal Desk Contact Card -> #/contact (pop-up)
  const card = new THREE.Group();
  card.position.set(0.62, 0.97, 0.06);
  const cardPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.26), metalLightMat);
  cardPlate.position.y = 0.012;
  const cardStrip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.025), brassMat);
  cardStrip.position.set(0, 0.026, 0.04);
  card.add(cardPlate, cardStrip);
  registerStation(card, {
    route: "#/contact",
    title: { en: "03 · Contact", id: "03 · Kontak" },
    preview: { en: "Email · LinkedIn · CV", id: "Email · LinkedIn · CV" },
    focusPos: new THREE.Vector3(0.68, 1.48, 0.92),
    focusTarget: new THREE.Vector3(0.62, 0.98, 0.06),
    lightPos: new THREE.Vector3(0.62, 1.32, 0.3)
  });

  // =================================================================
  // Raycasting, Hover Tooltip & Click (Direct Zoom for Pinboard)
  // =================================================================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-2, -2);
  const allMeshes = stations.flatMap((s) => s.meshes);
  let downPos = { x: 0, y: 0 };

  function updatePointer(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function renderTooltip(station, x, y, sheetTarget) {
    if (!tooltip) return;
    if (!station) {
      tooltip.hidden = true;
      return;
    }
    tooltip.hidden = false;
    if (boardMode && station.isBoard) {
      const labelMap = {
        "bg-org": activeLang === "id" ? "Buka pengalaman organisasi" : "Open organizations",
        "bg-certs": activeLang === "id" ? "Buka sertifikasi" : "Open certifications"
      };
      tooltip.innerHTML = `<div class="tt-title">${
        labelMap[sheetTarget] || (activeLang === "id" ? "Buka biodata lengkap" : "Open full bio")
      }</div>`;
    } else {
      tooltip.innerHTML = `
        <div class="tt-title">${station.title[activeLang] || station.title.en}</div>
        <div class="tt-preview">${station.preview[activeLang] || station.preview.en}</div>
      `;
    }
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  canvas.addEventListener("pointermove", (e) => {
    if (!running || flyingTo || overlayOpen || introMode) return;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allMeshes, false);

    if (boardMode) {
      const obj = hits.length > 0 ? hits[0].object : null;
      const isInteractiveSheet = obj && (obj.userData.isDossierSheet || obj.userData.sheetTarget);
      hoveredStation = isInteractiveSheet ? obj.userData.station : null;
      canvas.style.cursor = isInteractiveSheet ? "pointer" : "default";
      renderTooltip(hoveredStation, e.clientX, e.clientY, isInteractiveSheet ? obj.userData.sheetTarget : null);
      return;
    }

    const next = hits.length > 0 ? hits[0].object.userData.station : null;
    if (next !== hoveredStation) {
      hoveredStation = next;
      canvas.style.cursor = hoveredStation ? "pointer" : "grab";
    }
    renderTooltip(hoveredStation, e.clientX, e.clientY);
  });

  let isDragging = false;
  canvas.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    isDragging = true;
    if (flyingTo && !overlayOpen && !boardMode) {
      flyingTo = null;
    }
    if (!hoveredStation && !overlayOpen && !boardMode) canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("pointermove", (e) => {
    if (isDragging && guideVisible && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 12) {
      if (typeof window.hideInteractiveGuide === "function") {
        window.hideInteractiveGuide();
      }
    }
  });

  canvas.addEventListener("pointerup", () => {
    isDragging = false;
  });

  canvas.addEventListener("wheel", () => {
    if (guideVisible && typeof window.hideInteractiveGuide === "function") {
      window.hideInteractiveGuide();
    }
  }, { passive: true });

  canvas.addEventListener("pointerup", (e) => {
    if (!running || overlayOpen || introMode) return;
    canvas.style.cursor = hoveredStation ? "pointer" : "grab";
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > (isMobile ? 24 : 10)) return;

    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allMeshes, false);

    if (boardMode) {
      if (hits.length > 0) {
        const obj = hits[0].object;
        if (obj.userData.isDossierSheet && typeof window.openBackgroundDossier === "function") {
          window.openBackgroundDossier(null);
        } else if (obj.userData.sheetTarget && typeof window.openBackgroundDossier === "function") {
          window.openBackgroundDossier(obj.userData.sheetTarget);
        }
      }
      return;
    }

    if (hits.length === 0) return;
    const st = hits[0].object.userData.station;
    if (!st) return;

    if (guideVisible && typeof window.hideInteractiveGuide === "function") {
      window.hideInteractiveGuide();
    }
    renderTooltip(null, 0, 0);
    window.location.hash = st.route;
  });

  canvas.addEventListener("pointerleave", () => {
    hoveredStation = null;
    renderTooltip(null, 0, 0);
  });

  function onResize() {
    const w = stage.clientWidth || window.innerWidth;
    const h = Math.max(stage.clientHeight || window.innerHeight, 1);
    camera.aspect = w / h;
    camera.fov = w < 720 ? 52 : w < 1100 ? 43 : 38;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", onResize);
  if ("ResizeObserver" in window) {
    new ResizeObserver(onResize).observe(stage);
  }
  requestAnimationFrame(onResize);
  setTimeout(onResize, 120);

  // =================================================================
  // Phase 2: Live 3D-Projected Beacon Dots
  // =================================================================
  const guideBeaconsEl = document.getElementById("guideBeacons");
  let guideVisible = false;
  const beaconSpecs = [
    { pos: new THREE.Vector3(-0.22, 1.56, -0.74), label: { en: "All Projects", id: "Semua Proyek" }, small: false },
    { pos: new THREE.Vector3(0.25, 2.75, -1.42), label: { en: "Bio & Archive", id: "Biodata & Arsip" }, small: false },
    { pos: new THREE.Vector3(0.62, 1.06, 0.06), label: { en: "Contact", id: "Kontak" }, small: false },
    { pos: new THREE.Vector3(2.32, 0.22, -0.12), label: { en: "Line Follower", id: "Line Follower" }, small: true },
    { pos: new THREE.Vector3(-2.05, 2.34, -1.25), label: { en: "IoT Pond", id: "IoT Pond" }, small: true },
    { pos: new THREE.Vector3(-1.24, 1.24, -0.32), label: { en: "HelpBand", id: "HelpBand" }, small: true },
    { pos: new THREE.Vector3(1.12, 1.24, -0.32), label: { en: "Jejak Baca", id: "Jejak Baca" }, small: true }
  ];
  const beaconNodes = beaconSpecs.map((spec) => {
    const el = document.createElement("div");
    el.className = `guide-beacon${spec.small ? " is-small" : ""}`;
    el.innerHTML = `<span class="beacon-ring"></span>${
      spec.label ? `<span class="beacon-tag">${spec.label[activeLang] || spec.label.en}</span>` : ""
    }`;
    if (guideBeaconsEl) guideBeaconsEl.appendChild(el);
    return { ...spec, el };
  });
  const tmpProj = new THREE.Vector3();

  function updateBeacons() {
    if (!guideVisible || !guideBeaconsEl) return;
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || window.innerHeight;
    beaconNodes.forEach((b) => {
      tmpProj.copy(b.pos).project(camera);
      const out = tmpProj.z > 1 || tmpProj.z < -1 || Math.abs(tmpProj.x) > 1.02 || Math.abs(tmpProj.y) > 1.02;
      b.el.style.display = out ? "none" : "flex";
      const x = (tmpProj.x * 0.5 + 0.5) * w;
      const y = (-tmpProj.y * 0.5 + 0.5) * h;
      b.el.style.left = `${x.toFixed(1)}px`;
      b.el.style.top = `${y.toFixed(1)}px`;
    });
  }

  function setGuideVisible(val) {
    guideVisible = Boolean(val);
    if (guideVisible) updateBeacons();
  }

  // =================================================================
  // Animation Loop
  // =================================================================
  let lastTime = performance.now();
  let firstFrameSent = false;
  function animate(now) {
    if (!running) return;
    rafId = requestAnimationFrame(animate);
    const delta = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!firstFrameSent) {
      firstFrameSent = true;
      window.dispatchEvent(new CustomEvent("workshop3d-ready"));
    }

    if (guideVisible) updateBeacons();

    if (flyingTo) {
      const t = Math.min((now - flyingTo.startTime) / flyingTo.duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(flyingTo.fromPos, flyingTo.toPos, ease);
      controls.target.lerpVectors(flyingTo.fromTarget, flyingTo.toTarget, ease);
      controls.update();
      if (t >= 1) flyingTo = null;
    } else if (introMode) {
      const driftAngle = Math.sin(now * 0.00028) * 0.2;
      const baseR = 6.9;
      camera.position.set(
        Math.sin(0.12 + driftAngle) * baseR,
        3.1 + Math.sin(now * 0.00036) * 0.12,
        Math.cos(0.12 + driftAngle) * baseR
      );
      controls.target.copy(DEFAULT_TARGET);
      controls.update();
    } else {
      controls.update();
    }

    // Subtle breathing lamp + smooth board reading light fade
    lampSpot.intensity = 20 + Math.sin(now * 0.0012) * 1.1;
    boardReadLight.intensity = THREE.MathUtils.lerp(
      boardReadLight.intensity,
      boardMode ? 3.2 : 1.15,
      delta * 5
    );

    // Subtle hover focus light & dim
    const dimTarget = hoveredStation && !boardMode ? 0.72 : 1.0;
    hemi.intensity = THREE.MathUtils.lerp(hemi.intensity, BASE_HEMI * dimTarget, delta * 6);
    frontFill.intensity = THREE.MathUtils.lerp(frontFill.intensity, BASE_FILL * dimTarget, delta * 6);

    if (hoveredStation && !boardMode) {
      hoverSpot.position.lerp(hoveredStation.lightPos, delta * 8);
      hoverSpot.intensity = THREE.MathUtils.lerp(hoverSpot.intensity, 3.2, delta * 8);
    } else {
      hoverSpot.intensity = THREE.MathUtils.lerp(hoverSpot.intensity, 0, delta * 8);
    }

    stations.forEach((s) => {
      if (s.isBoard) return; // Keep wall-mounted pinboard rock steady
      const target = s === hoveredStation && !boardMode ? 1 : 0;
      s.hoverAmount = THREE.MathUtils.lerp(s.hoverAmount, target, delta * 9);
      s.group.position.y = s.baseY + s.hoverAmount * 0.024;
    });

    renderer.render(scene, camera);
  }

  function resume() {
    if (running) return;
    running = true;
    onResize();
    lastTime = performance.now();
    rafId = requestAnimationFrame(animate);
  }

  function pause() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  function resetCamera() {
    flyingTo = null;
    camera.position.copy(DEFAULT_CAM_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
  }

  function playIntroDolly() {
    introMode = false;
    overlayOpen = false;
    boardMode = false;
    controls.enabled = true;
    const startPos = camera.position.clone().lerp(INTRO_CAM_POS, 0.55);
    camera.position.copy(startPos);
    controls.target.copy(DEFAULT_TARGET);
    flyingTo = {
      startTime: performance.now(),
      duration: 1200,
      fromPos: startPos,
      fromTarget: DEFAULT_TARGET.clone(),
      toPos: DEFAULT_CAM_POS.clone(),
      toTarget: DEFAULT_TARGET.clone()
    };
  }

  function focusBoard(active) {
    const next = Boolean(active);
    if (next === boardMode) return;
    boardMode = next;
    controls.enabled = !boardMode && !overlayOpen && !introMode;
    hoveredStation = null;
    renderTooltip(null, 0, 0);

    if (boardMode) {
      flyingTo = {
        startTime: performance.now(),
        duration: 820,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: new THREE.Vector3(0.25, 2.52, window.innerWidth < 720 ? 2.65 : 1.28),
        toTarget: new THREE.Vector3(0.25, 2.52, -1.52)
      };
    } else {
      flyingTo = {
        startTime: performance.now(),
        duration: 780,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: DEFAULT_CAM_POS.clone(),
        toTarget: DEFAULT_TARGET.clone()
      };
    }
  }

  function setOverlayOpen(isOpen, panelKey) {
    overlayOpen = Boolean(isOpen);
    controls.enabled = !overlayOpen && !boardMode && !introMode;
    hoveredStation = null;
    renderTooltip(null, 0, 0);

    if (overlayOpen) {
      const targetRoute =
        panelKey === "contact"
          ? "#/contact"
          : window.location.hash && window.location.hash.startsWith("#/work/")
            ? window.location.hash
            : "#/work";
      const st = stations.find((s) => s.route === targetRoute) || stations.find((s) => s.route === "#/work");
      if (st) {
        flyingTo = {
          startTime: performance.now(),
          duration: 460,
          fromPos: camera.position.clone(),
          fromTarget: controls.target.clone(),
          toPos: DEFAULT_CAM_POS.clone().lerp(st.focusPos, 0.42),
          toTarget: DEFAULT_TARGET.clone().lerp(st.focusTarget, 0.42)
        };
      }
    } else if (!boardMode) {
      flyingTo = {
        startTime: performance.now(),
        duration: 620,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: DEFAULT_CAM_POS.clone(),
        toTarget: DEFAULT_TARGET.clone()
      };
    }
  }

  function setIntroMode(active) {
    introMode = Boolean(active);
    controls.enabled = !introMode && !overlayOpen && !boardMode;
  }

  function setLanguage(lang) {
    activeLang = lang === "id" ? "id" : "en";
    refreshBoardTextures();
    beaconNodes.forEach((b) => {
      if (b.label) {
        const tag = b.el.querySelector(".beacon-tag");
        if (tag) tag.textContent = b.label[activeLang] || b.label.en;
      }
    });
  }

  window.Workshop3D = {
    pause,
    resume,
    resetCamera,
    playIntroDolly,
    setIntroMode,
    focusBoard,
    setOverlayOpen,
    setGuideVisible,
    setLanguage
  };

  resume();
}

try {
  initWorkshop();
} catch (err) {
  console.error("Workshop3D init failed:", err);
  showFallback();
}
