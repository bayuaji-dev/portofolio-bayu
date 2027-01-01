/* =====================================================================
   Bayu Aji Wahyu Utomo — 360° Enclosed Engineering Observatory Rotunda
   Full Circular Stone Vault · Ribbed Dome · Arched Night-Sky Window
   Rear Oak Door & Sconces · Blueprint Bench · Reading Nook · Telescope
   Preserves all interactive stations, 3 pinboard sheets, logos & EN/ID
   Three.js ES Modules CDN · Zero Build · GitHub Pages Compatible
   ===================================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// Shared architectural constants driving walls, dome, props, and camera clamps
const ROOM_RADIUS = 6.2;
const WALL_HEIGHT = 4.6;
const DOME_HEIGHT = 3.8;
const SHELF_OUTER_R = ROOM_RADIUS - 0.04;
const SHELF_DEPTH = 0.48;
const SHELF_INNER_R = SHELF_OUTER_R - SHELF_DEPTH;
const MAX_CAM_DIST = SHELF_INNER_R - 0.35; // 5.33m — wide zoom strictly inside curved shelves
const MAX_ZOOM_OUT_FOV = 64;

const ENTER_TIMELINE = {
  doorOpenStart: 0,
  doorOpenEnd: 1500,
  dollyStart: 1200,
  dollyEnd: 4300,
  doorCloseStart: 3600,
  doorCloseEnd: 5200,
  settleEnd: 4700
};
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const DEFAULT_TARGET = new THREE.Vector3(0.0, 1.05, 0.1);
const DEFAULT_CAM_POS = new THREE.Vector3(0.45, 2.25, 4.65);
const INTRO_CAM_POS = new THREE.Vector3(1.25, 2.85, 4.75);

const COLORS = {
  bg: 0x0c1016,
  stone: 0x2d2c2a,
  baseboard: 0x1b1a18,
  floor: 0x222326,
  walnut: 0x3b2b1e,
  oak: 0x2e2016,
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
   Procedural CanvasTextures
   ===================================================================== */
function makeStoneFloorTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#222326";
  ctx.fillRect(0, 0, 512, 512);
  const tile = 128;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const shade = 31 + Math.floor(Math.random() * 10);
      ctx.fillStyle = `rgb(${shade}, ${shade + 1}, ${shade + 3})`;
      ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
    }
  }
  for (let i = 0; i < 6500; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,250,240,0.035)" : "rgba(0,0,0,0.05)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1.5, 1.5);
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
      const v = 40 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${v + 2}, ${v}, ${v - 2})`;
      ctx.fillRect(x + offset + 3, y + 3, 122, rowH - 6);
    }
  }
  for (let i = 0; i < 7000; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,248,236,0.03)" : "rgba(0,0,0,0.055)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 1.6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeNightSkyTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0.0, "#080d18");
  grad.addColorStop(0.4, "#0f1b30");
  grad.addColorStop(0.75, "#1c2f4a");
  grad.addColorStop(1.0, "#2a3e59");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.save();
  ctx.translate(c.width * 0.48, c.height * 0.34);
  ctx.rotate(-0.42);
  const mw = ctx.createRadialGradient(0, 0, 20, 0, 0, 390);
  mw.addColorStop(0, "rgba(180, 205, 240, 0.24)");
  mw.addColorStop(0.45, "rgba(120, 155, 205, 0.08)");
  mw.addColorStop(1, "rgba(12, 20, 36, 0)");
  ctx.fillStyle = mw;
  ctx.scale(1.6, 0.52);
  ctx.beginPath();
  ctx.arc(0, 0, 390, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  for (let i = 0; i < 420; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * (c.height * 0.8);
    const r = Math.random() < 0.08 ? 1.8 : Math.random() * 1.15;
    const a = 0.28 + Math.random() * 0.72;
    ctx.fillStyle = i % 9 === 0 ? `rgba(255, 226, 185, ${a})` : `rgba(230, 240, 255, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const moonX = c.width * 0.7;
  const moonY = c.height * 0.28;
  const mg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 96);
  mg.addColorStop(0, "rgba(235, 242, 255, 0.94)");
  mg.addColorStop(0.24, "rgba(165, 195, 238, 0.35)");
  mg.addColorStop(1, "rgba(15, 27, 48, 0)");
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 96, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0a0f18";
  ctx.beginPath();
  ctx.moveTo(0, c.height);
  for (let x = 0; x <= c.width; x += 32) {
    ctx.lineTo(x, c.height * 0.82 - Math.sin(x * 0.008) * 32 - Math.sin(x * 0.02 + 1.1) * 18);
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
  ctx.fillStyle = "#3b2b1e";
  ctx.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 2) {
    const v = Math.sin(y * 0.14) * 6 + Math.random() * 5;
    ctx.fillStyle = `rgb(${59 + v}, ${43 + v * 0.78}, ${30 + v * 0.55})`;
    ctx.fillRect(0, y, c.width, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeAstrolabeTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1a1917";
  ctx.fillRect(0, 0, 512, 512);
  const cx = 256;
  const cy = 256;
  ctx.strokeStyle = "#C88A4B";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(200, 138, 75, 0.65)";
  [185, 135, 82].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // 12 radial ticks
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 185, cy + Math.sin(a) * 185);
    ctx.lineTo(cx + Math.cos(a) * 218, cy + Math.sin(a) * 218);
    ctx.stroke();
  }

  // Minimalist clock hands
  ctx.strokeStyle = "#ECE8E1";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + 68, cy - 88);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 105, cy - 42);
  ctx.stroke();
  ctx.fillStyle = "#C88A4B";
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();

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

