/* =====================================================================
   Bayu Aji Wahyu Utomo — Interactive 3D Dark Workshop (Home View)
   Three.js via ES Modules CDN (zero build, GitHub Pages compatible)
   ===================================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
// To replace any procedural prop with a custom .glb model later:
// import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
// const gltfLoader = new GLTFLoader();

const DEFAULT_CAM_POS = new THREE.Vector3(4.8, 3.05, 5.2);
const DEFAULT_TARGET = new THREE.Vector3(0.0, 1.15, -0.35);

const COLORS = {
  bg: 0x0f0f0e,
  wall: 0x1a1917,
  floor: 0x141412,
  walnut: 0x2a211a,
  metal: 0x222220,
  metalLight: 0x3b3935,
  paper: 0xece8e1,
  amber: 0xc88a4b,
  amberGlow: 0xdba063,
  screen: 0x1d1c18,
  coolRim: 0x8ea0b2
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
  let hoveredProp = null;
  let flyingTo = null;

  // Scene & atmospheric fog fading seamlessly into #0F0F0E
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.bg);
  scene.fog = new THREE.FogExp2(COLORS.bg, 0.088);

  const camera = new THREE.PerspectiveCamera(
    36,
    stage.clientWidth / Math.max(stage.clientHeight, 1),
    0.1,
    40
  );
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobile,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Constrained OrbitControls (no clipping behind walls or under floor)
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.2;
  controls.maxDistance = 8.4;
  controls.minPolarAngle = 0.42;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.minAzimuthAngle = -0.22;
  controls.maxAzimuthAngle = Math.PI * 0.44;
  controls.target.copy(DEFAULT_TARGET);
  controls.update();

  // Lighting: warm tungsten desk lamp + subtle cool rim + gentle hemisphere fill
  const hemi = new THREE.HemisphereLight(0x9ca4ac, 0x161412, 0.55);
  scene.add(hemi);

  const rimLight = new THREE.DirectionalLight(COLORS.coolRim, 0.85);
  rimLight.position.set(-4.5, 5.2, 3.8);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xece8e1, 0.35);
  fillLight.position.set(4.5, 3.5, 4.5);
  scene.add(fillLight);

  const lampSpot = new THREE.SpotLight(0xffb772, 16, 12, Math.PI / 4.2, 0.72, 1.35);
  lampSpot.position.set(1.18, 2.08, -0.58);
  lampSpot.target.position.set(0.15, 0.96, -0.32);
  lampSpot.castShadow = !isMobile;
  lampSpot.shadow.mapSize.set(1024, 1024);
  lampSpot.shadow.bias = -0.0004;
  scene.add(lampSpot);
  scene.add(lampSpot.target);

  const lampBulbGlow = new THREE.PointLight(0xffae5c, 2.1, 3.4, 2);
  lampBulbGlow.position.set(1.12, 1.98, -0.58);
  scene.add(lampBulbGlow);

  // Shared PBR Materials
  const wallMat = new THREE.MeshStandardMaterial({ color: COLORS.wall, roughness: 0.94, metalness: 0.02 });
  const floorMat = new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.92, metalness: 0.04 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: COLORS.walnut, roughness: 0.68, metalness: 0.08 });
  const metalMat = new THREE.MeshStandardMaterial({ color: COLORS.metal, roughness: 0.42, metalness: 0.78 });
  const metalLightMat = new THREE.MeshStandardMaterial({ color: COLORS.metalLight, roughness: 0.35, metalness: 0.8 });
  const amberMat = new THREE.MeshStandardMaterial({
    color: COLORS.amber,
    roughness: 0.35,
    metalness: 0.6,
    emissive: COLORS.amber,
    emissiveIntensity: 0.15
  });

  // =================================================================
  // Architectural Corner Room (Floor + Back Wall + Left Wall)
  // =================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(10, 5.2, 0.16), wallMat);
  backWall.position.set(2.2, 2.6, -1.65);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.2, 10), wallMat);
  leftWall.position.set(-2.45, 2.6, 2.2);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  // Subtle architectural baseboard trim
  const baseboardBack = new THREE.Mesh(new THREE.BoxGeometry(10, 0.14, 0.04), metalMat);
  baseboardBack.position.set(2.2, 0.07, -1.55);
  scene.add(baseboardBack);

  const baseboardLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 10), metalMat);
  baseboardLeft.position.set(-2.35, 0.07, 2.2);
  scene.add(baseboardLeft);

  // Workbench (dark walnut top + anodized steel legs)
  const desk = new THREE.Group();
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 1.45), walnutMat);
  deskTop.position.set(0.05, 0.92, -0.58);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  desk.add(deskTop);

  const legPositions = [
    [-1.5, 0.45, -1.16],
    [1.6, 0.45, -1.16],
    [-1.5, 0.45, 0.0],
    [1.6, 0.45, 0.0]
  ];
  legPositions.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.9, 0.07), metalMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    desk.add(leg);
  });
  scene.add(desk);

  // Wall shelf on back wall
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.42), walnutMat);
  shelf.position.set(-0.95, 2.15, -1.36);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  scene.add(shelf);

  // =================================================================
  // Interactive Props Registry
  // =================================================================
  const interactiveProps = [];

  function registerProp(group, { route, label, focusPos, focusTarget }) {
    const meshes = [];
    group.traverse((child) => {
      if (child.isMesh) {
        // Clone material per prop so hover emissive highlight is isolated
        child.material = child.material.clone();
        child.castShadow = true;
        child.receiveShadow = true;
        child.userData.propEntry = propEntryPlaceholder;
        meshes.push(child);
      }
    });
    const entry = {
      group,
      meshes,
      baseY: group.position.y,
      route,
      label,
      focusPos: focusPos.clone(),
      focusTarget: focusTarget.clone(),
      baseEmissive: meshes.map((m) => (m.material.emissiveIntensity || 0)),
      hoverAmount: 0
    };
    meshes.forEach((m) => {
      m.userData.propEntry = entry;
    });
    interactiveProps.push(entry);
    scene.add(group);
    return entry;
  }

  const propEntryPlaceholder = null;

  // 1. Workbench Monitor / Console -> #/work
  // (Swap with custom .glb via gltfLoader.load("assets/models/monitor.glb", ...))
  const monitor = new THREE.Group();
  monitor.position.set(-0.18, 0.97, -0.78);
  const monBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.28), metalMat);
  monBase.position.y = 0.015;
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.06), metalMat);
  monStand.position.set(0, 0.18, -0.05);
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.66, 0.05), metalMat);
  monFrame.position.set(0, 0.56, 0);
  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 0.56),
    new THREE.MeshStandardMaterial({
      color: COLORS.screen,
      emissive: 0x3b2c1d,
      emissiveIntensity: 0.45,
      roughness: 0.25
    })
  );
  monScreen.position.set(0, 0.56, 0.028);
  const monAccentBar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.018, 0.01), amberMat);
  monAccentBar.position.set(-0.18, 0.68, 0.031);
  monitor.add(monBase, monStand, monFrame, monScreen, monAccentBar);
  registerProp(monitor, {
    route: "#/work",
    label: { en: "Work — Selected Projects", id: "Karya — Proyek Pilihan" },
    focusPos: new THREE.Vector3(-0.15, 1.72, 1.35),
    focusTarget: new THREE.Vector3(-0.18, 1.5, -0.78)
  });

  // 2. Line Follower Chassis (on shelf) -> #/work/line-follower
  // (Swap with custom .glb via gltfLoader.load("assets/models/line-follower.glb", ...))
  const lf = new THREE.Group();
  lf.position.set(-1.38, 2.21, -1.33);
  const lfBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.28), metalLightMat);
  lfBody.position.y = 0.05;
  const lfBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.06), amberMat);
  lfBar.position.set(0, 0.03, 0.16);
  const wheelGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 18);
  wheelGeo.rotateZ(Math.PI / 2);
  const wLeft = new THREE.Mesh(wheelGeo, metalMat);
  wLeft.position.set(-0.24, 0.055, -0.05);
  const wRight = new THREE.Mesh(wheelGeo, metalMat);
  wRight.position.set(0.24, 0.055, -0.05);
  lf.add(lfBody, lfBar, wLeft, wRight);
  registerProp(lf, {
    route: "#/work/line-follower",
    label: { en: "Line Follower Robot", id: "Line Follower Robot" },
    focusPos: new THREE.Vector3(-1.25, 2.48, 0.05),
    focusTarget: new THREE.Vector3(-1.38, 2.26, -1.33)
  });

  // 3. Pond Sensor Box (on shelf) -> #/work/iot-pond
  // (Swap with custom .glb via gltfLoader.load("assets/models/pond-sensor.glb", ...))
  const pond = new THREE.Group();
  pond.position.set(-0.52, 2.21, -1.33);
  const pondBox = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.24), metalLightMat);
  pondBox.position.y = 0.11;
  const pondCap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.035, 0.26), metalMat);
  pondCap.position.y = 0.23;
  const pondProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 12), amberMat);
  pondProbe.position.set(0.11, 0.29, 0.04);
  const pondLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.01), amberMat);
  pondLed.position.set(-0.08, 0.14, 0.123);
  pond.add(pondBox, pondCap, pondProbe, pondLed);
  registerProp(pond, {
    route: "#/work/iot-pond",
    label: { en: "IoT Pond Water Quality", id: "IoT Pond Water Quality" },
    focusPos: new THREE.Vector3(-0.32, 2.48, 0.08),
    focusTarget: new THREE.Vector3(-0.52, 2.34, -1.33)
  });

  // 4. HelpBand Wristband Stand (on desk) -> #/work/helpband
  // (Swap with custom .glb via gltfLoader.load("assets/models/helpband.glb", ...))
  const band = new THREE.Group();
  band.position.set(-1.08, 0.97, -0.35);
  const bandBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.035, 24), metalMat);
  bandBase.position.y = 0.018;
  const bandPost = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 16), metalLightMat);
  bandPost.position.y = 0.14;
  const bandLoop = new THREE.Mesh(
    new THREE.TorusGeometry(0.105, 0.024, 14, 32),
    metalMat
  );
  bandLoop.position.set(0, 0.3, 0);
  bandLoop.rotation.y = 0.4;
  const bandModule = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.075, 0.045), amberMat);
  bandModule.position.set(0.035, 0.31, 0.095);
  bandModule.rotation.y = 0.4;
  band.add(bandBase, bandPost, bandLoop, bandModule);
  registerProp(band, {
    route: "#/work/helpband",
    label: { en: "HelpBand — SOS Wristband", id: "HelpBand — Gelang SOS" },
    focusPos: new THREE.Vector3(-0.85, 1.48, 0.72),
    focusTarget: new THREE.Vector3(-1.08, 1.24, -0.35)
  });

  // 5. Articulated Reading Lamp (casting real warm light!) -> #/work/jejak-baca
  // (Swap with custom .glb via gltfLoader.load("assets/models/lamp.glb", ...))
  const lamp = new THREE.Group();
  lamp.position.set(1.22, 0.97, -0.62);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 24), metalMat);
  lampBase.position.y = 0.025;
  const lampArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.72, 12), metalLightMat);
  lampArm1.position.set(0.06, 0.38, -0.04);
  lampArm1.rotation.z = -0.22;
  const lampArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.54, 12), metalLightMat);
  lampArm2.position.set(-0.08, 0.86, 0.02);
  lampArm2.rotation.z = 0.78;
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.24, 24, 1, true), metalMat);
  lampShade.position.set(-0.24, 1.02, 0.05);
  lampShade.rotation.z = 0.45;
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xffd7a1,
      emissive: 0xffaa52,
      emissiveIntensity: 2.2,
      roughness: 0.2
    })
  );
  lampBulb.position.set(-0.22, 0.97, 0.05);
  lamp.add(lampBase, lampArm1, lampArm2, lampShade, lampBulb);
  registerProp(lamp, {
    route: "#/work/jejak-baca",
    label: { en: "Jejak Baca — Smart Lamp", id: "Jejak Baca — Lampu Pintar" },
    focusPos: new THREE.Vector3(1.15, 1.98, 1.15),
    focusTarget: new THREE.Vector3(1.06, 1.62, -0.58)
  });

  // 6. Wall Spec Board / Framed Dossier (on back wall) -> #/background
  // (Swap with custom .glb via gltfLoader.load("assets/models/dossier.glb", ...))
  const board = new THREE.Group();
  board.position.set(1.05, 2.35, -1.52);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.42, 0.06), metalMat);
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 1.22),
    new THREE.MeshStandardMaterial({ color: 0xd8d3c9, roughness: 0.85, metalness: 0.05 })
  );
  sheet.position.z = 0.032;
  const headerBar = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.01), amberMat);
  headerBar.position.set(-0.14, 0.42, 0.038);
  const line1 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.02, 0.01), metalMat);
  line1.position.set(0, 0.2, 0.038);
  const line2 = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.02, 0.01), metalMat);
  line2.position.set(-0.04, 0.08, 0.038);
  const line3 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.01), metalMat);
  line3.position.set(0, -0.04, 0.038);
  board.add(frame, sheet, headerBar, line1, line2, line3);
  registerProp(board, {
    route: "#/background",
    label: { en: "Background — Profile", id: "Profil — Pengalaman" },
    focusPos: new THREE.Vector3(1.15, 2.35, 1.25),
    focusTarget: new THREE.Vector3(1.05, 2.35, -1.52)
  });

  // 7. Metal Desk Card / Contact Terminal (front edge of desk) -> #/contact
  // (Swap with custom .glb via gltfLoader.load("assets/models/contact-card.glb", ...))
  const card = new THREE.Group();
  card.position.set(0.45, 0.97, -0.04);
  const cardPlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.24), metalLightMat);
  cardPlate.position.y = 0.012;
  const cardStrip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.01, 0.025), amberMat);
  cardStrip.position.set(0, 0.028, 0.04);
  card.add(cardPlate, cardStrip);
  registerProp(card, {
    route: "#/contact",
    label: { en: "Contact — Reach Out", id: "Kontak — Hubungi Saya" },
    focusPos: new THREE.Vector3(0.55, 1.48, 0.92),
    focusTarget: new THREE.Vector3(0.45, 0.99, -0.04)
  });

  // =================================================================
  // Raycasting, Hover Tooltip & Click Camera Fly-To
  // =================================================================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-2, -2);
  const allInteractiveMeshes = interactiveProps.flatMap((p) => p.meshes);
  let pointerDownPos = { x: 0, y: 0 };

  function updatePointer(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function onPointerMove(e) {
    if (!running || flyingTo) return;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allInteractiveMeshes, false);
    const next = hits.length > 0 ? hits[0].object.userData.propEntry : null;

    if (next !== hoveredProp) {
      hoveredProp = next;
      canvas.style.cursor = hoveredProp ? "pointer" : "grab";
    }

    if (tooltip) {
      if (hoveredProp) {
        tooltip.hidden = false;
        tooltip.textContent = hoveredProp.label[activeLang] || hoveredProp.label.en;
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
      } else {
        tooltip.hidden = true;
      }
    }
  }

  function onPointerDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    if (!hoveredProp) canvas.style.cursor = "grabbing";
  }

  function onPointerUp(e) {
    if (!running || flyingTo) return;
    canvas.style.cursor = hoveredProp ? "pointer" : "grab";
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    // Ignore drag gestures
    if (Math.hypot(dx, dy) > 8) return;

    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(allInteractiveMeshes, false);
    if (hits.length === 0) return;

    const entry = hits[0].object.userData.propEntry;
    if (!entry) return;

    if (tooltip) tooltip.hidden = true;
    flyingTo = {
      startTime: performance.now(),
      duration: 480,
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: entry.focusPos,
      toTarget: entry.focusTarget,
      route: entry.route
    };
  }

  function onPointerLeave() {
    hoveredProp = null;
    if (tooltip) tooltip.hidden = true;
  }

  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerLeave);

  // Resize handler
  function onResize() {
    const w = stage.clientWidth;
    const h = Math.max(stage.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", onResize);

  // Animation loop
  let lastTime = performance.now();
  function animate(now) {
    if (!running) return;
    rafId = requestAnimationFrame(animate);

    const delta = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (flyingTo) {
      const elapsed = now - flyingTo.startTime;
      const t = Math.min(elapsed / flyingTo.duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(flyingTo.fromPos, flyingTo.toPos, ease);
      controls.target.lerpVectors(flyingTo.fromTarget, flyingTo.toTarget, ease);
      controls.update();
      if (t >= 1) {
        const dest = flyingTo.route;
        flyingTo = null;
        window.location.hash = dest;
      }
    } else {
      controls.update();
    }

    // Subtle hover emissive pulse & lift
    interactiveProps.forEach((p) => {
      const target = p === hoveredProp ? 1 : 0;
      p.hoverAmount = THREE.MathUtils.lerp(p.hoverAmount, target, delta * 9);
      p.group.position.y = p.baseY + p.hoverAmount * 0.032;
      p.meshes.forEach((m, i) => {
        if (m.material.emissive) {
          if (p.hoverAmount > 0.02) {
            m.material.emissive.setHex(COLORS.amberGlow);
            m.material.emissiveIntensity = p.baseEmissive[i] + p.hoverAmount * 0.32;
          } else {
            m.material.emissiveIntensity = p.baseEmissive[i];
          }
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
    if (tooltip) tooltip.hidden = true;
    hoveredProp = null;
  }

  function resetCamera() {
    flyingTo = null;
    camera.position.copy(DEFAULT_CAM_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
  }

  function setLanguage(lang) {
    activeLang = lang === "id" ? "id" : "en";
    if (tooltip && hoveredProp) {
      tooltip.textContent = hoveredProp.label[activeLang] || hoveredProp.label.en;
    }
  }

  window.Workshop3D = { pause, resume, resetCamera, setLanguage };

  // Start immediately if currently on #/home
  const hash = window.location.hash || "#/home";
  if (hash === "#/home" || hash === "" || hash === "#") {
    resume();
  }
}

initWorkshop();
