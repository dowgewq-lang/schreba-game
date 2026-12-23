import * as THREE from 'three';

// =========================================================================
// 6 Original Stylized 3D New York Characters + Story NPCs + Player Sedan
// =========================================================================

export const CHARACTER_BIOS = {
  mason: {
    id: 'mason',
    name: 'Мейсон Рид',
    role: 'Инженер-геодезист (Главный герой)',
    color: '#38bdf8',
    coat: '#1e3a5f',
    inner: '#64748b',
    pants: '#1e293b',
    skin: '#e0b394',
    hair: '#29221d',
    accent: '#92400e', // leather messenger satchel
    bio: 'Бывший городской инженер-геодезист. Ищет пропавшего брата Дэвида и распутывает заговор вокруг энергосети пяти боро.'
  },
  clara: {
    id: 'clara',
    name: 'Клара Вэнс',
    role: 'Журналистка-расследователь (Квинс)',
    color: '#fb7185',
    coat: '#7f1d1d', // burgundy trench coat
    inner: '#f1f5f9',
    pants: '#1f2937',
    skin: '#eac2a6',
    hair: '#1c1917',
    accent: '#fde047', // press badge / camera
    bio: 'Упрямая журналистка из Квинса. Помогает раскопать правду, но скрывает личную причину ненависти к корпорации Кросса.'
  },
  cross: {
    id: 'cross',
    name: 'Виктор Кросс',
    role: 'Застройщик и бывший наставник',
    color: '#f59e0b',
    coat: '#18181b', // tailored charcoal cashmere coat
    inner: '#e2e8f0',
    pants: '#0f172a',
    skin: '#d9ae90',
    hair: '#94a3b8', // silver-streaked
    accent: '#dc2626', // crimson tie
    bio: 'Харизматичный архитектор крупных проектов на берегах Ист-Ривер. Предлагает сделки, от которых почти невозможно отказаться.'
  },
  eddie: {
    id: 'eddie',
    name: 'Эдди Моралес',
    role: 'Ветеран-механик старого депо (Бронкс)',
    color: '#4ade80',
    coat: '#3f4a3c', // olive-brown MTA coveralls
    inner: '#d97706', // amber utility vest
    pants: '#2c332b',
    skin: '#c6906b',
    hair: '#3f3f46',
    accent: '#f59e0b', // cap & wrench
    bio: 'Знает заброшенные тоннели и городские коммуникации Нью-Йорка лучше любых официальных архивов.'
  },
  nora: {
    id: 'nora',
    name: 'Нора Чэнь',
    role: 'Специалист по энергосетям (Чайнатаун)',
    color: '#22d3ee',
    coat: '#111827', // sleek black tech parka
    inner: '#06b6d4', // cyan trim
    pants: '#0f172a',
    skin: '#ecc6a8',
    hair: '#09090b',
    accent: '#22d3ee', // glowing tablet
    bio: 'Гений закрытых реестров и городских подстанций. Незаменимый союзник, но всегда играет на несколько фронтов.'
  },
  callahan: {
    id: 'callahan',
    name: 'Фрэнк Каллахан',
    role: 'Детектив NYPD (Бруклин-Хайтс)',
    color: '#c084fc',
    coat: '#8c7a62', // rumpled tan trench coat
    inner: '#cbd5e1',
    pants: '#1e293b',
    skin: '#deb092',
    hair: '#64748b',
    accent: '#facc15', // detective shield
    bio: 'Уставший детектив из Бруклин-Хайтс. Не верит Мейсону с порога, но сам давно сыт по горло грязными схемами наверху.'
  },
  courier: {
    id: 'courier',
    name: 'Курьер Кросса',
    role: 'Посыльный с закрытого терминала',
    color: '#f97316',
    coat: '#27272a',
    inner: '#f97316',
    pants: '#18181b',
    skin: '#d4a382',
    hair: '#18181b',
    accent: '#f97316',
    bio: 'Переносит зашифрованные накопители между Чайнатауном и башней Кросса.'
  },
  witness: {
    id: 'witness',
    name: 'Диспетчер Росс',
    role: 'Свидетель из порта Статен-Айленд',
    color: '#93c5fd',
    coat: '#1e3a8a',
    inner: '#94a3b8',
    pants: '#1e293b',
    skin: '#d8ab8c',
    hair: '#475569',
    accent: '#38bdf8',
    bio: 'Оформлял ночную разгрузку секретного контейнера в ночь исчезновения Дэвида.'
  }
};

