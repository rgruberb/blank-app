// Logo PREVIA em 3D, montado no código a partir do contorno do símbolo (js/logo-shape.js):
// disco cinza com borda arredondada + 3 faixas vermelhas PLANAS, com o contorno e os vãos do logo original,
// encostadas na face do disco.
// As faixas nunca se deformam: no hover, o logo gira e cada faixa só desliza no próprio plano (x/y).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RIBBONS } from './logo-shape.js';

const IDLE = { ry: -0.32, rx: -0.04, spread: 0, speed: 1, lead: 0, tone: '#ff4a3d' };
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const DISC_T = 0.22;            // espessura do disco
const FACE = DISC_T / 2;        // z da face da frente
const RIB_T = 0.05;             // espessura das faixas

export function createLogo3D() {
  const canvas = document.createElement('canvas');
  canvas.className = 'logo3d-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return fallbackApi();
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;   // preserva o vermelho da marca
  renderer.toneMappingExposure = 0.8;            // um pouco mais escuro

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);

  const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(-2.5, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff4a3d, 2.0); rim.position.set(3, 1.5, -2.5); scene.add(rim);
  const fill = new THREE.HemisphereLight(0xdfe6ff, 0x2a1416, 0.35); scene.add(fill);
  // luzes de brilho perto da frente: o reflexo corre pelas faixas planas quando o logo gira (acabamento laqueado)
  const shine = new THREE.PointLight(0xfff4ee, 2.4, 0, 2); shine.position.set(-0.55, 0.75, 1.05); scene.add(shine);
  const shine2 = new THREE.PointLight(0xffe2dc, 0.8, 0, 2); shine2.position.set(0.7, -0.35, 1.2); scene.add(shine2);

  // brilho atrás do logo, tinge com a cor do módulo
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff4a3d, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.set(2.9, 2.9, 1); glow.position.set(0.3, 0, -0.9); scene.add(glow);

  // ---------- geometria
  const pivot = new THREE.Group(); scene.add(pivot);
  const logo = new THREE.Group(); pivot.add(logo);

  // disco: perfil de revolução com borda arredondada (raio 1)
  const prof = [], br = 0.07, steps = 8;
  prof.push(new THREE.Vector2(0, -FACE));
  for (let i = 0; i <= steps; i++) { const a = -Math.PI / 2 + (i / steps) * (Math.PI / 2); prof.push(new THREE.Vector2(1 - br + Math.cos(a) * br, -FACE + br + Math.sin(a) * br)); }
  for (let i = 0; i <= steps; i++) { const a = (i / steps) * (Math.PI / 2); prof.push(new THREE.Vector2(1 - br + Math.cos(a) * br, FACE - br + Math.sin(a) * br)); }
  prof.push(new THREE.Vector2(0, FACE));
  const discGeo = new THREE.LatheGeometry(prof, 96); discGeo.rotateX(Math.PI / 2);
  const disc = new THREE.Mesh(discGeo, new THREE.MeshPhysicalMaterial({ color: 0x9a9da3, roughness: 0.34, metalness: 0.03, clearcoat: 0.55, clearcoatRoughness: 0.22, envMapIntensity: 0.9 }));
  logo.add(disc);

  const shapeOf = pts => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const extrude = (pts, depth, bevel) => {
    const g = new THREE.ExtrudeGeometry(shapeOf(pts), { depth, bevelEnabled: bevel > 0, bevelThickness: bevel * 3.5, bevelSize: bevel, bevelSegments: 6, curveSegments: 1 });
    g.computeVertexNormals(); return g;
  };
  // faixas: peças planas, cada uma com o próprio material (opacidade na entrada)
  const ribbons = RIBBONS.map(p => {
    // acabamento laqueado: verniz forte e reflexos marcados, borda arredondada (bevel alto em z, contorno igual)
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xa50f18, roughness: 0.22, metalness: 0.02, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.15, transparent: true, opacity: 1 });
    const m = new THREE.Mesh(extrude(p, RIB_T, 0.006), mat); m.position.z = FACE; logo.add(m); return m;   // encostada na face, sem folga
  });
  // centraliza e normaliza o tamanho (o conjunto ocupa ~1,9 unidades na maior dimensão)
  const box = new THREE.Box3().setFromObject(logo), size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
  logo.position.set(-ctr.x, -ctr.y, 0);
  pivot.scale.setScalar(1.9 / Math.max(size.x, size.y));

  // ---------- estado animado (vai em direção ao alvo a cada quadro: interrompível, sem salto)
  const cur = { ...IDLE, tone: new THREE.Color(IDLE.tone), glow: 0.32 };
  let target = { ...IDLE }, hovering = false, pointer = { x: 0, y: 0 }, framing = { fit: 1, x: 0, y: 0 };
  const tTone = new THREE.Color(IDLE.tone);
  function setPose(p) {
    hovering = !!p;
    target = p ? { ...IDLE, ry: p.ry, rx: p.rx, tone: p.tone, lead: p.lead, speed: p.speed, spread: Math.min(1, 0.45 + p.wave * 0.5) } : { ...IDLE };
    tTone.set(target.tone);
  }
  function setPointer(x, y) { pointer.x = x; pointer.y = y; }

  // ---------- montagem: o mesmo canvas muda de "palco" conforme o layout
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
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2), need = 2.3 / framing.fit;
    const dist = Math.max(need / (2 * t), need / (2 * t * camera.aspect));
    camera.position.set(-framing.x * dist * 0.5, -framing.y * dist * 0.5, dist);
    camera.lookAt(-framing.x * dist * 0.5, -framing.y * dist * 0.5, 0);
    camera.updateProjectionMatrix();
  }

  // ---------- entrada (momento do hero): faixas deslizam da esquerda, uma depois da outra
  let introStart = null, intro01 = reduce.matches ? 1 : 0;
  function intro() { if (reduce.matches) { intro01 = 1; return; } introStart = performance.now(); intro01 = 0; }

  // ---------- laço
  let last = performance.now(), visible = true, raf = 0;
  new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); if (visible) loop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });
  const ease = v => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);
  function loop() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function f(now) {
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const still = reduce.matches, t = now / 1000;
      const k = still ? 1 : 1 - Math.exp(-dt * (hovering ? 7 : 4));     // ~350 ms até o alvo
      if (introStart != null) { intro01 = Math.min(1, (now - introStart) / 1100); if (intro01 >= 1) introStart = null; }
      for (const n of ['spread', 'speed']) cur[n] += (target[n] - cur[n]) * k;
      if (!still) { cur.ry += (target.ry - cur.ry) * k; cur.rx += (target.rx - cur.rx) * k; }
      cur.lead = target.lead;
      cur.tone.lerp(tTone, still ? 1 : k);
      cur.glow += ((hovering ? 0.6 : 0.32) - cur.glow) * k;

      const idleY = still || hovering ? 0 : Math.sin(t * 0.35) * 0.06;
      const px = still ? 0 : pointer.x * (hovering ? 0.06 : 0.16), py = still ? 0 : pointer.y * (hovering ? 0.04 : 0.1);
      pivot.rotation.set(cur.rx + py, cur.ry + idleY + px + (1 - ease(intro01)) * -0.5, 0);

      // faixas: só translação no plano. No hover abrem um leque leve em y; a faixa "lead" do módulo puxa o ritmo.
      ribbons.forEach((m, i) => {
        const n = i + 1, lag = cur.lead ? Math.abs(n - cur.lead) * 0.6 : (n - 1) * 0.35;
        const pulse = still ? 0 : 0.5 - 0.5 * Math.cos(t * cur.speed * 1.6 - lag);   // 0..1, suave
        const fan = cur.spread * (2 - n) * 0.012 * (0.55 + 0.45 * pulse);
        const ki = ease(intro01 * 1.7 - i * 0.28);
        m.position.x = -(1 - ki) * 0.9;
        m.position.y = still ? 0 : fan;
        m.material.opacity = ki;
        m.visible = ki > 0.001;
      });
      rim.color.copy(cur.tone); glow.material.color.copy(cur.tone); glow.material.opacity = cur.glow;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(f);
    });
  }
  loop();

  function setTheme(dark) {
    glow.material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    glow.material.needsUpdate = true;
    fill.intensity = dark ? 0.35 : 0.9;
  }
  return { mount, setPose, setPointer, intro, setTheme, ready: Promise.resolve(), canvas };
}

// Sem WebGL: o símbolo plano em SVG, com o mesmo contorno das faixas.
function fallbackApi() {
  const d = RIBBONS.map(r => 'M' + r.map(([x, y]) => `${x},${-y}`).join('L') + 'Z').join('');
  const wrap = document.createElement('div'); wrap.className = 'logo3d-fallback';
  wrap.innerHTML = `<svg viewBox="-2.15 -1.1 3.3 2.2" aria-hidden="true"><circle r="1" fill="#b4b7bd"/><path d="${d}" fill="#b5121b"/></svg>`;
  return { mount(el) { el.appendChild(wrap); }, setPose() {}, setPointer() {}, intro() {}, setTheme() {}, ready: Promise.resolve(), canvas: wrap };
}
