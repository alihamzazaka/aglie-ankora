// The Ankora scene: a cable car climbing towards the Catinaccio/Rosengarten above Bolzano.
// The cabin's position is the student's progress, and the rock turns pink as they climb,
// like the real mountain at dusk (enrosadira). Drawn in SVG from the container's own proportions,
// so nothing is cropped on a phone.

const NS = 'http://www.w3.org/2000/svg';
const H = 600;

// Skyline of the massif: the broad Catinaccio wall, then the thin Vajolet towers.
const RIDGE = [
  [-60, 330], [0, 322], [70, 296], [130, 262], [175, 285], [230, 226], [262, 250], [300, 194], [330, 222], [352, 168],
  [378, 205], [410, 150], [432, 186], [470, 126], [500, 148], [556, 112], [604, 142], [640, 118], [676, 172], [700, 160],
  [716, 98], [729, 152], [744, 82], [758, 150], [772, 104], [788, 174], [830, 190], [870, 150], [905, 178], [950, 132],
  [1000, 188], [1050, 168], [1100, 222], [1160, 196], [1220, 246], [1290, 214], [1360, 268], [1440, 250], [1520, 300], [1660, 326],
];
const RIDGE_WIDTH = 1600;

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg = (tag, attrs = {}, ...children) => {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  node.append(...children.flat());
  return node;
};
const path = (d, className) => svg('path', { d, class: className });
const points = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const smooth = (t) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// stops: how many stations to mark on the cable. loop: the cabin travels on its own (home page).
// band: on phones, the height in px of the picture at the bottom, so the text above stays on plain sky.
// drop: how far the massif sits from the top, to leave sky for the headline.
export function createScene({ stops = 0, progress = 0, loop = false, band = 0, drop = () => 0 } = {}) {
  const root = document.createElement('div');
  root.className = 'scene';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<div class="sky"></div><div class="sky sky-dusk"></div>';

  let at = progress, cable, cabin, frame = 0, width = 0, stations = [], paused = false, elapsed = 0;

  function draw() {
    const box = root.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const height = band && box.width <= 720 ? Math.min(band, box.height) : box.height;
    width = (box.width / height) * H;
    const W = width, dy = drop(W);
    const scaleX = Math.max(1, W / RIDGE_WIDTH), offset = (W - RIDGE_WIDTH * scaleX) / 2;
    const ridge = RIDGE.map(([x, y]) => [x * scaleX + offset, y + dy]);
    const massif = `M${points(ridge)} L${W + 80},${H} L-80,${H}Z`;

    // Light comes from the left: the right face of every peak is in shade.
    const shade = ridge.flatMap(([x, y], i) => {
      const prev = ridge[i - 1], next = ridge[i + 1];
      if (!prev || !next || y >= prev[1] || y >= next[1]) return [];
      const depth = (next[1] - y) * 1.7 + 34;
      return `M${x},${y} L${next[0]},${next[1]} L${next[0] + 10},${next[1] + depth * 0.5} L${x + (next[0] - x) * 0.35},${y + depth}Z`;
    }).join(' ');
    const ledges = [40, 82, 120].map((d, k) => `M${points(ridge.map(([x, y], i) => [x, Math.max(y + d, 210 + dy + k * 46) + (i % 2 ? 7 : -5)]))}`).join(' ');

    const ground = (x) => 548 - 178 * smooth((x / W - 0.38) / 0.5);
    const curve = (shift, lift) => {
      let d = `M-80,${H} L-80,${ground(0) + shift}`;
      for (let i = 0; i <= 40; i += 1) { const x = (i / 40) * (W + 80) - 20; d += ` L${x.toFixed(1)},${(ground(x) + shift - lift * Math.sin(x / 90)).toFixed(1)}`; }
      return `${d} L${W + 80},${H}Z`;
    };

    const start = [W * 0.1 + 14, 508], end = [W * 0.88 - 10, 338];
    const mid = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2 + 46];
    cable = path(`M${start} Q${mid} ${end}`, 'cable');
    const length = cable.getTotalLength();
    const pylons = [0.34, 0.68].map((f) => {
      const p = cable.getPointAtLength(length * f), g = ground(p.x) + 14;
      return path(`M${p.x - 9},${g} L${p.x},${p.y - 2} L${p.x + 9},${g} M${p.x - 12},${p.y - 1} L${p.x + 12},${p.y - 1} M${p.x - 5},${(p.y + g) / 2} L${p.x + 5},${(p.y + g) / 2}`, 'pylon');
    });

    stations = Array.from({ length: stops }, (_, i) => {
      const p = cable.getPointAtLength(length * ((i + 1) / stops));
      return svg('circle', { cx: p.x, cy: p.y, r: 5.5, class: 'stop' });
    });

    // Larches stand on the slope; vineyard rows run along the valley floor.
    const trees = Array.from({ length: Math.round(W / 34) }, (_, i) => {
      const x = (i + 0.5 + 0.35 * Math.sin(i * 7.3)) * 34, s = 13 + 8 * Math.abs(Math.sin(i * 3.7)), y = ground(x) + 10 + 8 * Math.sin(i * 5.1);
      return x < W * 0.4 ? '' : `M${x - s * 0.36},${y} L${x},${y - s * 1.9} L${x + s * 0.36},${y}Z`;
    }).join(' ');
    const vines = [0, 1, 2, 3].map((r) => `M-20,${566 + r * 12} Q${W * 0.25},${552 + r * 13} ${W * (0.5 - 0.05 * r)},${566 + r * 12}`).join(' ');

    // Bolzano: a few roofs and the open-work spire of the cathedral.
    const tx = W * 0.1 + 62;
    const town = [[0, 24, 18], [22, 20, 24], [84, 26, 20], [108, 20, 15]].map(([x, w, h]) =>
      `M${tx + x},560 v${-h} l${w / 2},-9 l${w / 2},9 v${h}Z`).join(' ');
    const spire = `M${tx + 46},560 v-26 h26 v26Z M${tx + 66},560 v-48 l3,-6 l3.5,-36 l3.5,36 l3,6 v48Z`;

    // Apple trees along the valley floor: Bolzano sits among orchards.
    const apples = svg('g', {}, Array.from({ length: Math.round(W / 70) }, (_, i) => {
      const x = W * 0.46 + i * 44, y = 584 + 6 * Math.sin(i * 2.3);
      return x > W + 20 ? null : svg('g', { transform: `translate(${x} ${y})` }, path('M-2,0 V-14 H2 V0Z', 'trunk'), svg('circle', { cx: 0, cy: -22, r: 15, class: 'crown' }),
        [[-6, -26], [5, -30], [7, -18], [-4, -15]].map(([cx, cy]) => svg('circle', { cx, cy, r: 2.800, class: 'apple' })));
    }).filter(Boolean));

    cabin = svg('g', { class: 'cabin' }, svg('g', { class: 'sway' },
      path('M-7,-2 H7 M0,-2 V13', 'hanger'),
      svg('rect', { x: -17, y: 13, width: 34, height: 25, rx: 7, class: 'cabin-body' }),
      svg('rect', { x: -12.5, y: 17.5, width: 11, height: 9.5, rx: 2, class: 'cabin-window' }),
      svg('rect', { x: 1.5, y: 17.5, width: 11, height: 9.5, rx: 2, class: 'cabin-window' }),
      path('M-17,31.5 H17', 'cabin-band')));
    const station = (x, y, className) => path(`M${x - 22},${y + 26} v-24 l22,-11 l22,11 v24Z`, className);

    const picture = svg('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', focusable: 'false', style: `top:auto;bottom:0;height:${height}px` },
      svg('g', { class: 'layer layer-far' }, svg('circle', { cx: W * 0.74, cy: 128 + dy * 0.5, r: 34, class: 'sun' })),
      // Clouds drift behind the peaks.
      svg('g', { class: 'layer layer-far' }, [[0.7, 56, 1.1], [0.86, 40, 0.8], [0.78, 215, 0.7], [1.05, 150, 1]].map(([x, y, s], i) =>
        svg('g', { transform: `translate(${W * x} ${y + dy * 0.2}) scale(${s})` }, path('M-58,18 a18,18 0 0 1 8,-34 a30,30 0 0 1 54,-12 a24,24 0 0 1 42,14 a17,17 0 0 1 6,32Z', `cloud cloud-${i}`)))),
      svg('g', { class: 'layer layer-ridge' }, path(massif, 'rock'), path(shade, 'rock-shade'),
        svg('g', { class: 'dusk' }, path(massif, 'rock-dusk'), path(shade, 'rock-dusk-shade')), path(ledges, 'ledges')),
      svg('g', { class: 'layer layer-hill' }, path(curve(-34, 9), 'hill-back')),
      path(curve(0, 4), 'hill'), path(trees, 'trees'), path(town, 'town'), path(spire, 'spire'), path(vines, 'vines'), apples,
      pylons, station(W * 0.1, 512, 'station'), station(W * 0.88, 342, 'station'), cable, stations, cabin);
    root.querySelector('svg')?.remove();
    root.append(picture);
    place(at);
  }

  function place(value) {
    at = value;
    root.style.setProperty('--dusk', value.toFixed(3));
    if (!cable) return;
    const p = cable.getPointAtLength(cable.getTotalLength() * value);
    cabin.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
    stations.forEach((s, i) => s.classList.toggle('passed', value >= (i + 1) / stops - 0.001));
  }

  function animate(to, duration) {
    cancelAnimationFrame(frame);
    if (reducedMotion() || Math.abs(to - at) < 0.001) { place(to); return; }
    const from = at, begin = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - begin) / duration);
      place(from + (to - from) * ease(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  // Home page: up, a pause at the top while the rock glows, then back down.
  function travel() {
    if (reducedMotion()) { place(0.62); return; }
    const up = 11000, rest = 3500;
    let last = performance.now();
    const tick = (now) => {
      if (!root.isConnected) return;
      if (!paused) elapsed += now - last;
      last = now;
      const t = elapsed % ((up + rest) * 2);
      place(t < up ? ease(t / up) : t < up + rest ? 1 : t < up * 2 + rest ? 1 - ease((t - up - rest) / up) : 0);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  const observer = new ResizeObserver(draw);
  observer.observe(root);
  if (loop) requestAnimationFrame(travel);

  return {
    root,
    // WCAG 2.2.2: movement that keeps running can be paused.
    isPaused: () => paused,
    togglePause() { paused = !paused; root.classList.toggle('is-paused', paused); return paused; },
    setProgress: (value) => animate(value, 1400),
    destroy() { cancelAnimationFrame(frame); observer.disconnect(); },
  };
}
