// =========================================================================
// 5-Borough New York City Geography, Landmasses, Districts & Bridge Spans
// Coordinate space: X = West(-)/East(+), Z = North(-)/South(+), Y = Up
// =========================================================================

export const WATER_Y = -2.2;
export const GROUND_Y = 0;

// Rectangular island/borough ground footprints (for landmass meshes, player ground check & minimap)
export const BOROUGH_FOOTPRINTS = [
  // Manhattan (Financial District -> Midtown -> Central Park -> Upper Manhattan)
  { id: 'manhattan', name: 'Манхэттен', x1: -175, x2: 135, z1: -620, z2: 345, y: 0, color: '#2b2d36' },
  // Roosevelt Island in East River
  { id: 'roosevelt', name: 'Остров Рузвельт', x1: 178, x2: 204, z1: -235, z2: -45, y: 0, color: '#334237' },
  // Liberty Island in Upper NY Bay
  { id: 'liberty', name: 'Остров Свободы', x1: -265, x2: -215, z1: 455, z2: 505, y: 0.4, color: '#394f3c' },
  // Brooklyn (Williamsburg -> DUMBO -> Brooklyn Heights -> South Brooklyn)
  { id: 'brooklyn', name: 'Бруклин', x1: 245, x2: 640, z1: 15, z2: 560, y: 0, color: '#2d2b33' },
  // Queens (Long Island City + Flushing Meadows Park)
  { id: 'queens', name: 'Квинс', x1: 245, x2: 740, z1: -380, z2: 15, y: 0, color: '#2e3236' },
  // The Bronx (North of Harlem River)
  { id: 'bronx', name: 'Бронкс', x1: -75, x2: 455, z1: -810, z2: -430, y: 0, color: '#2c2930' },
  // Staten Island (South-West across Upper NY Bay)
  { id: 'staten', name: 'Статен-Айленд', x1: -535, x2: -105, z1: 565, z2: 910, y: 0, color: '#2e3c31' },
  // West Hudson Overlook / Palisades landing for George Washington Bridge
  { id: 'palisades', name: 'Западный берег Гудзона', x1: -435, x2: -285, z1: -610, z2: -495, y: 2.5, color: '#323f35' }
];

// Named Districts for HUD pill, Phone Map fast-travel, and Chapter placement
export const DISTRICTS = [
  { id: 'fidi', borough: 'Манхэттен', name: 'Финансовый квартал', sub: 'One WTC и набережная', x: -20, z: 265, r: 130, color: '#38bdf8' },
  { id: 'chinatown', borough: 'Манхэттен', name: 'Чайнатаун и Сохо', sub: 'Неоновые вывески и дворы', x: 35, z: 92, r: 110, color: '#fb7185' },
  { id: 'midtown', borough: 'Манхэттен', name: 'Мидтаун и Таймс-сквер', sub: 'Empire State, Chrysler, щиты', x: -25, z: -90, r: 140, color: '#facc15' },
  { id: 'centralpark', borough: 'Манхэттен', name: 'Центральный парк', sub: 'Озёра, аллеи и каменные мосты', x: -20, z: -345, r: 135, color: '#4ade80' },
  { id: 'dumbo', borough: 'Бруклин', name: 'DUMBO', sub: 'Брусчатка и склады у моста', x: 305, z: 220, r: 95, color: '#f97316' },
  { id: 'bkheights', borough: 'Бруклин', name: 'Бруклин-Хайтс', sub: 'Таунхаусы и Променад', x: 320, z: 375, r: 110, color: '#fb923c' },
  { id: 'williamsburg', borough: 'Бруклин', name: 'Уильямсбург', sub: 'Граффити, водонапорные баки и пирсы', x: 345, z: 85, r: 105, color: '#e879f9' },
  { id: 'lic', borough: 'Квинс', name: 'Лонг-Айленд-Сити', sub: 'Башни, склады и набережная', x: 345, z: -135, r: 115, color: '#22d3ee' },
  { id: 'flushing', borough: 'Квинс', name: 'Флашинг-Медоуз', sub: 'Парк и монумент Unisphere', x: 595, z: -185, r: 130, color: '#34d399' },
  { id: 'bronx', borough: 'Бронкс', name: 'Бронкс и Депо Эдди', sub: 'Эстакады метро, стадион и доки', x: 165, z: -595, r: 190, color: '#c084fc' },
  { id: 'staten', borough: 'Статен-Айленд', name: 'Статен-Айленд', sub: 'Паромный терминал, порт и маяк', x: -255, z: 685, r: 175, color: '#60a5fa' },
  { id: 'gwb', borough: 'Мост', name: 'Мост Дж. Вашингтона', sub: 'Двухъярусная переправа через Гудзон', x: -230, z: -550, r: 95, color: '#a78bfa' }
];