export function createCharacterMesh(charId, showBeacon = false) {
  const bio = CHARACTER_BIOS[charId] || CHARACTER_BIOS.mason;
  const root = new THREE.Group();

  const matCoat = new THREE.MeshStandardMaterial({ color: bio.coat, roughness: 0.68, metalness: 0.12 });
  const matInner = new THREE.MeshStandardMaterial({ color: bio.inner, roughness: 0.72 });
  const matPants = new THREE.MeshStandardMaterial({ color: bio.pants, roughness: 0.8 });
  const matSkin = new THREE.MeshStandardMaterial({ color: bio.skin, roughness: 0.65 });
  const matHair = new THREE.MeshStandardMaterial({ color: bio.hair, roughness: 0.75 });
  const matAccent = new THREE.MeshStandardMaterial({
    color: bio.accent,
    emissive: bio.accent,
    emissiveIntensity: charId === 'nora' ? 0.55 : 0.12,
    roughness: 0.45
  });

  // Legs (articulated pivots)
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.15, 0.84, 0);
  const lMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.84, 0.24), matPants);
  lMesh.position.y = -0.42;
  leftLeg.add(lMesh);
  root.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.15, 0.84, 0);
  const rMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.84, 0.24), matPants);
  rMesh.position.y = -0.42;
  rightLeg.add(rMesh);
  root.add(rightLeg);

  // Torso / Trenchcoat / Jacket
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.86, 0.34), matCoat);
  torso.position.y = 1.28;
  root.add(torso);

  // Coat skirt for Clara, Cross, Callahan
  if (charId === 'clara' || charId === 'cross' || charId === 'callahan') {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.46, 8), matCoat);
    skirt.position.y = 0.74;
    root.add(skirt);
  }

  // Front inner shirt/vest/tie detail
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.36), matInner);
  chest.position.y = 1.32;
  root.add(chest);

  // Character-specific signature prop
  if (charId === 'mason') {
    // Surveyor leather satchel strap across torso
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.32), matAccent);
    bag.position.set(0.36, 1.0, 0.02);
    root.add(bag);
  } else if (charId === 'nora') {
    // Glowing cyan collar trim & handheld tablet
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.04, 6, 14), matAccent);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.7;
    root.add(collar);
  } else if (charId === 'callahan' || charId === 'clara') {
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.05), matAccent);
    badge.position.set(-0.16, 1.42, 0.19);
    root.add(badge);
  } else if (charId === 'cross') {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.04), matAccent);
    tie.position.set(0, 1.32, 0.19);
    root.add(tie);
  }

  // Arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.4, 1.62, 0);
  const laMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.2), matCoat);
  laMesh.position.y = -0.32;
  leftArm.add(laMesh);
  root.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.4, 1.62, 0);
  const raMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.2), matCoat);
  raMesh.position.y = -0.32;
  rightArm.add(raMesh);
  root.add(rightArm);

  // Head + Hair/Cap
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.4, 0.36), matSkin);
  head.position.y = 1.94;
  root.add(head);

  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.4, charId === 'clara' ? 0.34 : 0.18, 0.4), matHair);
  hair.position.set(0, charId === 'clara' ? 2.02 : 2.1, -0.02);
  root.add(hair);

  if (charId === 'eddie') {
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.24), matAccent);
    brim.position.set(0, 2.08, 0.2);
    root.add(brim);
  }

  // Subtle interactive halo ring under NPC feet
  let ring = null;
  if (showBeacon) {
    ring = new THREE.Mesh(
      new THREE.RingGeometry(0.8, 1.05, 24),
      new THREE.MeshBasicMaterial({ color: bio.color, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    root.add(ring);
  }

  return {
    root,
    bio,
    ring,
    animate(t, moving = false, speedFactor = 1) {
      if (moving) {
        const sw = Math.sin(t * 9.5 * speedFactor) * 0.55;
        leftLeg.rotation.x = sw;
        rightLeg.rotation.x = -sw;
        leftArm.rotation.x = -sw * 0.75;
        rightArm.rotation.x = sw * 0.75;
      } else {
        leftLeg.rotation.x *= 0.85;
        rightLeg.rotation.x *= 0.85;
        leftArm.rotation.x = Math.sin(t * 1.8) * 0.05;
        rightArm.rotation.x = -Math.sin(t * 1.8) * 0.05;
      }
      if (ring) {
        const s = 1 + 0.12 * Math.sin(t * 3.5);
        ring.scale.set(s, s, 1);
      }
    }
  };
}

// Player's Drivable NYC Sedan / Undercover Cruiser (toggleable with [F]!)
export function createPlayerCar() {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.24, metalness: 0.72 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#090d16', roughness: 0.12, metalness: 0.9 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.9, roughness: 0.2 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 4.7), bodyMat);
  chassis.position.y = 0.75;
  g.add(chassis);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.75, 2.3), bodyMat);
  cabin.position.set(0, 1.48, -0.15);
  g.add(cabin);
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 2.0), glassMat);
  win.position.set(0, 1.48, -0.15);
  g.add(win);
  const hl = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 0.14), new THREE.MeshBasicMaterial({ color: '#fef9c3' }));
  hl.position.set(0, 0.76, 2.38);
  const tl = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 0.14), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
  tl.position.set(0, 0.76, -2.38);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.2, 0.2), chromeMat);
  bumper.position.set(0, 0.42, 2.35);
  g.add(hl, tl, bumper);

  g.visible = false;
  return g;
}
