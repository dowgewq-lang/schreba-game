import * as THREE from 'three';

// =========================================================================
// Dynamic Atmosphere (Time-of-Day, Weather, Rain, River Fog, Lightning,
// Times Square Blackout) + Procedural Web Audio NYC Soundscape
// =========================================================================

export const WEATHER_PRESETS = {
  evening_dusk: {
    label: 'Вечерний закат',
    sky: '#2c2038',
    fog: '#3a2740',
    fogDensity: 0.00145,
    sunColor: '#ff9d5c',
    sunIntensity: 1.55,
    sunPos: [-220, 95, 160],
    hemiSky: '#c084fc',
    hemiGround: '#1e1b2e',
    hemiIntensity: 0.95,
    windowGlow: 0.72,
    rain: 0,
    storm: false,
    blackout: false
  },
  rain_night: {
    label: 'Ночной дождь',
    sky: '#0c1324',
    fog: '#111b30',
    fogDensity: 0.00215,
    sunColor: '#6b8cc7',
    sunIntensity: 0.55,
    sunPos: [80, 160, -120],
    hemiSky: '#3b5785',
    hemiGround: '#0d111d',
    hemiIntensity: 0.75,
    windowGlow: 1.15,
    rain: 1,
    storm: false,
    blackout: false
  },
  neon_night: {
    label: 'Ночной мегаполис',
    sky: '#080e1f',
    fog: '#101830',
    fogDensity: 0.00135,
    sunColor: '#7c96d6',
    sunIntensity: 0.65,
    sunPos: [120, 180, -90],
    hemiSky: '#4f6aa8',
    hemiGround: '#111424',
    hemiIntensity: 0.85,
    windowGlow: 1.25,
    rain: 0,
    storm: false,
    blackout: false
  },
  blackout_night: {
    label: 'Блэкаут на Таймс-сквер',
    sky: '#04060d',
    fog: '#090b16',
    fogDensity: 0.0024,
    sunColor: '#4c1d3d',
    sunIntensity: 0.35,
    sunPos: [-80, 110, 60],
    hemiSky: '#28213d',
    hemiGround: '#05060b',
    hemiIntensity: 0.48,
    windowGlow: 0.14,
    rain: 0.25,
    storm: false,
    blackout: true
  },
  foggy_dawn: {
    label: 'Туманный рассвет над Ист-Ривер',
    sky: '#4b556b',
    fog: '#707b91',
    fogDensity: 0.00285,
    sunColor: '#fbcfe8',
    sunIntensity: 1.3,
    sunPos: [260, 75, -40],
    hemiSky: '#cbd5e1',
    hemiGround: '#334155',
    hemiIntensity: 1.15,
    windowGlow: 0.35,
    rain: 0,
    storm: false,
    blackout: false
  },
  crisp_day: {
    label: 'Облачный день',
    sky: '#6fa2cc',
    fog: '#8cb6d6',
    fogDensity: 0.00095,
    sunColor: '#fff7e6',
    sunIntensity: 2.05,
    sunPos: [180, 260, 120],
    hemiSky: '#bae6fd',
    hemiGround: '#475569',
    hemiIntensity: 1.35,
    windowGlow: 0.08,
    rain: 0,
    storm: false,
    blackout: false
  },
  storm_bay: {
    label: 'Гроза над заливом',
    sky: '#0c1526',
    fog: '#152338',
    fogDensity: 0.0027,
    sunColor: '#7dd3fc',
    sunIntensity: 0.5,
    sunPos: [-160, 120, 200],
    hemiSky: '#3b5678',
    hemiGround: '#0a1220',
    hemiIntensity: 0.72,
    windowGlow: 1.05,
    rain: 1,
    storm: true,
    blackout: false
  },
  storm_sunset: {
    label: 'Грозовой закат',
    sky: '#4a1d28',
    fog: '#5e2831',
    fogDensity: 0.00175,
    sunColor: '#fb7185',
    sunIntensity: 1.65,
    sunPos: [-280, 62, 180],
    hemiSky: '#fda4af',
    hemiGround: '#241422',
    hemiIntensity: 0.95,
    windowGlow: 0.85,
    rain: 0.45,
    storm: true,
    blackout: false
  },
  night_bridge: {
    label: 'Ветреная ночь на Гудзоне',
    sky: '#081021',
    fog: '#121d33',
    fogDensity: 0.0018,
    sunColor: '#60a5fa',
    sunIntensity: 0.62,
    sunPos: [-140, 150, -140],
    hemiSky: '#3b5998',
    hemiGround: '#0d1322',
    hemiIntensity: 0.78,
    windowGlow: 1.15,
    rain: 0.3,
    storm: false,
    blackout: false
  },
  foggy_park: {
    label: 'Туман в Центральном парке',
    sky: '#283344',
    fog: '#475569',
    fogDensity: 0.0034,
    sunColor: '#cbd5e1',
    sunIntensity: 0.9,
    sunPos: [140, 95, -180],
    hemiSky: '#94a3b8',
    hemiGround: '#1e293b',
    hemiIntensity: 0.95,
    windowGlow: 0.55,
    rain: 0,
    storm: false,
    blackout: false
  },
  golden_dawn: {
    label: 'Рассвет над Гудзоном',
    sky: '#85586f',
    fog: '#c4866b',
    fogDensity: 0.00115,
    sunColor: '#fde68a',
    sunIntensity: 2.15,
    sunPos: [260, 110, 95],
    hemiSky: '#fed7aa',
    hemiGround: '#3f3547',
    hemiIntensity: 1.28,
    windowGlow: 0.28,
    rain: 0,
    storm: false,
    blackout: false
  }
};

