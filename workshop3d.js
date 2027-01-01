/* =====================================================================
   Bayu Aji Wahyu Utomo — Vaulted Engineering Observatory (3D Portfolio)
   Arched Night-Sky Window · Stone Vault · Instanced Bookshelves · Brass Telescope
   Preserves all interactive stations, 3 pinboard sheets, logos & EN/ID
   Three.js ES Modules CDN · Zero Build · GitHub Pages Compatible
   ===================================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Wide 3/4 observatory framing: arched window, telescope, left alcove, walnut desk, right pinboard, floor robot
const DEFAULT_CAM_POS = new THREE.Vector3(0.45, 2.75, 7.6);
const DEFAULT_TARGET = new THREE.Vector3(0.0, 1.55, -0.8);
const INTRO_CAM_POS = new THREE.Vector3(1.6, 3.6, 9.2);

const COLORS = {
  bg: 0x0d1117,
  stone: 0x2d2c2a,
  floor: 0x222326,
  walnut: 0x3a2a1e,
  walnutDark: 0x291e15,
  iron: 0x1c1e21,
  graphite: 0x1f2226,
  metalLight: 0x45484e,
  brass: 0xc88a4b,
  brassGlow: 0xe39b53,
  moonlight: 0x6c8fc4,
  corkLinen: 0x2c2924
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
   Procedural CanvasTextures (Stone Floor, Masonry, Sky, Wood, Monitor, Mat)
   ===================================================================== */
function makeStoneFloorTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#222326";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle stone tile grid
  const tile = 128;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const shade = 31 + Math.floor(Math.random() * 9);
      ctx.fillStyle = `rgb(${shade}, ${shade + 1}, ${shade + 3})`;
      ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
    }
  }
  // Fine weathered grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,250,240,0.035)" : "rgba(0,0,0,0.05)";
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeMasonryTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#232220";
  ctx.fillRect(0, 0, 512, 512);

  const rowH = 64;
  for (let row = 0; row < 512 / rowH; row++) {
    const y = row * rowH;
    const offset = row % 2 === 0 ? 0 : 64;
    for (let x = -64; x < 512; x += 128) {
      const v = 38 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${v + 2}, ${v}, ${v - 2})`;
      ctx.fillRect(x + offset + 3, y + 3, 122, rowH - 6);
    }
  }
  for (let i = 0; i < 7000; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,248,236,0.03)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 1.6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeNightSkyTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext("2d");

  // Midnight blue to horizon haze
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0.0, "#080d18");
  grad.addColorStop(0.38, "#0f1b30");
  grad.addColorStop(0.72, "#1c2f4a");
  grad.addColorStop(1.0, "#2a3e59");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle diagonal Milky Way glow
  ctx.save();
  ctx.translate(c.width * 0.48, c.height * 0.34);
  ctx.rotate(-0.42);
  const mw = ctx.createRadialGradient(0, 0, 20, 0, 0, 390);
  mw.addColorStop(0, "rgba(180, 205, 240, 0.22)");
  mw.addColorStop(0.45, "rgba(120, 155, 205, 0.08)");
  mw.addColorStop(1, "rgba(12, 20, 36, 0)");
  ctx.fillStyle = mw;
  ctx.scale(1.6, 0.52);
  ctx.beginPath();
  ctx.arc(0, 0, 390, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Crisp stars
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * (c.height * 0.8);
    const r = Math.random() < 0.08 ? 1.8 : Math.random() * 1.15;
    const a = 0.25 + Math.random() * 0.72;
    ctx.fillStyle = i % 9 === 0 ? `rgba(255, 226, 185, ${a})` : `rgba(230, 240, 255, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft moon glow
  const moonX = c.width * 0.72;
  const moonY = c.height * 0.26;
  const mg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 96);
  mg.addColorStop(0, "rgba(235, 242, 255, 0.92)");
  mg.addColorStop(0.22, "rgba(165, 195, 238, 0.35)");
  mg.addColorStop(1, "rgba(15, 27, 48, 0)");
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 96, 0, Math.PI * 2);
  ctx.fill();

  // Distant dark silhouette hills
  ctx.fillStyle = "#0a0f18";
  ctx.beginPath();
  ctx.moveTo(0, c.height);
  for (let x = 0; x <= c.width; x += 32) {
    const h =
      c.height * 0.82 -
      Math.sin(x * 0.008) * 34 -
      Math.sin(x * 0.021 + 1.2) * 18;
    ctx.lineTo(x, h);
  }
  ctx.lineTo(c.width, c.height);
  ctx.closePath();
  ctx.fill();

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
  ctx.fillStyle = "#3a2a1e";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 2) {
    const v = Math.sin(y * 0.14) * 6 + Math.random() * 5;
    ctx.fillStyle = `rgb(${58 + v}, ${42 + v * 0.78}, ${30 + v * 0.55})`;
    ctx.fillRect(0, y, c.width, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeCorkLinenTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#2c2924";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 4200; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(235,220,196,0.06)" : "rgba(0,0,0,0.09)";
    ctx.fillRect(Math.random() * c.width, Math.random() * c.height, 1.4, 1.4);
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
  ctx.fillStyle = "#131416";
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
    ctx.fillStyle = i === 2 ? "#C88A4B" : "rgba(236, 232, 225, 0.82)";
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
  ctx.fillStyle = "#1b1d1c";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "rgba(236, 232, 225, 0.09)";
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

function makeTrackPadTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#17181a";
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
  let guideVisible = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.bg);
  scene.fog = new THREE.Fog(COLORS.bg, 15, 30);

  const initW = stage.clientWidth || window.innerWidth;
  const initH = stage.clientHeight || window.innerHeight;
  const camera = new THREE.PerspectiveCamera(40, initW / Math.max(initH, 1), 0.1, 48);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initW, initH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.32;
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 2.6;
  controls.maxDistance = 10.2;
  controls.minPolarAngle = 0.62;
  controls.maxPolarAngle = Math.PI * 0.455;
  controls.minAzimuthAngle = -0.58;
  controls.maxAzimuthAngle = 0.58;
  controls.target.copy(DEFAULT_TARGET);
  controls.update();

  // =================================================================
  // Cinematic Dual-Tone Lighting (Cool Moonlight + Warm Tungsten)
  // =================================================================
  const BASE_HEMI = 0.95;
  const hemi = new THREE.HemisphereLight(0x8ea9cc, 0x362a20, BASE_HEMI);
  scene.add(hemi);

  // Cool moonlight streaming through the arched window
  const moonLight = new THREE.DirectionalLight(COLORS.moonlight, 1.35);
  moonLight.position.set(1.2, 4.8, -5.2);
  moonLight.castShadow = !isMobile;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.bias = -0.0004;
  moonLight.shadow.normalBias = 0.03;
  moonLight.shadow.camera.near = 1;
  moonLight.shadow.camera.far = 18;
  moonLight.shadow.camera.left = -6;
  moonLight.shadow.camera.right = 6;
  moonLight.shadow.camera.top = 6;
  moonLight.shadow.camera.bottom = -3;
  scene.add(moonLight);

  // Soft cool-neutral front fill so dark props never crush to black
  const BASE_FILL = 0.62;
  const frontFill = new THREE.DirectionalLight(0xc9d6e8, BASE_FILL);
  frontFill.position.set(4.5, 4.2, 5.5);
  scene.add(frontFill);

  // Warm tungsten desk reading lamp SpotLight
  const lampSpot = new THREE.SpotLight(0xffb56b, 26, 12, Math.PI / 3.4, 0.72, 1.25);
  lampSpot.position.set(1.36, 2.02, -0.35);
  lampSpot.target.position.set(0.28, 0.96, -0.1);
  lampSpot.castShadow = !isMobile;
  lampSpot.shadow.mapSize.set(2048, 2048);
  lampSpot.shadow.bias = -0.0004;
  lampSpot.shadow.normalBias = 0.03;
  scene.add(lampSpot);
  scene.add(lampSpot.target);

  // Gentle recessed warm light in left IoT Pond bookshelf alcove
  const alcoveLight = new THREE.PointLight(0xe39b53, 3.2, 3.4, 2);
  alcoveLight.position.set(-3.0, 2.15, -0.65);
  scene.add(alcoveLight);

  // Soft rim light on right floor Line Follower track pad
  const floorRim = new THREE.PointLight(0x88aad6, 1.8, 3.6, 2);
  floorRim.position.set(2.55, 1.1, 0.55);
  scene.add(floorRim);

  // Dedicated reading fill for the pinboard (dims softly when not zoomed in)
  const boardReadLight = new THREE.PointLight(0xfff0d8, 0.9, 5.2, 1.6);
  boardReadLight.position.set(2.35, 2.15, 0.45);
  scene.add(boardReadLight);

  // Dynamic hover focus light
  const hoverSpot = new THREE.PointLight(COLORS.brassGlow, 0, 3.2, 2);
  scene.add(hoverSpot);

  // =================================================================
  // Shared PBR Materials
  // =================================================================
  const floorTex = makeStoneFloorTexture(maxAniso);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    bumpMap: floorTex,
    bumpScale: 0.015,
    roughness: 0.88,
    metalness: 0.04
  });

  const masonryTex = makeMasonryTexture(maxAniso);
  const stoneMat = new THREE.MeshStandardMaterial({
    map: masonryTex,
    bumpMap: masonryTex,
    bumpScale: 0.02,
    roughness: 0.9,
    metalness: 0.02
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    map: makeWoodTexture(maxAniso),
    roughness: 0.62,
    metalness: 0.06
  });
  const ironMat = new THREE.MeshStandardMaterial({ color: COLORS.iron, roughness: 0.48, metalness: 0.72 });
  const graphiteMat = new THREE.MeshStandardMaterial({ color: COLORS.graphite, roughness: 0.44, metalness: 0.7 });
  const metalLightMat = new THREE.MeshStandardMaterial({ color: COLORS.metalLight, roughness: 0.36, metalness: 0.76 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: COLORS.brass,
    roughness: 0.28,
    metalness: 0.84,
    emissive: COLORS.brass,
    emissiveIntensity: 0.1
  });

  // =================================================================
  // 1. Stone Floor, Curved Vault Enclosure & Arched Night-Sky Window
  // =================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);

  // Curved semi-cylindrical vault back enclosure (split around arched window)
  const backWallLeft = new THREE.Mesh(new THREE.BoxGeometry(5.6, 6.8, 0.32), stoneMat);
  backWallLeft.position.set(-4.35, 3.4, -3.25);
  backWallLeft.receiveShadow = true;
  scene.add(backWallLeft);

  const backWallRight = new THREE.Mesh(new THREE.BoxGeometry(5.6, 6.8, 0.32), stoneMat);
  backWallRight.position.set(4.35, 3.4, -3.25);
  backWallRight.receiveShadow = true;
  scene.add(backWallRight);

  const backWallBottom = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.32), stoneMat);
  backWallBottom.position.set(0, 0.45, -3.25);
  backWallBottom.receiveShadow = true;
  scene.add(backWallBottom);

  const backWallTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.8, 0.32), stoneMat);
  backWallTop.position.set(0, 5.9, -3.25);
  backWallTop.receiveShadow = true;
  scene.add(backWallTop);

  // Side walls angled slightly inward like an observatory bay
  const sideWallL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.8, 14), stoneMat);
  sideWallL.position.set(-5.6, 3.4, 3.4);
  sideWallL.receiveShadow = true;
  scene.add(sideWallL);

  const sideWallR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.8, 14), stoneMat);
  sideWallR.position.set(5.6, 3.4, 3.4);
  sideWallR.receiveShadow = true;
  scene.add(sideWallR);

  // Projecting curved stone arch ribs overhead
  const ribGeo = new THREE.TorusGeometry(5.75, 0.16, 10, 48, Math.PI);
  [-3.05, -0.6, 1.85].forEach((rz) => {
    const rib = new THREE.Mesh(ribGeo, stoneMat);
    rib.position.set(0, 2.2, rz);
    rib.receiveShadow = true;
    scene.add(rib);
  });

  // Hero Arched Panoramic Window (back center)
  const winGroup = new THREE.Group();
  winGroup.position.set(0, 0.9, -3.22);

  // Outer iron arch frame
  const winArch = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.08, 12, 42, Math.PI), ironMat);
  winArch.position.set(0, 2.55, 0.08);
  winGroup.add(winArch);

  // Vertical mullions & side posts
  [-1.58, -0.54, 0.54, 1.58].forEach((mx) => {
    const h = Math.abs(mx) > 1.2 ? 2.6 : 4.02;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, h, 0.08), ironMat);
    post.position.set(mx, h / 2, 0.08);
    winGroup.add(post);
  });
  // Horizontal mullions
  [0.04, 1.32, 2.55].forEach((my) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 0.08), ironMat);
    bar.position.set(0, my, 0.08);
    winGroup.add(bar);
  });

  // Low-opacity subtle reflective glass panel
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x8fb0dc,
    transparent: true,
    opacity: 0.09,
    roughness: 0.12,
    metalness: 0.25,
    side: THREE.DoubleSide
  });
  const glassRect = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 2.55), glassMat);
  glassRect.position.set(0, 1.275, 0.06);
  const glassArch = new THREE.Mesh(new THREE.CircleGeometry(1.56, 36, 0, Math.PI), glassMat);
  glassArch.position.set(0, 2.55, 0.06);
  winGroup.add(glassRect, glassArch);
  scene.add(winGroup);

  // Deep twilight night-sky curved backdrop behind the arched window
  const skyGeo = new THREE.CylinderGeometry(7.2, 7.2, 8.6, 32, 1, true, Math.PI * 0.65, Math.PI * 0.7);
  const skyMat = new THREE.MeshBasicMaterial({
    map: makeNightSkyTexture(maxAniso),
    side: THREE.BackSide,
    fog: false
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyDome.position.set(0, 3.2, -1.8);
  scene.add(skyDome);

  // Subtle floor baseboard flush on y = 0
  const bbMat = new THREE.MeshStandardMaterial({ color: 0x171819, roughness: 0.9 });
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(11.3, 0.14, 0.06), bbMat);
  bbBack.position.set(0, 0.07, -3.08);
  scene.add(bbBack);

  // =================================================================
  // 2. Floor-to-Ceiling Wooden Bookshelves (InstancedMesh books!)
  // =================================================================
  function buildBookshelf(xPos, zPos, rotY, leaveAlcove = false) {
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(xPos, 0, zPos);
    shelfGroup.rotation.y = rotY;

    const unitW = 2.6;
    const unitH = 4.2;
    const unitD = 0.56;

    // Back panel & side uprights
    const back = new THREE.Mesh(new THREE.BoxGeometry(unitW, unitH, 0.05), walnutMat);
    back.position.set(0, unitH / 2, -unitD / 2);
    shelfGroup.add(back);

    [-unitW / 2, unitW / 2].forEach((sx) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, unitH, unitD), walnutMat);
      side.position.set(sx, unitH / 2, 0);
      shelfGroup.add(side);
    });

    const shelfHeights = [0.16, 0.78, 1.4, 2.02, 2.68, 3.3, 3.92];
    shelfHeights.forEach((sy) => {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(unitW, 0.06, unitD), walnutMat);
      plank.position.set(0, sy, 0);
      plank.receiveShadow = true;
      shelfGroup.add(plank);
    });

    // InstancedMesh muted leather-toned books
    const bookColors = [0x4a2426, 0x263830, 0x6e512d, 0x3b2a20, 0x282b30, 0x523929];
    const bookGeo = new THREE.BoxGeometry(0.055, 0.42, 0.34);
    const bookMat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.04 });
    const maxBooks = 140;
    const booksInst = new THREE.InstancedMesh(bookGeo, bookMat, maxBooks);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;

    shelfHeights.slice(0, -1).forEach((sy, sIdx) => {
      // Leave clean open illuminated alcove on left shelf (index 2: y=1.4..2.68) for IoT Pond!
      if (leaveAlcove && sIdx === 2) return;
      for (let bx = -unitW / 2 + 0.14; bx < unitW / 2 - 0.14 && idx < maxBooks; bx += 0.072) {
        if (Math.random() < 0.08) continue;
        const hScale = 0.78 + Math.random() * 0.38;
        dummy.position.set(bx, sy + 0.03 + (0.42 * hScale) / 2, 0.04 + (Math.random() - 0.5) * 0.05);
        dummy.scale.set(0.85 + Math.random() * 0.45, hScale, 0.88 + Math.random() * 0.22);
        dummy.rotation.z = Math.random() < 0.06 ? 0.16 : 0;
        dummy.updateMatrix();
        booksInst.setMatrixAt(idx, dummy.matrix);
        color.setHex(bookColors[Math.floor(Math.random() * bookColors.length)]);
        booksInst.setColorAt(idx, color);
        idx++;
      }
    });
    booksInst.count = idx;
    booksInst.instanceMatrix.needsUpdate = true;
    if (booksInst.instanceColor) booksInst.instanceColor.needsUpdate = true;
    shelfGroup.add(booksInst);

    scene.add(shelfGroup);
  }

  buildBookshelf(-3.25, -1.6, 0.32, true); // Left wall bookshelf with IoT Pond alcove
  buildBookshelf(3.55, -2.55, -0.35, false); // Right wall bookshelf

  // =================================================================
  // 3. Hero Brass & Matte-Black Refractor Telescope (in front of window)
  // =================================================================
  const telescope = new THREE.Group();
  telescope.position.set(0.72, 0, -2.05);
  telescope.rotation.y = -0.38;

  // Wooden tripod legs
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3 + 0.25;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 1.85, 10), walnutMat);
    leg.position.set(Math.sin(angle) * 0.42, 0.86, Math.cos(angle) * 0.42);
    leg.rotation.z = -Math.sin(angle) * 0.34;
    leg.rotation.x = Math.cos(angle) * 0.34;
    leg.castShadow = true;
    telescope.add(leg);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 16), brassMat);
  hub.position.y = 1.65;
  const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.36, 12), brassMat);
  yoke.position.y = 1.86;

  // Segmented optical tube angled up toward the starry sky
  const tubeGroup = new THREE.Group();
  tubeGroup.position.set(0, 2.02, 0);
  tubeGroup.rotation.x = -0.46;
  const tubeMain = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 1.38, 24), graphiteMat);
  tubeMain.rotation.x = Math.PI / 2;
  tubeMain.castShadow = true;
  const collar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.06, 24), brassMat);
  collar1.rotation.x = Math.PI / 2;
  collar1.position.z = -0.58;
  const collar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.055, 24), brassMat);
  collar2.rotation.x = Math.PI / 2;
  collar2.position.z = 0.08;
  const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 0.24, 16), brassMat);
  eyepiece.rotation.x = Math.PI / 2;
  eyepiece.position.z = 0.78;
  const finder = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.022, 0.42, 12), brassMat);
  finder.rotation.x = Math.PI / 2;
  finder.position.set(0.11, 0.12, -0.05);
  tubeGroup.add(tubeMain, collar1, collar2, eyepiece, finder);

  telescope.add(hub, yoke, tubeGroup);
  scene.add(telescope);

  // =================================================================
  // 4. Heavy Dark-Walnut Work Table (Center-Front)
  // =================================================================
  const desk = new THREE.Group();
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.48, 0.11, 1.48), walnutMat);
  deskTop.position.set(-0.15, 0.92, -0.2);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  desk.add(deskTop);

  const deskApron = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.12, 1.24), graphiteMat);
  deskApron.position.set(-0.15, 0.81, -0.2);
  desk.add(deskApron);

  [
    [-1.72, 0.43, -0.78],
    [1.42, 0.43, -0.78],
    [-1.72, 0.43, 0.38],
    [1.42, 0.43, 0.38]
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.86, 0.08), walnutMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    desk.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.09), brassMat);
    foot.position.set(x, 0.02, z);
    desk.add(foot);
  });
  scene.add(desk);

  // Cutting mat + keyboard + mouse
  const mat = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.68),
    new THREE.MeshStandardMaterial({ map: makeCuttingMatTexture(maxAniso), roughness: 0.88 })
  );
  mat.rotation.x = -Math.PI / 2;
  mat.position.set(-0.26, 0.978, 0.04);
  mat.receiveShadow = true;
  scene.add(mat);

  const kb = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.024, 0.2), graphiteMat);
  kb.position.set(-0.26, 0.99, 0.1);
  kb.castShadow = true;
  scene.add(kb);

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.026, 0.14), metalLightMat);
  mouse.position.set(0.24, 0.99, 0.12);
  mouse.castShadow = true;
  scene.add(mouse);

  // =================================================================
  // Interactive Stations Registry (Preserves all existing routes!)
  // =================================================================
  const stations = [];
  const beaconTargets = [];

  function registerStation(group, { route, title, preview, focusPos, focusTarget, lightPos, isBoard = false, beaconLabel = null, beaconSmall = false }) {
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
    beaconTargets.push({ obj: group, label: beaconLabel, small: beaconSmall, offset: new THREE.Vector3(0, isBoard ? 0.2 : 0.35, 0) });
    return entry;
  }

  // Station 1: Workbench Monitor -> #/work
  const monitor = new THREE.Group();
  monitor.position.set(-0.26, 0.975, -0.44);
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
    focusPos: new THREE.Vector3(-0.26, 1.62, 1.55),
    focusTarget: new THREE.Vector3(-0.26, 1.52, -0.44),
    lightPos: new THREE.Vector3(-0.26, 1.85, 0.1),
    beaconLabel: { en: "All Projects", id: "Semua Proyek" }
  });

  // =================================================================
  // Station 2: Walnut-Framed Cork-Linen Pinboard (3 Sheets + Logos + EN/ID)
  // Positioned cleanly on right studio easel/bay angled toward camera
  // =================================================================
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
      // safe fallback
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

  const portraitImg = new Image();
  portraitImg.crossOrigin = "anonymous";
  let portraitLoaded = false;

  function drawEditorialDossierCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 1280;
    c.height = 716;
    const ctx = c.getContext("2d");
    const isId = lang === "id";

    ctx.fillStyle = "#EAE3D6";
    ctx.fillRect(0, 0, c.width, c.height);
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
    ctx.strokeStyle = "rgba(23, 22, 20, 0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 30, c.width - 64, c.height - 60);

    ctx.fillStyle = "#171614";
    ctx.font = "700 44px 'DM Sans', sans-serif";
    ctx.fillText("BAYU AJI WAHYU UTOMO", 64, 98);
    ctx.fillStyle = "#5C5852";
    ctx.font = "500 20px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "MEKATRONIKA & AI  ·  DOSSIER" : "MECHATRONICS & AI  ·  DOSSIER", 64, 134);

    ctx.strokeStyle = "#C88A4B";
    ctx.lineWidth = 2;
    ctx.strokeRect(868, 56, 210, 82);
    ctx.fillStyle = "#C88A4B";
    ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText("UPI '24", 888, 86);
    ctx.fillStyle = "#171614";
    ctx.font = "700 32px 'DM Sans', sans-serif";
    ctx.fillText("GPA 3.75", 888, 124);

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
      ctx.fillStyle = "#EAE3D6";
      ctx.font = "700 38px 'DM Sans', sans-serif";
      ctx.fillText("BA", px + 30, py + 68);
    }

    ctx.fillStyle = "#171614";
    ctx.fillRect(64, 174, c.width - 128, 2);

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

    ctx.fillStyle = "rgba(23, 22, 20, 0.14)";
    ctx.fillRect(500, 200, 1.5, 420);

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

    ctx.fillStyle = "rgba(200, 138, 75, 0.18)";
    ctx.fillRect(rx, 540, 676, 74);
    ctx.fillStyle = "#C88A4B";
    ctx.fillRect(rx, 540, 5, 74);
    ctx.font = "600 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "FOKUS 2027" : "2027 FOCUS", rx + 20, 568);
    ctx.fillStyle = "#171614";
    ctx.font = "600 20px 'DM Sans', sans-serif";
    ctx.fillText("Industrial Automation · Instrumentation · Embedded IoT · Control", rx + 20, 598);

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

  function drawOrgSheetCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 512;
    const ctx = c.getContext("2d");
    const isId = lang === "id";
    ctx.fillStyle = "#EAE3D6";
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

  function drawCertSheetCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 384;
    const ctx = c.getContext("2d");
    const isId = lang === "id";
    ctx.fillStyle = "#E2D9C8";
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

  // Dark walnut pinboard on right studio wall bay
  const board = new THREE.Group();
  board.position.set(2.55, 2.22, -0.78);
  board.rotation.y = -0.34;

  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(2.56, 1.48, 0.06), walnutMat);
  const corkBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 1.34, 0.024),
    new THREE.MeshStandardMaterial({ map: makeCorkLinenTexture(maxAniso), roughness: 0.96, metalness: 0.0 })
  );
  corkBack.position.z = 0.04;

  // Brass corner trim accents
  [
    [-1.24, 0.7],
    [1.24, 0.7],
    [-1.24, -0.7],
    [1.24, -0.7]
  ].forEach(([cx, cy]) => {
    const corner = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.068), brassMat);
    corner.position.set(cx, cy, 0.004);
    board.add(corner);
  });
  board.add(boardFrame, corkBack);

  const sheetEdgeMat = new THREE.MeshStandardMaterial({ color: 0xd0c9ba, roughness: 0.95 });
  const sheetFaceMat = new THREE.MeshStandardMaterial({
    map: drawEditorialDossierCanvas(activeLang),
    roughness: 0.96,
    metalness: 0.0
  });
  const sheetGroup = new THREE.Group();
  sheetGroup.position.set(-0.56, 0, 0.07);
  sheetGroup.rotation.z = -0.015;
  const sheetMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.66, 0.014),
    [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetFaceMat, sheetEdgeMat]
  );
  sheetMesh.userData.keepSharedMat = true;
  sheetMesh.userData.isDossierSheet = true;
  sheetGroup.add(sheetMesh);
  [-0.5, 0.5].forEach((px) => {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), brassMat);
    pin.position.set(px, 0.27, 0.022);
    sheetGroup.add(pin);
  });
  board.add(sheetGroup);

  const orgFaceMat = new THREE.MeshStandardMaterial({
    map: drawOrgSheetCanvas(activeLang),
    roughness: 0.96,
    metalness: 0.0
  });
  const orgGroup = new THREE.Group();
  orgGroup.position.set(0.58, 0.27, 0.078);
  orgGroup.rotation.z = 0.02;
  const orgMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.64, 0.014),
    [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, orgFaceMat, sheetEdgeMat]
  );
  orgMesh.userData.keepSharedMat = true;
  orgMesh.userData.sheetTarget = "bg-org";
  orgGroup.add(orgMesh);
  board.add(orgGroup);

  const certFaceMat = new THREE.MeshStandardMaterial({
    map: drawCertSheetCanvas(activeLang),
    roughness: 0.96,
    metalness: 0.0
  });
  const certGroup = new THREE.Group();
  certGroup.position.set(0.58, -0.35, 0.084);
  certGroup.rotation.z = -0.024;
  const certMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.48, 0.014),
    [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, certFaceMat, sheetEdgeMat]
  );
  certMesh.userData.keepSharedMat = true;
  certMesh.userData.sheetTarget = "bg-certs";
  certGroup.add(certMesh);
  board.add(certGroup);

  // Wooden studio easel legs supporting the pinboard flush on the stone floor
  const easelStand = new THREE.Group();
  [-0.95, 0.95].forEach((ex) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.25, 0.06), walnutMat);
    leg.position.set(ex, -1.1, -0.06);
    leg.rotation.x = 0.06;
    easelStand.add(leg);
  });
  board.add(easelStand);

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

  portraitImg.onload = () => {
    portraitLoaded = true;
    refreshBoardTextures();
  };
  portraitImg.src = "assets/profile.jfif";

  // Perpendicular straight-on camera position along board's local +Z axis
  const boardNormal = new THREE.Vector3(0, 0, 1).applyEuler(board.rotation);
  const boardZoomPos = board.position.clone().addScaledVector(boardNormal, 2.85);
  const boardZoomTarget = board.position.clone();

  registerStation(board, {
    route: "#/background",
    title: { en: "02 · Background", id: "02 · Profil" },
    preview: { en: "Zoom in on pinboard", id: "Zoom ke papan profil" },
    focusPos: boardZoomPos,
    focusTarget: boardZoomTarget,
    lightPos: board.position.clone().addScaledVector(boardNormal, 1.0),
    isBoard: true,
    beaconLabel: { en: "Bio & Archive", id: "Biodata & Arsip" }
  });

  // Station 3: Metal Desk Contact Card -> #/contact
  const card = new THREE.Group();
  card.position.set(0.54, 0.975, 0.34);
  const cardPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.26), metalLightMat);
  cardPlate.position.y = 0.012;
  const cardStrip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.025), brassMat);
  cardStrip.position.set(0, 0.026, 0.04);
  card.add(cardPlate, cardStrip);
  registerStation(card, {
    route: "#/contact",
    title: { en: "03 · Contact", id: "03 · Kontak" },
    preview: { en: "Email · LinkedIn · CV", id: "Email · LinkedIn · CV" },
    focusPos: new THREE.Vector3(0.62, 1.48, 1.25),
    focusTarget: new THREE.Vector3(0.54, 0.99, 0.34),
    lightPos: new THREE.Vector3(0.54, 1.32, 0.55),
    beaconLabel: { en: "Contact", id: "Kontak" }
  });

  // =================================================================
  // 4 Direct Clickable 3D Project Props
  // =================================================================
  // 1. Line Follower Robot (floor right of desk)
  const trackPad = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.018, 0.88),
    new THREE.MeshStandardMaterial({ map: makeTrackPadTexture(maxAniso), roughness: 0.92 })
  );
  trackPad.position.set(2.38, 0.009, 0.72);
  trackPad.rotation.y = -0.22;
  trackPad.receiveShadow = true;
  scene.add(trackPad);

  const lfProp = new THREE.Group();
  lfProp.position.set(2.34, 0.018, 0.74);
  lfProp.rotation.y = -0.46;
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
    focusPos: new THREE.Vector3(2.25, 0.9, 2.2),
    focusTarget: new THREE.Vector3(2.34, 0.08, 0.74),
    lightPos: new THREE.Vector3(2.34, 0.55, 0.95),
    beaconLabel: { en: "Line Follower", id: "Line Follower" },
    beaconSmall: true
  });

  // 2. IoT Pond Water Quality (left bookshelf illuminated alcove)
  const pondProp = new THREE.Group();
  pondProp.position.set(-3.12, 1.43, -1.52);
  pondProp.rotation.y = 0.32;
  const tankOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.3, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x456068, transparent: true, opacity: 0.44, roughness: 0.16, metalness: 0.12 })
  );
  tankOuter.position.set(-0.22, 0.15, 0);
  const waterBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.2, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x2f6a73, transparent: true, opacity: 0.68, roughness: 0.2 })
  );
  waterBlock.position.set(-0.22, 0.11, 0);
  const probe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 10), brassMat);
  probe1.position.set(-0.12, 0.25, 0.04);
  const espBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), graphiteMat);
  espBox.position.set(0.28, 0.11, 0);
  const statusLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0x52c87e, emissive: 0x38b366, emissiveIntensity: 1.9 })
  );
  statusLed.position.set(0.18, 0.16, 0.115);
  const dcMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 14), metalLightMat);
  dcMotor.rotation.z = Math.PI / 2;
  dcMotor.position.set(0.28, 0.275, 0);
  pondProp.add(tankOuter, waterBlock, probe1, espBox, statusLed, dcMotor);
  registerStation(pondProp, {
    route: "#/work/iot-pond",
    title: { en: "IoT Pond Water Quality", id: "IoT Pond Water Quality" },
    preview: { en: "Best of the Best · Sensors & Control", id: "Best of the Best · Sensor & Kontrol" },
    focusPos: new THREE.Vector3(-2.35, 1.95, 0.1),
    focusTarget: new THREE.Vector3(-3.12, 1.62, -1.52),
    lightPos: new THREE.Vector3(-2.85, 1.95, -0.95),
    beaconLabel: { en: "IoT Pond", id: "IoT Pond" },
    beaconSmall: true
  });

  // 3. HelpBand Miniature Wristwatch (desk left)
  const bandProp = new THREE.Group();
  bandProp.position.set(-1.32, 0.975, -0.02);
  bandProp.rotation.y = 0.55;
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.94, metalness: 0.04 });
  const strapGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.072, 32, 1, true);
  strapGeo.rotateX(Math.PI / 2);
  strapGeo.scale(1.18, 0.82, 1);
  const bStrapOuter = new THREE.Mesh(strapGeo, strapMat);
  bStrapOuter.position.set(0, 0.1, 0);
  bStrapOuter.material.side = THREE.DoubleSide;
  const bShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.165, 0.068, 0.11),
    new THREE.MeshStandardMaterial({ color: 0x3b5873, roughness: 0.68, metalness: 0.08 })
  );
  bShell.position.set(0, 0.212, 0);
  const bWhiteBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.162, 0.018, 0.106),
    new THREE.MeshStandardMaterial({ color: 0xe6e2da, roughness: 0.78 })
  );
  bWhiteBase.position.set(0, 0.172, 0);
  const bLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.006, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xffc88a, emissive: 0xc88a4b, emissiveIntensity: 1.5 })
  );
  bLed.position.set(-0.05, 0.247, 0.025);
  bandProp.add(bStrapOuter, bShell, bWhiteBase, bLed);
  registerStation(bandProp, {
    route: "#/work/helpband",
    title: { en: "HelpBand", id: "HelpBand" },
    preview: { en: "0.9297 F1-Score · TinyML SOS", id: "0.9297 F1-Score · TinyML SOS" },
    focusPos: new THREE.Vector3(-1.05, 1.48, 0.85),
    focusTarget: new THREE.Vector3(-1.32, 1.12, -0.02),
    lightPos: new THREE.Vector3(-1.32, 1.45, 0.25),
    beaconLabel: { en: "HelpBand", id: "HelpBand" },
    beaconSmall: true
  });

  // 4. Jejak Baca (articulated brass reading lamp + open book + ESP32-CAM)
  const jejakProp = new THREE.Group();
  jejakProp.position.set(1.22, 0.975, -0.22);
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.042, 22), brassMat);
  lBase.position.y = 0.021;
  const lArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.72, 12), brassMat);
  lArm1.position.set(0.04, 0.38, -0.03);
  lArm1.rotation.z = -0.22;
  const lArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.5, 12), brassMat);
  lArm2.position.set(-0.08, 0.84, 0.02);
  lArm2.rotation.z = 0.78;
  const lShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 20, 1, true), graphiteMat);
  lShade.position.set(-0.22, 0.98, 0.04);
  lShade.rotation.z = 0.45;
  const lBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffe0b2, emissive: 0xffaa52, emissiveIntensity: 2.5, roughness: 0.2 })
  );
  lBulb.position.set(-0.2, 0.93, 0.04);
  const bookCover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.018, 0.32), graphiteMat);
  bookCover.position.set(-0.46, 0.009, 0.14);
  const pageLeft = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.022, 0.29), new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94 }));
  pageLeft.position.set(-0.57, 0.024, 0.14);
  pageLeft.rotation.z = 0.04;
  const pageRight = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.022, 0.29), new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94 }));
  pageRight.position.set(-0.35, 0.024, 0.14);
  pageRight.rotation.z = -0.04;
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
    focusPos: new THREE.Vector3(0.95, 1.88, 1.25),
    focusTarget: new THREE.Vector3(0.85, 1.24, -0.08),
    lightPos: new THREE.Vector3(0.85, 1.55, 0.15),
    beaconLabel: { en: "Jejak Baca", id: "Jejak Baca" },
    beaconSmall: true
  });

  // =================================================================
  // Raycasting, Hover Tooltip, Click & Guaranteed OrbitControls Unlock
  // =================================================================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-2, -2);
  const allMeshes = stations.flatMap((s) => s.meshes);
  let downPos = { x: 0, y: 0 };
  let isDragging = false;
  let unlockTimer = null;

  function unlockControlsSoon(delayMs) {
    clearTimeout(unlockTimer);
    unlockTimer = setTimeout(() => {
      if (!overlayOpen && !boardMode && !introMode) {
        controls.enabled = true;
        controls.enableRotate = true;
        controls.enableZoom = true;
        controls.update();
      }
    }, delayMs);
  }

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
    if (isDragging && guideVisible && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 12) {
      if (typeof window.hideInteractiveGuide === "function") window.hideInteractiveGuide();
    }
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

  canvas.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    isDragging = true;
    if (flyingTo && !overlayOpen && !boardMode) flyingTo = null;
    if (!hoveredStation && !overlayOpen && !boardMode) canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("wheel", () => {
    if (guideVisible && typeof window.hideInteractiveGuide === "function") window.hideInteractiveGuide();
  }, { passive: true });

  canvas.addEventListener("pointerup", (e) => {
    isDragging = false;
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
    if (guideVisible && typeof window.hideInteractiveGuide === "function") window.hideInteractiveGuide();
    renderTooltip(null, 0, 0);
    window.location.hash = st.route;
  });

  canvas.addEventListener("pointerleave", () => {
    hoveredStation = null;
    isDragging = false;
    renderTooltip(null, 0, 0);
  });

  // Scene 2 Live World-Position Projected Beacons
  const guideBeaconsEl = document.getElementById("guideBeacons");
  const beaconNodes = beaconTargets.map((t) => {
    const el = document.createElement("div");
    el.className = `guide-beacon${t.small ? " is-small" : ""}`;
    el.innerHTML = `<span class="beacon-ring"></span>${
      t.label ? `<span class="beacon-tag">${t.label[activeLang] || t.label.en}</span>` : ""
    }`;
    if (guideBeaconsEl) guideBeaconsEl.appendChild(el);
    return { ...t, el };
  });
  const tmpWorld = new THREE.Vector3();
  const tmpProj = new THREE.Vector3();

  function updateBeacons() {
    if (!guideVisible || !guideBeaconsEl) return;
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || window.innerHeight;
    beaconNodes.forEach((b) => {
      b.obj.getWorldPosition(tmpWorld);
      tmpWorld.add(b.offset);
      tmpProj.copy(tmpWorld).project(camera);
      const out = tmpProj.z > 1 || tmpProj.z < -1 || Math.abs(tmpProj.x) > 1.02 || Math.abs(tmpProj.y) > 1.02;
      b.el.style.display = out ? "none" : "flex";
      b.el.style.left = `${((tmpProj.x * 0.5 + 0.5) * w).toFixed(1)}px`;
      b.el.style.top = `${((-tmpProj.y * 0.5 + 0.5) * h).toFixed(1)}px`;
    });
  }

  function onResize() {
    const w = stage.clientWidth || window.innerWidth;
    const h = Math.max(stage.clientHeight || window.innerHeight, 1);
    camera.aspect = w / h;
    camera.fov = w < 720 ? 54 : w < 1100 ? 45 : 40;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", onResize);
  if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(stage);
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
    if (guideVisible) updateBeacons();

    if (flyingTo) {
      const t = Math.min((now - flyingTo.startTime) / flyingTo.duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(flyingTo.fromPos, flyingTo.toPos, ease);
      controls.target.lerpVectors(flyingTo.fromTarget, flyingTo.toTarget, ease);
      controls.update();
      if (t >= 1) flyingTo = null;
    } else if (introMode) {
      const driftAngle = Math.sin(now * 0.00025) * 0.16;
      const baseR = 8.4;
      camera.position.set(
        Math.sin(0.08 + driftAngle) * baseR,
        3.25 + Math.sin(now * 0.00034) * 0.12,
        Math.cos(0.08 + driftAngle) * baseR
      );
      controls.target.copy(DEFAULT_TARGET);
      controls.update();
    } else {
      controls.update();
    }

    lampSpot.intensity = 26 + Math.sin(now * 0.0012) * 1.2;
    boardReadLight.intensity = THREE.MathUtils.lerp(boardReadLight.intensity, boardMode ? 3.2 : 0.9, delta * 5);

    const dimTarget = hoveredStation && !boardMode ? 0.78 : 1.0;
    hemi.intensity = THREE.MathUtils.lerp(hemi.intensity, BASE_HEMI * dimTarget, delta * 6);
    frontFill.intensity = THREE.MathUtils.lerp(frontFill.intensity, BASE_FILL * dimTarget, delta * 6);

    if (hoveredStation && !boardMode) {
      hoverSpot.position.lerp(hoveredStation.lightPos, delta * 8);
      hoverSpot.intensity = THREE.MathUtils.lerp(hoverSpot.intensity, 3.4, delta * 8);
    } else {
      hoverSpot.intensity = THREE.MathUtils.lerp(hoverSpot.intensity, 0, delta * 8);
    }

    stations.forEach((s) => {
      if (s.isBoard) return;
      const target = s === hoveredStation && !boardMode ? 1 : 0;
      s.hoverAmount = THREE.MathUtils.lerp(s.hoverAmount, target, delta * 9);
      s.group.position.y = s.baseY + s.hoverAmount * 0.022;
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
    const startPos = camera.position.clone().lerp(INTRO_CAM_POS, 0.5);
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
    unlockControlsSoon(1280);
  }

  function focusBoard(active) {
    const next = Boolean(active);
    if (next === boardMode) return;
    boardMode = next;
    controls.enabled = !boardMode && !overlayOpen && !introMode;
    hoveredStation = null;
    renderTooltip(null, 0, 0);

    if (boardMode) {
      const dist = window.innerWidth < 720 ? 4.2 : 2.85;
      flyingTo = {
        startTime: performance.now(),
        duration: 820,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: board.position.clone().addScaledVector(boardNormal, dist),
        toTarget: boardZoomTarget.clone()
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
      unlockControlsSoon(860);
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
          toPos: DEFAULT_CAM_POS.clone().lerp(st.focusPos, 0.4),
          toTarget: DEFAULT_TARGET.clone().lerp(st.focusTarget, 0.4)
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
      unlockControlsSoon(700);
    }
  }

  function setIntroMode(active) {
    introMode = Boolean(active);
    controls.enabled = !introMode && !overlayOpen && !boardMode;
  }

  function setGuideVisible(val) {
    guideVisible = Boolean(val);
    if (guideVisible) updateBeacons();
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