function makeBlueprintTexture(maxAniso) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1f2e42";
  ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = "rgba(220, 235, 255, 0.2)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
    ctx.stroke();
  }
  for (let y = 0; y <= 320; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(236, 244, 255, 0.78)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(48, 48, 180, 120);
  ctx.beginPath();
  ctx.arc(360, 148, 72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(228, 108);
  ctx.lineTo(288, 108);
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
  scene.fog = new THREE.Fog(COLORS.bg, 14, 28);

  const initW = stage.clientWidth || window.innerWidth;
  const initH = stage.clientHeight || window.innerHeight;
  const camera = new THREE.PerspectiveCamera(42, initW / Math.max(initH, 1), 0.1, 45);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initW, initH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Observatory-matched procedural environment reflections (PMREMGenerator)
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0d1118);
    // Cool midnight-blue window panel
    const envWin = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 7),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6c8fc4).multiplyScalar(2.4), side: THREE.DoubleSide })
    );
    envWin.position.set(0, 3, -9);
    envScene.add(envWin);
    // Warm tungsten desk lamp panel
    const envWarm1 = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 3),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xe8a052).multiplyScalar(2.8), side: THREE.DoubleSide })
    );
    envWarm1.position.set(4, 3.5, 2);
    envWarm1.lookAt(0, 1, 0);
    envScene.add(envWarm1);
    // Warm rear sconce panel
    const envWarm2 = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 2.5),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xc88a4b).multiplyScalar(1.8), side: THREE.DoubleSide })
    );
    envWarm2.position.set(-2, 2.8, 9);
    envWarm2.lookAt(0, 1, 0);
    envScene.add(envWarm2);
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.65;
    pmrem.dispose();
  } catch {
    // Graceful fallback if PMREM is unavailable
  }

  // Subtle selective bloom post-processing (high threshold so pinboard sheets NEVER glow)
  let composer = null;
  let bloomPass = null;
  try {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(stage.clientWidth || window.innerWidth, Math.max(stage.clientHeight || window.innerHeight, 1)),
      0.24, // gentle strength
      0.35, // tight radius
      1.08  // high threshold (>= 1.05)
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
  } catch {
    composer = null;
  }

  // Shared radial contact shadow texture + helper
  const contactShadowTex = (() => {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    g.addColorStop(0.0, "rgba(0,0,0,0.58)");
    g.addColorStop(0.55, "rgba(0,0,0,0.22)");
    g.addColorStop(1.0, "rgba(0,0,0,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  })();
  const contactShadowGeo = new THREE.PlaneGeometry(1, 1);
  contactShadowGeo.rotateX(-Math.PI / 2);
  function addContactShadow(parent, x, y, z, rx, rz, opacity = 0.72) {
    const m = new THREE.Mesh(
      contactShadowGeo,
      new THREE.MeshBasicMaterial({ map: contactShadowTex, transparent: true, opacity, depthWrite: false })
    );
    m.position.set(x, y, z);
    m.scale.set(rx, 1, rz);
    parent.add(m);
    return m;
  }

  // Shared procedural brushed-metal micro-roughness map
  const brushedRoughTex = (() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const v = 110 + Math.floor(Math.random() * 48);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 256, 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    return t;
  })();

  // Full 360° inside-out OrbitControls containment (NO wall clipping!)
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 1.05;
  controls.maxDistance = MAX_CAM_DIST;
  controls.minPolarAngle = 0.38;
  controls.maxPolarAngle = Math.PI / 2 - 0.08;
  controls.target.copy(DEFAULT_TARGET);
  controls.update();
  let BASE_FOV = camera.fov;

  // =================================================================
  // Balanced 360° Dual-Tone Lighting
  // =================================================================
  const BASE_HEMI = 1.1;
  const hemi = new THREE.HemisphereLight(0x9cb4d4, 0x3b2e22, BASE_HEMI);
  scene.add(hemi);

  const moonLight = new THREE.DirectionalLight(COLORS.moonlight, 1.35);
  moonLight.position.set(1.2, 4.6, -5.2);
  moonLight.castShadow = !isMobile;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.bias = -0.0004;
  moonLight.shadow.normalBias = 0.03;
  scene.add(moonLight);

  const BASE_FILL = 0.65;
  const frontFill = new THREE.DirectionalLight(0xcbd6e6, BASE_FILL);
  frontFill.position.set(4.0, 4.0, 4.5);
  scene.add(frontFill);

  const rearFill = new THREE.DirectionalLight(0x8ea2ba, 0.55);
  rearFill.position.set(-2.5, 3.8, 5.0);
  scene.add(rearFill);

  // Warm tungsten desk lamp SpotLight
  const lampSpot = new THREE.SpotLight(0xffb56b, 26, 11, Math.PI / 3.4, 0.72, 1.25);
  lampSpot.position.set(1.36, 2.02, -0.35);
  lampSpot.target.position.set(0.28, 0.96, -0.1);
  lampSpot.castShadow = !isMobile;
  lampSpot.shadow.mapSize.set(2048, 2048);
  lampSpot.shadow.bias = -0.0004;
  lampSpot.shadow.normalBias = 0.03;
  scene.add(lampSpot);
  scene.add(lampSpot.target);

  // Subtle suspended dome ring uplight
  const domeLight = new THREE.PointLight(0xe3a86b, 3.6, 12, 1.6);
  domeLight.position.set(0, 5.2, 0);
  scene.add(domeLight);

  // Recessed warm light in left IoT Pond alcove
  const alcoveLight = new THREE.PointLight(0xe39b53, 3.0, 3.8, 2);
  alcoveLight.position.set(-3.35, 2.05, -0.95);
  scene.add(alcoveLight);

  // Two warm wall sconces flanking the rear oak door (180°)
  const sconceLightL = new THREE.PointLight(0xe39b53, 3.4, 5.5, 2);
  sconceLightL.position.set(-1.32, 2.35, ROOM_RADIUS - 0.55);
  scene.add(sconceLightL);
  const sconceLightR = new THREE.PointLight(0xe39b53, 3.4, 5.5, 2);
  sconceLightR.position.set(1.32, 2.35, ROOM_RADIUS - 0.55);
  scene.add(sconceLightR);

  // Dedicated reading fill for the pinboard
  const boardReadLight = new THREE.PointLight(0xfff0d8, 0.95, 5.2, 1.6);
  boardReadLight.position.set(2.85, 2.18, 0.25);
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
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const stoneSolidMat = new THREE.MeshStandardMaterial({
    map: masonryTex,
    bumpMap: masonryTex,
    bumpScale: 0.02,
    roughness: 0.9,
    metalness: 0.02
  });

  const walnutMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture(maxAniso), roughnessMap: brushedRoughTex, roughness: 0.62, metalness: 0.06 });
  const oakMat = new THREE.MeshStandardMaterial({ color: COLORS.oak, roughness: 0.68, metalness: 0.04 });
  const ironMat = new THREE.MeshStandardMaterial({ color: COLORS.iron, roughnessMap: brushedRoughTex, roughness: 0.46, metalness: 0.62 });
  const graphiteMat = new THREE.MeshStandardMaterial({ color: COLORS.graphite, roughnessMap: brushedRoughTex, roughness: 0.45, metalness: 0.6 });
  const metalLightMat = new THREE.MeshStandardMaterial({ color: COLORS.metalLight, roughnessMap: brushedRoughTex, roughness: 0.36, metalness: 0.76 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: COLORS.brass,
    roughnessMap: brushedRoughTex,
    roughness: 0.28,
    metalness: 0.9,
    emissive: COLORS.brass,
    emissiveIntensity: 0.08
  });

  // =================================================================
  // 1. 360° Enclosed Rotunda Floor, Stone Wall, Baseboard & Ribbed Dome
  // =================================================================
  const floor = new THREE.Mesh(new THREE.CircleGeometry(ROOM_RADIUS + 0.6, 64), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);

  // Subtle inlaid brass compass ring under central desk
  const compassRing = new THREE.Mesh(new THREE.RingGeometry(2.18, 2.24, 64), brassMat);
  compassRing.rotation.x = -Math.PI / 2;
  compassRing.position.y = 0.004;
  scene.add(compassRing);
  const compassInner = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.15, 64), brassMat);
  compassInner.rotation.x = -Math.PI / 2;
  compassInner.position.y = 0.004;
  scene.add(compassInner);

  // Full 360° cylindrical stone wall (with open doorway arc at 180° rear door so walk-in sees straight inside)
  const doorGap = 0.145;
  const cylWall = new THREE.Mesh(
    new THREE.CylinderGeometry(ROOM_RADIUS, ROOM_RADIUS, WALL_HEIGHT, 64, 1, true, doorGap, Math.PI * 2 - doorGap * 2),
    stoneMat
  );
  cylWall.position.y = WALL_HEIGHT / 2;
  cylWall.receiveShadow = true;
  scene.add(cylWall);
  // Header wall panel above the rear arched door so the doorway stays sealed up to the dome
  const rearWallHeader = new THREE.Mesh(new THREE.BoxGeometry(1.96, WALL_HEIGHT - 2.75, 0.2), stoneSolidMat);
  rearWallHeader.position.set(0, 2.75 + (WALL_HEIGHT - 2.75) / 2, ROOM_RADIUS - 0.08);
  scene.add(rearWallHeader);

  // Continuous flush dark-stone baseboard ring (with open doorway arc matching cylWall)
  const baseboardRing = new THREE.Mesh(
    new THREE.CylinderGeometry(ROOM_RADIUS - 0.04, ROOM_RADIUS - 0.04, 0.18, 64, 1, true, doorGap, Math.PI * 2 - doorGap * 2),
    new THREE.MeshStandardMaterial({ color: COLORS.baseboard, roughness: 0.9, side: THREE.DoubleSide })
  );
  baseboardRing.position.y = 0.09;
  scene.add(baseboardRing);

  // Gold/brass architectural wall trims (open arcs at y=2.05 & cornice so they never cut across the window)
  const trimBase = new THREE.Mesh(
    new THREE.TorusGeometry(ROOM_RADIUS - 0.055, 0.016, 8, 96),
    brassMat
  );
  trimBase.rotation.x = Math.PI / 2;
  trimBase.position.y = 0.19;
  scene.add(trimBase);

  const trimMidGap = 0.28;
  const trimMid = new THREE.Mesh(
    new THREE.TorusGeometry(ROOM_RADIUS - 0.055, 0.016, 8, 96, Math.PI * 2 - trimMidGap * 2),
    brassMat
  );
  trimMid.rotation.x = Math.PI / 2;
  trimMid.rotation.z = Math.PI / 2 + trimMidGap;
  trimMid.position.y = 2.05;
  scene.add(trimMid);

  const trimTopGap = 0.22;
  const trimTop = new THREE.Mesh(
    new THREE.TorusGeometry(ROOM_RADIUS - 0.055, 0.032, 8, 96, Math.PI * 2 - trimTopGap * 2),
    brassMat
  );
  trimTop.rotation.x = Math.PI / 2;
  trimTop.rotation.z = Math.PI / 2 + trimTopGap;
  trimTop.position.y = WALL_HEIGHT - 0.08;
  scene.add(trimTop);

  // Full ribbed observatory dome enclosing ceiling (0°-360°)
  const domeGeo = new THREE.SphereGeometry(ROOM_RADIUS, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
  const dome = new THREE.Mesh(domeGeo, stoneMat);
  dome.position.y = WALL_HEIGHT;
  dome.scale.y = DOME_HEIGHT / ROOM_RADIUS;
  scene.add(dome);

  // 8 projecting curved stone/iron arch ribs converging at overhead brass oculus ring
  const ribGeo = new THREE.TorusGeometry(ROOM_RADIUS - 0.06, 0.12, 8, 40, Math.PI);
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(ribGeo, stoneSolidMat);
    rib.position.y = WALL_HEIGHT;
    rib.scale.y = DOME_HEIGHT / ROOM_RADIUS;
    rib.rotation.y = (i * Math.PI) / 4;
    scene.add(rib);
  }
  const oculus = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.08, 12, 36), brassMat);
  oculus.rotation.x = Math.PI / 2;
  oculus.position.y = WALL_HEIGHT + DOME_HEIGHT - 0.18;
  scene.add(oculus);

  // Classic 6-Arm Brass Chandelier (overhead hero lighting fixture, clearly visible in view)
  const chandelier = new THREE.Group();
  chandelier.position.set(0, 3.85, 0);
  chandelier.scale.setScalar(1.15);
  const chanChain = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 4.2, 10), brassMat);
  chanChain.position.y = 2.2;
  const chanCanopy = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.08, 20), brassMat);
  chanCanopy.position.y = 4.18;
  const chanCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.68, 16), brassMat);
  chanCol.position.y = 0.08;
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0xf4eee2, transparent: true, opacity: 0.55, roughness: 0.08, metalness: 0.1, clearcoat: 1.0 });
  const chanBowl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), crystalMat);
  chanBowl.position.y = -0.24;
  const chanFinial = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 12), brassMat);
  chanFinial.rotation.x = Math.PI;
  chanFinial.position.y = -0.4;
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0xfff0d6, emissive: 0xffc67a, emissiveIntensity: 1.45, roughness: 0.65, side: THREE.DoubleSide, toneMapped: false });
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff6e5, emissive: 0xffd28c, emissiveIntensity: 2.6, toneMapped: false });

  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const arm = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.014, 8, 24, Math.PI * 0.62), brassMat);
    arm.position.set(Math.cos(a) * 0.36, 0.16, Math.sin(a) * 0.36);
    arm.rotation.y = -a;
    arm.rotation.z = Math.PI * 1.1;
    const cupX = Math.cos(a) * 0.72;
    const cupZ = Math.sin(a) * 0.72;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.025, 0.09, 14), crystalMat);
    cup.position.set(cupX, 0.24, cupZ);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.145, 0.21, 18, 1, true), shadeMat);
    shade.position.set(cupX, 0.4, cupZ);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), bulbMat);
    bulb.position.set(cupX, 0.38, cupZ);
    chandelier.add(arm, cup, shade, bulb);
  }
  chandelier.add(chanChain, chanCanopy, chanCol, chanBowl, chanFinial);
  scene.add(chandelier);

  // Crescent Moon Fairy-Light Globe Lamp (placed on left project workbench corner)
  const moonLamp = new THREE.Group();
  moonLamp.position.set(-3.02, 0.975, -0.78);
  moonLamp.rotation.y = 0.45;
  const mlBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 20), graphiteMat);
  mlBase.position.y = 0.025;
  const mlStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.07, 10), brassMat);
  mlStem.position.y = 0.07;
  const mlCrescent = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.024, 12, 32, Math.PI * 1.28), brassMat);
  mlCrescent.position.set(0, 0.32, 0);
  mlCrescent.rotation.z = Math.PI * 0.42;
  const mlHang = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.12, 8), brassMat);
  mlHang.position.set(0.09, 0.44, 0);
  const mlGlobe = new THREE.Mesh(
    new THREE.SphereGeometry(0.105, 20, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xffe8bd, transparent: true, opacity: 0.42, roughness: 0.1, clearcoat: 1.0 })
  );
  mlGlobe.position.set(0.09, 0.31, 0);
  const mlCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.058, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0xfff0c4, emissive: 0xffba5c, emissiveIntensity: 2.3, toneMapped: false })
  );
  mlCore.position.set(0.09, 0.31, 0);
  moonLamp.add(mlBase, mlStem, mlCrescent, mlHang, mlGlobe, mlCore);
  addContactShadow(moonLamp, 0, 0.004, 0, 0.34, 0.34, 0.52);
  scene.add(moonLamp);
  const moonLampLight = new THREE.PointLight(0xffcb7a, 2.2, 3.2, 2);
  moonLampLight.position.set(-2.95, 1.32, -0.72);
  scene.add(moonLampLight);

  // =================================================================
  // 2. Hero Arched Night-Sky Window (0° Front Bay)
  // =================================================================
  const winGroup = new THREE.Group();
  winGroup.position.set(0, 0.85, -ROOM_RADIUS + 0.24);

  // True arched shape matching the iron arch frame so no square sky leaks past the wall
  const archShape = new THREE.Shape();
  archShape.moveTo(-1.56, 0);
  archShape.lineTo(1.56, 0);
  archShape.lineTo(1.56, 2.48);
  archShape.absarc(0, 2.48, 1.56, 0, Math.PI, false);
  archShape.closePath();
  const archGeo = new THREE.ShapeGeometry(archShape, 32);
  // Normalize UVs across [-1.56, 1.56] x [0, 4.04]
  const uvAttr = archGeo.attributes.uv;
  for (let i = 0; i < uvAttr.count; i++) {
    const px = archGeo.attributes.position.getX(i);
    const py = archGeo.attributes.position.getY(i);
    uvAttr.setXY(i, (px + 1.56) / 3.12, py / 4.04);
  }
  uvAttr.needsUpdate = true;

  const skyBacking = new THREE.Mesh(
    archGeo,
    new THREE.MeshBasicMaterial({ map: makeNightSkyTexture(maxAniso), fog: false })
  );
  skyBacking.position.set(0, 0, 0.02);
  winGroup.add(skyBacking);

  // Shader 1: Gentle twinkling starfield behind window mullions
  const starCount = 110;
  const starPos = new Float32Array(starCount * 3);
  const starPhase = new Float32Array(starCount);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 2.9;
    starPos[i * 3 + 1] = 1.0 + Math.random() * 2.75;
    starPos[i * 3 + 2] = 0.045;
    starPhase[i] = Math.random() * Math.PI * 2;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhase, 1));
  const starMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      attribute float aPhase;
      varying float vPhase;
      void main() {
        vPhase = aPhase;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = 2.6 + sin(aPhase * 2.0) * 1.1;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying float vPhase;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;
        float tw = 0.5 + 0.5 * sin(uTime * 1.4 + vPhase * 3.0);
        float alpha = smoothstep(0.5, 0.05, d) * (0.35 + 0.65 * tw);
        gl_FragColor = vec4(0.88, 0.93, 1.0, alpha);
      }
    `
  });
  winGroup.add(new THREE.Points(starGeo, starMat));

  const winArch = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.085, 12, 42, Math.PI), ironMat);
  winArch.position.set(0, 2.48, 0.08);
  winGroup.add(winArch);
  const winSill = new THREE.Mesh(new THREE.BoxGeometry(3.36, 0.08, 0.22), brassMat);
  winSill.position.set(0, -0.02, 0.06);
  winGroup.add(winSill);
  [-1.56, -0.52, 0.52, 1.56].forEach((mx) => {
    const h = Math.abs(mx) > 1.2 ? 2.52 : 3.96;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, h, 0.09), ironMat);
    post.position.set(mx, h / 2, 0.08);
    winGroup.add(post);
  });
  [0.04, 1.26, 2.48].forEach((my) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.05, 0.09), ironMat);
    bar.position.set(0, my, 0.08);
    winGroup.add(bar);
  });
  const glassPane = new THREE.Mesh(
    archGeo,
    new THREE.MeshPhysicalMaterial({ color: 0x8fb0dc, transparent: true, opacity: 0.08, roughness: 0.12, metalness: 0.25 })
  );
  glassPane.position.set(0, 0, 0.06);
  winGroup.add(glassPane);
  scene.add(winGroup);

  // =================================================================
  // 3. 180° Rear Wall — Arched Oak Door, Sconces & Astrolabe Clock
  // =================================================================
  const rearDoorGroup = new THREE.Group();
  rearDoorGroup.position.set(0, 0, ROOM_RADIUS - 0.12);
  rearDoorGroup.rotation.y = Math.PI;

  // Real thick masonry doorway tunnel (depth ~0.58) connecting inner wall to outer vestibule
  const doorJambL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.9, 0.58), stoneSolidMat);
  doorJambL.position.set(-0.94, 1.45, -0.18);
  const doorJambR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.9, 0.58), stoneSolidMat);
  doorJambR.position.set(0.94, 1.45, -0.18);
  const doorLintel = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.24, 0.58), stoneSolidMat);
  doorLintel.position.set(0, 2.78, -0.18);
  const doorFrame = new THREE.Group();
  doorFrame.add(doorJambL, doorJambR, doorLintel);
  const doorArch = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.16, 24, 1, false, 0, Math.PI), stoneSolidMat);
  doorArch.rotation.z = Math.PI / 2;
  doorArch.rotation.y = Math.PI / 2;
  doorArch.position.y = 2.85;
  // Hinged double oak door leaves (outer edge pivots so they swing cleanly without clipping)
  const panelTrimMat = brassMat;
  const leftDoorPivot = new THREE.Group();
  leftDoorPivot.position.set(-0.82, 0, 0.07);
  const doorLeafL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.68, 0.08), oakMat);
  doorLeafL.position.set(0.4, 1.34, 0);
  const trimLIn = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.24, 0.012), panelTrimMat);
  trimLIn.position.set(0.4, 1.34, 0.044);
  const trimLOut = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.24, 0.012), panelTrimMat);
  trimLOut.position.set(0.4, 1.34, -0.044);
  const handleL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 8), brassMat);
  handleL.position.set(0.72, 1.22, 0.068);
  const handleLOut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 8), brassMat);
  handleLOut.position.set(0.72, 1.22, -0.068);
  leftDoorPivot.add(doorLeafL, trimLIn, trimLOut, handleL, handleLOut);

  const rightDoorPivot = new THREE.Group();
  rightDoorPivot.position.set(0.82, 0, 0.07);
  const doorLeafR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.68, 0.08), oakMat);
  doorLeafR.position.set(-0.4, 1.34, 0);
  const trimRIn = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.24, 0.012), panelTrimMat);
  trimRIn.position.set(-0.4, 1.34, 0.044);
  const trimROut = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.24, 0.012), panelTrimMat);
  trimROut.position.set(-0.4, 1.34, -0.044);
  const handleR = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 8), brassMat);
  handleR.position.set(-0.72, 1.22, 0.068);
  const handleROut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 8), brassMat);
  handleROut.position.set(-0.72, 1.22, -0.068);
  rightDoorPivot.add(doorLeafR, trimRIn, trimROut, handleR, handleROut);

  // Exterior wall sconces & brass threshold matching the interior door view
  [-1.32, 1.32].forEach((sx) => {
    const bracketOut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.12), ironMat);
    bracketOut.position.set(sx, 2.25, -0.08);
    const lanternOut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.07, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd79e, emissive: 0xe39b53, emissiveIntensity: 1.9, roughness: 0.25, toneMapped: false })
    );
    lanternOut.position.set(sx, 2.34, -0.16);
    rearDoorGroup.add(bracketOut, lanternOut);
  });

  const threshold = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.04, 0.28), brassMat);
  threshold.position.set(0, 0.02, 0.08);

  // Open-ended stone entry vestibule (NO front wall blocking the oak doors!)
  const vestMat = new THREE.MeshStandardMaterial({ color: 0x22211f, roughness: 0.92, side: THREE.DoubleSide });
  const vestW = 3.4; const vestH = 3.6; const vestD = 4.4;
  const vestZ = -0.18 - vestD / 2;
  const vestWallL = new THREE.Mesh(new THREE.PlaneGeometry(vestD, vestH), vestMat);
  vestWallL.rotation.y = Math.PI / 2; vestWallL.position.set(-vestW / 2, vestH / 2, vestZ);
  const vestWallR = new THREE.Mesh(new THREE.PlaneGeometry(vestD, vestH), vestMat);
  vestWallR.rotation.y = -Math.PI / 2; vestWallR.position.set(vestW / 2, vestH / 2, vestZ);
  const vestBack = new THREE.Mesh(new THREE.PlaneGeometry(vestW, vestH), vestMat);
  vestBack.position.set(0, vestH / 2, -0.18 - vestD);
  const vestCeil = new THREE.Mesh(new THREE.PlaneGeometry(vestW, vestD), vestMat);
  vestCeil.rotation.x = Math.PI / 2; vestCeil.position.set(0, vestH, vestZ);
  const vestFloor = new THREE.Mesh(new THREE.PlaneGeometry(vestW, vestD), floorMat);
  vestFloor.rotation.x = -Math.PI / 2; vestFloor.position.set(0, 0.005, vestZ);
  const vestLight = new THREE.PointLight(0xffcf96, 5.2, 6.8, 1.6);
  vestLight.position.set(0, 1.85, -1.65);

  rearDoorGroup.add(doorFrame, doorArch, leftDoorPivot, rightDoorPivot, threshold, vestWallL, vestWallR, vestBack, vestCeil, vestFloor, vestLight);

  // Two warm wall sconces flanking the rear door
  [-1.32, 1.32].forEach((sx) => {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.12), ironMat);
    bracket.position.set(sx, 2.25, 0.08);
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.07, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd79e, emissive: 0xe39b53, emissiveIntensity: 1.9, roughness: 0.25 })
    );
    lantern.position.set(sx, 2.34, 0.16);
    rearDoorGroup.add(bracket, lantern);
  });

  // Brass-rimmed circular astrolabe clock above the rear door
  const clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.04, 12, 36), brassMat);
  clockRim.position.set(0, 3.68, 0.12);
  const clockFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.54, 36),
    new THREE.MeshStandardMaterial({ map: makeAstrolabeTexture(maxAniso), roughness: 0.6, metalness: 0.15 })
  );
  clockFace.position.set(0, 3.68, 0.115);
  rearDoorGroup.add(clockRim, clockFace);
  scene.add(rearDoorGroup);

  // =================================================================
  // 4. Rear Blueprint Bench + Vintage Brass Armillary Sphere & Reading Nook
  // =================================================================
  const bpBench = new THREE.Group();
  bpBench.position.set(3.45, 0, 3.45);
  bpBench.rotation.y = -Math.PI * 0.75;
  const bpTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.92), walnutMat);
  bpTop.position.y = 0.88;
  bpBench.add(bpTop);
  [[-0.9, -0.35], [0.9, -0.35], [-0.9, 0.35], [0.9, 0.35]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.86, 0.06), ironMat);
    leg.position.set(lx, 0.43, lz);
    bpBench.add(leg);
  });
  const bpSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 0.68),
    new THREE.MeshStandardMaterial({ map: makeBlueprintTexture(maxAniso), roughness: 0.9 })
  );
  bpSheet.rotation.x = -Math.PI / 2;
  bpSheet.position.set(-0.28, 0.925, 0.02);
  bpBench.add(bpSheet);

  // Vintage brass armillary sphere on turned wood stand
  const armBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.06, 16), walnutMat);
  armBase.position.set(0.62, 0.95, 0);
  const armStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.2, 12), brassMat);
  armStem.position.set(0.62, 1.08, 0);
  const armRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 8, 28), brassMat);
  armRing1.position.set(0.62, 1.28, 0);
  const armRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 8, 28), brassMat);
  armRing2.position.set(0.62, 1.28, 0);
  armRing2.rotation.y = Math.PI / 2;
  const armCore = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), brassMat);
  armCore.position.set(0.62, 1.28, 0);
  bpBench.add(armBase, armStem, armRing1, armRing2, armCore);
  scene.add(bpBench);

  // Side Reading Nook (left-rear) — dark-leather armchair + round side table
  const nook = new THREE.Group();
  nook.position.set(-3.55, 0, 2.85);
  nook.rotation.y = 2.15;
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x2a1f1b, roughness: 0.78, metalness: 0.05 });
  const armSeat = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.18, 0.76), leatherMat);
  armSeat.position.y = 0.42;
  const armBack = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.62, 0.18), leatherMat);
  armBack.position.set(0, 0.76, -0.3);
  armBack.rotation.x = -0.14;
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.76), leatherMat);
  armL.position.set(-0.42, 0.56, 0);
  const armR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.76), leatherMat);
  armR.position.set(0.42, 0.56, 0);
  nook.add(armSeat, armBack, armL, armR);
  // 4 sturdy tapered walnut legs + brass feet grounded flush on floor (y = 0)
  [[-0.36, 0.165, -0.3], [0.36, 0.165, -0.3], [-0.36, 0.165, 0.3], [0.36, 0.165, 0.3]].forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.33, 12), walnutMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    nook.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 0.03, 10), brassMat);
    foot.position.set(lx, 0.015, lz);
    nook.add(foot);
    addContactShadow(nook, lx, 0.004, lz, 0.18, 0.18, 0.55);
  });
  addContactShadow(nook, 0, 0.003, 0, 1.15, 0.98, 0.5);
  // Small round walnut side table + stacked hardcovers
  const stTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 24), walnutMat);
  stTop.position.set(0.82, 0.56, 0.1);
  const stLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.54, 12), ironMat);
  stLeg.position.set(0.82, 0.27, 0.1);
  const stBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 20), brassMat);
  stBase.position.set(0.82, 0.015, 0.1);
  addContactShadow(nook, 0.82, 0.004, 0.1, 0.55, 0.55, 0.55);
  nook.add(stBase);
  const stBook = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.22), new THREE.MeshStandardMaterial({ color: 0x4a2426, roughness: 0.85 }));
  stBook.position.set(0.82, 0.605, 0.1);
  stBook.rotation.y = 0.2;
  nook.add(stTop, stLeg, stBook);
  scene.add(nook);

  // Astronomy Accessory 1: Floor-standing Celestial Globe (near reading nook)
  const globeGroup = new THREE.Group();
  globeGroup.position.set(-2.35, 0, 3.65);
  const gBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.06, 20), walnutMat);
  gBase.position.y = 0.03;
  const gPost = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.84, 12), walnutMat);
  gPost.position.y = 0.45;
  const gMeridian = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.016, 10, 36), brassMat);
  gMeridian.position.y = 1.18;
  gMeridian.rotation.y = 0.6;
  const gHorizon = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.014, 10, 36), brassMat);
  gHorizon.position.y = 1.18;
  gHorizon.rotation.x = Math.PI / 2;
  const gSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.29, 28, 20),
    new THREE.MeshStandardMaterial({ color: 0x1c2b3a, roughness: 0.38, metalness: 0.25 })
  );
  gSphere.position.y = 1.18;
  gSphere.rotation.z = 0.41;
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.008, 8, 36), brassMat);
  gRing.position.y = 1.18;
  gRing.rotation.set(Math.PI / 2 + 0.41, 0, 0.41);
  globeGroup.add(gBase, gPost, gMeridian, gHorizon, gSphere, gRing);
  addContactShadow(globeGroup, 0, 0.004, 0, 0.72, 0.72, 0.6);
  scene.add(globeGroup);

  // Astronomy Accessory 2: Vintage Brass Orrery Pedestal (right-rear side)
  const orreryGroup = new THREE.Group();
  orreryGroup.position.set(2.85, 0, 2.75);
  const oBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.06, 20), walnutMat);
  oBase.position.y = 0.03;
  const oPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.92, 14), walnutMat);
  oPedestal.position.y = 0.5;
  const oTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.05, 20), brassMat);
  oTop.position.y = 0.97;
  const oSun = new THREE.Mesh(
    new THREE.SphereGeometry(0.065, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffd088, emissive: 0xe39b53, emissiveIntensity: 1.8, toneMapped: false })
  );
  oSun.position.y = 1.18;
  [0.14, 0.22, 0.3].forEach((r, idx) => {
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 32), brassMat);
    orbit.rotation.x = Math.PI / 2;
    orbit.position.y = 1.18;
    const planet = new THREE.Mesh(new THREE.SphereGeometry(0.022 + idx * 0.005, 12, 12), idx === 1 ? metalLightMat : brassMat);
    const a = idx * 2.1 + 0.4;
    planet.position.set(Math.cos(a) * r, 1.18, Math.sin(a) * r);
    orreryGroup.add(orbit, planet);
  });
  orreryGroup.add(oBase, oPedestal, oTop, oSun);
  addContactShadow(orreryGroup, 0, 0.004, 0, 0.68, 0.68, 0.6);
  scene.add(orreryGroup);

  // =================================================================
  // 5. True Curved Arc Bookshelves (ExtrudeGeometry + Polar InstancedMesh)
  // =================================================================
  const shelfHeights = [0.16, 0.78, 1.4, 2.02, 2.68, 3.3, 3.92];
  const bookColors = [0x4a2426, 0x263830, 0x6e512d, 0x3b2a20, 0x282b30, 0x523929];
  const bookGeo = new THREE.BoxGeometry(0.055, 0.42, 0.34);
  const bookMat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.04 });

  function makeArcPlankGeo(innerR, outerR, startAng, endAng, thickness) {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outerR, startAng, endAng, false);
    shape.absarc(0, 0, innerR, endAng, startAng, true);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 24 });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }

  function buildCurvedBay(startAng, endAng, leaveAlcove = false) {
    const bayGroup = new THREE.Group();
    const unitH = 4.02;

    // Bottom plinth + all shelf planks + stepped top cornice
    const plinth = new THREE.Mesh(makeArcPlankGeo(SHELF_INNER_R - 0.02, SHELF_OUTER_R, startAng, endAng, 0.16), walnutMat);
    plinth.position.y = 0;
    bayGroup.add(plinth);

    shelfHeights.forEach((sy) => {
      const plank = new THREE.Mesh(makeArcPlankGeo(SHELF_INNER_R, SHELF_OUTER_R, startAng, endAng, 0.055), walnutMat);
      plank.position.y = sy;
      plank.castShadow = true;
      plank.receiveShadow = true;
      bayGroup.add(plank);
    });

    const cornice = new THREE.Mesh(makeArcPlankGeo(SHELF_INNER_R - 0.04, SHELF_OUTER_R, startAng, endAng, 0.1), walnutMat);
    cornice.position.y = unitH;
    bayGroup.add(cornice);

    // Radial vertical dividers aligned strictly toward (0,0,0)
    const numDividers = 4;
    const divAngles = [];
    for (let i = 0; i <= numDividers; i++) {
      const a = startAng + ((endAng - startAng) * i) / numDividers;
      divAngles.push(a);
      const midR = (SHELF_INNER_R + SHELF_OUTER_R) / 2;
      const div = new THREE.Mesh(new THREE.BoxGeometry(SHELF_DEPTH, unitH, 0.065), walnutMat);
      div.position.set(Math.cos(a) * midR, unitH / 2, -Math.sin(a) * midR);
      div.rotation.y = a;
      bayGroup.add(div);
    }

    // Polar InstancedMesh books (step angle by inner radius so zero clipping)
    const maxBooks = 520;
    const booksInst = new THREE.InstancedMesh(bookGeo, bookMat, maxBooks);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const dTheta = 0.062 / SHELF_INNER_R;
    let idx = 0;

    shelfHeights.slice(0, -1).forEach((sy, sIdx) => {
      for (let b = 0; b < divAngles.length - 1; b++) {
        if (leaveAlcove && sIdx === 2 && b === 1) continue;
        const a0 = divAngles[b] + 0.022;
        const a1 = divAngles[b + 1] - 0.022;
        for (let a = a0; a < a1 && idx < maxBooks; a += dTheta) {
          if (Math.random() < 0.04) continue;
          const hScale = 0.78 + Math.random() * 0.36;
          const r = SHELF_INNER_R + 0.22 + (Math.random() - 0.5) * 0.04;
          dummy.position.set(Math.cos(a) * r, sy + 0.055 + (0.42 * hScale) / 2, -Math.sin(a) * r);
          dummy.rotation.set(0, a + Math.PI / 2, Math.random() < 0.05 ? 0.14 : 0);
          dummy.scale.set(0.85 + Math.random() * 0.4, hScale, 0.86 + Math.random() * 0.2);
          dummy.updateMatrix();
          booksInst.setMatrixAt(idx, dummy.matrix);
          color.setHex(bookColors[Math.floor(Math.random() * bookColors.length)]);
          booksInst.setColorAt(idx, color);
          idx++;
        }
      }
    });
    booksInst.count = idx;
    booksInst.instanceMatrix.needsUpdate = true;
    if (booksInst.instanceColor) booksInst.instanceColor.needsUpdate = true;
    bayGroup.add(booksInst);
    scene.add(bayGroup);
  }

  // Left & Right curved wall bays (clear of 0° arched window and 180° rear oak door)
  buildCurvedBay(Math.PI * 0.74, Math.PI * 1.24, true);
  buildCurvedBay(-Math.PI * 0.24, Math.PI * 0.26, false);

  // =================================================================
  // 6. Hero Brass & Matte-Black Refractor Telescope
  // =================================================================
  const telescope = new THREE.Group();
  telescope.position.set(0.78, 0, -2.45);
  telescope.rotation.y = -0.36;
  const upVec = new THREE.Vector3(0, 1, 0);
  const hubTop = new THREE.Vector3(0, 1.6, 0);
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3 + 0.25;
    const anchor = new THREE.Vector3(Math.sin(angle) * 0.08, hubTop.y, Math.cos(angle) * 0.08);
    const foot = new THREE.Vector3(Math.sin(angle) * 0.62, 0.0, Math.cos(angle) * 0.62);
    const dir = new THREE.Vector3().subVectors(anchor, foot);
    const len = dir.length();
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, len, 12), walnutMat);
    leg.position.addVectors(anchor, foot).multiplyScalar(0.5);
    leg.quaternion.setFromUnitVectors(upVec, dir.normalize());
    leg.castShadow = true;
    telescope.add(leg);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.04, 10), brassMat);
    tip.position.set(foot.x, 0.02, foot.z);
    telescope.add(tip);
    addContactShadow(telescope, foot.x, 0.004, foot.z, 0.22, 0.22, 0.55);
  }
  const spreader = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.025, 3), brassMat);
  spreader.position.y = 0.72;
  spreader.rotation.y = 0.25;
  telescope.add(spreader);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 16), brassMat);
  hub.position.y = 1.65;
  const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.36, 12), brassMat);
  yoke.position.y = 1.86;
  const tubeGroup = new THREE.Group();
  tubeGroup.position.set(0, 2.02, 0);
  tubeGroup.rotation.x = -0.46;
  const tubeMain = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 1.38, 24), graphiteMat);
  tubeMain.rotation.x = Math.PI / 2;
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
  // 7. Central Heavy Walnut Work Table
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
  [[-1.72, 0.43, -0.78], [1.42, 0.43, -0.78], [-1.72, 0.43, 0.38], [1.42, 0.43, 0.38]].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.86, 0.08), walnutMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    desk.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.09), brassMat);
    foot.position.set(x, 0.02, z);
    desk.add(foot);
    addContactShadow(desk, x, 0.004, z, 0.36, 0.36, 0.62);
  });
  scene.add(desk);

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
  scene.add(kb);
  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.026, 0.14), metalLightMat);
  mouse.position.set(0.24, 0.99, 0.12);
  scene.add(mouse);

  // =================================================================
  // Interactive Stations Registry (Preserves ALL routes, logos, EN/ID!)
  // =================================================================
  const stations = [];
  const beaconTargets = [];

  function registerStation(group, { route, title, preview, focusPos, focusTarget, lightPos, isBoard = false, beaconLabel = null, beaconSmall = false }) {
    const meshes = [];
    group.traverse((child) => {
      if (child.isMesh) {
        if (!child.userData.keepSharedMat) child.material = child.material.clone();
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
    new THREE.MeshStandardMaterial({ map: makeMonitorTexture(maxAniso), emissive: 0x3b2c1d, emissiveIntensity: 0.45, roughness: 0.3 })
  );
  monScreen.position.set(0, 0.56, 0.023);
  // Shader 3: Ultra-subtle vertical phosphor/scanline shimmer on Monitor screen
  const scanlineMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float lines = 0.5 + 0.5 * sin(vUv.y * 220.0);
        float sweep = smoothstep(0.0, 0.14, 0.14 - abs(fract(vUv.y - uTime * 0.08) - 0.5));
        float a = lines * 0.045 + sweep * 0.06;
        gl_FragColor = vec4(0.82, 0.72, 0.56, a);
      }
    `
  });
  const monScanOverlay = new THREE.Mesh(new THREE.PlaneGeometry(1.09, 0.61), scanlineMat);
  monScanOverlay.position.set(0, 0.56, 0.026);
  monitor.add(monBase, monStand, monFrame, monScreen, monScanOverlay);
  addContactShadow(scene, -0.26, 0.979, -0.44, 0.68, 0.46, 0.62);
  registerStation(monitor, {
    route: "#/work",
    title: { en: "Projects", id: "Proyek" },
    preview: { en: "4 Selected Engineering & IoT Works", id: "4 Proyek Pilihan Teknik & IoT" },
    focusPos: new THREE.Vector3(-0.26, 1.62, 1.55),
    focusTarget: new THREE.Vector3(-0.26, 1.52, -0.44),
    lightPos: new THREE.Vector3(-0.26, 1.85, 0.1),
    beaconLabel: { en: "Projects", id: "Proyek" }
  });

  // Station 2: Walnut-Framed Cork-Linen Pinboard (3 Sheets + Logos + EN/ID)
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
      const ratio = entry.canvas.width / Math.max(entry.canvas.height, 1);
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
    for (let x = 0; x <= c.width; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, c.height); ctx.stroke(); }
    for (let y = 0; y <= c.height; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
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
    const px = 1104; const py = 54; const ps = 108;
    ctx.fillStyle = "#171614";
    ctx.fillRect(px, py, ps, ps);
    if (portraitLoaded && portraitImg.naturalWidth > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(px, py, ps, ps); ctx.clip();
      ctx.filter = "grayscale(100%) contrast(1.06)";
      const ratio = portraitImg.naturalWidth / portraitImg.naturalHeight;
      let dw = ps; let dh = ps;
      if (ratio > 1) dw = ps * ratio; else dh = ps / ratio;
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
    ctx.strokeStyle = "rgba(23, 22, 20, 0.25)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(railX, 240); ctx.lineTo(railX, 588); ctx.stroke();
    ctx.fillStyle = "#C88A4B"; ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "LINIMASA" : "TIMELINE", 64, 214);
    const timeline = isId
      ? [["2021–24", "SMK LEONARDO", "Klaten"], ["2023", "PT Liftech Abdi Perkasa", "Magang Helper & Inventaris"], ["2024–Skrg", "UPI Purwakarta", "Mekatronika & AI · IPK 3.75"], ["2026", "HIMATRONIKA-AI & BEM", "Kadep PSDO · Staf PSDM"]]
      : [["2021–24", "SMK LEONARDO", "Vocational High School"], ["2023", "PT Liftech Abdi Perkasa", "Engineering & Inventory Intern"], ["2024–Now", "UPI Purwakarta", "Mechatronics & AI · GPA 3.75"], ["2026", "HIMATRONIKA-AI & BEM", "Head of HRD · PSDM Staff"]];
    timeline.forEach(([yr, title, sub], i) => {
      const y = 256 + i * 102;
      ctx.fillStyle = "#C88A4B"; ctx.beginPath(); ctx.arc(railX, y - 6, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#5C5852"; ctx.font = "500 15px 'IBM Plex Mono', monospace"; ctx.fillText(yr, railX + 26, y - 10);
      ctx.fillStyle = "#171614"; ctx.font = "700 22px 'DM Sans', sans-serif"; ctx.fillText(title, railX + 26, y + 18);
      if (i === 0) drawMonoLogo(ctx, "smk", railX + 290, y - 4, 24);
      if (i === 2) drawMonoLogo(ctx, "upi", railX + 290, y - 4, 24);
      ctx.fillStyle = "#5C5852"; ctx.font = "400 17px 'DM Sans', sans-serif"; ctx.fillText(sub, railX + 26, y + 42);
    });
    ctx.fillStyle = "rgba(23, 22, 20, 0.14)"; ctx.fillRect(500, 200, 1.5, 420);
    const rx = 538;
    ctx.fillStyle = "#C88A4B"; ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "RINGKASAN" : "SUMMARY", rx, 214);
    ctx.fillStyle = "#2A2825"; ctx.font = "400 22px 'DM Sans', sans-serif";
    ctx.fillText(isId ? "Mahasiswa Mekatronika & AI dengan pengalaman magang" : "Mechatronics & AI student with industrial internship", rx, 250);
    ctx.fillText(isId ? "wiring listrik, preventive maintenance, dan inventaris." : "experience in wiring, maintenance, and inventory ops.", rx, 280);
    ctx.fillStyle = "#C88A4B"; ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "KEAHLIAN TEKNIS" : "TECHNICAL SKILLS", rx, 344);
    const groups = [
      [isId ? "Otomasi & Kontrol" : "Automation & Control", "PLC · Wiring · Sensors & Actuators"],
      [isId ? "Perawatan & Ops" : "Maintenance & Ops", "PM · K3 Safety · Troubleshooting · Inventory"],
      ["Embedded & CAD", "Arduino · ESP32 · Fusion 360 · SolidWorks"]
    ];
    groups.forEach(([label, items], i) => {
      const gy = 382 + i * 58;
      ctx.fillStyle = "rgba(23, 22, 20, 0.12)"; ctx.fillRect(rx, gy - 24, 676, 1);
      ctx.fillStyle = "#171614"; ctx.font = "700 19px 'DM Sans', sans-serif"; ctx.fillText(label, rx, gy + 4);
      ctx.fillStyle = "#5C5852"; ctx.font = "400 18px 'DM Sans', sans-serif"; ctx.fillText(items, rx + 230, gy + 4);
    });
    ctx.fillStyle = "rgba(200, 138, 75, 0.18)"; ctx.fillRect(rx, 540, 676, 74);
    ctx.fillStyle = "#C88A4B"; ctx.fillRect(rx, 540, 5, 74);
    ctx.font = "600 15px 'IBM Plex Mono', monospace"; ctx.fillText(isId ? "FOKUS 2027" : "2027 FOCUS", rx + 20, 568);
    ctx.fillStyle = "#171614"; ctx.font = "600 20px 'DM Sans', sans-serif";
    ctx.fillText("Industrial Automation · Instrumentation · Embedded IoT · Control", rx + 20, 598);
    ctx.fillStyle = "rgba(23, 22, 20, 0.14)"; ctx.fillRect(64, 636, c.width - 128, 1.5);
    ctx.fillStyle = "#5C5852"; ctx.font = "500 16px 'IBM Plex Mono', monospace"; ctx.fillText("Klaten / Purwakarta", 64, 668);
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
    c.width = 768; c.height = 512;
    const ctx = c.getContext("2d");
    const isId = lang === "id";
    ctx.fillStyle = "#EAE3D6"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(23, 22, 20, 0.045)"; ctx.lineWidth = 1;
    for (let y = 0; y <= c.height; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
    ctx.strokeStyle = "rgba(23, 22, 20, 0.16)"; ctx.lineWidth = 2; ctx.strokeRect(20, 20, c.width - 40, c.height - 40);
    ctx.fillStyle = "#C88A4B"; ctx.font = "600 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "PENGALAMAN ORGANISASI" : "ORGANIZATIONAL EXPERIENCE", 38, 56);
    ctx.fillStyle = "#171614"; ctx.fillRect(38, 70, c.width - 76, 1.5);
    drawMonoLogo(ctx, "bem", 38, 86, 28);
    ctx.fillStyle = "#171614"; ctx.font = "700 20px 'DM Sans', sans-serif";
    ctx.fillText("BEM REMA Kampus UPI di Purwakarta", 76, 108);
    ctx.fillStyle = "#C88A4B"; ctx.font = "500 15px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "1 thn" : "1 yr", c.width - 105, 108);
    ctx.fillStyle = "#2E2B27"; ctx.font = "500 16px 'DM Sans', sans-serif";
    ctx.fillText("· Organizational Resource Development  (Feb 2026 – Present)", 46, 138);
    ctx.fillText("· Chief Executive  (Apr 2026 – May 2026)", 46, 166);
    ctx.fillStyle = "rgba(23, 22, 20, 0.12)"; ctx.fillRect(38, 190, c.width - 76, 1);
    drawMonoLogo(ctx, "hima", 38, 206, 28);
    ctx.fillStyle = "#171614"; ctx.font = "700 20px 'DM Sans', sans-serif";
    ctx.fillText("HIMATRONIKA-AI", 76, 228);
    ctx.fillStyle = "#C88A4B"; ctx.font = "500 15px 'IBM Plex Mono', monospace";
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
    ctx.fillStyle = "#2E2B27"; ctx.font = "500 16px 'DM Sans', sans-serif";
    himaRoles.forEach((r, i) => {
      const ry = 258 + i * 30;
      if (r.logo) { drawMonoLogo(ctx, r.logo, 46, ry - 14, 18); ctx.fillText(r.text, 72, ry); }
      else ctx.fillText(`· ${r.text}`, 46, ry);
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  function drawCertSheetCanvas(lang) {
    const c = document.createElement("canvas");
    c.width = 768; c.height = 384;
    const ctx = c.getContext("2d");
    const isId = lang === "id";
    ctx.fillStyle = "#E2D9C8"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(23, 22, 20, 0.16)"; ctx.lineWidth = 2; ctx.strokeRect(20, 20, c.width - 40, c.height - 40);
    ctx.fillStyle = "#C88A4B"; ctx.font = "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(isId ? "SERTIFIKASI" : "CERTIFICATIONS", 40, 62);
    ctx.fillStyle = "#171614"; ctx.fillRect(40, 78, c.width - 80, 1.5);
    ["Electrical Concepts", "Introduction To Sensors", "SQL and Relational Databases 101", "Overview of AI — Certificate of Completion"].forEach((title, i) => {
      const y = 132 + i * 56;
      ctx.fillStyle = "#C88A4B"; ctx.font = "700 22px monospace"; ctx.fillText("✓", 42, y);
      ctx.fillStyle = "#171614"; ctx.font = "600 24px 'DM Sans', sans-serif"; ctx.fillText(title, 82, y);
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  // Right bay walnut easel pinboard (zoom target stays strictly inside ROOM_RADIUS - 1.0)
  const board = new THREE.Group();
  board.position.set(2.85, 2.18, -0.78);
  board.rotation.y = -0.46;

  // Shared pinboard geometry constants so front, rear, and brackets stay strictly flush
  const BOARD_W = 2.56;
  const BOARD_H = 1.48;
  const FRAME_T = 0.07;
  const FRAME_D = 0.064;
  const CAP_LEN = 0.16;
  const CAP_THICK = 0.024;
  const CAP_D = FRAME_D + 0.006;

  // Solid walnut outer frame body + finished rear walnut backing panel
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W, BOARD_H, FRAME_D), walnutMat);
  boardFrame.position.z = 0;
  const rearPanel = new THREE.Mesh(
    new THREE.BoxGeometry(BOARD_W - FRAME_T * 2 + 0.02, BOARD_H - FRAME_T * 2 + 0.02, 0.014),
    walnutMat
  );
  rearPanel.position.z = -FRAME_D / 2 - 0.004;
  const rearCrossBrace = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W - FRAME_T * 2 - 0.08, 0.024, 0.008), brassMat);
  rearCrossBrace.position.set(0, 0.02, -FRAME_D / 2 - 0.014);

  const corkBack = new THREE.Mesh(
    new THREE.BoxGeometry(BOARD_W - FRAME_T * 2, BOARD_H - FRAME_T * 2, 0.024),
    new THREE.MeshStandardMaterial({ map: makeCorkLinenTexture(maxAniso), roughness: 0.96, metalness: 0.0 })
  );
  corkBack.position.z = FRAME_D / 2 + 0.008;

  // 4 tight L-shaped brass corner wraps hugging outer frame edges (zero rear poke-through)
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy]) => {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(CAP_LEN, CAP_THICK, CAP_D), brassMat);
    hBar.position.set(
      sx * (BOARD_W / 2 - CAP_LEN / 2 + 0.003),
      sy * (BOARD_H / 2 - CAP_THICK / 2 + 0.003),
      0
    );
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(CAP_THICK, CAP_LEN, CAP_D), brassMat);
    vBar.position.set(
      sx * (BOARD_W / 2 - CAP_THICK / 2 + 0.003),
      sy * (BOARD_H / 2 - CAP_LEN / 2 + 0.003),
      0
    );
    board.add(hBar, vBar);
  });
  board.add(boardFrame, rearPanel, rearCrossBrace, corkBack);

  const sheetEdgeMat = new THREE.MeshStandardMaterial({ color: 0xd0c9ba, roughness: 0.95 });
  const sheetFaceMat = new THREE.MeshStandardMaterial({ map: drawEditorialDossierCanvas(activeLang), roughness: 0.96 });
  const sheetGroup = new THREE.Group();
  sheetGroup.position.set(-0.56, 0, 0.07);
  sheetGroup.rotation.z = -0.015;
  const sheetMesh = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.66, 0.014), [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetFaceMat, sheetEdgeMat]);
  sheetMesh.userData.keepSharedMat = true;
  sheetMesh.userData.isDossierSheet = true;
  sheetGroup.add(sheetMesh);
  [-0.5, 0.5].forEach((px) => {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), brassMat);
    pin.position.set(px, 0.27, 0.022);
    sheetGroup.add(pin);
  });
  board.add(sheetGroup);

  const orgFaceMat = new THREE.MeshStandardMaterial({ map: drawOrgSheetCanvas(activeLang), roughness: 0.96 });
  const orgGroup = new THREE.Group();
  orgGroup.position.set(0.58, 0.27, 0.078);
  orgGroup.rotation.z = 0.02;
  const orgMesh = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.64, 0.014), [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, orgFaceMat, sheetEdgeMat]);
  orgMesh.userData.keepSharedMat = true;
  orgMesh.userData.sheetTarget = "bg-org";
  orgGroup.add(orgMesh);
  board.add(orgGroup);

  const certFaceMat = new THREE.MeshStandardMaterial({ map: drawCertSheetCanvas(activeLang), roughness: 0.96 });
  const certGroup = new THREE.Group();
  certGroup.position.set(0.58, -0.35, 0.084);
  certGroup.rotation.z = -0.024;
  const certMesh = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.48, 0.014), [sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, sheetEdgeMat, certFaceMat, sheetEdgeMat]);
  certMesh.userData.keepSharedMat = true;
  certMesh.userData.sheetTarget = "bg-certs";
  certGroup.add(certMesh);
  board.add(certGroup);

  [-0.95, 0.95].forEach((ex) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.25, 0.06), walnutMat);
    leg.position.set(ex, -1.1, -0.06);
    leg.rotation.x = 0.06;
    board.add(leg);
  });

  function refreshBoardTextures() {
    const oldMain = sheetFaceMat.map; sheetFaceMat.map = drawEditorialDossierCanvas(activeLang); sheetFaceMat.needsUpdate = true; if (oldMain) oldMain.dispose();
    const oldOrg = orgFaceMat.map; orgFaceMat.map = drawOrgSheetCanvas(activeLang); orgFaceMat.needsUpdate = true; if (oldOrg) oldOrg.dispose();
    const oldCert = certFaceMat.map; certFaceMat.map = drawCertSheetCanvas(activeLang); certFaceMat.needsUpdate = true; if (oldCert) oldCert.dispose();
  }

  Object.keys(LOGO_CONFIG).forEach((key) => {
    const im = new Image();
    im.onload = () => { loadedLogos[key] = { canvas: toGrayscaleCanvas(im) }; refreshBoardTextures(); };
    im.onerror = () => { loadedLogos[key] = { canvas: null }; };
    im.src = LOGO_CONFIG[key].src;
  });

  portraitImg.onload = () => { portraitLoaded = true; refreshBoardTextures(); };
  portraitImg.src = "assets/profile.jfif";

  const boardNormal = new THREE.Vector3(0, 0, 1).applyEuler(board.rotation);
  const boardZoomPos = board.position.clone().addScaledVector(boardNormal, 2.65);
  const boardZoomTarget = board.position.clone();

  registerStation(board, {
    route: "#/background",
    title: { en: "Background", id: "Profil" },
    preview: { en: "Bio, Education, Orgs & Certifications", id: "Biodata, Pendidikan, Organisasi & Sertifikat" },
    focusPos: boardZoomPos,
    focusTarget: boardZoomTarget,
    lightPos: board.position.clone().addScaledVector(boardNormal, 1.0),
    isBoard: true,
    beaconLabel: { en: "Background", id: "Profil" }
  });

  // Station 3: Metal Desk Contact Card -> #/contact
  const card = new THREE.Group();
  card.position.set(0.54, 0.975, 0.34);
  const cardPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.26), metalLightMat);
  cardPlate.position.y = 0.012;
  const cardStrip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.025), brassMat);
  cardStrip.position.set(0, 0.026, 0.04);
  card.add(cardPlate, cardStrip);
  addContactShadow(card, 0, 0.003, 0, 0.56, 0.36, 0.55);
  registerStation(card, {
    route: "#/contact",
    title: { en: "Contact", id: "Kontak" },
    preview: { en: "Email, LinkedIn & Collaboration", id: "Email, LinkedIn & Kolaborasi" },
    focusPos: new THREE.Vector3(0.62, 1.48, 1.25),
    focusTarget: new THREE.Vector3(0.54, 0.99, 0.34),
    lightPos: new THREE.Vector3(0.54, 1.32, 0.55),
    beaconLabel: { en: "Contact", id: "Kontak" }
  });

  // =================================================================
  // 4 Direct Clickable 3D Project Props (+ Left Project Workbench)
  // =================================================================
  const leftDesk = new THREE.Group();
  leftDesk.position.set(-3.05, 0, -0.35);
  leftDesk.rotation.y = 0.28;
  const ldTop = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.11, 1.12), walnutMat);
  ldTop.position.set(0, 0.92, 0);
  ldTop.castShadow = true;
  ldTop.receiveShadow = true;
  const ldApron = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.11, 0.92), graphiteMat);
  ldApron.position.set(0, 0.81, 0);
  leftDesk.add(ldTop, ldApron);
  [[-0.88, 0.43, -0.44], [0.88, 0.43, -0.44], [-0.88, 0.43, 0.44], [0.88, 0.43, 0.44]].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.86, 0.075), walnutMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    leftDesk.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.04, 0.085), brassMat);
    foot.position.set(x, 0.02, z);
    leftDesk.add(foot);
    addContactShadow(leftDesk, x, 0.004, z, 0.3, 0.3, 0.6);
  });
  scene.add(leftDesk);

  // Warm accent light over the left project workbench
  const leftDeskLight = new THREE.PointLight(0xffcf96, 2.4, 4.2, 2);
  leftDeskLight.position.set(-3.05, 2.25, -0.15);
  scene.add(leftDeskLight);

  const trackPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.016, 0.72),
    new THREE.MeshStandardMaterial({ map: makeTrackPadTexture(maxAniso), roughness: 0.92 })
  );
  trackPad.position.set(0.45, 0.983, 0.04);
  trackPad.rotation.y = -0.12;
  trackPad.receiveShadow = true;
  leftDesk.add(trackPad);

  const lfProp = new THREE.Group();
  lfProp.position.set(-2.62, 0.992, -0.43);
  lfProp.rotation.y = 0.16;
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
  const lfWheelGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.045, 18); lfWheelGeo.rotateZ(Math.PI / 2);
  const lfHubGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.05, 12); lfHubGeo.rotateZ(Math.PI / 2);
  [-0.25, 0.25].forEach((wx) => {
    const wh = new THREE.Mesh(lfWheelGeo, graphiteMat); wh.position.set(wx, 0.065, -0.04);
    const hb = new THREE.Mesh(lfHubGeo, brassMat); hb.position.set(wx, 0.065, -0.04);
    lfProp.add(wh, hb);
  });
  lfProp.add(lfPlate, lfPcb, lfArrayBar);
  addContactShadow(lfProp, 0, 0.003, 0, 0.72, 0.58, 0.65);
  registerStation(lfProp, {
    route: "#/work/line-follower",
    title: { en: "Line Follower Robot", id: "Line Follower Robot" },
    preview: { en: "Chassis & SolidCraft CAD", id: "Sasis & CAD SolidCraft" },
    focusPos: new THREE.Vector3(-2.1, 1.55, 1.1),
    focusTarget: new THREE.Vector3(-2.62, 1.05, -0.43),
    lightPos: new THREE.Vector3(-2.62, 1.55, -0.2),
    beaconLabel: { en: "Project Line Follower", id: "Project Line Follower" },
    beaconSmall: true
  });

  // IoT Pond Water Quality (left project workbench beside Line Follower)
  const pondProp = new THREE.Group();
  pondProp.position.set(-3.48, 0.975, -0.22);
  pondProp.rotation.y = 0.28;
  const tankOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.3, 0.3),
    new THREE.MeshPhysicalMaterial({ color: 0x6f96a0, transparent: true, opacity: 0.34, roughness: 0.12, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.12 })
  );
  tankOuter.position.set(-0.22, 0.15, 0);
  const waterBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.2, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x2f6a73, transparent: true, opacity: 0.68, roughness: 0.2 })
  );
  waterBlock.position.set(-0.22, 0.11, 0);
  // Shader 2: Animated subtle water surface ripple & cool aqua caustic hint
  const waterMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float w1 = sin(vUv.x * 24.0 + uTime * 2.2) * cos(vUv.y * 18.0 - uTime * 1.7);
        float w2 = sin((vUv.x + vUv.y) * 30.0 - uTime * 2.6);
        float shimmer = 0.5 + 0.5 * (w1 * 0.6 + w2 * 0.4);
        vec3 col = mix(vec3(0.18, 0.44, 0.48), vec3(0.55, 0.85, 0.92), shimmer * 0.6);
        gl_FragColor = vec4(col, 0.72);
      }
    `
  });
  const waterTop = new THREE.Mesh(new THREE.PlaneGeometry(0.435, 0.255), waterMat);
  waterTop.rotation.x = -Math.PI / 2;
  waterTop.position.set(-0.22, 0.212, 0);
  const probe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 10), brassMat);
  probe1.position.set(-0.12, 0.25, 0.04);
  const espBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), graphiteMat);
  espBox.position.set(0.28, 0.11, 0);
  const statusLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0x52c87e, emissive: 0x38b366, emissiveIntensity: 2.2, toneMapped: false })
  );
  statusLed.position.set(0.18, 0.16, 0.115);
  const dcMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 14), metalLightMat);
  dcMotor.rotation.z = Math.PI / 2;
  dcMotor.position.set(0.28, 0.275, 0);
  pondProp.add(tankOuter, waterBlock, waterTop, probe1, espBox, statusLed, dcMotor);
  addContactShadow(pondProp, 0, 0.004, 0, 1.08, 0.56, 0.62);
  registerStation(pondProp, {
    route: "#/work/iot-pond",
    title: { en: "IoT Pond Water Quality", id: "IoT Pond Water Quality" },
    preview: { en: "Best of the Best · Sensors & Control", id: "Best of the Best · Sensor & Kontrol" },
    focusPos: new THREE.Vector3(-2.65, 1.55, 1.05),
    focusTarget: new THREE.Vector3(-3.48, 1.12, -0.22),
    lightPos: new THREE.Vector3(-3.48, 1.65, 0.05),
    beaconLabel: { en: "Project IoT Pond", id: "Project IoT Pond" },
    beaconSmall: true
  });

  // HelpBand Miniature Wristwatch (desk left)
  const bandProp = new THREE.Group();
  bandProp.position.set(-1.32, 0.975, -0.02);
  bandProp.rotation.y = 0.55;
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.94, metalness: 0.04 });
  const strapGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.072, 32, 1, true);
  strapGeo.rotateX(Math.PI / 2); strapGeo.scale(1.18, 0.82, 1);
  const bStrapOuter = new THREE.Mesh(strapGeo, strapMat);
  bStrapOuter.position.set(0, 0.1, 0); bStrapOuter.material.side = THREE.DoubleSide;
  const bShell = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.068, 0.11), new THREE.MeshStandardMaterial({ color: 0x3b5873, roughness: 0.68, metalness: 0.08 }));
  bShell.position.set(0, 0.212, 0);
  const bWhiteBase = new THREE.Mesh(new THREE.BoxGeometry(0.162, 0.018, 0.106), new THREE.MeshStandardMaterial({ color: 0xe6e2da, roughness: 0.78 }));
  bWhiteBase.position.set(0, 0.172, 0);
  const bLed = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffc88a, emissive: 0xc88a4b, emissiveIntensity: 2.0, toneMapped: false }));
  bLed.position.set(-0.05, 0.247, 0.025);
  bandProp.add(bStrapOuter, bShell, bWhiteBase, bLed);
  addContactShadow(bandProp, 0, 0.004, 0, 0.36, 0.28, 0.56);
  registerStation(bandProp, {
    route: "#/work/helpband",
    title: { en: "HelpBand", id: "HelpBand" },
    preview: { en: "0.9297 F1-Score · TinyML SOS", id: "0.9297 F1-Score · TinyML SOS" },
    focusPos: new THREE.Vector3(-1.05, 1.48, 0.85),
    focusTarget: new THREE.Vector3(-1.32, 1.12, -0.02),
    lightPos: new THREE.Vector3(-1.32, 1.45, 0.25),
    beaconLabel: { en: "Project HelpBand", id: "Project HelpBand" },
    beaconSmall: true
  });

  // Standalone Matte-Black Architect Swing-Arm Desk Lamp (decorative, NOT part of Jejak Baca)
  const archLamp = new THREE.Group();
  archLamp.position.set(1.22, 0.975, -0.22);
  const lampBlackMat = new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.52, metalness: 0.45 });
  const lampKnobMat = new THREE.MeshStandardMaterial({ color: 0xc86b3c, roughness: 0.36, metalness: 0.72 });
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.165, 0.045, 28), lampBlackMat);
  lBase.position.y = 0.0225;
  lBase.castShadow = true;
  const lPivot = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.075, 16), lampBlackMat);
  lPivot.position.y = 0.075;
  const lampUp = new THREE.Vector3(0, 1, 0);
  const pBase = new THREE.Vector3(0, 0.1, 0);
  const pElbow = new THREE.Vector3(0.22, 0.56, -0.02);
  const pHead = new THREE.Vector3(-0.18, 0.94, 0.03);
  const makeTwinStrut = (a, b, r, sep) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const g = new THREE.Group();
    [-sep, sep].forEach((oz) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), lampBlackMat);
      m.position.set(0, 0, oz);
      g.add(m);
    });
    g.position.addVectors(a, b).multiplyScalar(0.5);
    g.quaternion.setFromUnitVectors(lampUp, dir.normalize());
    return g;
  };
  const lArm1 = makeTwinStrut(pBase, pElbow, 0.011, 0.02);
  const lArm2 = makeTwinStrut(pElbow, pHead, 0.01, 0.018);
  const knobGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.068, 12);
  knobGeo.rotateX(Math.PI / 2);
  const lJointB = new THREE.Mesh(knobGeo, lampKnobMat); lJointB.position.copy(pBase);
  const lJointE = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.056), lampBlackMat); lJointE.position.copy(pElbow);
  const lKnobE = new THREE.Mesh(knobGeo, lampKnobMat); lKnobE.position.copy(pElbow);
  const lJointH = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.056, 0.052), lampBlackMat); lJointH.position.copy(pHead);
  const lKnobH = new THREE.Mesh(knobGeo, lampKnobMat); lKnobH.position.copy(pHead);
  const lNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.066, 0.13, 20), lampBlackMat);
  lNeck.position.set(-0.22, 0.99, 0.03);
  lNeck.rotation.z = 0.56;
  const lShade = new THREE.Mesh(new THREE.ConeGeometry(0.165, 0.19, 24, 1, true), lampBlackMat);
  lShade.position.set(-0.28, 0.89, 0.03);
  lShade.rotation.z = 0.56;
  lShade.material = lShade.material.clone();
  lShade.material.side = THREE.DoubleSide;
  const lShadeInner = new THREE.Mesh(
    new THREE.ConeGeometry(0.155, 0.18, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xfff3db, emissive: 0xffd08c, emissiveIntensity: 1.4, side: THREE.BackSide, toneMapped: false })
  );
  lShadeInner.position.set(-0.28, 0.885, 0.03);
  lShadeInner.rotation.z = 0.56;
  const lBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.044, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0xfff6e0, emissive: 0xffbe66, emissiveIntensity: 2.6, toneMapped: false })
  );
  lBulb.position.set(-0.29, 0.86, 0.03);
  archLamp.add(lBase, lPivot, lArm1, lArm2, lJointB, lJointE, lKnobE, lJointH, lKnobH, lNeck, lShade, lShadeInner, lBulb);
  addContactShadow(archLamp, 0, 0.004, 0, 0.44, 0.44, 0.62);
  scene.add(archLamp);

  // Jejak Baca (clickable open hardcover book + ESP32-CAM mini module only)
  const jejakProp = new THREE.Group();
  jejakProp.position.set(0.76, 0.975, -0.08);
  const bookCover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.018, 0.32), graphiteMat); bookCover.position.set(0, 0.009, 0);
  const pageLeft = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.022, 0.29), new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94 }));
  pageLeft.position.set(-0.11, 0.024, 0); pageLeft.rotation.z = 0.04;
  const pageRight = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.022, 0.29), new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94 }));
  pageRight.position.set(0.11, 0.024, 0); pageRight.rotation.z = -0.04;
  const camArm = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.16, 0.022), brassMat); camArm.position.set(0, 0.09, -0.15); camArm.rotation.x = 0.28;
  const camHead = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.048, 0.045), graphiteMat); camHead.position.set(0, 0.16, -0.12); camHead.rotation.x = 0.55;
  jejakProp.add(bookCover, pageLeft, pageRight, camArm, camHead);
  addContactShadow(jejakProp, 0, 0.004, 0, 0.62, 0.44, 0.58);
  registerStation(jejakProp, {
    route: "#/work/jejak-baca",
    title: { en: "Jejak Baca", id: "Jejak Baca" },
    preview: { en: "92.8% SUS · Smart Reading Lamp", id: "92.8% SUS · Lampu Baca Pintar" },
    focusPos: new THREE.Vector3(0.95, 1.88, 1.25),
    focusTarget: new THREE.Vector3(0.85, 1.24, -0.08),
    lightPos: new THREE.Vector3(0.85, 1.55, 0.15),
    beaconLabel: { en: "Project Jejak Baca", id: "Project Jejak Baca" },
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
  let returnMode = "room"; // "room" | "pinboard"
  const savedBoardPos = new THREE.Vector3();
  const savedBoardTarget = new THREE.Vector3();

  function unlockControlsSoon(delayMs) {
    clearTimeout(unlockTimer);
    unlockTimer = setTimeout(() => {
      if (!overlayOpen && !boardMode && !introMode) {
        controls.enabled = true;
        controls.enableRotate = true;
        controls.enableZoom = true;
        controls.maxDistance = MAX_CAM_DIST;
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
    if (!station || window.innerWidth < 720) { tooltip.hidden = true; return; }
    tooltip.hidden = false;
    if (boardMode && station.isBoard) {
      const labelMap = {
        "bg-org": activeLang === "id" ? "Buka pengalaman organisasi" : "Open organizations",
        "bg-certs": activeLang === "id" ? "Buka sertifikasi" : "Open certifications"
      };
      tooltip.innerHTML = `<div class="tt-title">${labelMap[sheetTarget] || (activeLang === "id" ? "Buka biodata lengkap" : "Open full bio")}</div>`;
    } else {
      tooltip.innerHTML = `<div class="tt-title">${station.title[activeLang] || station.title.en}</div><div class="tt-preview">${station.preview[activeLang] || station.preview.en}</div>`;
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
        if (obj.userData.isDossierSheet && typeof window.openBackgroundDossier === "function") window.openBackgroundDossier(null);
        else if (obj.userData.sheetTarget && typeof window.openBackgroundDossier === "function") window.openBackgroundDossier(obj.userData.sheetTarget);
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
    el.innerHTML = `<span class="beacon-ring"></span>${t.label ? `<span class="beacon-tag">${t.label[activeLang] || t.label.en}</span>` : ""}`;
    if (guideBeaconsEl) guideBeaconsEl.appendChild(el);
    return { ...t, el };
  });
  const tmpWorld = new THREE.Vector3();
  const tmpProj = new THREE.Vector3();

  function updateBeacons() {
    if (!guideBeaconsEl) return;
    if (introMode) {
      guideBeaconsEl.style.opacity = "0";
      return;
    }
    guideBeaconsEl.style.opacity = "";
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
    BASE_FOV = w < 720 ? 56 : w < 1100 ? 48 : 44;
    camera.fov = BASE_FOV;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (composer) composer.setSize(w, h);
    if (bloomPass) bloomPass.resolution.set(w, h);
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
    updateBeacons();

    if (walkIn) {
      const elapsed = now - walkIn.startTime;
      // 0.00s–1.50s: calm door open (~90°); 3.60s–5.20s: soft door close behind camera
      if (elapsed <= ENTER_TIMELINE.doorOpenEnd) {
        const k = easeInOutCubic(Math.min(Math.max((elapsed - ENTER_TIMELINE.doorOpenStart) / (ENTER_TIMELINE.doorOpenEnd - ENTER_TIMELINE.doorOpenStart), 0), 1));
        leftDoorPivot.rotation.y = -k * 1.56;
        rightDoorPivot.rotation.y = k * 1.56;
      } else if (elapsed >= ENTER_TIMELINE.doorCloseStart && elapsed < ENTER_TIMELINE.doorCloseEnd) {
        const k = easeInOutCubic((elapsed - ENTER_TIMELINE.doorCloseStart) / (ENTER_TIMELINE.doorCloseEnd - ENTER_TIMELINE.doorCloseStart));
        leftDoorPivot.rotation.y = -(1 - k) * 1.56;
        rightDoorPivot.rotation.y = (1 - k) * 1.56;
      } else if (elapsed >= ENTER_TIMELINE.doorCloseEnd) {
        leftDoorPivot.rotation.y = 0;
        rightDoorPivot.rotation.y = 0;
      }

      // 1.20s–4.30s: unhurried walk-in dolly through open arch into resting 3/4 view
      const dT = Math.max(0, Math.min((elapsed - ENTER_TIMELINE.dollyStart) / (ENTER_TIMELINE.dollyEnd - ENTER_TIMELINE.dollyStart), 1));
      const ease = easeInOutCubic(dT);
      camera.position.lerpVectors(walkIn.fromPos, DEFAULT_CAM_POS, ease);
      if (dT > 0 && dT < 1) {
        camera.position.y += Math.sin(dT * Math.PI * 2.5) * 0.016;
      }
      controls.target.lerpVectors(walkIn.fromTarget, DEFAULT_TARGET, ease);
      camera.lookAt(controls.target);

      if (elapsed >= ENTER_TIMELINE.settleEnd && !walkIn.settled) {
        walkIn.settled = true;
        controls.enabled = true;
        controls.maxDistance = MAX_CAM_DIST;
        controls.update();
        window.dispatchEvent(new CustomEvent("workshop3d-walkin-settled"));
      }
      if (elapsed >= ENTER_TIMELINE.doorCloseEnd) {
        walkIn = null;
        leftDoorPivot.rotation.y = 0;
        rightDoorPivot.rotation.y = 0;
      }
    } else if (flyingTo) {
      const t = Math.min((now - flyingTo.startTime) / flyingTo.duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(flyingTo.fromPos, flyingTo.toPos, ease);
      controls.target.lerpVectors(flyingTo.fromTarget, flyingTo.toTarget, ease);
      controls.update();
      if (t >= 1) flyingTo = null;
    } else if (introMode) {
      // Scene 1: wait further back inside vestibule aimed toward arched window & telescope
      controls.enabled = false;
      controls.maxDistance = 99;
      camera.position.set(0, 1.55, ROOM_RADIUS + 2.75);
      controls.target.set(0, 2.15, -3.5);
      camera.lookAt(controls.target);
    } else {
      controls.update();
    }

    // Dynamic wide-angle FOV in free room mode only (smooth, capped <= 64°)
    let targetFov = BASE_FOV;
    if (!boardMode && !overlayOpen && !introMode) {
      const dist = camera.position.distanceTo(controls.target);
      const startZoomFov = controls.maxDistance * 0.7;
      if (dist > startZoomFov) {
        const k = Math.min((dist - startZoomFov) / (controls.maxDistance - startZoomFov), 1);
        targetFov = THREE.MathUtils.lerp(BASE_FOV, MAX_ZOOM_OUT_FOV, k);
      }
    }
    if (Math.abs(targetFov - camera.fov) > 0.02) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, delta * 5);
      camera.updateProjectionMatrix();
    }

    lampSpot.intensity = 26 + Math.sin(now * 0.0012) * 1.2;
    boardReadLight.intensity = THREE.MathUtils.lerp(boardReadLight.intensity, boardMode ? 3.2 : 0.95, delta * 5);
    const dimTarget = hoveredStation && !boardMode ? 0.8 : 1.0;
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

    // Update 3 lightweight GLSL shader uniforms (zero per-frame allocations)
    const uSec = now * 0.001;
    starMat.uniforms.uTime.value = uSec;
    waterMat.uniforms.uTime.value = uSec;
    scanlineMat.uniforms.uTime.value = uSec;

    if (composer) composer.render();
    else renderer.render(scene, camera);
  }

  function resume() {
    if (running) return;
    running = true;
    onResize();
    lastTime = performance.now();
    rafId = requestAnimationFrame(animate);
  }
  function pause() { running = false; cancelAnimationFrame(rafId); }
  function resetCamera() {
    flyingTo = null;
    camera.position.copy(DEFAULT_CAM_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
  }
  let walkIn = null;
  function skipWalkIn() {
    walkIn = null;
    leftDoorPivot.rotation.y = 0;
    rightDoorPivot.rotation.y = 0;
    camera.position.copy(DEFAULT_CAM_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.enabled = true;
    controls.maxDistance = MAX_CAM_DIST;
    controls.update();
    window.dispatchEvent(new CustomEvent("workshop3d-walkin-settled"));
  }
  function playIntroDolly() {
    introMode = false;
    overlayOpen = false;
    boardMode = false;
    controls.enabled = false;
    controls.maxDistance = 99;
    walkIn = {
      startTime: performance.now(),
      settled: false,
      fromPos: new THREE.Vector3(0, 1.55, ROOM_RADIUS + 2.75),
      fromTarget: new THREE.Vector3(0, 2.15, -3.5)
    };
    unlockControlsSoon(ENTER_TIMELINE.settleEnd + 400);
  }
  function focusBoard(active) {
    const next = Boolean(active);
    if (next === boardMode) return;
    boardMode = next;
    controls.enabled = !boardMode && !overlayOpen && !introMode;
    hoveredStation = null;
    renderTooltip(null, 0, 0);
    if (boardMode) {
      const dist = window.innerWidth < 720 ? 3.8 : 2.65;
      flyingTo = {
        startTime: performance.now(),
        duration: 820,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: board.position.clone().addScaledVector(boardNormal, dist),
        toTarget: boardZoomTarget.clone()
      };
    } else {
      returnMode = "room";
      flyingTo = {
        startTime: performance.now(),
        duration: 780,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: DEFAULT_CAM_POS.clone(),
        toTarget: DEFAULT_TARGET.clone()
      };
      unlockControlsSoon(930);
    }
  }
  function setOverlayOpen(isOpen, panelKey) {
    overlayOpen = Boolean(isOpen);
    hoveredStation = null;
    renderTooltip(null, 0, 0);

    if (overlayOpen) {
      controls.enabled = false;
      if (boardMode || panelKey === "background") {
        // Bio modal opened from zoomed Pinboard: do NOT jump back to desk/monitor!
        returnMode = boardMode ? "pinboard" : "room";
        if (boardMode) {
          savedBoardPos.copy(camera.position);
          savedBoardTarget.copy(controls.target);
        }
        return;
      }

      returnMode = "room";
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
          toPos: DEFAULT_CAM_POS.clone().lerp(st.focusPos, 0.36),
          toTarget: DEFAULT_TARGET.clone().lerp(st.focusTarget, 0.36)
        };
      }
      return;
    }

    // Closing overlay
    if (returnMode === "pinboard" && boardMode) {
      // Return strictly to perpendicular zoomed-in Pinboard view; keep Back to Room active
      const dist = window.innerWidth < 720 ? 3.8 : 2.65;
      const pinPos = board.position.clone().addScaledVector(boardNormal, dist);
      flyingTo = {
        startTime: performance.now(),
        duration: 420,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: pinPos,
        toTarget: boardZoomTarget.clone()
      };
      controls.enabled = false;
      return;
    }

    // returnMode === "room" (or closed back to #/home)
    returnMode = "room";
    controls.enabled = true;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.maxDistance = MAX_CAM_DIST;
    controls.update();

    flyingTo = {
      startTime: performance.now(),
      duration: 620,
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: DEFAULT_CAM_POS.clone(),
      toTarget: DEFAULT_TARGET.clone()
    };
    unlockControlsSoon(770);
  }
  function setIntroMode(active) {
    introMode = Boolean(active);
    controls.enabled = !introMode && !overlayOpen && !boardMode;
  }
  function setGuideVisible(val) {
    guideVisible = Boolean(val);
    updateBeacons();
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
    pause, resume, resetCamera, playIntroDolly, skipWalkIn, setIntroMode, focusBoard, setOverlayOpen, setGuideVisible, setLanguage
  };
  resume();
}

try {
  initWorkshop();
} catch (err) {
  console.error("Workshop3D init failed:", err);
  showFallback();
}