export function createAtmosphereAndAudio(scene, worldRefs) {
  const skyCol = new THREE.Color('#2c2038');
  const fogCol = new THREE.Color('#3a2740');
  scene.background = skyCol;
  scene.fog = new THREE.FogExp2(fogCol, 0.00145);

  const hemi = new THREE.HemisphereLight('#c084fc', '#1e1b2e', 0.95);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#ff9d5c', 1.55);
  sun.position.set(-220, 95, 160);
  scene.add(sun);

  // Subtle rim light for architectural depth
  const rim = new THREE.DirectionalLight('#60a5fa', 0.35);
  rim.position.set(160, 90, -210);
  scene.add(rim);

  // Rain Streak Particle System (follows camera smoothly!)
  const rainCount = 950;
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(rainCount * 6);
  for (let i = 0; i < rainCount; i++) {
    const x = (Math.random() - 0.5) * 110;
    const y = Math.random() * 55;
    const z = (Math.random() - 0.5) * 110;
    rainPos[i * 6 + 0] = x;
    rainPos[i * 6 + 1] = y;
    rainPos[i * 6 + 2] = z;
    rainPos[i * 6 + 3] = x + 0.16;
    rainPos[i * 6 + 4] = y - 1.5;
    rainPos[i * 6 + 5] = z + 0.1;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.0 });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  scene.add(rainLines);

  let currentPresetKey = 'evening_dusk';
  let targetPreset = WEATHER_PRESETS.evening_dusk;
  let lightningTimer = 4.5;
  let lightningFlash = 0;
  let blackoutFlicker = 0;

  // ---- Procedural Web Audio NYC Soundscape ----
  const audio = {
    ctx: null,
    muted: false,
    started: false,
    master: null,
    cityGain: null,
    rainGain: null,
    waterGain: null,
    trainGain: null,
    sirenTimer: 9,
    init() {
      if (this.started) {
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return;
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        this.ctx = ctx;
        const master = ctx.createGain();
        master.gain.value = this.muted ? 0 : 0.34;
        master.connect(ctx.destination);
        this.master = master;

        // Create 2s white noise buffer for street hum / rain / river waves
        const bufSize = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

        const makeNoiseLoop = (filterType, freq, q, initGain) => {
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          const flt = ctx.createBiquadFilter();
          flt.type = filterType;
          flt.frequency.value = freq;
          flt.Q.value = q;
          const g = ctx.createGain();
          g.gain.value = initGain;
          src.connect(flt);
          flt.connect(g);
          g.connect(master);
          src.start();
          return g;
        };

        this.cityGain = makeNoiseLoop('lowpass', 190, 0.9, 0.22);   // Distant traffic hum
        this.rainGain = makeNoiseLoop('bandpass', 1800, 0.65, 0.0); // Rain hiss
        this.waterGain = makeNoiseLoop('lowpass', 420, 1.4, 0.06);  // Bay & river waves
        this.trainGain = makeNoiseLoop('bandpass', 320, 2.2, 0.0);  // Subway clatter
        this.started = true;
      } catch (_) {}
    },
    setMuted(m) {
      this.muted = !!m;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.34, this.ctx.currentTime, 0.1);
      }
    },
    playSfx(type) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.master) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.connect(g);
        g.connect(this.master);
        if (type === 'phone_ring') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.setValueAtTime(880, now + 0.12);
          osc.frequency.setValueAtTime(660, now + 0.24);
          g.gain.setValueAtTime(0.18, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
          osc.start(now);
          osc.stop(now + 0.46);
        } else if (type === 'clue') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523, now);
          osc.frequency.setValueAtTime(784, now + 0.09);
          osc.frequency.setValueAtTime(1046, now + 0.18);
          g.gain.setValueAtTime(0.22, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
          osc.start(now);
          osc.stop(now + 0.44);
        } else if (type === 'thunder') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(64, now);
          osc.frequency.exponentialRampToValueAtTime(28, now + 1.1);
          g.gain.setValueAtTime(0.32, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
          osc.start(now);
          osc.stop(now + 1.35);
        } else if (type === 'siren') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(540, now);
          osc.frequency.linearRampToValueAtTime(840, now + 0.7);
          osc.frequency.linearRampToValueAtTime(520, now + 1.4);
          g.gain.setValueAtTime(0.035, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
          osc.start(now);
          osc.stop(now + 1.6);
        } else if (type === 'sms') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(740, now);
          osc.frequency.setValueAtTime(988, now + 0.08);
          g.gain.setValueAtTime(0.14, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.start(now);
          osc.stop(now + 0.26);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          g.gain.setValueAtTime(0.12, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          osc.start(now);
          osc.stop(now + 0.16);
        }
      } catch (_) {}
    }
  };

  function setPreset(key) {
    if (!WEATHER_PRESETS[key]) return;
    currentPresetKey = key;
    targetPreset = WEATHER_PRESETS[key];
    if (key === 'blackout_night') blackoutFlicker = 1.6;
  }

  const tmpSky = new THREE.Color();
  const tmpFog = new THREE.Color();
  const tmpSun = new THREE.Color();
  const tmpHemiSky = new THREE.Color();
  const tmpHemiGnd = new THREE.Color();

  return {
    audio,
    getPresetKey: () => currentPresetKey,
    getPresetLabel: () => targetPreset.label,
    setPreset,
    update(dt, t, playerPos, nearTrainDist = 999, nearWater = false) {
      const k = Math.min(1, dt * 1.4);
      tmpSky.set(targetPreset.sky);
      tmpFog.set(targetPreset.fog);
      tmpSun.set(targetPreset.sunColor);
      tmpHemiSky.set(targetPreset.hemiSky);
      tmpHemiGnd.set(targetPreset.hemiGround);

      // Storm lightning flash!
      if (targetPreset.storm) {
        lightningTimer -= dt;
        if (lightningTimer <= 0) {
          lightningFlash = 1.0;
          lightningTimer = 5.5 + Math.random() * 8.5;
          audio.playSfx('thunder');
        }
      }
      if (lightningFlash > 0) {
        lightningFlash = Math.max(0, lightningFlash - dt * 3.8);
        tmpSky.lerp(new THREE.Color('#dbeafe'), lightningFlash * 0.72);
        tmpFog.lerp(new THREE.Color('#93c5fd'), lightningFlash * 0.55);
      }

      skyCol.lerp(tmpSky, k);
      fogCol.lerp(tmpFog, k);
      scene.fog.color.copy(fogCol);
      scene.fog.density += (targetPreset.fogDensity - scene.fog.density) * k;

      sun.color.lerp(tmpSun, k);
      sun.intensity += (targetPreset.sunIntensity + lightningFlash * 2.5 - sun.intensity) * Math.min(1, dt * 4);
      sun.position.set(targetPreset.sunPos[0], targetPreset.sunPos[1], targetPreset.sunPos[2]);

      hemi.color.lerp(tmpHemiSky, k);
      hemi.groundColor.lerp(tmpHemiGnd, k);
      hemi.intensity += (targetPreset.hemiIntensity + lightningFlash * 1.2 - hemi.intensity) * k;

      // Building window glow & Times Square blackout flicker!
      if (blackoutFlicker > 0) blackoutFlicker = Math.max(0, blackoutFlicker - dt);
      const flick = blackoutFlicker > 0 ? (Math.sin(t * 42) > 0.2 ? 0.9 : 0.08) : (targetPreset.blackout ? 0.05 : 1.0);
      for (const m of worldRefs.nightWindowMats) {
        m.emissiveIntensity += (targetPreset.windowGlow - m.emissiveIntensity) * k;
      }
      for (const bm of worldRefs.billboardMats) {
        if (bm.color) bm.color.setScalar(0.08 + 0.92 * flick);
        if (typeof bm.emissiveIntensity === 'number') bm.emissiveIntensity = 0.45 * flick;
      }
      for (const sm of worldRefs.streetLampGlowMats) {
        sm.color.set(targetPreset.blackout ? '#4b2c2c' : '#ffdfa0');
      }

      // Update Rain Particles around player
      rainMat.opacity += (targetPreset.rain * 0.48 - rainMat.opacity) * k;
      if (rainMat.opacity > 0.02 && playerPos) {
        rainLines.visible = true;
        rainLines.position.set(playerPos.x, Math.max(0, playerPos.y - 4), playerPos.z);
        const arr = rainGeo.attributes.position.array;
        const fallSpeed = 38 * dt;
        for (let i = 0; i < rainCount; i++) {
          let y = arr[i * 6 + 1] - fallSpeed;
          if (y < 0) y += 55;
          arr[i * 6 + 1] = y;
          arr[i * 6 + 4] = y - 1.5;
        }
        rainGeo.attributes.position.needsUpdate = true;
      } else {
        rainLines.visible = false;
      }

      // Dynamic Web Audio mix
      if (audio.started && audio.ctx) {
        const now = audio.ctx.currentTime;
        audio.rainGain.gain.setTargetAtTime(targetPreset.rain * 0.26, now, 0.25);
        audio.waterGain.gain.setTargetAtTime(nearWater ? 0.22 : 0.04, now, 0.35);
        const trainVol = nearTrainDist < 95 ? Math.max(0, (1 - nearTrainDist / 95) * 0.28) : 0;
        audio.trainGain.gain.setTargetAtTime(trainVol, now, 0.15);

        audio.sirenTimer -= dt;
        if (audio.sirenTimer <= 0) {
          audio.sirenTimer = 18 + Math.random() * 24;
          if (!targetPreset.blackout) audio.playSfx('siren');
        }
      }
    }
  };
}
