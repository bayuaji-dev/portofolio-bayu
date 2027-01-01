/* =====================================================================
   Bayu Aji Wahyu Utomo — Cinematic 3D Dark Workshop (Home View)
   3 Interactive Stations · Three.js ES Modules CDN · Zero Build
   ===================================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Elevated 3/4 architectural corner camera framing
const DEFAULT_CAM_POS = new THREE.Vector3(4.65, 2.9, 4.95);
const DEFAULT_TARGET = new THREE.Vector3(0.0, 1.18, -0.42);
const INTRO_CAM_POS = new THREE.Vector3(7.4, 4.5, 6.8);

const COLORS = {
  bg: 0x0f0f0e,
  wall: 0x22201d,
  floor: 0x181715,
  metal: 0x272623,
  metalLight: 0x45423c,
  brass: 0xc88a4b,
  brassGlow: 0xe0a262,
  coolRim: 0x9ab0c4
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
   Procedural CanvasTextures (Wood Grain, Monitor UI, Wall Dossier, Mat)
   ===================================================================== */
function makeWoodTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#2a2119";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 2) {
    const shade = 34 + Math.sin(y * 0.14) * 6 + Math.random() * 5;
    ctx.fillStyle = `rgb(${shade + 8}, ${shade}, ${shade - 8})`;
    ctx.fillRect(0, y, c.width, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMonitorTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 288;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#151412";
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle top bar
  ctx.fillStyle = "rgba(236, 232, 225, 0.08)";
  ctx.fillRect(0, 0, c.width, 28);
  ctx.fillStyle = "#C88A4B";
  ctx.fillRect(18, 10, 8, 8);

  // Terminal / project lines
  ctx.fillStyle = "#ECE8E1";
  ctx.font = "600 18px monospace";
  ctx.fillText("01 / SELECTED WORK", 28, 72);

  ctx.fillStyle = "rgba(200, 138, 75, 0.9)";
  ctx.fillRect(28, 88, 160, 2);

  const items = [
    "01  Line Follower Robot",
    "02  IoT Pond Water Quality",
    "03  HelpBand — TinyML SOS",
    "04  Jejak Baca — Smart Lamp"
  ];
  ctx.font = "400 14px monospace";
  items.forEach((line, i) => {
    ctx.fillStyle = i === 2 ? "#C88A4B" : "rgba(236, 232, 225, 0.72)";
    ctx.fillText(line, 28, 128 + i * 32);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDossierTexture() {
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = 480;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ded9cf";
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle architectural header
  ctx.fillStyle = "#1c1b19";
  ctx.font = "700 22px sans-serif";
  ctx.fillText("BAYU AJI W. U.", 34, 64);

  ctx.fillStyle = "#C88A4B";
  ctx.fillRect(34, 80, 110, 3);

  ctx.fillStyle = "#5a554d";
  ctx.font = "500 13px monospace";
  ctx.fillText("MECHATRONICS & AI", 34, 108);
  ctx.fillText("UPI PURWAKARTA  ·  GPA 3.75", 34, 130);

  // Minimalist lines representing resume blocks
  const rows = [175, 198, 221, 270, 293, 342, 365, 388];
  rows.forEach((y, i) => {
    ctx.fillStyle = i % 3 === 0 ? "#2c2925" : "#8b857b";
    ctx.fillRect(34, y, i % 2 === 0 ? 290 : 230, i % 3 === 0 ? 8 : 5);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCuttingMatTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#191917";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "rgba(236, 232, 225, 0.08)";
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

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.bg);
  scene.fog = new THREE.FogExp2(COLORS.bg, 0.055);

  const initW = stage.clientWidth || window.innerWidth;
  const initH = stage.clientHeight || window.innerHeight;
  const camera = new THREE.PerspectiveCamera(38, initW / Math.max(initH, 1), 0.1, 40);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobile,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(initW, initH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.2;
  controls.maxDistance = 8.4;
  controls.minPolarAngle = 0.45;
  controls.maxPolarAngle = Math.PI * 0.45;
  controls.minAzimuthAngle = -0.15;
  controls.maxAzimuthAngle = Math.PI * 0.42;
  controls.target.copy(DEFAULT_TARGET);
  controls.update();

  // =================================================================
  // Lighting Hierarchy
  // =================================================================
  const BASE_HEMI = 1.15;
  const BASE_RIM = 1.05;
  const hemi = new THREE.HemisphereLight(0xaab4bf, 0x241e19, BASE_HEMI);
  scene.add(hemi);

  const rimLight = new THREE.DirectionalLight(COLORS.coolRim, BASE_RIM);
  rimLight.position.set(-4.5, 5.2, 3.6);
  scene.add(rimLight);

  // Downward tungsten desk lamp SpotLight
  const lampSpot = new THREE.SpotLight(0xffb870, 22, 12, Math.PI / 3.8, 0.72, 1.3);
  lampSpot.position.set(1.25, 2.02, -0.58);
  lampSpot.target.position.set(0.18, 0.95, -0.28);
  lampSpot.castShadow = !isMobile;
  lampSpot.shadow.mapSize.set(1024, 1024);
  lampSpot.shadow.bias = -0.0004;
  scene.add(lampSpot);
  scene.add(lampSpot.target);

  // Warm under-shelf & behind-desk grazing glow
  const shelfLedGlow = new THREE.PointLight(COLORS.brass, 2.4, 3.6, 2);
  shelfLedGlow.position.set(-0.95, 2.04, -1.42);
  scene.add(shelfLedGlow);

  // Dedicated dynamic hover focus light
  const hoverSpot = new THREE.PointLight(COLORS.brassGlow, 0, 2.8, 2);
  scene.add(hoverSpot);

  // =================================================================
  // Materials
  // =================================================================
  const wallMat = new THREE.MeshStandardMaterial({ color: COLORS.wall, roughness: 0.92, metalness: 0.02 });
  const floorMat = new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.92, metalness: 0.04 });
  const woodMat = new THREE.MeshStandardMaterial({
    map: makeWoodTexture(),
    roughness: 0.65,
    metalness: 0.06
  });
  const metalMat = new THREE.MeshStandardMaterial({ color: COLORS.metal, roughness: 0.42, metalness: 0.78 });
  const metalLightMat = new THREE.MeshStandardMaterial({ color: COLORS.metalLight, roughness: 0.36, metalness: 0.8 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: COLORS.brass,
    roughness: 0.32,
    metalness: 0.78,
    emissive: COLORS.brass,
    emissiveIntensity: 0.14
  });

  // =================================================================
  // Corner Room + Vertical Acoustic Slats
  // =================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(10, 5.4, 0.16), wallMat);
  backWall.position.set(2.2, 2.7, -1.65);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.4, 10), wallMat);
  leftWall.position.set(-2.45, 2.7, 2.2);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  // Subtle vertical acoustic slats on back wall
  const slatGeo = new THREE.BoxGeometry(0.055, 3.8, 0.035);
  for (let i = 0; i < 14; i++) {
    const slat = new THREE.Mesh(slatGeo, i % 2 === 0 ? metalMat : wallMat);
    slat.position.set(-2.15 + i * 0.18, 2.1, -1.555);
    scene.add(slat);
  }

  // Baseboards
  const baseboardBack = new THREE.Mesh(new THREE.BoxGeometry(10, 0.12, 0.04), metalMat);
  baseboardBack.position.set(2.2, 0.06, -1.55);
  scene.add(baseboardBack);

  const baseboardLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 10), metalMat);
  baseboardLeft.position.set(-2.35, 0.06, 2.2);
  scene.add(baseboardLeft);

  // =================================================================
  // Workbench, Cutting Mat, Keyboard, Mouse, Chair & Shelf
  // =================================================================
  const desk = new THREE.Group();
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.1, 1.5), woodMat);
  deskTop.position.set(0.05, 0.92, -0.58);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  desk.add(deskTop);

  const legCoords = [
    [-1.52, 0.45, -1.18],
    [1.62, 0.45, -1.18],
    [-1.52, 0.45, 0.02],
    [1.62, 0.45, 0.02]
  ];
  legCoords.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.9, 0.065), metalMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    desk.add(leg);
    // Brushed brass joint cap
    const joint = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.03, 0.075), brassMat);
    joint.position.set(x, 0.85, z);
    desk.add(joint);
  });
  scene.add(desk);

  // Cutting mat with grid
  const cuttingMat = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.72),
    new THREE.MeshStandardMaterial({ map: makeCuttingMatTexture(), roughness: 0.88 })
  );
  cuttingMat.rotation.x = -Math.PI / 2;
  cuttingMat.position.set(-0.2, 0.972, -0.34);
  cuttingMat.receiveShadow = true;
  scene.add(cuttingMat);

  // Compact low-profile keyboard & wireless mouse
  const kb = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.024, 0.2), metalMat);
  kb.position.set(-0.2, 0.985, -0.26);
  kb.castShadow = true;
  scene.add(kb);

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.026, 0.14), metalLightMat);
  mouse.position.set(0.28, 0.985, -0.25);
  mouse.castShadow = true;
  scene.add(mouse);

  // Wall shelf + brackets + warm grazing LED strip
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.06, 0.42), woodMat);
  shelf.position.set(-0.95, 2.15, -1.36);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  scene.add(shelf);

  [-1.7, -0.2].forEach((bx) => {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.34), brassMat);
    bracket.position.set(bx, 2.02, -1.4);
    scene.add(bracket);
  });

  const ledStrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.015, 0.02),
    new THREE.MeshStandardMaterial({
      color: 0xffc88a,
      emissive: 0xc88a4b,
      emissiveIntensity: 1.5
    })
  );
  ledStrip.position.set(-0.95, 2.115, -1.52);
  scene.add(ledStrip);

  // Minimalist dark studio chair tucked slightly angled in front of desk
  const chair = new THREE.Group();
  chair.position.set(-0.35, 0, 0.72);
  chair.rotation.y = 0.28;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.56), metalMat);
  seat.position.y = 0.5;
  seat.castShadow = true;
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.06), metalMat);
  backrest.position.set(0, 0.8, 0.25);
  backrest.rotation.x = -0.08;
  backrest.castShadow = true;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.46, 12), metalLightMat);
  stem.position.y = 0.25;
  const footRing = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), metalMat);
  footRing.position.y = 0.02;
  chair.add(seat, backrest, stem, footRing);
  scene.add(chair);

  // =================================================================
  // Non-Clickable Storytelling Props (enrich the workshop atmosphere)
  // =================================================================
  // Line Follower Chassis (on shelf)
  const lf = new THREE.Group();
  lf.position.set(-1.38, 2.21, -1.33);
  const lfBody = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.055, 0.26), metalLightMat);
  lfBody.position.y = 0.045;
  const lfBar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.022, 0.05), brassMat);
  lfBar.position.set(0, 0.028, 0.15);
  const wheelGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.038, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wL = new THREE.Mesh(wheelGeo, metalMat);
  wL.position.set(-0.23, 0.052, -0.04);
  const wR = new THREE.Mesh(wheelGeo, metalMat);
  wR.position.set(0.23, 0.052, -0.04);
  lf.add(lfBody, lfBar, wL, wR);
  scene.add(lf);

  // Pond Sensor Box (on shelf)
  const pond = new THREE.Group();
  pond.position.set(-0.52, 2.21, -1.33);
  const pondBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.22), metalLightMat);
  pondBox.position.y = 0.1;
  const pondProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.16, 12), brassMat);
  pondProbe.position.set(0.1, 0.26, 0.03);
  pond.add(pondBox, pondProbe);
  scene.add(pond);

  // HelpBand Wristband stand (on desk left)
  const band = new THREE.Group();
  band.position.set(-1.18, 0.97, -0.45);
  const bandBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.03, 20), metalMat);
  bandBase.position.y = 0.015;
  const bandPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 12), metalLightMat);
  bandPost.position.y = 0.12;
  const bandLoop = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.022, 12, 28), metalMat);
  bandLoop.position.set(0, 0.28, 0);
  bandLoop.rotation.y = 0.45;
  const bandCore = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.068, 0.04), brassMat);
  bandCore.position.set(0.032, 0.29, 0.085);
  bandCore.rotation.y = 0.45;
  band.add(bandBase, bandPost, bandLoop, bandCore);
  scene.add(band);

  // Articulated Desk Lamp (on right corner, glowing bulb)
  const lamp = new THREE.Group();
  lamp.position.set(1.36, 0.97, -0.62);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.045, 22), metalMat);
  lampBase.position.y = 0.022;
  const lampArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.72, 12), metalLightMat);
  lampArm1.position.set(0.05, 0.38, -0.04);
  lampArm1.rotation.z = -0.22;
  const lampArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.52, 12), metalLightMat);
  lampArm2.position.set(-0.08, 0.85, 0.02);
  lampArm2.rotation.z = 0.78;
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.22, 22, 1, true), metalMat);
  lampShade.position.set(-0.22, 1.0, 0.05);
  lampShade.rotation.z = 0.45;
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xffe0b2,
      emissive: 0xffaa52,
      emissiveIntensity: 2.5,
      roughness: 0.18
    })
  );
  lampBulb.position.set(-0.2, 0.95, 0.05);
  lamp.add(lampBase, lampArm1, lampArm2, lampShade, lampBulb);
  scene.add(lamp);

  // Stacked notebooks & compact multimeter box
  const book1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.035, 0.3), metalLightMat);
  book1.position.set(0.92, 0.988, -0.92);
  book1.rotation.y = -0.14;
  book1.castShadow = true;
  const book2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.26), metalMat);
  book2.position.set(0.92, 1.02, -0.92);
  book2.rotation.y = 0.08;
  book2.castShadow = true;
  scene.add(book1, book2);

  // =================================================================
  // ONLY 3 Interactive Stations (Raycast Targets)
  // =================================================================
  const stations = [];

  function registerStation(group, { route, title, preview, focusPos, focusTarget, lightPos }) {
    const meshes = [];
    group.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material.clone();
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
      hoverAmount: 0
    };
    meshes.forEach((m) => {
      m.userData.station = entry;
    });
    stations.push(entry);
    scene.add(group);
  }

  // Station 1: Workbench Monitor -> #/work
  const monitor = new THREE.Group();
  monitor.position.set(-0.18, 0.97, -0.82);
  const monBase = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.026, 0.26), metalMat);
  monBase.position.y = 0.013;
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.32, 0.055), metalMat);
  monStand.position.set(0, 0.17, -0.05);
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.68, 0.04), metalMat);
  monFrame.position.set(0, 0.56, 0);
  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.09, 0.61),
    new THREE.MeshStandardMaterial({
      map: makeMonitorTexture(),
      emissive: 0x3b2c1d,
      emissiveIntensity: 0.55,
      roughness: 0.28
    })
  );
  monScreen.position.set(0, 0.56, 0.023);
  monitor.add(monBase, monStand, monFrame, monScreen);
  registerStation(monitor, {
    route: "#/work",
    title: { en: "01 · Projects", id: "01 · Proyek" },
    preview: { en: "4 builds — Robotics, IoT & AI", id: "4 karya — Robotika, IoT & AI" },
    focusPos: new THREE.Vector3(-0.14, 1.65, 1.15),
    focusTarget: new THREE.Vector3(-0.18, 1.52, -0.82),
    lightPos: new THREE.Vector3(-0.18, 1.85, -0.3)
  });

  // Station 2: Wall Framed Dossier -> #/background (repositioned clear of lamp)
  const board = new THREE.Group();
  board.position.set(0.82, 2.55, -1.53);
  const bFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.14, 0.05), metalMat);
  const bSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.78, 1.0),
    new THREE.MeshStandardMaterial({ map: makeDossierTexture(), roughness: 0.86 })
  );
  bSheet.position.z = 0.028;
  board.add(bFrame, bSheet);
  registerStation(board, {
    route: "#/background",
    title: { en: "02 · Background", id: "02 · Profil" },
    preview: { en: "PT Liftech · UPI · Skills", id: "PT Liftech · UPI · Keahlian" },
    focusPos: new THREE.Vector3(0.88, 2.55, 0.95),
    focusTarget: new THREE.Vector3(0.82, 2.55, -1.53),
    lightPos: new THREE.Vector3(0.82, 2.55, -1.0)
  });

  // Station 3: Metal Desk Contact Card -> #/contact
  const card = new THREE.Group();
  card.position.set(0.62, 0.97, -0.02);
  const cardPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.26), metalLightMat);
  cardPlate.position.y = 0.012;
  const cardStrip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.025), brassMat);
  cardStrip.position.set(0, 0.026, 0.04);
  card.add(cardPlate, cardStrip);
  registerStation(card, {
    route: "#/contact",
    title: { en: "03 · Contact", id: "03 · Kontak" },
    preview: { en: "Email · LinkedIn · CV", id: "Email · LinkedIn · CV" },
    focusPos: new THREE.Vector3(0.68, 1.45, 0.86),
    focusTarget: new THREE.Vector3(0.62, 0.98, -0.02),
    lightPos: new THREE.Vector3(0.62, 1.32, 0.22)
  });

  // =================================================================
  // Raycasting, Dramatic Hover & Camera Dolly Fly-To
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
    tooltip.innerHTML = `
      <div class="tt-title">${station.title[activeLang] || station.title.en}</div>
      <div class="tt-preview">${station.preview[activeLang] || station.preview.en}</div>
    `;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  canvas.addEventListener("pointermove", (e) => {
    if (!running || flyingTo || overlayOpen) return;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allMeshes, false);
    const next = hits.length > 0 ? hits[0].object.userData.station : null;
    if (next !== hoveredStation) {
      hoveredStation = next;
      canvas.style.cursor = hoveredStation ? "pointer" : "grab";
    }
    renderTooltip(hoveredStation, e.clientX, e.clientY);
  });

  canvas.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    if (!hoveredStation && !overlayOpen) canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("pointerup", (e) => {
    if (!running || flyingTo || overlayOpen) return;
    canvas.style.cursor = hoveredStation ? "pointer" : "grab";
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > (isMobile ? 24 : 10)) return;

    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allMeshes, false);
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
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", onResize);
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(onResize);
    ro.observe(stage);
  }
  requestAnimationFrame(onResize);
  setTimeout(onResize, 120);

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
      if (t >= 1) {
        flyingTo = null;
      }
    } else if (introMode) {
      // Smooth continuous establishing camera drift around the lit workbench
      const driftAngle = Math.sin(now * 0.00028) * 0.28;
      const baseR = 5.9;
      camera.position.set(
        Math.sin(0.68 + driftAngle) * baseR,
        3.25 + Math.sin(now * 0.00038) * 0.14,
        Math.cos(0.68 + driftAngle) * baseR
      );
      controls.target.copy(DEFAULT_TARGET);
      controls.update();
    } else {
      controls.update();
    }

    // Subtle slow breathing warm light so the background feels alive behind frosted glass
    lampSpot.intensity = 22 + Math.sin(now * 0.0012) * 1.4;

    // Subtle dramatic dimming of fill light & amber rim focus on hovered station
    const dimTarget = hoveredStation ? 0.56 : 1.0;
    hemi.intensity = THREE.MathUtils.lerp(hemi.intensity, BASE_HEMI * dimTarget, delta * 6);
    rimLight.intensity = THREE.MathUtils.lerp(rimLight.intensity, BASE_RIM * dimTarget, delta * 6);

    if (hoveredStation) {
      hoverSpot.position.lerp(hoveredStation.lightPos, delta * 8);
      hoverSpot.intensity = THREE.MathUtils.lerp(hoverSpot.intensity, 3.8, delta * 8);
    } else {
      hoverSpot.intensity = THREE.MathUtils.lerp(hoverSpot.intensity, 0, delta * 8);
    }

    stations.forEach((s) => {
      const target = s === hoveredStation ? 1 : 0;
      s.hoverAmount = THREE.MathUtils.lerp(s.hoverAmount, target, delta * 9);
      s.group.position.y = s.baseY + s.hoverAmount * 0.028;
      s.meshes.forEach((m, i) => {
        if (m.material.emissive && s.hoverAmount > 0.02) {
          m.material.emissive.setHex(COLORS.brassGlow);
          m.material.emissiveIntensity = s.baseEmissive[i] + s.hoverAmount * 0.24;
        } else if (m.material.emissive) {
          m.material.emissiveIntensity = s.baseEmissive[i];
        }
      });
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
    hoveredStation = null;
    renderTooltip(null, 0, 0);
  }

  function resetCamera() {
    flyingTo = null;
    camera.position.copy(DEFAULT_CAM_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
  }

  function playIntroDolly() {
    const startPos = camera.position.clone().lerp(INTRO_CAM_POS, 0.72);
    camera.position.copy(startPos);
    controls.target.copy(DEFAULT_TARGET);
    flyingTo = {
      startTime: performance.now(),
      duration: 1250,
      fromPos: startPos,
      fromTarget: DEFAULT_TARGET.clone(),
      toPos: DEFAULT_CAM_POS.clone(),
      toTarget: DEFAULT_TARGET.clone()
    };
  }

  function setOverlayOpen(isOpen, panelKey) {
    overlayOpen = Boolean(isOpen);
    controls.enabled = !overlayOpen;
    hoveredStation = null;
    renderTooltip(null, 0, 0);

    if (overlayOpen) {
      const route = panelKey === "work" ? "#/work" : panelKey === "background" ? "#/background" : "#/contact";
      const st = stations.find((s) => s.route === route);
      if (st) {
        const subtlePos = DEFAULT_CAM_POS.clone().lerp(st.focusPos, 0.38);
        const subtleTarget = DEFAULT_TARGET.clone().lerp(st.focusTarget, 0.38);
        flyingTo = {
          startTime: performance.now(),
          duration: 620,
          fromPos: camera.position.clone(),
          fromTarget: controls.target.clone(),
          toPos: subtlePos,
          toTarget: subtleTarget
        };
      }
    } else {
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
    controls.enabled = !introMode && !overlayOpen;
  }

  function setLanguage(lang) {
    activeLang = lang === "id" ? "id" : "en";
  }

  window.Workshop3D = { pause, resume, resetCamera, playIntroDolly, setIntroMode, setOverlayOpen, setLanguage };

  // Keep the 3D room running smoothly live behind everything
  resume();
}

try {
  initWorkshop();
} catch (err) {
  console.error("Workshop3D init failed:", err);
  showFallback();
}
