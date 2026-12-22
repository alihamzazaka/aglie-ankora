// One illustrated postage stamp per step. Finished steps get a Bolzano postmark.
// The drawings are fixed strings written here, never user input, so innerHTML is safe.
const INK = '#1b2a5c', RED = '#e0313f', SUN = '#ffc531', MEADOW = '#23a46f', SKY = '#63cdf1', ROSE = '#ff9fb0', SNOW = '#fff';
const peaks = (fill, y = 108) => `<path fill="${fill}" d="M0 ${y + 14}L22 ${y - 16}l14 12 20-34 13 18 11-10 20 26 20-12v60H0z"/>`;

const ART = {
  'codice-fiscale': [ROSE, `<g transform="rotate(-9 60 78)"><rect x="14" y="46" width="92" height="60" rx="7" fill="${SNOW}"/><path fill="${MEADOW}" d="M14 53a7 7 0 017-7h78a7 7 0 017 7v7H14z"/><g fill="${INK}"><path d="M24 70h34v5H24zM24 80h24v5H24z"/><path d="M24 91h3v9h-3zm6 0h5v9h-5zm8 0h2v9h-2zm5 0h4v9h-4zm7 0h2v9h-2zm5 0h5v9h-5zm8 0h3v9h-3zm6 0h2v9h-2zm5 0h5v9h-5zm8 0h3v9h-3zm6 0h4v9h-4z"/></g><circle cx="86" cy="75" r="10" fill="${SUN}"/></g>`],
  housing: [SKY, `${peaks('#bfe9f8', 84)}<path fill="${MEADOW}" d="M0 122q60-22 120 0v28H0z"/><path fill="${SNOW}" d="M30 78h60v50H30z"/><path fill="${RED}" d="M20 82l40-38 40 38-7 7-33-31-33 31z"/><path fill="${INK}" d="M52 102h16v26H52z"/><path fill="${SUN}" d="M37 88h11v11H37zm35 0h11v11H72z"/><path fill="${RED}" d="M34 101h17v4H34zm35 0h17v4H69z"/><circle cx="96" cy="32" r="11" fill="${SUN}"/>`],
  'health-eu': ['#3f6fe0', `<g fill="${SUN}">${Array.from({ length: 12 }, (_, i) => `<circle cx="${60 + 42 * Math.sin(i * Math.PI / 6)}" cy="${76 - 42 * Math.cos(i * Math.PI / 6)}" r="4.500"/>`).join('')}</g><path fill="${SNOW}" d="M60 103C30 82 35 56 49 56c6 0 9 4 11 8 2-4 5-8 11-8 14 0 19 26-11 47z"/><path fill="${RED}" d="M56 68h8v8h8v8h-8v8h-8v-8h-8v-8h8z"/>`],
  'health-non-eu': [SUN, `<path fill="${RED}" d="M14 76a46 44 0 0192 0q-11-9-23 0-11-9-23 0-11-9-23 0-12-9-23 0z"/><path fill="${SNOW}" d="M37 76q3-30 23-44 20 14 23 44-11-9-23 0-11-9-23 0z"/><path fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" d="M60 26v86q0 11-10 11t-10-10"/><path fill="${ROSE}" d="M86 118c-16-11-13-25-6-25 3 0 5 2 6 5 1-3 3-5 6-5 7 0 10 14-6 25z"/>`],
  'permesso-di-soggiorno': [MEADOW, `<g transform="rotate(7 60 78)"><path fill="${SNOW}" d="M14 48h92v64H14z"/><path fill="${SUN}" d="M14 92h92v11H14z"/><path fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round" d="M14 48l46 36 46-36"/><path fill="${RED}" d="M84 84h15v19H84z" opacity="0"/></g><path fill="${SUN}" d="M22 22l20 10-20 10 5-10z"/><path stroke="${SNOW}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" d="M46 32h52"/>`],
  'declaration-of-presence': [ROSE, `${peaks(SNOW, 96)}<path fill="${MEADOW}" d="M0 124q60-18 120 0v26H0z"/><path fill="${RED}" d="M60 122c-9-19-28-32-28-53a28 28 0 0156 0c0 21-19 34-28 53z"/><circle cx="60" cy="69" r="12" fill="${SNOW}"/>`],
  enrolment: [SKY, `<path fill="${INK}" d="M60 44l50 22-50 22-50-22z"/><path fill="${RED}" d="M32 80v20q28 18 56 0V80L60 92z"/><path fill="none" stroke="${SUN}" stroke-width="4" d="M60 66l40 9v24"/><path fill="${SUN}" d="M95 97h10l3 19H92z"/><g fill="${SNOW}"><circle cx="24" cy="30" r="4"/><circle cx="96" cy="26" r="5"/><circle cx="20" cy="118" r="5"/></g>`],
  questura: [SUN, `<g fill="none" stroke="${INK}" stroke-width="5.500" stroke-linecap="round"><path d="M30 94V74a30 30 0 0160 0v14"/><path d="M42 106V74a18 18 0 0136 0v22q0 10-5 17"/><path d="M54 114q5-9 5-40"/><path d="M66 78v16q0 14-6 25"/></g><path fill="${RED}" d="M14 40V24h16v5H19v11zm92 0V24H90v5h11v11zM14 112v16h16v-5H19v-11zm92 0v16H90v-5h11v-11z"/>`],
  'residence-non-eu': [ROSE, `<path fill="${SNOW}" d="M18 66h84v62H18z"/><path fill="${RED}" d="M12 66l48-22 48 22z"/><path fill="${SUN}" d="M50 24h20v34H50z"/><path fill="${RED}" d="M47 26l13-16 13 16z"/><circle cx="60" cy="37" r="6" fill="${SNOW}"/><path fill="${INK}" d="M26 128v-20a9 9 0 0118 0v20zm25 0v-20a9 9 0 0118 0v20zm25 0v-20a9 9 0 0118 0v20z"/><path fill="${SKY}" d="M30 76h10v12H30zm25 0h10v12H55zm25 0h10v12H80z"/><path fill="${MEADOW}" d="M0 128h120v22H0z"/>`],
  'residence-eu': [MEADOW, `<g transform="rotate(-38 60 76)"><circle cx="60" cy="46" r="22" fill="${SUN}"/><circle cx="60" cy="42" r="8" fill="${MEADOW}"/><path fill="${SUN}" d="M55 64h10v56H55zM65 98h14v8H65zm0 14h10v8H65z"/></g><path fill="${SNOW}" d="M76 104l18-16 18 16v22H76z"/><path fill="${RED}" d="M71 106l23-21 23 21-4 4-19-17-19 17z"/>`],
  transport: ['#ff8a5c', `<path fill="${INK}" d="M30 124h60l12 16H18z"/><rect x="28" y="30" width="64" height="88" rx="18" fill="${SNOW}"/><path fill="${RED}" d="M28 84h64v16a18 18 0 01-18 18H46a18 18 0 01-18-18z"/><path fill="${SKY}" d="M36 48a9 9 0 019-9h30a9 9 0 019 9v24H36z"/><g fill="${SUN}"><circle cx="42" cy="98" r="6"/><circle cx="78" cy="98" r="6"/></g><path stroke="${INK}" stroke-width="3" d="M44 20h32M60 20v10"/>`],
  phone: ['#ffb3c1', `<rect x="34" y="22" width="52" height="96" rx="12" fill="${INK}"/><rect x="40" y="34" width="40" height="64" rx="4" fill="${SKY}"/><circle cx="60" cy="108" r="5" fill="${SNOW}"/><g fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"><path d="M92 38a14 14 0 010 20M100 30a26 26 0 010 36"/></g><path fill="${SUN}" d="M46 46h28v10l-8-4H46z"/>`],
  bank: ['#8fdcb9', `<g stroke="${INK}" stroke-width="3" fill="${SUN}"><ellipse cx="42" cy="118" rx="26" ry="9"/><ellipse cx="42" cy="108" rx="26" ry="9"/><ellipse cx="42" cy="98" rx="26" ry="9"/><ellipse cx="42" cy="88" rx="26" ry="9"/></g><circle cx="76" cy="62" r="31" fill="${SUN}" stroke="${INK}" stroke-width="4"/><path fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round" d="M88 49a17 17 0 100 26M60 58h19M60 67h19"/>`],
};

