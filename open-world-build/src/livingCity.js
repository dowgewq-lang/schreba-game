import * as THREE from 'three';
import { sampleBridgeHeight, WATER_Y } from './worldMap.js';

// =========================================================================
// Living NYC Simulation:
// - Yellow Taxis, MTA Buses, Delivery Vans, NYPD Police Cruisers (flashing lights!)
// - Elevated Subway Trains (Bronx Viaducts + Manhattan Bridge lower tracks!)
// - Orange Staten Island Ferry cruising Upper NY Bay past Statue of Liberty
// - Sidewalk & Park Pedestrians reacting to rain (umbrellas!) and blackout (panic!)
// - Rising Manhole Steam Vents
// =========================================================================

export function createLivingCity(scene, textures) {
  const dummy = new THREE.Object3D();

  // ---- 1. Traffic Vehicles (Taxis, Buses, Vans, NYPD Police Cars) ----
  const routes = [
    // Manhattan Avenues
    { x1: -72, z1: -560, x2: -72, z2: 310, lanes: [3.2, -3.2] },
    { x1: -20, z1: -560, x2: -20, z2: 310, lanes: [3.2, -3.2] },
    { x1: 45, z1: -560, x2: 45, z2: 310, lanes: [3.2, -3.2] },
    // Cross-bridge routes!
    { x1: 95, z1: 235, x2: 295, z2: 235, lanes: [3.5, -3.5], bridge: true },    // Brooklyn Bridge
    { x1: 95, z1: 175, x2: 295, z2: 175, lanes: [3.5, -3.5], bridge: true },    // Manhattan Bridge
    { x1: 95, z1: 82, x2: 295, z2: 82, lanes: [3.5, -3.5], bridge: true },      // Williamsburg Bridge
    { x1: 95, z1: -140, x2: 295, z2: -140, lanes: [3.5, -3.5], bridge: true },  // Queensboro Bridge
    { x1: -330, z1: -550, x2: -115, z2: -550, lanes: [4.0, -4.0], bridge: true }, // GWB
    { x1: -120, z1: 615, x2: 265, z2: 520, lanes: [4.0, -4.0], bridge: true },  // Verrazzano
    // Brooklyn, Queens & Bronx Avenues
    { x1: 338, z1: 40, x2: 338, z2: 500, lanes: [3.0, -3.0] },
    { x1: 365, z1: -335, x2: 365, z2: 5, lanes: [3.0, -3.0] },
    { x1: -40, z1: -535, x2: 410, z2: -535, lanes: [3.0, -3.0] }
  ];

  const vehicles = [];
  const types = ['taxi', 'taxi', 'taxi', 'van', 'bus', 'police'];
  routes.forEach((rt, rIdx) => {
    const count = rt.bridge ? 4 : 6;
    for (let i = 0; i < count; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      const laneOff = dir > 0 ? rt.lanes[0] : rt.lanes[1];
      const type = types[(rIdx * 7 + i) % types.length];
      vehicles.push({
        rt,
        dir,
        laneOff,
        type,
        t: (i / count + (rIdx * 0.17)) % 1,
        speed: type === 'bus' ? 11 : (type === 'police' ? 22 : 16 + (i % 3) * 2.5)
      });
    }
  });

  // Create articulated lightweight vehicle meshes per vehicle (clean silhouette + headlights + police beacons!)
  const matTaxi = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.32, metalness: 0.35 });
  const matBus = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.38, metalness: 0.25 });
  const matBusStripe = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.35 });
  const matVan = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.5 });
  const matPolice = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3, metalness: 0.3 });
  const matGlassCar = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.15, metalness: 0.85 });
  const matHeadlight = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const matTaillight = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const policeRedMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const policeBlueMat = new THREE.MeshBasicMaterial({ color: '#3b82f6' });

  const carGroup = new THREE.Group();
  const policeCars = [];
  vehicles.forEach((v) => {
    const g = new THREE.Group();
    if (v.type === 'bus') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.7, 9.2), matBus);
      body.position.y = 1.65;
      g.add(body);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.7, 9.24), matBusStripe);
      stripe.position.y = 1.1;
      g.add(stripe);
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.9, 7.6), matGlassCar);
      win.position.y = 2.25;
      g.add(win);
    } else if (v.type === 'van') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 5.2), matVan);
      body.position.y = 1.35;
      g.add(body);
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.75, 1.4), matGlassCar);
      win.position.set(0, 1.9, 1.6);
      g.add(win);
    } else {
      const mat = v.type === 'taxi' ? matTaxi : matPolice;
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.85, 4.4), mat);
      body.position.y = 0.75;
      g.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.75, 2.2), mat);
      cabin.position.set(0, 1.45, -0.1);
      g.add(cabin);
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.55, 1.9), matGlassCar);
      win.position.set(0, 1.45, -0.1);
      g.add(win);
      if (v.type === 'taxi') {
        const sign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.25, 0.35), matHeadlight);
        sign.position.set(0, 1.95, 0);
        g.add(sign);
      } else {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.28, 4.42), matBusStripe);
        stripe.position.y = 0.75;
        g.add(stripe);
        const lRed = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.32), policeRedMat);
        lRed.position.set(-0.35, 1.96, 0);
        const lBlue = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.32), policeBlueMat);
        lBlue.position.set(0.35, 1.96, 0);
        g.add(lRed, lBlue);
        policeCars.push({ lRed, lBlue });
      }
    }
    const zHalf = v.type === 'bus' ? 4.65 : (v.type === 'van' ? 2.65 : 2.25);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.26, 0.14), matHeadlight);
    hl.position.set(0, 0.72, zHalf);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.24, 0.14), matTaillight);
    tl.position.set(0, 0.72, -zHalf);
    g.add(hl, tl);
    v.mesh = g;
    carGroup.add(g);
  });
  scene.add(carGroup);

  // ---- 2. Elevated & Bridge Subway Trains (Bronx Viaducts + Manhattan Bridge!) ----
  const trainMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.78, roughness: 0.25 });
  const trainWinMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
  const trainStripeMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.4 });

  function buildSubwayTrain() {
    const g = new THREE.Group();
    for (let c = 0; c < 4; c++) {
      const car = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.1, 11.2), trainMat);
      car.position.set(0, 1.65, (c - 1.5) * 12.2);
      g.add(car);
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.86, 1.0, 9.6), trainWinMat);
      win.position.set(0, 2.0, (c - 1.5) * 12.2);
      g.add(win);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.4, 11.2), trainStripeMat);
      stripe.position.set(0, 1.1, (c - 1.5) * 12.2);
      g.add(stripe);
    }
    scene.add(g);
    return g;
  }

  const trains = [
    { mesh: buildSubwayTrain(), x1: -50, z1: -535, x2: 430, z2: -535, y: 13.0, t: 0.1, speed: 0.065, dir: 1 },
    { mesh: buildSubwayTrain(), x1: 180, z1: -770, x2: 180, z2: -460, y: 13.0, t: 0.6, speed: 0.08, dir: -1 },
    { mesh: buildSubwayTrain(), x1: 118, z1: 175, x2: 264, z2: 175, y: 10.2, t: 0.25, speed: 0.11, dir: 1 } // Manhattan Bridge lower deck!
  ];

  // ---- 3. Iconic Orange Staten Island Ferry (Cruising Upper NY Bay past Statue of Liberty!) ----
  const ferry = new THREE.Group();
  {
    const orangeMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.42, metalness: 0.2 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.45 });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(14, 3.8, 42), orangeMat);
    hull.position.y = 1.9;
    ferry.add(hull);
    const deck2 = new THREE.Mesh(new THREE.BoxGeometry(12.6, 3.2, 34), orangeMat);
    deck2.position.y = 5.4;
    ferry.add(deck2);
    const winBand = new THREE.Mesh(new THREE.BoxGeometry(12.9, 1.3, 30), trainWinMat);
    winBand.position.y = 5.6;
    ferry.add(winBand);
    const bridgeHouse = new THREE.Mesh(new THREE.BoxGeometry(9.5, 2.8, 18), whiteMat);
    bridgeHouse.position.y = 8.4;
    ferry.add(bridgeHouse);
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 4.2, 10), matGlassCar);
    funnel.position.y = 11.4;
    ferry.add(funnel);
    scene.add(ferry);
  }
  const ferryState = {
    x1: -62, z1: 355,   // Whitehall Battery Park Manhattan slip
    x2: -155, z2: 545,  // St. George Staten Island slip
    t: 0.35,
    dir: 1,
    controlledByChapter: false,
    pos: new THREE.Vector3(-100, WATER_Y + 0.3, 445),
    yaw: 0
  };

  // ---- 4. Reactive Sidewalk & Park Pedestrians (Instanced + Umbrellas in Rain!) ----
  const pedZones = [
    { x1: -60, x2: 30, z1: -115, z2: -55, count: 28 },  // Times Square & Midtown
    { x1: 15, x2: 85, z1: 60, z2: 145, count: 24 },     // Chinatown & SoHo
    { x1: -65, x2: 45, z1: -410, z2: -240, count: 24 }, // Central Park
    { x1: 270, x2: 365, z1: 190, z2: 410, count: 20 },  // DUMBO & Brooklyn Heights
    { x1: 520, x2: 660, z1: -245, z2: -120, count: 14 }, // Flushing Meadows
    { x1: 120, x2: 360, z1: -560, z2: -475, count: 14 }  // Bronx
  ];
  const peds = [];
  let pSeed = 1;
  const prnd = () => ((pSeed = (pSeed * 16807) % 2147483647) - 1) / 2147483646;
  for (const z of pedZones) {
    for (let i = 0; i < z.count; i++) {
      peds.push({
        x: z.x1 + prnd() * (z.x2 - z.x1),
        z: z.z1 + prnd() * (z.z2 - z.z1),
        dir: prnd() * Math.PI * 2,
        speed: 1.5 + prnd() * 1.3,
        phase: prnd() * 10,
        zone: z
      });
    }
  }
  const pedBodyGeo = new THREE.CylinderGeometry(0.28, 0.34, 1.35, 6);
  const pedHeadGeo = new THREE.SphereGeometry(0.24, 6, 6);
  const umbGeo = new THREE.ConeGeometry(0.75, 0.34, 7);
  const imPedBody = new THREE.InstancedMesh(pedBodyGeo, new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.8 }), peds.length);
  const imPedHead = new THREE.InstancedMesh(pedHeadGeo, new THREE.MeshStandardMaterial({ color: '#e5b89b', roughness: 0.7 }), peds.length);
  const imUmbrella = new THREE.InstancedMesh(umbGeo, new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5 }), peds.length);
  imUmbrella.visible = false;
  scene.add(imPedBody, imPedHead, imUmbrella);

  // ---- 5. Manhole Steam Vents (Atmospheric NYC street steam!) ----
  const steamSites = [
    [-20, -82], [-20, -45], [45, 95], [-30, 240], [305, 225],
    [25, -135], [-75, -90], [340, 350], [180, -520]
  ];
  const steamSprites = [];
  const steamMat = new THREE.SpriteMaterial({
    map: textures.steam,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  for (const [sx, sz] of steamSites) {
    for (let k = 0; k < 3; k++) {
      const sp = new THREE.Sprite(steamMat);
      sp.position.set(sx, 1 + k * 2, sz);
      scene.add(sp);
      steamSprites.push({ sp, sx, sz, phase: k * 0.33 + sx * 0.05 });
    }
  }

  return {
    ferryState,
    ferryMesh: ferry,
    trains,
    update(dt, t, weatherMode = 'evening_dusk') {
      const isRain = weatherMode === 'rain_night' || weatherMode === 'storm_bay';
      const isBlackout = weatherMode === 'blackout_night';

      // Police car red/blue flash
      const flash = Math.floor(t * 7) % 2 === 0;
      policeRedMat.color.set(flash ? '#ff2a2a' : '#450a0a');
      policeBlueMat.color.set(flash ? '#172554' : '#38bdf8');

      // Update traffic vehicles
      for (const v of vehicles) {
        const rt = v.rt;
        const dx = rt.x2 - rt.x1, dz = rt.z2 - rt.z1;
        const len = Math.hypot(dx, dz) || 1;
        v.t = (v.t + (v.speed * dt / len) * v.dir + 1) % 1;
        const ux = dx / len, uz = dz / len;
        const px = rt.x1 + dx * v.t - uz * v.laneOff;
        const pz = rt.z1 + dz * v.t + ux * v.laneOff;
        let py = 0.1;
        if (rt.bridge) {
          const by = sampleBridgeHeight(px, pz);
          if (by !== null) py = by + 0.72;
        }
        v.mesh.position.set(px, py, pz);
        v.mesh.rotation.y = Math.atan2(dx * v.dir, dz * v.dir);
      }

      // Update subway trains
      for (const tr of trains) {
        tr.t += tr.speed * dt * tr.dir;
        if (tr.t > 1) { tr.t = 1; tr.dir = -1; }
        if (tr.t < 0) { tr.t = 0; tr.dir = 1; }
        const x = tr.x1 + (tr.x2 - tr.x1) * tr.t;
        const z = tr.z1 + (tr.z2 - tr.z1) * tr.t;
        tr.mesh.position.set(x, tr.y, z);
        tr.mesh.rotation.y = Math.atan2(tr.x2 - tr.x1, tr.z2 - tr.z1);
      }

      // Update Staten Island Ferry
      if (!ferryState.controlledByChapter) {
        ferryState.t += 0.016 * dt * ferryState.dir;
        if (ferryState.t > 1) { ferryState.t = 1; ferryState.dir = -1; }
        if (ferryState.t < 0) { ferryState.t = 0; ferryState.dir = 1; }
      }
      const fx = ferryState.x1 + (ferryState.x2 - ferryState.x1) * ferryState.t;
      const fz = ferryState.z1 + (ferryState.z2 - ferryState.z1) * ferryState.t;
      const bob = Math.sin(t * (isRain ? 2.4 : 1.1)) * (isRain ? 0.55 : 0.18);
      const roll = Math.sin(t * 1.7) * (isRain ? 0.055 : 0.014);
      ferry.position.set(fx, WATER_Y + 0.35 + bob, fz);
      ferryState.yaw = Math.atan2(ferryState.x2 - ferryState.x1, ferryState.z2 - ferryState.z1);
      ferry.rotation.set(0, ferryState.yaw, roll);
      ferryState.pos.copy(ferry.position);

      // Update Pedestrians (walk faster in rain with umbrellas; scatter during Times Square blackout!)
      imUmbrella.visible = isRain;
      const spdMult = isBlackout ? 2.4 : (isRain ? 1.55 : 1.0);
      peds.forEach((p, i) => {
        p.x += Math.sin(p.dir) * p.speed * spdMult * dt;
        p.z += Math.cos(p.dir) * p.speed * spdMult * dt;
        if (p.x < p.zone.x1 || p.x > p.zone.x2 || p.z < p.zone.z1 || p.z > p.zone.z2) {
          p.dir += Math.PI * 0.85;
          p.x = Math.max(p.zone.x1, Math.min(p.zone.x2, p.x));
          p.z = Math.max(p.zone.z1, Math.min(p.zone.z2, p.z));
        }
        const hop = Math.abs(Math.sin(t * 6.5 * spdMult + p.phase)) * 0.09;
        dummy.position.set(p.x, 0.72 + hop, p.z);
        dummy.scale.set(1, 1, 1);
        dummy.rotation.set(0, p.dir, 0);
        dummy.updateMatrix();
        imPedBody.setMatrixAt(i, dummy.matrix);

        dummy.position.set(p.x, 1.58 + hop, p.z);
        dummy.updateMatrix();
        imPedHead.setMatrixAt(i, dummy.matrix);

        if (isRain) {
          dummy.position.set(p.x, 2.15 + hop, p.z);
          dummy.updateMatrix();
          imUmbrella.setMatrixAt(i, dummy.matrix);
        }
      });
      imPedBody.instanceMatrix.needsUpdate = true;
      imPedHead.instanceMatrix.needsUpdate = true;
      if (isRain) imUmbrella.instanceMatrix.needsUpdate = true;

      // Update Manhole Steam
      for (const s of steamSprites) {
        const cyc = (t * 0.24 + s.phase) % 1;
        s.sp.position.set(s.sx + Math.sin(t + s.phase * 6) * 0.8 * cyc, 0.6 + cyc * 6.5, s.sz + cyc * 1.4);
        const sc = 1.6 + cyc * 4.4;
        s.sp.scale.set(sc, sc, 1);
      }
    }
  };
}
