// Logo PREVIA em 3D: esfera cinza + 3 faixas vermelhas, a partir de assets/logo-previa.glb.
// O .glb (gerado por IA e preparado por tools/bake-logo.mjs) traz em cada vértice:
//   _part: 0 = esfera, 1..3 = faixa (de cima para baixo) · _u: 0 presa na esfera → 1 ponta solta
// Cor, onda e pose são feitas aqui, no shader, para cada módulo do hub ter a sua reação.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const IDLE = { ry: -0.32, rx: -0.04, wave: 0.28, speed: 1.1, lead: 0, tone: '#ff4a3d', spread: 0 };
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

export function createLogo3D({ src = 'assets/logo-previa.glb', fallback = 'assets/logo-previa.png' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'logo3d-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return fallbackApi(fallback);
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);
  camera.position.set(0, 0, 4.6);

  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-2.5, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff4a3d, 2.2); rim.position.set(3, 1.5, -2.5); scene.add(rim);
  const fill = new THREE.HemisphereLight(0xdfe6ff, 0x2a1416, 0.35); scene.add(fill);

  // brilho atrás do logo (sprite radial), tinge com a cor do módulo
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff4a3d, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.set(2.9, 2.9, 1); glow.position.set(0.3, 0, -0.9); scene.add(glow);

  const pivot = new THREE.Group(); scene.add(pivot);
  const uniforms = {
    uTime: { value: 0 }, uWave: { value: IDLE.wave }, uSpeed: { value: IDLE.speed }, uLead: { value: 0 },
    uSpread: { value: 0 }, uIntro: { value: reduce.matches ? 1 : 0 },
  };
  const patch = mat => {
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, uniforms);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float _part; attribute float _u;
          uniform float uTime, uWave, uSpeed, uLead, uSpread, uIntro;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          if (_part > 0.5) {
            float i = _part;                       // 1..3
            float lag = uLead > 0.5 ? abs(i - uLead) * 0.7 : (i - 1.0) * 0.35;
            float ph = uTime * uSpeed - _u * 3.2 - lag;
            float a = uWave * pow(_u, 1.4);
            transformed.z += a * 0.075 * sin(ph);
            transformed.y += a * 0.03 * sin(ph * 0.7 + i) + uSpread * (2.0 - i) * _u * 0.05;
            // entrada: cada faixa se desenrola a partir da esfera, uma depois da outra
            float k = clamp(uIntro * 1.7 - (i - 1.0) * 0.28, 0.0, 1.0);
            k = 1.0 - pow(1.0 - k, 3.0);
            transformed.x += (1.0 - k) * _u * 1.05;
            transformed.z -= (1.0 - k) * _u * 0.25;
          }`);
    };
    return mat;
  };
  const sphereMat = patch(new THREE.MeshPhysicalMaterial({ color: 0xc4c7cc, roughness: 0.42, metalness: 0.08, clearcoat: 0.5, clearcoatRoughness: 0.35 }));
  const ribbonMat = patch(new THREE.MeshPhysicalMaterial({ color: 0xc0141c, roughness: 0.3, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.18, sheen: 0.4, sheenColor: new THREE.Color(0xff6a5a) }));

  let mesh = null, ready = false;
  const readyP = new GLTFLoader().loadAsync(src).then(g => {
    let src = null; g.scene.traverse(o => { if (o.isMesh && !src) src = o; });
    const geo = src.geometry.clone();
    const part = geo.getAttribute('_part'), idx = geo.index.array;
    // separa os triângulos em 2 grupos (esfera, faixas) para usar 2 materiais
    const a = [], b = [];
    for (let t = 0; t < idx.length; t += 3) {
      const r = part.getX(idx[t]) > 0.5 && part.getX(idx[t + 1]) > 0.5 && part.getX(idx[t + 2]) > 0.5;
      (r ? b : a).push(idx[t], idx[t + 1], idx[t + 2]);
    }
    geo.setIndex([...a, ...b]); geo.clearGroups(); geo.addGroup(0, a.length, 0); geo.addGroup(a.length, b.length, 1);
    geo.computeVertexNormals();
    mesh = new THREE.Mesh(geo, [sphereMat, ribbonMat]);
    const box = new THREE.Box3().setFromObject(mesh), size = box.getSize(new THREE.Vector3());
    mesh.scale.setScalar(1.9 / Math.max(size.x, size.y));
    pivot.add(mesh); ready = true; resize();
  }).catch(err => { console.warn('logo3d:', err); swapToFallback(); });

  // ---- estado animado (vai em direção ao alvo a cada quadro: interrompível, sem salto)
  const cur = { ...IDLE, tone: new THREE.Color(IDLE.tone), glow: 0.32 };
  let target = { ...IDLE }, hovering = false, pointer = { x: 0, y: 0 }, framing = { fit: 1, x: 0, y: 0 };
  const tTone = new THREE.Color(IDLE.tone);
  function setPose(p) {
    hovering = !!p; target = { ...IDLE, ...(p || {}), spread: p ? 1 : 0 };
    tTone.set(target.tone);
  }
  function setPointer(x, y) { pointer.x = x; pointer.y = y; }

  // ---- montagem: o mesmo canvas muda de "palco" conforme o layout
  let host = null; const ro = new ResizeObserver(() => resize());
  function mount(el, opts = {}) {
    if (host) ro.unobserve(host);
    host = el; framing = { fit: 1, x: 0, y: 0, ...opts };
    el.appendChild(canvas); ro.observe(el); resize();
  }
  function resize() {
    if (!host) return;
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // enquadra: o logo ocupa ~fit da menor dimensão
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const need = 2.3 / framing.fit, dist = Math.max(need / (2 * Math.tan(vFov / 2)), need / (2 * Math.tan(vFov / 2) * camera.aspect));
    camera.position.set(-framing.x * dist * 0.5, -framing.y * dist * 0.5, dist);
    camera.lookAt(-framing.x * dist * 0.5, -framing.y * dist * 0.5, 0);
    camera.updateProjectionMatrix();
  }

  // ---- entrada (momento do hero): faixas se desenrolam + giro leve
  let introStart = null;
  function intro() { if (reduce.matches) { uniforms.uIntro.value = 1; return; } introStart = performance.now(); uniforms.uIntro.value = 0; }

  // ---- laço
  let last = performance.now(), visible = true, raf = 0;
  const io = new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); if (visible) loop(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });
  function loop() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function f(now) {
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const still = reduce.matches;
      const k = still ? 1 : 1 - Math.exp(-dt * (hovering ? 7 : 4));   // ~350 ms para chegar ao alvo
      const t = now / 1000;
      if (introStart != null) {
        const p = Math.min(1, (now - introStart) / 1100);                 // --dur-logo ~1,0 s
        uniforms.uIntro.value = p; if (p >= 1) introStart = null;
      }
      const idleY = still || hovering ? 0 : Math.sin(t * 0.35) * 0.06;
      const px = still ? 0 : pointer.x * (hovering ? 0.06 : 0.16), py = still ? 0 : pointer.y * (hovering ? 0.04 : 0.1);
      const introSpin = (1 - uniforms.uIntro.value) * -0.6;
      for (const n of ['wave', 'speed', 'lead', 'spread']) cur[n] += (target[n] - cur[n]) * k;
      if (!still) { cur.ry += (target.ry - cur.ry) * k; cur.rx += (target.rx - cur.rx) * k; }
      cur.tone.lerp(tTone, still ? 1 : k);
      cur.glow += ((hovering ? 0.6 : 0.32) - cur.glow) * k;
      pivot.rotation.set(cur.rx + py, cur.ry + idleY + px + introSpin, 0);
      uniforms.uTime.value = still ? 0 : t;
      uniforms.uWave.value = still ? 0 : cur.wave; uniforms.uSpeed.value = cur.speed;
      uniforms.uLead.value = Math.round(cur.lead); uniforms.uSpread.value = still ? 0 : cur.spread;
      rim.color.copy(cur.tone); glow.material.color.copy(cur.tone); glow.material.opacity = cur.glow;
      if (ready) renderer.render(scene, camera);
      raf = requestAnimationFrame(f);
    });
  }
  loop();

  function setTheme(dark) {
    glow.material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    glow.material.needsUpdate = true;
    fill.intensity = dark ? 0.35 : 0.9;
  }

  let fb = null;
  function swapToFallback() {
    fb = document.createElement('img'); fb.src = fallback; fb.alt = ''; fb.className = 'logo3d-fallback';
    canvas.replaceWith(fb);
  }
  return { mount, setPose, setPointer, intro, setTheme, ready: readyP, canvas };
}

function fallbackApi(src) {
  const img = document.createElement('img'); img.src = src; img.alt = ''; img.className = 'logo3d-fallback';
  return { mount(el) { el.appendChild(img); }, setPose() {}, setPointer() {}, intro() {}, setTheme() {}, ready: Promise.resolve(), canvas: img };
}