export const stampIds = Object.keys(ART);

const POSTMARK = '<svg class="postmark" viewBox="0 0 120 120"><g fill="none" stroke="#1b2a5c" stroke-width="3.500"><circle cx="50" cy="60" r="40"/><circle cx="50" cy="60" r="24" stroke-width="2.500"/><path d="M92 44q8-7 14 0t14 0M94 56q8-7 14 0t14 0M94 68q8-7 14 0t14 0M92 80q8-7 14 0t14 0"/><path d="M39 61l8 8 15-17" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><path id="pm" fill="none" d="M50 89a29 29 0 110-58 29 29 0 010 58"/><text fill="#1b2a5c" font-family="Figtree,sans-serif" font-weight="800" font-size="10" letter-spacing="1.400"><textPath href="#pm">BOLZANO · BOZEN · ANKORA ·</textPath></text></svg>';

export function stamp(id, { number = null, done = false, fresh = false } = {}) {
  const node = document.createElement('span');
  node.className = `stamp${done ? ' is-done' : ''}${fresh ? ' is-fresh' : ''}`;
  node.setAttribute('aria-hidden', 'true');
  const [ground, art] = ART[id];
  node.innerHTML = `<span class="stamp-paper"><svg viewBox="0 0 120 150"><rect width="120" height="150" fill="${ground}"/>${art}</svg>${number ? `<b>${Number(number)}</b>` : ''}</span>${done ? POSTMARK : ''}`;
  return node;
}

// Paper confetti for reaching the top. Removes itself.
export function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  box.setAttribute('aria-hidden', 'true');
  const colours = [RED, SUN, MEADOW, SKY, ROSE];
  for (let i = 0; i < 70; i += 1) {
    const bit = document.createElement('i');
    const r = (k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
    bit.style.cssText = `left:${r(1) * 100}%;background:${colours[i % 5]};--x:${(r(2) - 0.5) * 240}px;--r:${r(3) * 1080}deg;animation-delay:${r(4) * 0.7}s;animation-duration:${2.2 + r(5) * 1.6}s`;
    box.append(bit);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 4800);
}
