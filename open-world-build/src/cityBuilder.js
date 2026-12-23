import * as THREE from 'three';
import { BOROUGH_FOOTPRINTS, BRIDGES, WATER_Y } from './worldMap.js';

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildNYCWorld(scene, textures) {
  const colliders = []; // { x1, x2, z1, z2, maxY }
  const nightWindowMats = [];
  const billboardMats = [];
  const streetLampGlowMats = [];
  const neonSignMats = [];
  let lighthouseBeam = null;
  let waterMesh = null;

  function addCollider(cx, cz, w, d, h) {
    colliders.push({ x1: cx - w * 0.5, x2: cx + w * 0.5, z1: cz - d * 0.5, z2: cz + d * 0.5, maxY: h });
  }

  // ---- Shared Materials ----
  const matGlass = new THREE.MeshStandardMaterial({
    map: textures.glassDiff,
    emissiveMap: textures.glassEm,
    emissive: new THREE.Color('#ffdca8'),
    emissiveIntensity: 0.75,
    roughness: 0.28,
    metalness: 0.55
  });
  const matDeco = new THREE.MeshStandardMaterial({
    map: textures.decoDiff,
    emissiveMap: textures.decoEm,
    emissive: new THREE.Color('#ffda96'),
    emissiveIntensity: 0.65,
    roughness: 0.58,
    metalness: 0.18
  });
  const matBrick = new THREE.MeshStandardMaterial({
    map: textures.brickDiff,
    emissiveMap: textures.brickEm,
    emissive: new THREE.Color('#ffcf80'),
    emissiveIntensity: 0.68,
    roughness: 0.78,
    metalness: 0.08
  });
  const matSoho = new THREE.MeshStandardMaterial({
    map: textures.sohoDiff,
    emissiveMap: textures.sohoEm,
    emissive: new THREE.Color('#ffd699'),
    emissiveIntensity: 0.78,
    roughness: 0.68,
    metalness: 0.14
  });
  const matBrown = new THREE.MeshStandardMaterial({
    map: textures.brownDiff,
    emissiveMap: textures.brownEm,
    emissive: new THREE.Color('#ffd08a'),
    emissiveIntensity: 0.68,
    roughness: 0.8,
    metalness: 0.06
  });
  nightWindowMats.push(matGlass, matDeco, matBrick, matSoho, matBrown);

  const matConcrete = new THREE.MeshStandardMaterial({ color: '#474c57', roughness: 0.85, metalness: 0.1 });
  const matDarkSteel = new THREE.MeshStandardMaterial({ color: '#333a45', roughness: 0.52, metalness: 0.72 });
  const matBlueSteel = new THREE.MeshStandardMaterial({ color: '#3d79b3', roughness: 0.45, metalness: 0.62 });
  const matStone = new THREE.MeshStandardMaterial({ color: '#9c9385', roughness: 0.82, metalness: 0.08 });
  const matCopper = new THREE.MeshStandardMaterial({ color: '#5fa392', roughness: 0.46, metalness: 0.42 });
  const matRoof = new THREE.MeshStandardMaterial({ color: '#262932', roughness: 0.88 });
  const matGrass = new THREE.MeshStandardMaterial({ color: '#2b5933', roughness: 0.92 });
  const matWood = new THREE.MeshStandardMaterial({ color: '#6b4a33', roughness: 0.85 });

  // ---- 1. Water (Hudson, East River, Harlem River, Upper NY Bay) ----
  {
    const waterGeo = new THREE.PlaneGeometry(3400, 3400);
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#0e2842',
      map: textures.water,
      roughness: 0.18,
      metalness: 0.68,
      emissive: new THREE.Color('#08192b'),
      emissiveIntensity: 0.4
    });
    waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = WATER_Y;
    scene.add(waterMesh);
  }

  // ---- 2. Borough Landmasses & Seawalls ----
  {
    const wallMat = new THREE.MeshStandardMaterial({ color: '#3f424a', roughness: 0.88 });
    for (const fp of BOROUGH_FOOTPRINTS) {
      const w = fp.x2 - fp.x1;
      const d = fp.z2 - fp.z1;
      const cx = (fp.x1 + fp.x2) * 0.5;
      const cz = (fp.z1 + fp.z2) * 0.5;
      const h = 3.2 + fp.y;
      const geo = new THREE.BoxGeometry(w, h, d);
      const topMat = new THREE.MeshStandardMaterial({ color: fp.color, roughness: 0.88, metalness: 0.06 });
      const mesh = new THREE.Mesh(geo, [wallMat, wallMat, topMat, wallMat, wallMat, wallMat]);
      mesh.position.set(cx, fp.y - h * 0.5, cz);
      scene.add(mesh);
    }

    // DUMBO Cobblestone Zone
    const cobbleMat = new THREE.MeshStandardMaterial({ map: textures.cobble, roughness: 0.65, metalness: 0.18 });
    const dumboCobble = new THREE.Mesh(new THREE.PlaneGeometry(140, 130), cobbleMat);
    dumboCobble.rotation.x = -Math.PI / 2;
    dumboCobble.position.set(315, 0.06, 222);
    scene.add(dumboCobble);

    // Central Park Lush Lawn + Lakes
    const cpLawn = new THREE.Mesh(new THREE.PlaneGeometry(196, 252), matGrass);
    cpLawn.rotation.x = -Math.PI / 2;
    cpLawn.position.set(-15, 0.07, -345);
    scene.add(cpLawn);

    // Central Park Lakes (The Lake & Jacqueline Kennedy Onassis Reservoir)
    const lakeMat = new THREE.MeshStandardMaterial({ color: '#143b5c', roughness: 0.14, metalness: 0.72 });
    const lake1 = new THREE.Mesh(new THREE.CircleGeometry(28, 24), lakeMat);
    lake1.rotation.x = -Math.PI / 2;
    lake1.scale.set(1.3, 0.85, 1);
    lake1.position.set(-22, 0.12, -295);
    scene.add(lake1);
    const lake2 = new THREE.Mesh(new THREE.CircleGeometry(34, 24), lakeMat);
    lake2.rotation.x = -Math.PI / 2;
    lake2.scale.set(1.2, 1.0, 1);
    lake2.position.set(-8, 0.12, -395);
    scene.add(lake2);

    // Central Park Stone Arched Bridge (Bow Bridge — key Act V Chapter 12 location!)
    const bowBridge = new THREE.Group();
    const archDeck = new THREE.Mesh(new THREE.BoxGeometry(36, 1.0, 6.5), matStone);
    archDeck.position.set(-22, 2.2, -295);
    bowBridge.add(archDeck);
    for (const side of [-3.1, 3.1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(36, 1.3, 0.45), matDarkSteel);
      rail.position.set(-22, 3.2, -295 + side);
      bowBridge.add(rail);
    }
    for (const endX of [-40, -4]) {
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(10, 0.8, 6.5), matStone);
      ramp.position.set(endX, 1.1, -295);
      ramp.rotation.z = endX < -22 ? 0.2 : -0.2;
      bowBridge.add(ramp);
    }
    scene.add(bowBridge);

    // Flushing Meadows Park Green Turf + Reflecting Pools (Queens)
    const fmLawn = new THREE.Mesh(new THREE.PlaneGeometry(255, 250), matGrass);
    fmLawn.rotation.x = -Math.PI / 2;
    fmLawn.position.set(595, 0.07, -185);
    scene.add(fmLawn);

    // Staten Island Green Hills
    const siHill = new THREE.Mesh(new THREE.ConeGeometry(135, 22, 18), matGrass);
    siHill.scale.set(1.4, 1, 1.2);
    siHill.position.set(-390, 9.5, 785);
    scene.add(siHill);
  }

  // ---- 3. Road Grid (Major Avenues & Streets across all 5 boroughs) ----
  {
    const addRoad = (x1, z1, x2, z2, width = 14) => {
      const dx = x2 - x1, dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const tex = textures.road.clone();
      tex.needsUpdate = true;
      tex.repeat.set(1, Math.max(1, Math.round(len / 28)));
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.14 });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, len), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = -Math.atan2(dx, dz);
      mesh.position.set((x1 + x2) * 0.5, 0.09, (z1 + z2) * 0.5);
      scene.add(mesh);
    };

    // Manhattan Avenues (North-South) & Cross Streets (East-West)
    for (const ax of [-135, -75, -20, 45, 100]) addRoad(ax, -595, ax, 325, 14);
    for (const sz of [-550, -490, -210, -140, -75, 0, 82, 175, 235, 305]) addRoad(-165, sz, 128, sz, 13);
    // Broadway diagonal through Times Square!
    addRoad(-72, -205, 18, 125, 14);

    // Brooklyn Roads (Williamsburg -> DUMBO -> Brooklyn Heights)
    for (const bx of [268, 338, 425, 535]) addRoad(bx, 25, bx, 535, 13);
    for (const bz of [82, 175, 235, 315, 420, 515]) addRoad(255, bz, 610, bz, 13);

    // Queens Roads (LIC -> Flushing Meadows)
    for (const qx of [275, 365, 465]) addRoad(qx, -355, qx, 15, 13);
    for (const qz of [-335, -230, -140, -40]) addRoad(255, qz, 710, qz, 13);

    // Bronx Roads
    for (const brx of [-35, 75, 180, 310, 415]) addRoad(brx, -785, brx, -445, 13);
    for (const brz of [-725, -620, -535, -455]) addRoad(-60, brz, 435, brz, 13);

    // Staten Island Roads (Ferry Terminal -> Port -> Hills -> Lighthouse)
    addRoad(-125, 615, -485, 615, 13);
    addRoad(-175, 580, -175, 860, 13);
    addRoad(-325, 615, -325, 845, 12);
    addRoad(-475, 615, -475, 795, 12);
  }

  // ---- 4. Instanced City Building Blocks (5 Distinct Architectural Styles + Roofs + Water Towers) ----
  const bldgBuckets = {
    glass: [],
    deco: [],
    brick: [],
    soho: [],
    brown: []
  };
  const roofCaps = [];
  const waterTowers = [];
  const fireEscapes = [];
  const neonPositions = [];

  const rnd = mulberry32(202612);

  // Reserved clear zones for roads, parks, landmarks & story plazas
  const roadXs = [-135, -75, -20, 45, 100, 268, 338, 425, 535, 275, 365, 465, -35, 75, 180, 310, 415, -175, -325, -475];
  const roadZs = [-550, -490, -210, -140, -75, 0, 82, 175, 235, 305, 315, 420, 515, -335, -230, -40, -725, -620, -535, -455, 615];
  const clearCircles = [
    { x: -35, z: 260, r: 34 },  // One WTC
    { x: -18, z: -86, r: 38 },  // Times Square plaza
    { x: 18, z: -120, r: 28 },  // Empire State
    { x: 76, z: -130, r: 26 },  // Chrysler
    { x: 10, z: -20, r: 22 },   // Flatiron
    { x: -120, z: -95, r: 36 }, // Hudson Yards
    { x: 300, z: 175, r: 24 },  // DUMBO Manhattan Bridge view corridor
    { x: 295, z: 235, r: 26 },  // DUMBO Brooklyn Bridge arrival
    { x: 265, z: 375, r: 28 },  // Brooklyn Heights Promenade
    { x: 595, z: -185, r: 65 }, // Flushing Meadows Unisphere
    { x: 115, z: -570, r: 58 }, // Bronx Stadium
    { x: 340, z: -485, r: 36 }, // Eddie's Depot
    { x: -155, z: 600, r: 38 }, // Staten Island Ferry Terminal
    { x: -245, z: 660, r: 44 }, // Port cranes
    { x: -475, z: 605, r: 32 }  // Staten Island Lighthouse
  ];

  function isSlotClear(x, z, w, d) {
    // Central Park & Flushing Meadows park lawns
    if (x > -118 && x < 88 && z > -475 && z < -218) return false;
    if (x > 470 && x < 725 && z > -312 && z < -58) return false;
    for (const rx of roadXs) if (Math.abs(x - rx) < w * 0.5 + 9.5) return false;
    for (const rz of roadZs) if (Math.abs(z - rz) < d * 0.5 + 9.5) return false;
    for (const c of clearCircles) if (Math.hypot(x - c.x, z - c.z) < c.r + Math.max(w, d) * 0.45) return false;
    return true;
  }

  function populateDistrict(x1, x2, z1, z2, step, styleFn, hMin, hMax, addWaterTowerChance = 0, addNeonChance = 0) {
    for (let x = x1; x <= x2; x += step) {
      for (let z = z1; z <= z2; z += step) {
        const jx = x + (rnd() - 0.5) * step * 0.28;
        const jz = z + (rnd() - 0.5) * step * 0.28;
        const w = step * (0.58 + rnd() * 0.28);
        const d = step * (0.58 + rnd() * 0.28);
        if (!isSlotClear(jx, jz, w, d)) continue;
        const h = hMin + Math.pow(rnd(), 1.35) * (hMax - hMin);
        const style = styleFn(jx, jz, h);
        bldgBuckets[style].push({ x: jx, z: jz, w, d, h });
        roofCaps.push({ x: jx, z: jz, w: w * 0.96, d: d * 0.96, y: h + 0.35 });
        // Stepped skyscraper crown for tall towers
        if (h > 48 && rnd() < 0.55) {
          const sw = w * 0.62, sd = d * 0.62, sh = 10 + rnd() * 18;
          bldgBuckets[style].push({ x: jx, z: jz, w: sw, d: sd, h: h + sh });
          roofCaps.push({ x: jx, z: jz, w: sw * 0.9, d: sd * 0.9, y: h + sh + 0.35 });
        }
        if (addWaterTowerChance > 0 && rnd() < addWaterTowerChance) {
          waterTowers.push({ x: jx + w * 0.2, y: h + 2.8, z: jz - d * 0.2 });
        }
        if (addNeonChance > 0 && rnd() < addNeonChance) {
          neonPositions.push({ x: jx, y: 5.5 + rnd() * 5, z: jz + d * 0.52, idx: Math.floor(rnd() * 4) });
        }
        if (style === 'soho' || style === 'brick') {
          if (rnd() < 0.38) fireEscapes.push({ x: jx + w * 0.51, y: h * 0.52, z: jz, h: h * 0.72 });
        }
        addCollider(jx, jz, w, d, h);
      }
    }
  }

  // Manhattan: Financial District (tall dense glass & limestone canyon)
  populateDistrict(-155, 118, 185, 330, 22, () => (rnd() < 0.68 ? 'glass' : 'deco'), 38, 108, 0.04, 0.05);
  // Manhattan: Chinatown, Little Italy & SoHo (cast-iron, brick, fire escapes & bright neon)
  populateDistrict(-155, 118, 12, 170, 20, () => (rnd() < 0.62 ? 'soho' : 'brick'), 16, 36, 0.22, 0.38);
  // Manhattan: Midtown (towering skyline)
  populateDistrict(-155, 118, -205, 8, 23, () => (rnd() < 0.55 ? 'glass' : 'deco'), 42, 118, 0.08, 0.14);
  // Manhattan: Upper Manhattan / Harlem / Washington Heights
  populateDistrict(-155, 118, -605, -482, 22, () => (rnd() < 0.55 ? 'brick' : 'brown'), 18, 42, 0.14, 0.08);
  // Brooklyn: DUMBO (red-brick warehouses)
  populateDistrict(265, 420, 155, 295, 22, () => 'brick', 16, 32, 0.24, 0.08);
  // Brooklyn: Brooklyn Heights (brownstone rowhouses)
  populateDistrict(292, 560, 305, 520, 21, () => (rnd() < 0.75 ? 'brown' : 'brick'), 11, 22, 0.08, 0.02);
  // Brooklyn: Williamsburg (industrial brick, water towers & murals)
  populateDistrict(265, 580, 25, 150, 22, () => (rnd() < 0.7 ? 'brick' : 'soho'), 12, 28, 0.36, 0.12);
  // Queens: Long Island City (contrast of warehouses and tall glass residential towers)
  populateDistrict(265, 455, -355, 5, 24, (x) => (x < 345 ? 'glass' : 'brick'), 16, 68, 0.12, 0.06);
  // The Bronx: Dense brick residential blocks & avenues
  populateDistrict(-55, 435, -790, -445, 23, () => (rnd() < 0.78 ? 'brick' : 'brown'), 14, 34, 0.16, 0.08);
  // Staten Island: Suburban pitched-feel houses & port buildings
  populateDistrict(-510, -125, 640, 885, 28, () => 'brown', 7, 15, 0.02, 0);

  // Build InstancedMeshes for each style
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const dummy = new THREE.Object3D();
  const styleMats = { glass: matGlass, deco: matDeco, brick: matBrick, soho: matSoho, brown: matBrown };
  for (const [style, list] of Object.entries(bldgBuckets)) {
    if (!list.length) continue;
    const im = new THREE.InstancedMesh(unitBox, styleMats[style], list.length);
    list.forEach((b, i) => {
      dummy.position.set(b.x, b.h * 0.5, b.z);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
    scene.add(im);
  }

  // Roof caps
  if (roofCaps.length) {
    const imRoof = new THREE.InstancedMesh(unitBox, matRoof, roofCaps.length);
    roofCaps.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z);
      dummy.scale.set(r.w, 0.7, r.d);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      imRoof.setMatrixAt(i, dummy.matrix);
    });
    imRoof.instanceMatrix.needsUpdate = true;
    scene.add(imRoof);
  }

  // Classic NYC Wooden Rooftop Water Towers (Williamsburg, SoHo, Bronx, Midtown)
  if (waterTowers.length) {
    const tankGeo = new THREE.CylinderGeometry(1.6, 1.6, 2.8, 10);
    const coneGeo = new THREE.ConeGeometry(1.75, 1.3, 10);
    const imTank = new THREE.InstancedMesh(tankGeo, matWood, waterTowers.length);
    const imCone = new THREE.InstancedMesh(coneGeo, matRoof, waterTowers.length);
    waterTowers.forEach((wt, i) => {
      dummy.position.set(wt.x, wt.y, wt.z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      imTank.setMatrixAt(i, dummy.matrix);
      dummy.position.set(wt.x, wt.y + 2.0, wt.z);
      dummy.updateMatrix();
      imCone.setMatrixAt(i, dummy.matrix);
    });
    scene.add(imTank, imCone);
  }

  // Cast-iron Fire Escapes (Chinatown / SoHo / DUMBO)
  if (fireEscapes.length) {
    const feGeo = new THREE.BoxGeometry(1.2, 1, 3.6);
    const imFe = new THREE.InstancedMesh(feGeo, matDarkSteel, fireEscapes.length);
    fireEscapes.forEach((fe, i) => {
      dummy.position.set(fe.x, fe.y, fe.z);
      dummy.scale.set(1, fe.h, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      imFe.setMatrixAt(i, dummy.matrix);
    });
    scene.add(imFe);
  }

  // Neon Signs in Chinatown, SoHo & Midtown
  const neonGeo = new THREE.PlaneGeometry(7.2, 2.0);
  textures.neonSigns.forEach((tex) => {
    neonSignMats.push(new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
  });
  neonPositions.slice(0, 56).forEach((np) => {
    const m = new THREE.Mesh(neonGeo, neonSignMats[np.idx % neonSignMats.length]);
    m.position.set(np.x, np.y, np.z);
    scene.add(m);
  });

  // ---- 5. SIGNATURE NYC LANDMARKS ----

  // 5A. One World Trade Center (Financial District, x=-35, z=260)
  {
    const g = new THREE.Group();
    g.position.set(-35, 0, 260);
    const base = new THREE.Mesh(new THREE.BoxGeometry(28, 22, 28), matGlass);
    base.position.y = 11;
    g.add(base);
    // Chamfered tapered octagonal crystal shaft
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 17, 155, 8), matGlass);
    shaft.position.y = 99;
    shaft.rotation.y = Math.PI / 8;
    g.add(shaft);
    // Comm ring & tall glowing spire
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 11.8, 3.5, 16), matDarkSteel);
    ring.position.y = 178;
    g.add(ring);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 2.2, 48, 8), matStone);
    spire.position.y = 203;
    g.add(spire);
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(1.8, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#e0f2fe' })
    );
    beacon.position.y = 228;
    g.add(beacon);
    scene.add(g);
    addCollider(-35, 260, 29, 29, 228);
  }

  // 5B. Statue of Liberty (Liberty Island, x=-240, z=480)
  {
    const g = new THREE.Group();
    g.position.set(-240, 0.4, 480);
    // Star fort base + granite pedestal
    const fort = new THREE.Mesh(new THREE.CylinderGeometry(16, 19, 6, 10), matStone);
    fort.position.y = 3;
    g.add(fort);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(12, 22, 12), matStone);
    ped.position.y = 17;
    g.add(ped);
    // Robed copper-green figure
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 5.8, 25, 12), matCopper);
    robe.position.y = 40.5;
    g.add(robe);
    const head = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 12), matCopper);
    head.position.y = 55;
    g.add(head);
    // 7-ray crown spikes
    for (let i = 0; i < 7; i++) {
      const a = -1.1 + (i / 6) * 2.2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.4, 5), matCopper);
      spike.position.set(Math.sin(a) * 2.7, 56.6 + Math.cos(a) * 0.9, 0.4);
      spike.rotation.z = -a * 0.8;
      g.add(spike);
    }
    // Raised right arm + golden glowing torch
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 13, 8), matCopper);
    arm.position.set(3.8, 56, 0);
    arm.rotation.z = -0.22;
    g.add(arm);
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 4.2, 8),
      new THREE.MeshBasicMaterial({ color: '#fde047' })
    );
    flame.position.set(5.2, 64.5, 0);
    g.add(flame);
    const torchLight = new THREE.PointLight('#fbbf24', 18, 55);
    torchLight.position.set(5.2, 65, 0);
    g.add(torchLight);
    // Tablet in left arm
    const tablet = new THREE.Mesh(new THREE.BoxGeometry(1.2, 4.2, 3.0), matCopper);
    tablet.position.set(-4.0, 48, 1.6);
    g.add(tablet);
    scene.add(g);
  }

  // 5C. Empire State Building (Midtown, x=18, z=-120)
  {
    const g = new THREE.Group();
    g.position.set(18, 0, -120);
    const tiers = [
      [26, 32, 22, 16],
      [20, 88, 17, 76],
      [14, 24, 13, 132],
      [9, 16, 9, 152]
    ];
    for (const [w, h, d, y] of tiers) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matDeco);
      m.position.y = y;
      g.add(m);
    }
    // Iconic illuminated mast & spire
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 3.0, 36, 12),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#a855f7', emissiveIntensity: 0.9, metalness: 0.8, roughness: 0.25 })
    );
    mast.position.y = 178;
    g.add(mast);
    scene.add(g);
    addCollider(18, -120, 27, 23, 196);
  }

  // 5D. Chrysler Building (East Midtown, x=76, z=-130)
  {
    const g = new THREE.Group();
    g.position.set(76, 0, -130);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(20, 118, 20), matDeco);
    shaft.position.y = 59;
    g.add(shaft);
    // Terraced silver sunburst crown
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0', emissive: '#fef3c7', emissiveIntensity: 0.48, metalness: 0.9, roughness: 0.18
    });
    for (let i = 0; i < 6; i++) {
      const r = 9.5 - i * 1.4;
      const tier = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r, 5.2, 12), chromeMat);
      tier.position.y = 120 + i * 5.0;
      g.add(tier);
    }
    const needle = new THREE.Mesh(new THREE.ConeGeometry(1.1, 22, 8), chromeMat);
    needle.position.y = 160;
    g.add(needle);
    scene.add(g);
    addCollider(76, -130, 21, 21, 171);
  }

  // 5E. Flatiron Building (Wedge triangular icon at x=10, z=-20)
  {
    const g = new THREE.Group();
    g.position.set(10, 0, -20);
    const wedge = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 58, 3), matDeco);
    wedge.position.y = 29;
    wedge.rotation.y = Math.PI;
    g.add(wedge);
    const cornice = new THREE.Mesh(new THREE.CylinderGeometry(12.8, 12.8, 2.2, 3), matStone);
    cornice.position.y = 58.5;
    cornice.rotation.y = Math.PI;
    g.add(cornice);
    scene.add(g);
    addCollider(10, -20, 18, 18, 60);
  }

  // 5F. Hudson Yards (West Midtown, x=-120, z=-95)
  {
    const g = new THREE.Group();
    g.position.set(-120, 0, -95);
    const hy1 = new THREE.Mesh(new THREE.BoxGeometry(20, 118, 20), matGlass);
    hy1.position.set(-16, 59, -12);
    g.add(hy1);
    // Cantilevered Edge deck sticking out!
    const edgeDeck = new THREE.Mesh(new THREE.BoxGeometry(16, 1.8, 10), matDarkSteel);
    edgeDeck.position.set(-5, 96, -12);
    g.add(edgeDeck);
    const hy2 = new THREE.Mesh(new THREE.BoxGeometry(18, 92, 18), matGlass);
    hy2.position.set(14, 46, -16);
    g.add(hy2);
    // Vessel copper honeycomb centerpiece
    const vesselMat = new THREE.MeshStandardMaterial({ color: '#b4693e', metalness: 0.82, roughness: 0.25 });
    const vessel = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 4.5, 19, 12, 1, true), vesselMat);
    vessel.position.set(0, 9.5, 14);
    g.add(vessel);
    scene.add(g);
  }

  // 5G. Times Square Blazing Billboards & Red Steps (x=-18, z=-86)
  {
    const tsGroup = new THREE.Group();
    tsGroup.position.set(-18, 0, -86);
    const boardSpecs = [
      { x: -24, y: 20, z: 0, ry: Math.PI / 2, w: 30, h: 16, idx: 0 },
      { x: -24, y: 38, z: -6, ry: Math.PI / 2, w: 22, h: 13, idx: 1 },
      { x: 24, y: 22, z: 4, ry: -Math.PI / 2, w: 32, h: 17, idx: 2 },
      { x: 24, y: 41, z: -4, ry: -Math.PI / 2, w: 24, h: 14, idx: 3 },
      { x: 0, y: 24, z: -26, ry: 0, w: 28, h: 18, idx: 1 },
      { x: 0, y: 45, z: -26, ry: 0, w: 22, h: 13, idx: 0 },
      { x: 0, y: 22, z: 28, ry: Math.PI, w: 26, h: 16, idx: 2 }
    ];
    for (const b of boardSpecs) {
      const mat = new THREE.MeshBasicMaterial({ map: textures.billboards[b.idx], color: '#ffffff' });
      billboardMats.push(mat);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(b.w, b.h), mat);
      screen.position.set(b.x, b.y, b.z);
      screen.rotation.y = b.ry;
      tsGroup.add(screen);
      // Backing skyscraper block
      const back = new THREE.Mesh(new THREE.BoxGeometry(b.w + 2, b.h + 18, 6), matGlass);
      back.position.set(
        b.x - Math.sin(b.ry) * 3.4,
        b.y - 6,
        b.z - Math.cos(b.ry) * 3.4
      );
      back.rotation.y = b.ry;
      tsGroup.add(back);
    }
    // Iconic Glowing Red TKTS Steps
    const redMat = new THREE.MeshStandardMaterial({ color: '#dc2626', emissive: '#ef4444', emissiveIntensity: 0.45, roughness: 0.4 });
    billboardMats.push(redMat);
    for (let s = 0; s < 5; s++) {
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(16, 1.0, 2.2), redMat);
      stepMesh.position.set(0, 0.5 + s * 0.9, -12 + s * 1.9);
      tsGroup.add(stepMesh);
    }
    scene.add(tsGroup);
  }

  // 5H. Chinatown Ceremonial Arch & Lanterns (x=45, z=98)
  {
    const g = new THREE.Group();
    g.position.set(45, 0, 98);
    const redLacquer = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.42 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#eab308', emissiveIntensity: 0.4, metalness: 0.7 });
    for (const sx of [-9, 9]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 13, 8), redLacquer);
      p.position.set(sx, 6.5, 0);
      g.add(p);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(22, 2.2, 2.4), redLacquer);
    beam.position.y = 12.2;
    g.add(beam);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(24, 1.2, 3.8), goldMat);
    roof.position.y = 13.8;
    g.add(roof);
    // Hanging glowing red lanterns across street
    const lanternMat = new THREE.MeshBasicMaterial({ color: '#fb7185' });
    for (let i = -3; i <= 3; i++) {
      const lan = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 8), lanternMat);
      lan.position.set(i * 2.6, 10.6 - Math.cos(i * 0.35) * 0.6, 0);
      g.add(lan);
    }
    scene.add(g);
  }

  // 5I. Brooklyn Heights Promenade & Williamsburg Graffiti Piers
  {
    // Elevated wooden Promenade overlooking Manhattan skyline
    const prom = new THREE.Mesh(new THREE.BoxGeometry(16, 4.2, 165), matStone);
    prom.position.set(256, 2.1, 380);
    scene.add(prom);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.4, 165), matWood);
    deck.position.set(256, 4.3, 380);
    scene.add(deck);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.3, 165), matDarkSteel);
    rail.position.set(248.4, 5.1, 380);
    scene.add(rail);
    // Access ramps on north & south ends of Promenade
    for (const endZ of [292, 468]) {
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(14, 0.6, 16), matStone);
      ramp.position.set(256, 2.1, endZ);
      ramp.rotation.x = endZ < 380 ? -0.26 : 0.26;
      scene.add(ramp);
    }

    // Williamsburg Old Wooden Piers + Graffiti Mural Wall
    for (const pz of [52, 118]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(44, 1.2, 12), matWood);
      pier.position.set(224, -0.3, pz);
      scene.add(pier);
    }
    const grafWall = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 10),
      new THREE.MeshStandardMaterial({ map: textures.graffiti, roughness: 0.75 })
    );
    grafWall.position.set(288, 5.2, 95);
    grafWall.rotation.y = -Math.PI / 2;
    scene.add(grafWall);
  }

  // 5J. Queens: Flushing Meadows Park UNISPHERE (x=595, z=-185) + LIC Gantries
  {
    const g = new THREE.Group();
    g.position.set(595, 0, -185);
    // Circular reflecting fountain basin
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(32, 34, 1.6, 32), matStone);
    basin.position.y = 0.8;
    g.add(basin);
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(30.5, 32),
      new THREE.MeshStandardMaterial({ color: '#1b5e7a', roughness: 0.14, metalness: 0.72 })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 1.66;
    g.add(pool);

    // 3-legged tripod pedestal
    const steelMat = new THREE.MeshStandardMaterial({ color: '#dbe4ef', metalness: 0.92, roughness: 0.2 });
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 6.5, 7, 3), steelMat);
    ped.position.y = 5.0;
    g.add(ped);

    // Iconic stainless steel globe rings (latitude & longitude + tilted orbit rings)
    const globe = new THREE.Group();
    globe.position.y = 22.5;
    globe.rotation.z = 0.38; // Earth's 23.5° axial tilt!
    const R = 15.5;
    for (let i = 0; i < 6; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.36, 8, 36), steelMat);
      ring.rotation.y = (i / 6) * Math.PI;
      globe.add(ring);
    }
    for (const lat of [-0.55, -0.25, 0, 0.25, 0.55]) {
      const rLat = Math.cos(lat * Math.PI * 0.5) * R;
      const yLat = Math.sin(lat * Math.PI * 0.5) * R;
      const latRing = new THREE.Mesh(new THREE.TorusGeometry(rLat, 0.3, 8, 32), steelMat);
      latRing.rotation.x = Math.PI / 2;
      latRing.position.y = yLat;
      globe.add(latRing);
    }
    // 3 Satellite orbit rings around the globe
    for (let o = 0; o < 3; o++) {
      const orb = new THREE.Mesh(new THREE.TorusGeometry(R + 4.2, 0.16, 6, 40), steelMat);
      orb.rotation.set(0.7 + o * 0.45, o * 1.1, 0.3);
      globe.add(orb);
    }
    g.add(globe);
    scene.add(g);

    // LIC Gantry Plaza vintage transfer bridges on East River waterfront
    for (const gz of [-110, -165]) {
      const gantry = new THREE.Mesh(new THREE.BoxGeometry(10, 15, 6), matDarkSteel);
      gantry.position.set(248, 7.5, gz);
      scene.add(gantry);
    }
  }

  // 5K. The Bronx: Elevated Subway Viaducts, Bronx Stadium & Eddie's Old Depot
  {
    // Elevated steel viaduct running East-West at z=-535 & North-South at x=180
    const buildViaduct = (x1, z1, x2, z2) => {
      const dx = x2 - x1, dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.4, len), matDarkSteel);
      deck.position.set((x1 + x2) * 0.5, 12.2, (z1 + z2) * 0.5);
      deck.rotation.y = angle;
      scene.add(deck);
      // Support pillars
      const count = Math.floor(len / 28);
      for (let i = 0; i <= count; i++) {
        const f = i / Math.max(1, count);
        const px = x1 + dx * f, pz = z1 + dz * f;
        const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, 12.2, 1.4), matDarkSteel);
        p.position.set(px, 6.1, pz);
        scene.add(p);
      }
    };
    buildViaduct(-55, -535, 435, -535);
    buildViaduct(180, -775, 180, -455);

    // Bronx Stadium (x=115, z=-570)
    const stad = new THREE.Group();
    stad.position.set(115, 0, -570);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(44, 48, 22, 24, 1, true), matStone);
    bowl.position.y = 11;
    stad.add(bowl);
    const field = new THREE.Mesh(new THREE.CircleGeometry(42, 24), matGrass);
    field.rotation.x = -Math.PI / 2;
    field.position.y = 0.25;
    stad.add(field);
    // 4 Glowing Stadium Floodlight Towers
    const floodMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.4;
      const pole = new THREE.Mesh(new THREE.BoxGeometry(2, 34, 2), matDarkSteel);
      pole.position.set(Math.cos(a) * 44, 17, Math.sin(a) * 44);
      stad.add(pole);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(8, 3.5, 2), floodMat);
      lamp.position.set(Math.cos(a) * 43, 35, Math.sin(a) * 43);
      lamp.lookAt(0, 12, 0);
      stad.add(lamp);
    }
    scene.add(stad);

    // Eddie Morales's Old Depot & Bronx Industrial Docks (x=340, z=-485)
    const depot = new THREE.Group();
    depot.position.set(340, 0, -485);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(34, 13, 24), matBrick);
    hall.position.y = 6.5;
    depot.add(hall);
    const archRoof = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 34, 12, 1, false, 0, Math.PI), matDarkSteel);
    archRoof.rotation.z = Math.PI / 2;
    archRoof.position.y = 13;
    depot.add(archRoof);
    const warmBay = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 7.5),
      new THREE.MeshBasicMaterial({ color: '#fbbf24' })
    );
    warmBay.position.set(0, 4.2, 12.1);
    depot.add(warmBay);
    scene.add(depot);
    addCollider(340, -485, 35, 25, 18);
  }

  // 5L. Staten Island: Ferry Terminal, Port Container Cranes & Rotating Lighthouse
  {
    // St. George Ferry Terminal (x=-155, z=575)
    const term = new THREE.Group();
    term.position.set(-155, 0, 575);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(44, 12, 18), matGlass);
    hall.position.y = 6;
    term.add(hall);
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(48, 2.2, 22),
      new THREE.MeshStandardMaterial({ color: '#2b7a62', roughness: 0.45, metalness: 0.3 })
    );
    roof.position.y = 13;
    term.add(roof);
    // Boarding slips into bay
    for (const sx of [-14, 14]) {
      const slip = new THREE.Mesh(new THREE.BoxGeometry(6, 1.8, 28), matWood);
      slip.position.set(sx, 0.2, -20);
      term.add(slip);
    }
    scene.add(term);

    // Port Container Terminal & Towering Red/White Gantry Cranes (x=-245, z=645)
    const craneMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.5, metalness: 0.4 });
    const containerCols = ['#ef4444', '#2563eb', '#f59e0b', '#16a34a', '#0284c7'];
    for (let c = 0; c < 3; c++) {
      const cx = -215 - c * 42;
      const cz = 595;
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 34, 2.4), craneMat);
      leg1.position.set(cx - 7, 17, cz);
      const leg2 = leg1.clone();
      leg2.position.set(cx + 7, 17, cz);
      const boom = new THREE.Mesh(new THREE.BoxGeometry(22, 2.6, 44), craneMat);
      boom.position.set(cx, 33, cz - 8);
      scene.add(leg1, leg2, boom);
    }
    // Stacked Shipping Containers
    for (let i = 0; i < 18; i++) {
      const col = containerCols[i % containerCols.length];
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(12, 4.2, 5.2),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })
      );
      box.position.set(-220 - (i % 6) * 16, 2.1 + Math.floor(i / 6) * 4.3, 645 + (i % 2) * 14);
      scene.add(box);
    }

    // Shoreline Lighthouse (x=-475, z=595) with rotating volumetric light cone!
    const lh = new THREE.Group();
    lh.position.set(-475, 0, 595);
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 5.5, 32, 16),
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.6 })
    );
    tower.position.y = 16;
    lh.add(tower);
    const redBand = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.6, 6.5, 16), craneMat);
    redBand.position.y = 18;
    lh.add(redBand);
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(3.3, 3.3, 4.5, 12),
      new THREE.MeshBasicMaterial({ color: '#fef08a' })
    );
    lantern.position.y = 34;
    lh.add(lantern);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(4.2, 4.5, 12), craneMat);
    cap.position.y = 38.2;
    lh.add(cap);

    // Volumetric rotating searchlight beam
    lighthouseBeam = new THREE.Group();
    lighthouseBeam.position.set(-475, 34.5, 595);
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#fef08a', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false
    });
    const cone1 = new THREE.Mesh(new THREE.ConeGeometry(16, 130, 14, 1, true), beamMat);
    cone1.rotation.z = Math.PI / 2;
    cone1.position.x = 65;
    const cone2 = cone1.clone();
    cone2.rotation.z = -Math.PI / 2;
    cone2.position.x = -65;
    lighthouseBeam.add(cone1, cone2);
    scene.add(lh, lighthouseBeam);
  }

  // ---- 6. ALL 7 ICONIC VISUALLY DISTINCT BRIDGES ----
  {
    const cableMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.4, metalness: 0.75 });
    const deckRoadMat = new THREE.MeshStandardMaterial({ map: textures.road, roughness: 0.72 });

    function buildDeckAndRamps(b, deckMat = deckRoadMat) {
      const dx = b.x2 - b.x1, dz = b.z2 - b.z1;
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);
      const mx = (b.x1 + b.x2) * 0.5, mz = (b.z1 + b.z2) * 0.5;
      const g = new THREE.Group();
      g.position.set(mx, 0, mz);
      g.rotation.y = angle;

      // Main roadway deck
      const deck = new THREE.Mesh(new THREE.BoxGeometry(b.width, 1.5, len), deckMat);
      deck.position.y = b.deckY;
      g.add(deck);

      // Approach ramps at both ends
      const rampLen = 36;
      const slope = Math.atan2(b.deckY, rampLen);
      for (const dir of [-1, 1]) {
        const ramp = new THREE.Mesh(new THREE.BoxGeometry(b.width, 1.4, Math.hypot(rampLen, b.deckY)), deckMat);
        ramp.position.set(0, b.deckY * 0.5, dir * (len * 0.5 + rampLen * 0.5));
        ramp.rotation.x = dir * slope;
        g.add(ramp);
      }

      // Guardrails
      for (const sx of [-b.width * 0.48, b.width * 0.48]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.5, len), matDarkSteel);
        rail.position.set(sx, b.deckY + 1.4, 0);
        g.add(rail);
      }
      return { g, len };
    }

    for (const b of BRIDGES) {
      const { g, len } = buildDeckAndRamps(b);
      const halfL = len * 0.5;

      if (b.style === 'gothic') {
        // BROOKLYN BRIDGE: Twin Gothic pointed-arch limestone towers + raised wooden pedestrian promenade + web cables
        const prom = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.8, len), matWood);
        prom.position.y = b.deckY + 2.2;
        g.add(prom);
        for (const tz of [-halfL * 0.46, halfL * 0.46]) {
          // 3 limestone piers forming dual Gothic arches
          for (const px of [-b.width * 0.46, 0, b.width * 0.46]) {
            const pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 46, 5.2), matStone);
            pier.position.set(px, 21, tz);
            g.add(pier);
          }
          const crown = new THREE.Mesh(new THREE.BoxGeometry(b.width + 2.6, 8, 5.6), matStone);
          crown.position.set(0, 42, tz);
          g.add(crown);
          // Diagonal stay cables radiating from tower top
          for (let s = -4; s <= 4; s++) {
            if (s === 0) continue;
            const spanZ = s * 10;
            const cLen = Math.hypot(spanZ, 30);
            for (const sx of [-b.width * 0.42, b.width * 0.42]) {
              const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, cLen, 5), cableMat);
              cab.position.set(sx, b.deckY + 15, tz + spanZ * 0.5);
              cab.rotation.x = Math.atan2(spanZ, 30);
              g.add(cab);
            }
          }
        }
      } else if (b.style === 'manhattan') {
        // MANHATTAN BRIDGE: Iconic blue steel suspension towers + lower subway tracks!
        const subDeck = new THREE.Mesh(new THREE.BoxGeometry(b.width - 2, 1.1, len), matDarkSteel);
        subDeck.position.y = b.deckY - 2.6;
        g.add(subDeck);
        for (const tz of [-halfL * 0.46, halfL * 0.46]) {
          for (const px of [-b.width * 0.48, b.width * 0.48]) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(2.8, 52, 3.8), matBlueSteel);
            col.position.set(px, 24, tz);
            g.add(col);
            const finial = new THREE.Mesh(new THREE.ConeGeometry(1.8, 5, 6), matBlueSteel);
            finial.position.set(px, 52.5, tz);
            g.add(finial);
          }
          for (const cy of [26, 38, 47]) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(b.width + 1, 2.2, 2.4), matBlueSteel);
            bar.position.set(0, cy, tz);
            g.add(bar);
          }
        }
        // Main blue suspension cables
        for (const sx of [-b.width * 0.46, b.width * 0.46]) {
          const cat1 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, len * 0.5, 6), matBlueSteel);
          cat1.position.set(sx, b.deckY + 18, 0);
          cat1.rotation.x = Math.PI / 2;
          g.add(cat1);
        }
      } else if (b.style === 'truss') {
        // WILLIAMSBURG BRIDGE: Heavy industrial steel truss towers & open girder framing
        for (const tz of [-halfL * 0.46, halfL * 0.46]) {
          for (const px of [-b.width * 0.48, b.width * 0.48]) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(2.6, 44, 3.4), matDarkSteel);
            leg.position.set(px, 20, tz);
            g.add(leg);
          }
          const topX = new THREE.Mesh(new THREE.BoxGeometry(b.width + 2, 3.2, 3.2), matDarkSteel);
          topX.position.set(0, 41, tz);
          g.add(topX);
        }
        for (let z = -halfL + 10; z <= halfL - 10; z += 16) {
          const truss = new THREE.Mesh(new THREE.BoxGeometry(b.width, 0.9, 1.0), matDarkSteel);
          truss.position.set(0, b.deckY + 6.5, z);
          g.add(truss);
        }
      } else if (b.style === 'cantilever') {
        // QUEENSBORO (59TH ST) BRIDGE: Distinctive multi-peak cantilever steel truss stepping over Roosevelt Island
        const trussMat = new THREE.MeshStandardMaterial({ color: '#8f98a6', roughness: 0.45, metalness: 0.72 });
        const towerZs = [-halfL * 0.6, -halfL * 0.14, halfL * 0.14, halfL * 0.6];
        for (const tz of towerZs) {
          for (const px of [-b.width * 0.48, b.width * 0.48]) {
            const tower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 42, 3.4), trussMat);
            tower.position.set(px, 19, tz);
            g.add(tower);
            const spire = new THREE.Mesh(new THREE.ConeGeometry(1.7, 6, 4), trussMat);
            spire.position.set(px, 43, tz);
            g.add(spire);
          }
          const cross = new THREE.Mesh(new THREE.BoxGeometry(b.width + 1, 2.5, 2.6), trussMat);
          cross.position.set(0, 36, tz);
          g.add(cross);
        }
        // Cantilever upper chords dipping between towers
        for (const sx of [-b.width * 0.46, b.width * 0.46]) {
          const chord = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, len * 0.92), trussMat);
          chord.position.set(sx, b.deckY + 14, 0);
          g.add(chord);
        }
      } else if (b.style === 'double_deck') {
        // GEORGE WASHINGTON BRIDGE: Massive exposed steel-lattice towers + DOUBLE-DECK roadway!
        const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(b.width - 2, 1.3, len), matDarkSteel);
        lowerDeck.position.y = b.deckY - 4.2;
        g.add(lowerDeck);
        const steelLight = new THREE.MeshStandardMaterial({ color: '#a8b5c4', roughness: 0.42, metalness: 0.78 });
        for (const tz of [-halfL * 0.45, halfL * 0.45]) {
          for (const px of [-b.width * 0.5, b.width * 0.5]) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(4.2, 66, 5.4), steelLight);
            col.position.set(px, 31, tz);
            g.add(col);
          }
          for (const cy of [28, 42, 56, 62]) {
            const brace = new THREE.Mesh(new THREE.BoxGeometry(b.width + 4, 3.0, 4.0), steelLight);
            brace.position.set(0, cy, tz);
            g.add(brace);
          }
        }
        for (const sx of [-b.width * 0.48, b.width * 0.48]) {
          for (let s = -4; s <= 4; s++) {
            const h = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 28, 5), cableMat);
            h.position.set(sx, b.deckY + 14, s * (len * 0.095));
            g.add(h);
          }
        }
      } else if (b.style === 'verrazzano') {
        // VERRAZZANO-NARROWS BRIDGE: Giant twin suspension towers framing NY Bay
        const vMat = new THREE.MeshStandardMaterial({ color: '#8391a3', roughness: 0.46, metalness: 0.72 });
        for (const tz of [-halfL * 0.4, halfL * 0.4]) {
          for (const px of [-b.width * 0.52, b.width * 0.52]) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(4.5, 76, 5.5), vMat);
            col.position.set(px, 36, tz);
            g.add(col);
          }
          for (const cy of [32, 52, 70]) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(b.width + 4.5, 3.4, 4.0), vMat);
            bar.position.set(0, cy, tz);
            g.add(bar);
          }
        }
      } else if (b.style === 'rfk') {
        // RFK (TRIBOROUGH) 3-WAY INTERCHANGE: Suspension span + Vertical Lift Towers + Bronx Branch!
        for (const tz of [-halfL * 0.35, halfL * 0.35]) {
          for (const px of [-b.width * 0.48, b.width * 0.48]) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(2.6, 40, 3.2), matDarkSteel);
            col.position.set(px, 18, tz);
            g.add(col);
          }
          const bar = new THREE.Mesh(new THREE.BoxGeometry(b.width + 2, 2.5, 2.5), matDarkSteel);
          bar.position.set(0, 37, tz);
          g.add(bar);
        }
        // North Y-branch deck connecting mid-interchange straight into the Bronx
        const mx = (b.x1 + b.x2) * 0.5, mz = (b.z1 + b.z2) * 0.5;
        const bx = b.branchX - mx, bz = b.branchZ - mz;
        const blen = Math.hypot(bx, bz);
        const branchDeck = new THREE.Mesh(new THREE.BoxGeometry(15, 1.4, blen + 28), deckRoadMat);
        branchDeck.position.set((mx + b.branchX) * 0.5, b.deckY * 0.75, (mz + b.branchZ) * 0.5);
        branchDeck.rotation.y = Math.atan2(bx, bz);
        scene.add(branchDeck);
      }

      scene.add(g);
    }
  }

  // ---- 7. Instanced Trees (Central Park, Flushing Meadows, Staten Island, Brooklyn Heights) ----
  {
    const trees = [];
    const addTrees = (x1, x2, z1, z2, count, avoidLake = false) => {
      for (let i = 0; i < count; i++) {
        const x = x1 + rnd() * (x2 - x1);
        const z = z1 + rnd() * (z2 - z1);
        if (avoidLake && (Math.hypot(x + 22, z + 295) < 35 || Math.hypot(x + 8, z + 395) < 39)) continue;
        if (Math.hypot(x - 595, z + 185) < 42) continue;
        trees.push({ x, z, s: 0.75 + rnd() * 0.75, autumn: rnd() < 0.22 });
      }
    };
    addTrees(-112, 80, -468, -225, 190, true); // Central Park dense canopy
    addTrees(480, 710, -305, -70, 95, false);  // Flushing Meadows Park
    addTrees(-505, -285, 685, 880, 80, false); // Staten Island hills
    addTrees(262, 315, 310, 455, 28, false);   // Brooklyn Heights Promenade

    const trunkGeo = new THREE.CylinderGeometry(0.35, 0.55, 4.2, 6);
    const crownGeo = new THREE.IcosahedronGeometry(3.3, 1);
    const matTrunk = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.92 });
    const matLeafGreen = new THREE.MeshStandardMaterial({ color: '#276332', roughness: 0.85 });
    const matLeafAutumn = new THREE.MeshStandardMaterial({ color: '#b46224', roughness: 0.85 });

    const imTrunk = new THREE.InstancedMesh(trunkGeo, matTrunk, trees.length);
    const greenTrees = trees.filter((t) => !t.autumn);
    const autumnTrees = trees.filter((t) => t.autumn);
    const imGreen = new THREE.InstancedMesh(crownGeo, matLeafGreen, greenTrees.length);
    const imAutumn = new THREE.InstancedMesh(crownGeo, matLeafAutumn, autumnTrees.length);

    trees.forEach((tr, i) => {
      dummy.position.set(tr.x, 2.1 * tr.s, tr.z);
      dummy.scale.set(tr.s, tr.s, tr.s);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.updateMatrix();
      imTrunk.setMatrixAt(i, dummy.matrix);
    });
    greenTrees.forEach((tr, i) => {
      dummy.position.set(tr.x, 5.6 * tr.s, tr.z);
      dummy.scale.set(tr.s * 1.15, tr.s * 0.95, tr.s * 1.15);
      dummy.rotation.set(0, i * 1.1, 0);
      dummy.updateMatrix();
      imGreen.setMatrixAt(i, dummy.matrix);
    });
    autumnTrees.forEach((tr, i) => {
      dummy.position.set(tr.x, 5.6 * tr.s, tr.z);
      dummy.scale.set(tr.s * 1.15, tr.s * 0.95, tr.s * 1.15);
      dummy.rotation.set(0, i * 1.3, 0);
      dummy.updateMatrix();
      imAutumn.setMatrixAt(i, dummy.matrix);
    });
    scene.add(imTrunk, imGreen, imAutumn);
  }

  // ---- 8. Instanced NYC Streetlights along Avenues & Waterfronts ----
  {
    const lamps = [];
    for (let z = -540; z <= 310; z += 44) {
      for (const x of [-83, -12, 53]) lamps.push({ x, z });
    }
    for (let z = 45; z <= 475; z += 48) {
      lamps.push({ x: 262, z });
      lamps.push({ x: 345, z });
    }
    for (let x = 275; x <= 685; x += 55) lamps.push({ x, z: -133 });
    for (let x = -30; x <= 410; x += 55) lamps.push({ x, z: -528 });

    const poleGeo = new THREE.CylinderGeometry(0.16, 0.22, 7.6, 6);
    const bulbGeo = new THREE.SphereGeometry(0.58, 7, 7);
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffdfa0' });
    streetLampGlowMats.push(bulbMat);

    const imPole = new THREE.InstancedMesh(poleGeo, matDarkSteel, lamps.length);
    const imBulb = new THREE.InstancedMesh(bulbGeo, bulbMat, lamps.length);
    lamps.forEach((l, i) => {
      dummy.position.set(l.x, 3.8, l.z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      imPole.setMatrixAt(i, dummy.matrix);
      dummy.position.set(l.x, 7.7, l.z);
      dummy.updateMatrix();
      imBulb.setMatrixAt(i, dummy.matrix);
    });
    scene.add(imPole, imBulb);
  }

  return {
    colliders,
    nightWindowMats,
    billboardMats,
    streetLampGlowMats,
    neonSignMats,
    waterMesh,
    update(dt, t) {
      if (lighthouseBeam) lighthouseBeam.rotation.y += dt * 0.85;
      if (textures.water) {
        textures.water.offset.x = (t * 0.015) % 1;
        textures.water.offset.y = (t * 0.01) % 1;
      }
    }
  };
}