// 7 Iconic Bridges — each with precise endpoints, arch elevation & deck width so player/cars drive right over them!
export const BRIDGES = [
  {
    id: 'brooklyn',
    name: 'Бруклинский мост',
    style: 'gothic',
    x1: 120, z1: 235,
    x2: 262, z2: 235,
    deckY: 11,
    width: 18,
    color: '#a89f91'
  },
  {
    id: 'manhattan',
    name: 'Манхэттенский мост',
    style: 'manhattan',
    x1: 120, z1: 175,
    x2: 262, z2: 175,
    deckY: 12,
    width: 20,
    color: '#3b82c4'
  },
  {
    id: 'williamsburg',
    name: 'Вильямсбургский мост',
    style: 'truss',
    x1: 120, z1: 82,
    x2: 262, z2: 82,
    deckY: 11,
    width: 17,
    color: '#7c8594'
  },
  {
    id: 'queensboro',
    name: 'Мост Квинсборо',
    style: 'cantilever',
    x1: 120, z1: -140,
    x2: 262, z2: -140,
    deckY: 13,
    width: 18,
    color: '#8f98a6'
  },
  {
    id: 'gwb',
    name: 'Мост Джорджа Вашингтона',
    style: 'double_deck',
    x1: -315, z1: -550,
    x2: -150, z2: -550,
    deckY: 15,
    width: 22,
    color: '#94a3b8'
  },
  {
    id: 'verrazzano',
    name: 'Мост Верразано-Нарроус',
    style: 'verrazzano',
    x1: -120, z1: 615,
    x2: 265, z2: 520,
    deckY: 18,
    width: 20,
    color: '#7f8ea3'
  },
  {
    id: 'rfk',
    name: 'Развязка RFK (Triborough)',
    style: 'rfk',
    x1: 120, z1: -425,
    x2: 270, z2: -345,
    // plus branch north to Bronx!
    branchX: 195, branchZ: -440,
    deckY: 12,
    width: 16,
    color: '#8596a8'
  }
];

// Bridge height calculation so walking/driving smoothly climbs ramps onto every bridge
export function sampleBridgeHeight(x, z) {
  let bestY = null;
  for (const b of BRIDGES) {
    const dx = b.x2 - b.x1;
    const dz = b.z2 - b.z1;
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len, uz = dz / len;
    const relX = x - b.x1, relZ = z - b.z1;
    const proj = relX * ux + relZ * uz;
    const perp = Math.abs(-relX * uz + relZ * ux);
    const ramp = 36;
    if (proj >= -ramp && proj <= len + ramp && perp <= b.width * 0.58) {
      let factor = 1;
      if (proj < 0) factor = 1 + proj / ramp;
      else if (proj > len) factor = 1 - (proj - len) / ramp;
      const arch = Math.sin(Math.max(0, Math.min(1, proj / len)) * Math.PI) * 2.2;
      const y = Math.max(0, b.deckY * Math.max(0, Math.min(1, factor)) + arch * factor);
      if (bestY === null || y > bestY) bestY = y;
    }
    // RFK north ramp to Bronx
    if (b.id === 'rfk') {
      const mx = (b.x1 + b.x2) * 0.5;
      const mz = (b.z1 + b.z2) * 0.5;
      const bx = b.branchX - mx, bz = b.branchZ - mz;
      const blen = Math.hypot(bx, bz) || 1;
      const bux = bx / blen, buz = bz / blen;
      const r2x = x - mx, r2z = z - mz;
      const p2 = r2x * bux + r2z * buz;
      const pe2 = Math.abs(-r2x * buz + r2z * bux);
      if (p2 >= -10 && p2 <= blen + 32 && pe2 <= 9.5) {
        const f2 = p2 <= blen ? 1 : Math.max(0, 1 - (p2 - blen) / 32);
        const y2 = b.deckY * f2;
        if (bestY === null || y2 > bestY) bestY = y2;
      }
    }
  }
  return bestY;
}

// Compute terrain height at (x, z), returning { y, onLand, onBridge }
export function sampleWorldHeight(x, z) {
  const bridgeY = sampleBridgeHeight(x, z);
  if (bridgeY !== null && bridgeY > 0.2) {
    return { y: bridgeY, onLand: true, onBridge: true };
  }
  for (const fp of BOROUGH_FOOTPRINTS) {
    if (x >= fp.x1 && x <= fp.x2 && z >= fp.z1 && z <= fp.z2) {
      let y = fp.y;
      // Gentle rolling green hills in Staten Island interior
      if (fp.id === 'staten' && x < -275 && z > 665) {
        const h = Math.sin((x + 380) * 0.025) * Math.cos((z - 770) * 0.025);
        y += Math.max(0, h * 9.5 + 4.5);
      }
      // Subtle hills in Central Park
      if (fp.id === 'manhattan' && x > -115 && x < 85 && z > -470 && z < -220) {
        const dx = (x + 15) / 95, dz = (z + 345) / 115;
        const edge = Math.max(0, 1 - (dx * dx + dz * dz));
        y += edge * (Math.sin(x * 0.05) * Math.cos(z * 0.04) * 1.4 + 0.8);
      }
      if (bridgeY !== null) y = Math.max(y, bridgeY);
      return { y, onLand: true, onBridge: false };
    }
  }
  if (bridgeY !== null) {
    return { y: bridgeY, onLand: true, onBridge: true };
  }
  return { y: WATER_Y, onLand: false, onBridge: false };
}

export function getDistrictAt(x, z) {
  let best = DISTRICTS[0];
  let bestDist = Infinity;
  for (const d of DISTRICTS) {
    const dist = Math.hypot(x - d.x, z - d.z) - d.r * 0.35;
    if (dist < bestDist) {
      bestDist = dist;
      best = d;
    }
  }
  return best;
}
