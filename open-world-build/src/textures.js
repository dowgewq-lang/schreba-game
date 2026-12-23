import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTex(canvas, repeatX = 1, repeatY = 1, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Seeded deterministic PRNG for consistent crisp facades
function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createNYCTextures() {
  const textures = {};

  // 1. Glass Skyscraper Facade (Midtown / FiDi / Hudson Yards) + Emissive Window Map
  {
    const w = 256, h = 512;
    const cDiff = makeCanvas(w, h);
    const ctx = cDiff.getContext('2d');
    const cEm = makeCanvas(w, h);
    const ectx = cEm.getContext('2d');
    const rnd = mulberry32(101);

    // Base curtain glass gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1e2c3d');
    bg.addColorStop(0.5, '#293d54');
    bg.addColorStop(1, '#182433');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    const cols = 8, rows = 20;
    const cw = w / cols, rh = h / rows;

    for (let r = 0; r < rows; r++) {
      const floorLit = rnd() < 0.56;
      for (let col = 0; col < cols; col++) {
        const x = col * cw + 3;
        const y = r * rh + 4;
        const ww = cw - 6;
        const wh = rh - 8;
        const lit = floorLit ? rnd() < 0.72 : rnd() < 0.22;
        if (lit) {
          const warm = rnd();
          const colStr = warm < 0.58 ? '#ffe7b3' : (warm < 0.85 ? '#c7e8ff' : '#ffd28a');
          ctx.fillStyle = colStr;
          ctx.fillRect(x, y, ww, wh);
          ectx.fillStyle = colStr;
          ectx.fillRect(x, y, ww, wh);
          // Subtle blind / interior silhouette
          if (rnd() < 0.45) {
            ctx.fillStyle = 'rgba(20, 28, 42, 0.32)';
            ctx.fillRect(x, y, ww, wh * (0.25 + rnd() * 0.35));
            ectx.fillStyle = 'rgba(0,0,0,0.45)';
            ectx.fillRect(x, y, ww, wh * 0.35);
          }
        } else {
          ctx.fillStyle = rnd() < 0.5 ? '#26384d' : '#1b2838';
          ctx.fillRect(x, y, ww, wh);
        }
      }
      // Horizontal floor slab spandrel
      ctx.fillStyle = '#121a24';
      ctx.fillRect(0, r * rh, w, 3);
    }
    // Vertical steel mullions
    ctx.fillStyle = 'rgba(130, 165, 200, 0.28)';
    for (let col = 0; col <= cols; col++) {
      ctx.fillRect(col * cw - 1, 0, 2, h);
    }

    textures.glassDiff = finalizeTex(cDiff, 1, 1, true);
    textures.glassEm = finalizeTex(cEm, 1, 1, true);
  }

  // 2. Art Deco Limestone (Empire State / Chrysler / Midtown Towers)
  {
    const w = 256, h = 512;
    const cDiff = makeCanvas(w, h);
    const ctx = cDiff.getContext('2d');
    const cEm = makeCanvas(w, h);
    const ectx = cEm.getContext('2d');
    const rnd = mulberry32(202);

    ctx.fillStyle = '#8b8378';
    ctx.fillRect(0, 0, w, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // Subtle limestone vertical piers
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#9c9488';
      ctx.fillRect(x, 0, 8, h);
      ctx.fillStyle = '#736c62';
      ctx.fillRect(x + 8, 0, 3, h);
    }
    const cols = 8, rows = 22;
    const cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const x = col * cw + 10;
        const y = r * rh + 4;
        const ww = cw - 14;
        const wh = rh - 8;
        const lit = rnd() < 0.42;
        if (lit) {
          const c = rnd() < 0.72 ? '#ffdf9e' : '#e0f2fe';
          ctx.fillStyle = c;
          ctx.fillRect(x, y, ww, wh);
          ectx.fillStyle = c;
          ectx.fillRect(x, y, ww, wh);
        } else {
          ctx.fillStyle = '#2b2b32';
          ctx.fillRect(x, y, ww, wh);
        }
      }
    }
    textures.decoDiff = finalizeTex(cDiff, 1, 1, true);
    textures.decoEm = finalizeTex(cEm, 1, 1, true);
  }

  // 3. Brooklyn Brick / DUMBO Warehouse / Bronx Brick + Fire Escape Hint
  {
    const w = 256, h = 256;
    const cDiff = makeCanvas(w, h);
    const ctx = cDiff.getContext('2d');
    const cEm = makeCanvas(w, h);
    const ectx = cEm.getContext('2d');
    const rnd = mulberry32(303);

    ctx.fillStyle = '#6c3b2e';
    ctx.fillRect(0, 0, w, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // Brick courses
    for (let y = 0; y < h; y += 8) {
      const off = ((y / 8) % 2) * 10;
      for (let x = -10; x < w + 10; x += 20) {
        const shade = Math.floor((rnd() - 0.5) * 26);
        ctx.fillStyle = `rgb(${112 + shade}, ${58 + Math.floor(shade * 0.5)}, ${45 + Math.floor(shade * 0.4)})`;
        ctx.fillRect(x + off, y, 18, 6);
      }
    }
    // Stone lintels & arched industrial windows
    const cols = 4, rows = 5;
    const cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const x = col * cw + 12;
        const y = r * rh + 10;
        const ww = cw - 24;
        const wh = rh - 18;
        ctx.fillStyle = '#473d38';
        ctx.fillRect(x - 3, y - 4, ww + 6, 4);
        ctx.fillRect(x - 2, y + wh, ww + 4, 3);
        const lit = rnd() < 0.48;
        if (lit) {
          const c = rnd() < 0.8 ? '#ffcf7d' : '#fff0c8';
          ctx.fillStyle = c;
          ctx.fillRect(x, y, ww, wh);
          ectx.fillStyle = c;
          ectx.fillRect(x, y, ww, wh);
          // Window mullions
          ctx.fillStyle = '#2d2320';
          ctx.fillRect(x + ww / 2 - 1, y, 2, wh);
          ctx.fillRect(x, y + wh / 2 - 1, ww, 2);
        } else {
          ctx.fillStyle = '#1f232c';
          ctx.fillRect(x, y, ww, wh);
        }
      }
    }
    // Cast-iron fire escape zigzag on right half
    ctx.strokeStyle = '#17191d';
    ctx.lineWidth = 2.5;
    for (let r = 0; r < rows; r++) {
      const y = r * rh + rh - 9;
      ctx.strokeRect(w * 0.52, y - 9, w * 0.42, 9);
      if (r < rows - 1) {
        ctx.beginPath();
        ctx.moveTo(w * 0.56, y);
        ctx.lineTo(w * 0.88, y + rh - 9);
        ctx.stroke();
      }
    }

    textures.brickDiff = finalizeTex(cDiff, 1, 1, true);
    textures.brickEm = finalizeTex(cEm, 1, 1, true);
  }

  // 4. Chinatown / SoHo Cast-Iron Storefront + Warm Neon Awning
  {
    const w = 256, h = 256;
    const cDiff = makeCanvas(w, h);
    const ctx = cDiff.getContext('2d');
    const cEm = makeCanvas(w, h);
    const ectx = cEm.getContext('2d');
    const rnd = mulberry32(404);

    ctx.fillStyle = '#5f554c';
    ctx.fillRect(0, 0, w, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // Upper cast-iron floors
    const cols = 4, rows = 4;
    const cw = w / cols, rh = (h - 58) / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = '#4a423b';
      ctx.fillRect(0, r * rh, w, 4);
      for (let col = 0; col < cols; col++) {
        const x = col * cw + 10;
        const y = r * rh + 8;
        const ww = cw - 20;
        const wh = rh - 14;
        const lit = rnd() < 0.52;
        if (lit) {
          const c = rnd() < 0.65 ? '#ffd485' : '#ffb8a0';
          ctx.fillStyle = c;
          ctx.fillRect(x, y, ww, wh);
          ectx.fillStyle = c;
          ectx.fillRect(x, y, ww, wh);
        } else {
          ctx.fillStyle = '#202229';
          ctx.fillRect(x, y, ww, wh);
        }
      }
    }
    // Ground floor vibrant storefront + glowing awning
    ctx.fillStyle = '#271a1c';
    ctx.fillRect(0, h - 58, w, 58);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(6, h - 56, w - 12, 13);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(14, h - 38, w - 28, 30);
    ectx.fillStyle = '#fde68a';
    ectx.fillRect(14, h - 38, w - 28, 30);
    ectx.fillStyle = '#fb7185';
    ectx.fillRect(10, h - 54, w - 20, 7);

    textures.sohoDiff = finalizeTex(cDiff, 1, 1, true);
    textures.sohoEm = finalizeTex(cEm, 1, 1, true);
  }

  // 5. Brooklyn Heights Brownstone Facade
  {
    const w = 256, h = 256;
    const cDiff = makeCanvas(w, h);
    const ctx = cDiff.getContext('2d');
    const cEm = makeCanvas(w, h);
    const ectx = cEm.getContext('2d');
    const rnd = mulberry32(505);

    ctx.fillStyle = '#62473b';
    ctx.fillRect(0, 0, w, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // Cornice at top
    ctx.fillStyle = '#473329';
    ctx.fillRect(0, 0, w, 14);
    for (let x = 8; x < w; x += 18) {
      ctx.fillStyle = '#382720';
      ctx.fillRect(x, 10, 8, 8);
    }
    const cols = 3, rows = 4;
    const cw = w / cols, rh = (h - 24) / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const x = col * cw + 18;
        const y = 22 + r * rh + 10;
        const ww = cw - 36;
        const wh = rh - 18;
        ctx.fillStyle = '#49352c';
        ctx.fillRect(x - 4, y - 5, ww + 8, 5);
        const lit = rnd() < 0.55;
        if (lit) {
          ctx.fillStyle = '#ffe09e';
          ctx.fillRect(x, y, ww, wh);
          ectx.fillStyle = '#ffd584';
          ectx.fillRect(x, y, ww, wh);
        } else {
          ctx.fillStyle = '#1e2028';
          ctx.fillRect(x, y, ww, wh);
        }
      }
    }
    textures.brownDiff = finalizeTex(cDiff, 1, 1, true);
    textures.brownEm = finalizeTex(cEm, 1, 1, true);
  }

  // 6. Asphalt Street with Double-Yellow Center Line & Crosswalk
  {
    const w = 256, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(606);

    ctx.fillStyle = '#25272d';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) {
      const v = 30 + Math.floor(rnd() * 20);
      ctx.fillStyle = `rgb(${v},${v + 1},${v + 4})`;
      ctx.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
    // Side curbs
    ctx.fillStyle = '#565963';
    ctx.fillRect(0, 0, 12, h);
    ctx.fillRect(w - 12, 0, 12, h);
    // Double yellow center line
    ctx.fillStyle = '#eab308';
    ctx.fillRect(w / 2 - 5, 0, 3, h);
    ctx.fillRect(w / 2 + 2, 0, 3, h);
    // White dashed lane dividers
    ctx.fillStyle = 'rgba(241, 245, 249, 0.8)';
    for (let y = 8; y < h; y += 44) {
      ctx.fillRect(w * 0.25 - 1.5, y, 3, 22);
      ctx.fillRect(w * 0.75 - 1.5, y, 3, 22);
    }
    textures.road = finalizeTex(c, 1, 1, true);
  }

  // 7. Cobblestone Texture (DUMBO & SoHo)
  {
    const w = 128, h = 128;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(707);

    ctx.fillStyle = '#2a2b30';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 10) {
      const off = ((y / 10) % 2) * 8;
      for (let x = -8; x < w + 8; x += 16) {
        const g = 62 + Math.floor(rnd() * 26);
        ctx.fillStyle = `rgb(${g + 4},${g},${g - 2})`;
        ctx.fillRect(x + off + 1, y + 1, 14, 8);
      }
    }
    textures.cobble = finalizeTex(c, 8, 8, true);
  }

  // 8. Times Square Vivid Billboards (Array of 4 rich emissive screens)
  textures.billboards = [];
  const billboardSpecs = [
    { bg1: '#0f172a', bg2: '#7c3aed', accent: '#f43f5e', title: 'HUDSON LIVE', sub: 'BROADWAY • TONIGHT 20:00' },
    { bg1: '#042f2e', bg2: '#0284c7', accent: '#38bdf8', title: 'CROSS TOWER', sub: 'EAST RIVER FUTURE GRID' },
    { bg1: '#450a0a', bg2: '#ea580c', accent: '#fde047', title: 'NY METRO 24/7', sub: 'BREAKING: POWER SURGE ALERT' },
    { bg1: '#1e1b4b', bg2: '#db2777', accent: '#22d3ee', title: 'MIDTOWN PULSE', sub: 'TIMES SQ • 42ND ST' }
  ];
  billboardSpecs.forEach((b, idx) => {
    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 256);
    g.addColorStop(0, b.bg1);
    g.addColorStop(1, b.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);

    // Decorative geometric bars & glowing circle
    ctx.fillStyle = b.accent;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.arc(420, 128, 110, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillRect(0, 0, 512, 12);
    ctx.fillRect(0, 244, 512, 12);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.title, 28, 106);

    ctx.fillStyle = b.accent;
    ctx.font = '800 24px "Inter", sans-serif';
    ctx.fillText(b.sub, 30, 168);

    // Scanline subtle effect
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 0; y < 256; y += 6) ctx.fillRect(0, y, 512, 2);

    textures.billboards[idx] = finalizeTex(c, 1, 1, true);
  });

  // 9. Chinatown Neon Signboards
  textures.neonSigns = [];
  const neonSpecs = [
    { bg: '#2e0814', fg: '#fb7185', txt: 'DRAGON NOODLE • 龍麵' },
    { bg: '#08272e', fg: '#22d3ee', txt: 'CANAL TECH • 訊電' },
    { bg: '#2b1b05', fg: '#facc15', txt: 'SOHO ESPRESSO • 24H' },
    { bg: '#0c2614', fg: '#4ade80', txt: 'LITTLE ITALY • TRATTORIA' }
  ];
  neonSpecs.forEach((n, idx) => {
    const c = makeCanvas(256, 64);
    const ctx = c.getContext('2d');
    ctx.fillStyle = n.bg;
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = n.fg;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 56);
    ctx.fillStyle = n.fg;
    ctx.font = '900 20px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.txt, 128, 33);
    textures.neonSigns[idx] = finalizeTex(c, 1, 1, true);
  });

  // 10. Water Ripple Pattern
  {
    const w = 256, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(909);
    ctx.fillStyle = '#0b1e33';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const x = rnd() * w, y = rnd() * h;
      const rw = 12 + rnd() * 34;
      ctx.fillStyle = rnd() < 0.5 ? 'rgba(110, 175, 225, 0.14)' : 'rgba(15, 38, 64, 0.28)';
      ctx.fillRect(x, y, rw, 2.5);
    }
    textures.water = finalizeTex(c, 22, 22, true);
  }

  // 11. Steam Puff Soft Sprite
  {
    const c = makeCanvas(64, 64);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    g.addColorStop(0, 'rgba(235, 245, 255, 0.65)');
    g.addColorStop(0.55, 'rgba(200, 218, 238, 0.25)');
    g.addColorStop(1, 'rgba(200, 218, 238, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    textures.steam = new THREE.CanvasTexture(c);
  }

  // 12. Graffiti Wall (Williamsburg)
  {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#57362e';
    ctx.fillRect(0, 0, 256, 128);
    const cols = ['#ec4899', '#22d3ee', '#facc15', '#a855f7', '#4ade80'];
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(24 + i * 20, 48 + ((i * 29) % 44), 16 + (i % 3) * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px "Montserrat", sans-serif';
    ctx.fillText('BKLYN', 46, 78);
    textures.graffiti = finalizeTex(c, 1, 1, true);
  }

  return textures;
}
