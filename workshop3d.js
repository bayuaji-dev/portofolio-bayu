/* =====================================================================
   Bayu Aji Wahyu Utomo — Symmetric Full-Screen 3D Dark Studio
   3 Interactive Stations · Raised 3D Styrofoam Pinboard (EN/ID)
   Three.js ES Modules CDN · Zero Build · GitHub Pages Compatible
   ===================================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Dead-center architectural framing around X = 0
const DEFAULT_CAM_POS = new THREE.Vector3(0.75, 2.72, 6.35);
const DEFAULT_TARGET = new THREE.Vector3(0.0, 1.55, -0.55);
const INTRO_CAM_POS = new THREE.Vector3(1.9, 3.65, 8.2);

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
    antialias: !isMobile,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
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
  const lampSpot = new THREE.SpotLight(0xffbc78, 20, 12, Math.PI / 3.6, 0.72, 1.25);
  lampSpot.position.set(1.38, 2.0, -0.46);
  lampSpot.target.position.set(0.25, 0.95, -0.22);
  lampSpot.castShadow = !isMobile;
  lampSpot.shadow.mapSize.set(1024, 1024);
  lampSpot.shadow.bias = -0.0004;
  scene.add(lampSpot);
  scene.add(lampSpot.target);

  // Under-shelf warm LED grazing light
  const shelfLedLight = new THREE.PointLight(COLORS.brass, 2.0, 3.8, 2);
  shelfLedLight.position.set(-1.35, 1.98, -1.35);
  scene.add(shelfLedLight);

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
  const wallMat = new THREE.MeshStandardMaterial({ color: COLORS.wall, roughness: 0.92, metalness: 0.02 });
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

  // Subtle vertical acoustic slats framing both sides of the back wall
  const slatGeo = new THREE.BoxGeometry(0.065, 4.2, 0.035);
  for (let i = 0; i < 8; i++) {
    const sL = new THREE.Mesh(slatGeo, slatMat);
    sL.position.set(-3.8 + i * 0.2, 2.2, -1.57);
    scene.add(sL);
    const sR = new THREE.Mesh(slatGeo, slatMat);
    sR.position.set(2.4 + i * 0.2, 2.2, -1.57);
    scene.add(sR);
  }

  // Baseboards
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(16, 0.12, 0.05), graphiteMat);
  bbBack.position.set(0, 0.06, -1.56);
  scene.add(bbBack);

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

  // Side shelf (left of pinboard) with Line Follower & Pond Sensor props
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.4), woodMat);
  shelf.position.set(-2.05, 2.08, -1.38);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  scene.add(shelf);

  [-2.58, -1.52].forEach((bx) => {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.32), brassMat);
    bracket.position.set(bx, 1.96, -1.42);
    scene.add(bracket);
  });

  // Under-shelf LED strip
  const shelfLed = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.014, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xffc88a, emissive: 0xc88a4b, emissiveIntensity: 1.5 })
  );
  shelfLed.position.set(-2.05, 2.045, -1.54);
  scene.add(shelfLed);

  // Non-clickable Line Follower prop on shelf
  const lf = new THREE.Group();
  lf.position.set(-2.32, 2.13, -1.35);
  const lfBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.24), metalLightMat);
  lfBody.position.y = 0.04;
  const lfBar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.02, 0.045), brassMat);
  lfBar.position.set(0, 0.025, 0.14);
  lf.add(lfBody, lfBar);
  scene.add(lf);

  // Non-clickable Pond Sensor prop on shelf
  const pond = new THREE.Group();
  pond.position.set(-1.72, 2.13, -1.35);
  const pondBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.2), metalLightMat);
  pondBox.position.y = 0.09;
  const pondProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.15, 10), brassMat);
  pondProbe.position.set(0.08, 0.23, 0.03);
  pond.add(pondBox, pondProbe);
  scene.add(pond);

  // Non-clickable HelpBand stand on desk left
  const band = new THREE.Group();
  band.position.set(-1.26, 0.97, -0.36);
  const bandBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.03, 18), graphiteMat);
  bandBase.position.y = 0.015;
  const bandPost = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 12), metalLightMat);
  bandPost.position.y = 0.11;
  const bandLoop = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 12, 24), graphiteMat);
  bandLoop.position.set(0, 0.26, 0);
  bandLoop.rotation.y = 0.45;
  const bandCore = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.062, 0.038), brassMat);
  bandCore.position.set(0.03, 0.27, 0.08);
  bandCore.rotation.y = 0.45;
  band.add(bandBase, bandPost, bandLoop, bandCore);
  scene.add(band);

  // Non-clickable Articulated Desk Lamp on right corner
  const lamp = new THREE.Group();
  lamp.position.set(1.48, 0.97, -0.48);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.045, 20), graphiteMat);
  lampBase.position.y = 0.022;
  const lampArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.72, 12), metalLightMat);
  lampArm1.position.set(0.04, 0.38, -0.03);
  lampArm1.rotation.z = -0.22;
  const lampArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.5, 12), metalLightMat);
  lampArm2.position.set(-0.08, 0.84, 0.02);
  lampArm2.rotation.z = 0.78;
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 20, 1, true), graphiteMat);
  lampShade.position.set(-0.22, 0.98, 0.04);
  lampShade.rotation.z = 0.45;
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffe0b2, emissive: 0xffaa52, emissiveIntensity: 2.4, roughness: 0.2 })
  );
  lampBulb.position.set(-0.2, 0.93, 0.04);
  lamp.add(lampBase, lampArm1, lampArm2, lampShade, lampBulb);
  scene.add(lamp);

  // Stacked notebooks on desk right
  const nb1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.032, 0.28), metalLightMat);
  nb1.position.set(0.95, 0.986, -0.86);
  nb1.rotation.y = -0.14;
  const nb2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.028, 0.24), graphiteMat);
  nb2.position.set(0.95, 1.016, -0.86);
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

  // Station 2: Wide 3D Styrofoam Pinboard -> #/background (direct camera zoom!)
  const board = new THREE.Group();
  board.position.set(0.25, 2.52, -1.52);

  // Slim dark anodized frame + foamcore backing + bottom marker ledge
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.56, 0.06), graphiteMat);
  const foamBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.54, 1.42, 0.045),
    new THREE.MeshStandardMaterial({ map: makeFoamTexture(maxAniso), roughness: 0.96, metalness: 0.0 })
  );
  foamBack.position.z = 0.02;
  const boardLedge = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.04, 0.1), graphiteMat);
  boardLedge.position.set(0, -0.74, 0.065);
  board.add(boardFrame, foamBack, boardLedge);

  // Top rail warm LED grazing strip
  const topLed = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.014, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xffd19c, emissive: 0xc88a4b, emissiveIntensity: 1.4 })
  );
  topLed.position.set(0, 0.745, 0.065);
  board.add(topLed);

  // ONE Single Creative Editorial Dossier Sheet (smaller, pinned at top-left of board)
  const SHEET_W = 1.42;
  const SHEET_H = 0.8;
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
  sheetGroup.position.set(-0.46, 0.22, 0.058);
  sheetGroup.rotation.z = -0.0175; // subtle -1° hand-pinned tilt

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

  function refreshBoardTextures() {
    const oldMap = sheetFaceMat.map;
    sheetFaceMat.map = drawEditorialDossierCanvas(activeLang);
    sheetFaceMat.needsUpdate = true;
    if (oldMap) oldMap.dispose();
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
    focusPos: new THREE.Vector3(0.25, 2.52, 1.28),
    focusTarget: new THREE.Vector3(0.25, 2.52, -1.52),
    lightPos: new THREE.Vector3(0.25, 2.52, -0.5),
    isBoard: true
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

  function renderTooltip(station, x, y) {
    if (!tooltip) return;
    if (!station) {
      tooltip.hidden = true;
      return;
    }
    tooltip.hidden = false;
    if (boardMode && station.isBoard) {
      tooltip.innerHTML = `<div class="tt-title">${activeLang === "id" ? "Buka biodata lengkap" : "Open full bio"}</div>`;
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
      const hitSheet = hits.length > 0 && hits[0].object.userData.isDossierSheet;
      hoveredStation = hitSheet ? hits[0].object.userData.station : null;
      canvas.style.cursor = hitSheet ? "pointer" : "default";
      renderTooltip(hoveredStation, e.clientX, e.clientY);
      return;
    }

    const next = hits.length > 0 ? hits[0].object.userData.station : null;
    if (next !== hoveredStation) {
      hoveredStation = next;
      canvas.style.cursor = hoveredStation ? "pointer" : "grab";
    }
    renderTooltip(hoveredStation, e.clientX, e.clientY);
  });

  canvas.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    if (flyingTo && !overlayOpen && !boardMode) {
      flyingTo = null;
    }
    if (!hoveredStation && !overlayOpen && !boardMode) canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("pointerup", (e) => {
    if (!running || overlayOpen || introMode) return;
    canvas.style.cursor = hoveredStation ? "pointer" : "grab";
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > (isMobile ? 24 : 10)) return;

    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allMeshes, false);

    if (boardMode) {
      if (hits.length > 0 && hits[0].object.userData.isDossierSheet) {
        if (typeof window.openBackgroundDossier === "function") {
          window.openBackgroundDossier();
        }
      }
      return;
    }

    if (hits.length === 0) return;
    const st = hits[0].object.userData.station;
    if (!st) return;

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
      const route = panelKey === "work" ? "#/work" : "#/contact";
      const st = stations.find((s) => s.route === route);
      if (st) {
        flyingTo = {
          startTime: performance.now(),
          duration: 620,
          fromPos: camera.position.clone(),
          fromTarget: controls.target.clone(),
          toPos: DEFAULT_CAM_POS.clone().lerp(st.focusPos, 0.36),
          toTarget: DEFAULT_TARGET.clone().lerp(st.focusTarget, 0.36)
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
  }

  window.Workshop3D = {
    pause,
    resume,
    resetCamera,
    playIntroDolly,
    setIntroMode,
    focusBoard,
    setOverlayOpen,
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
