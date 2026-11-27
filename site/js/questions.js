// Random question generators for each chapter. lvl: 1 = easy, 2 = medium, 3 = hard.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const NAMES = ['Aisha', 'Arjun', 'Diya', 'Kabir', 'Meera', 'Rohan', 'Zara', 'Vikram', 'Anya', 'Ishaan', 'Priya', 'Sam'];
const FRAC = (n, d) => V.fracHTML(n, d);

// multiple-choice options; values are strings, html optional
function mc(answer, distractors, html = null) {
  const set = [String(answer)];
  for (const d of distractors) { const s = String(d); if (!set.includes(s) && set.length < 4) set.push(s); }
  return { type: 'mc', answer: String(answer), options: shuffle(set).map(v => ({ v, html: html ? html(v) : v })) };
}
// nearby numeric distractors
function near(n, spread = [1, 2, 10], min = 0) {
  const out = new Set();
  let guard = 0;
  while (out.size < 6 && guard++ < 60) {
    const d = pick(spread) * pick([-1, 1]);
    if (n + d >= min && n + d !== n) out.add(n + d);
  }
  return shuffle([...out]);
}
const inp = (answer, extra = {}) => ({ type: 'input', answer: String(answer), ...extra });


const GEN = {
  1: [], // Numbers: see ch1-numbers.js

  // ================= 2. ADDITION & SUBTRACTION =================
  2: [
    lvl => {
      const [a, b] = lvl === 1 ? [R(10, 60), R(5, 39)] : lvl === 2 ? [R(25, 99), R(15, 99)] : [R(120, 599), R(105, 399)];
      return { q: `<div class="big">${a} + ${b} = ?</div>`, ...inp(a + b), explain: `Add the ones, then the tens${lvl === 3 ? ', then the hundreds' : ''}. Remember to carry if a column makes 10 or more! ${a} + ${b} = ${a + b}` };
    },
    lvl => {
      let a, b;
      if (lvl === 1) { a = R(20, 99); b = R(1, a % 10 || 1) + 10 * R(0, Math.floor(a / 10) - 1); }
      else if (lvl === 2) { a = R(40, 99); b = R(11, a - 5); }
      else { a = R(300, 999); b = R(100, a - 50); }
      return { q: `<div class="big">${a} − ${b} = ?</div>`, ...inp(a - b), explain: `Subtract the ones, then the tens${lvl === 3 ? ', then the hundreds' : ''}. Borrow from the next column if you need to. ${a} − ${b} = ${a - b}` };
    },
    lvl => {
      const total = lvl === 1 ? 10 : lvl === 2 ? 100 : pick([100, 1000]);
      const a = total === 10 ? R(1, 9) : total === 100 ? (lvl === 2 && Math.random() < 0.5 ? R(1, 9) * 10 : R(11, 89)) : R(1, 9) * 100 + (Math.random() < 0.5 ? 50 : 0);
      return { q: `Number bond to ${total}:<div class="big">${a} + <span class="box">?</span> = ${total}</div>`, ...inp(total - a), explain: `${a} + ${total - a} = ${total}` };
    },
    lvl => {
      const a = R(lvl === 1 ? 5 : 15, lvl === 3 ? 400 : 60), b = R(5, lvl === 3 ? 300 : 40), c = a + b;
      const form = R(0, 2);
      if (form === 0) return { q: `<div class="big"><span class="box">?</span> + ${b} = ${c}</div>`, ...inp(a), explain: `Use the inverse: ${c} − ${b} = ${a}` };
      if (form === 1) return { q: `<div class="big">${c} − <span class="box">?</span> = ${a}</div>`, ...inp(b), explain: `${c} − ${a} = ${b}` };
      return { q: `<div class="big"><span class="box">?</span> − ${b} = ${a}</div>`, ...inp(c), explain: `Use the inverse: ${a} + ${b} = ${c}` };
    },
    lvl => {
      const n = pick(NAMES), m = pick(NAMES.filter(x => x !== n));
      const items = pick([['stickers', '⭐'], ['marbles', '🔵'], ['shells', '🐚'], ['books', '📚'], ['balloons', '🎈'], ['cards', '🃏']]);
      const big = lvl === 1 ? 40 : lvl === 2 ? 99 : 500;
      const a = R(Math.floor(big / 3), big), b = R(5, Math.floor(a * 0.8));
      const t = R(0, 3);
      if (t === 0) return { q: `${items[1]} ${n} has <b>${a}</b> ${items[0]}. ${m} gives ${n} <b>${b}</b> more. How many ${items[0]} does ${n} have <b>altogether</b>?`, ...inp(a + b), explain: `“Altogether” means add: ${a} + ${b} = ${a + b}` };
      if (t === 1) return { q: `${items[1]} ${n} had <b>${a}</b> ${items[0]} and gave away <b>${b}</b>. How many are <b>left</b>?`, ...inp(a - b), explain: `“Left” means subtract: ${a} − ${b} = ${a - b}` };
      if (t === 2) return { q: `${items[1]} ${n} has <b>${a}</b> ${items[0]}. ${m} has <b>${b}</b>. How many <b>more</b> does ${n} have than ${m}?`, ...inp(a - b), explain: `Find the difference: ${a} − ${b} = ${a - b}` };
      return { q: `${items[1]} ${n} has <b>${a}</b> ${items[0]} and ${m} has <b>${b}</b>. How many do they have <b>in total</b>?`, ...inp(a + b), explain: `“In total” means add: ${a} + ${b} = ${a + b}` };
    },
    lvl => {
      const a = R(2, 9), b = R(2, 9), c = R(1, 9);
      if (lvl === 1) return { q: `<div class="big">${a} + ${b} + ${c} = ?</div>`, ...inp(a + b + c), explain: `Look for pairs that make 10 first! ${a} + ${b} + ${c} = ${a + b + c}` };
      const x = R(1, 9) * 10, y = R(1, 9) * 10, z = R(1, 9) * (lvl === 3 ? 11 : 10);
      return { q: `<div class="big">${x} + ${y} + ${z} = ?</div>`, ...inp(x + y + z), explain: `${x} + ${y} = ${x + y}, then + ${z} = ${x + y + z}` };
    },
    lvl => {
      const a = R(12, lvl === 1 ? 50 : 400), b = R(10, lvl === 1 ? 40 : 300), c = a + b;
      const qs = [[`${c} − ${b}`, a], [`${c} − ${a}`, b], [`${b} + ${a}`, c]];
      const [expr, ans] = pick(qs);
      return { q: `If <b>${a} + ${b} = ${c}</b>, what is <b>${expr}</b>?`, ...mc(ans, near(ans, [1, 10, 2])), explain: `It's the same fact family! ${expr} = ${ans}. No need to work it out again 😉` };
    },
    lvl => {
      const add = Math.random() < 0.5, a = R(10, 89), n = pick(lvl === 1 ? [9, 11] : [9, 11, 19, 21, 99, 101]);
      const ans = add ? a + n : a - (n > a ? 9 : n), used = add ? n : (n > a ? 9 : n);
      const near10 = Math.round(used / 10) * 10, diff = used - near10;
      return { q: `Use a trick! <div class="big">${a} ${add ? '+' : '−'} ${used} = ?</div>`, ...inp(ans), explain: `${add ? 'Add' : 'Subtract'} ${near10}, then ${(add ? diff : -diff) > 0 ? 'add' : 'take away'} ${Math.abs(diff)}. Answer: ${ans}` };
    },
  ],

  // ================= 3. GEOMETRY =================
  3: [
    lvl => {
      const list = lvl === 1 ? ['circle', 'triangle', 'square', 'rectangle'] : ['circle', 'triangle', 'square', 'rectangle', 'pentagon', 'hexagon', 'octagon', 'semicircle'];
      const s = pick(list);
      return { q: `What is the name of this shape?`, vis: V.shape(s, pick(COLORS)), ...mc(s, shuffle(list)), explain: `This is a ${s}.` };
    },
    lvl => {
      const data = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, octagon: 8 };
      const s = pick(Object.keys(data)), what = pick(['sides', 'vertices (corners)']);
      return { q: `How many <b>${what}</b> does a <b>${s}</b> have?`, vis: lvl < 3 ? V.shape(s, pick(COLORS)) : '', ...mc(data[s], [3, 4, 5, 6, 8]), explain: `A ${s} has ${data[s]} sides and ${data[s]} vertices.` };
    },
    lvl => {
      const objs = [['🎲', 'a dice', 'cube'], ['⚽', 'a football', 'sphere'], ['🥫', 'a tin can', 'cylinder'], ['🍦', 'an ice-cream cone', 'cone'], ['📦', 'a box', 'cuboid'], ['🌍', 'a globe', 'sphere'], ['🧀', 'a cheese wedge', 'prism'], ['🔋', 'a battery', 'cylinder']];
      const [e, name, sh] = pick(objs);
      return { q: `<span class="emoji-big">${e}</span><br>What 3D shape is ${name}?`, ...mc(sh, ['cube', 'cuboid', 'sphere', 'cylinder', 'cone', 'pyramid', 'prism'].sort(() => Math.random() - .5)), explain: `${name[0].toUpperCase() + name.slice(1)} is shaped like a ${sh}.` };
    },
    lvl => {
      const names = ['cube', 'cuboid', 'cylinder', 'cone', 'sphere', 'pyramid', 'prism'];
      const s = pick(names);
      const label = { pyramid: 'pyramid', prism: 'prism' }[s] || s;
      return { q: `What is the name of this 3D shape?`, vis: V.solid(s), ...mc(label, shuffle(names)), explain: `This is a ${s === 'prism' ? 'triangular prism' : s === 'pyramid' ? 'square-based pyramid' : s}.` };
    },
    lvl => {
      const f = { cube: [6, 12, 8], cuboid: [6, 12, 8], pyramid: [5, 8, 5], prism: [5, 9, 6] };
      const s = pick(Object.keys(f)), k = lvl === 1 ? 0 : R(0, 2), what = ['faces', 'edges', 'vertices'][k];
      const name = s === 'pyramid' ? 'square-based pyramid' : s === 'prism' ? 'triangular prism' : s;
      return { q: `How many <b>${what}</b> does a <b>${name}</b> have?`, vis: V.solid(s), ...mc(f[s][k], [4, 5, 6, 8, 9, 12]), explain: `A ${name} has ${f[s][0]} faces, ${f[s][1]} edges and ${f[s][2]} vertices.` };
    },
    lvl => {
      const cases = [['heart', 'v', 'Yes'], ['heart', 'h', 'No'], ['rectangle', 'v', 'Yes'], ['rectangle', 'h', 'Yes'], ['rectangle', 'd', 'No'], ['square', 'd', 'Yes'], ['square', 'v', 'Yes'], ['triangle', 'v', 'Yes'], ['triangle', 'h', 'No'], ['circle', 'd', 'Yes'], ['arrow', 'v', 'Yes'], ['arrow', 'h', 'No']];
      const [s, l, ans] = pick(cases);
      return { q: `Is the dashed line a <b>line of symmetry</b>?`, vis: V.symmetry(s, l), ...mc(ans, ['Yes', 'No']), explain: ans === 'Yes' ? 'Yes! If you fold along the line, both halves match exactly.' : 'No. If you fold along this line, the halves do not match.' };
    },
    lvl => {
      const deg = pick([30, 45, 60, 90, 90, 120, 135, 150]);
      const ans = deg === 90 ? 'a right angle' : deg < 90 ? 'smaller than a right angle' : 'bigger than a right angle';
      return { q: `Is this angle a right angle, smaller, or bigger?`, vis: V.angle(deg), ...mc(ans, ['a right angle', 'smaller than a right angle', 'bigger than a right angle']), explain: `A right angle is a square corner, like the corner of a book. This angle is ${ans}.` };
    },
    lvl => {
      const dirs = ['North', 'East', 'South', 'West'];
      const start = R(0, 3), turn = pick(lvl === 1 ? ['quarter', 'half'] : ['quarter', 'half', 'three-quarter', 'full']);
      const cw = Math.random() < 0.5, steps = { quarter: 1, half: 2, 'three-quarter': 3, full: 4 }[turn];
      const end = dirs[(start + (cw ? steps : 4 - steps)) % 4];
      return { q: `🧭 You are facing <b>${dirs[start]}</b>. You make a <b>${turn} turn ${cw ? 'clockwise ↻' : 'anticlockwise ↺'}</b>. Which way are you facing now?`, vis: V.compass(), ...mc(end, dirs), explain: `A quarter turn moves one point on the compass. Now you face ${end}.` };
    },
    lvl => {
      const f = [['square', 4], ['rectangle', 4], ['circle', 0]];
      const [s, n] = pick(f);
      return { q: `How many <b>right angles</b> does a <b>${s}</b> have?`, vis: V.shape(s, pick(COLORS)), ...mc(n, [0, 1, 2, 4]), explain: n ? `All ${n} corners of a ${s} are right angles.` : 'A circle has no corners, so no right angles!' };
    },
  ],

  // ================= 4. MULTIPLICATION & DIVISION =================
  4: [
    lvl => {
      const t = pick(lvl === 1 ? [2, 5, 10] : lvl === 2 ? [2, 3, 4, 5, 10] : [3, 4, 6, 7, 8, 9]), n = R(1, lvl === 1 ? 10 : 12);
      return { q: `<div class="big">${n} × ${t} = ?</div>`, ...inp(n * t), explain: `${n} groups of ${t} = ${n * t}` };
    },
    lvl => {
      const t = pick(lvl === 1 ? [2, 5, 10] : lvl === 2 ? [2, 3, 4, 5, 10] : [3, 4, 6, 7, 8, 9]), n = R(1, 10);
      return { q: `<div class="big">${n * t} ÷ ${t} = ?</div>`, ...inp(n), explain: `Think: what × ${t} = ${n * t}? It's ${n}, because ${n} × ${t} = ${n * t}.` };
    },
    lvl => {
      const r = R(2, lvl === 1 ? 4 : 6), c = R(2, lvl === 1 ? 5 : 8);
      return { q: `How many are there? Count the rows and columns!`, vis: V.array(r, c, pick([null, '🍓', '⭐', '🌸'])), ...mc(r * c, near(r * c, [1, 2, r, c], 1)), explain: `${r} rows of ${c} → ${r} × ${c} = ${r * c}` };
    },
    lvl => {
      const t = pick(lvl === 1 ? [2, 5, 10] : [3, 4, 5, 8, 10]), n = R(2, 10);
      const f = Math.random() < 0.5;
      return { q: `<div class="big">${f ? `<span class="box">?</span> × ${t}` : `${n} × <span class="box">?</span>`} = ${n * t}</div>`, ...inp(f ? n : t), explain: `${n} × ${t} = ${n * t}` };
    },
    lvl => {
      const n = pick(NAMES);
      const [thing, e, cont] = pick([['apples', '🍎', 'bags'], ['eggs', '🥚', 'boxes'], ['flowers', '🌸', 'vases'], ['pencils', '✏️', 'packs'], ['cookies', '🍪', 'plates']]);
      const g = R(2, lvl === 1 ? 5 : 9), each = R(2, lvl === 1 ? 5 : 10);
      if (Math.random() < 0.5) return { q: `${n} has <b>${g}</b> ${cont}. Each has <b>${each}</b> ${thing} ${e}. How many ${thing} altogether?`, vis: lvl === 1 ? V.groups(g, each, e) : '', ...inp(g * each), explain: `${g} groups of ${each}: ${g} × ${each} = ${g * each}` };
      return { q: `${n} shares <b>${g * each}</b> ${thing} ${e} equally into <b>${g}</b> ${cont}. How many in each?`, ...inp(each), explain: `Share ${g * each} into ${g} groups: ${g * each} ÷ ${g} = ${each}` };
    },
    lvl => {
      const n = R(lvl === 1 ? 2 : 11, lvl === 1 ? 20 : 50), dbl = Math.random() < 0.5;
      const v = dbl ? n : n * 2;
      return { q: `What is <b>${dbl ? 'double' : 'half of'}</b> ${v}?`, ...inp(dbl ? v * 2 : v / 2), explain: dbl ? `Double means × 2: ${v} + ${v} = ${v * 2}` : `Half means ÷ 2: ${v} ÷ 2 = ${v / 2}` };
    },
    lvl => {
      if (lvl < 3) { const n = R(2, 50); return { q: `<div class="big">${n} × 10 = ?</div>`, ...inp(n * 10), explain: `When you × 10, every digit moves one place bigger. ${n} × 10 = ${n * 10}` }; }
      const a = R(12, 45), b = pick([2, 3, 4, 5]);
      return { q: `<div class="big">${a} × ${b} = ?</div>`, ...inp(a * b), explain: `Split it: ${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b} and ${a % 10} × ${b} = ${(a % 10) * b}. Add: ${a * b}` };
    },
    lvl => {
      if (lvl === 1) { const a = R(1, 10), b = pick([2, 5, 10]); return { q: `Which is the same as <b>${a} × ${b}</b>?`, ...mc(`${b} × ${a}`, [`${a} + ${b}`, `${b} − ${a}`, `${a} × ${a}`]), explain: `You can multiply in any order! ${a} × ${b} = ${b} × ${a} = ${a * b}` }; }
      const d = pick([2, 3, 4, 5]), q = R(2, 9), r = R(1, d - 1), n = d * q + r;
      return { q: `<div class="big">${n} ÷ ${d} = ${q} r <span class="box">?</span></div>What is the remainder?`, ...inp(r), explain: `${q} × ${d} = ${q * d}. ${n} − ${q * d} = ${r} left over.` };
    },
  ],

  // ================= 5. FRACTIONS =================
  5: [
    lvl => {
      const d = pick(lvl === 1 ? [2, 3, 4] : [2, 3, 4, 5, 6, 8]), k = R(1, lvl === 1 ? 1 : d - 1);
      const vis = Math.random() < 0.5 ? V.pie(d, k, pick(COLORS)) : V.fractionBar(d, k, pick(COLORS), 260);
      const dist = [`${d - k}/${d}`, `${k}/${d + 1}`, `${d}/${k}`, `1/${d}`, `${k}/${d - k || 1}`];
      return { q: `What fraction is <b>shaded</b>?`, vis, ...mc(`${k}/${d}`, dist, v => { const [a, b] = v.split('/'); return FRAC(a, b); }), explain: `There are ${d} equal parts and ${k} ${k === 1 ? 'is' : 'are'} shaded, so it's ${k}/${d}.` };
    },
    lvl => {
      const d = pick(lvl === 1 ? [2, 4] : lvl === 2 ? [2, 3, 4, 5, 10] : [3, 4, 5, 8, 10]), k = lvl === 3 ? R(1, d - 1) : 1;
      const each = R(2, lvl === 1 ? 6 : 10), total = d * each;
      return { q: `What is ${FRAC(k, d)} of <b>${total}</b>?`, vis: lvl === 1 ? V.groups(d, each, '🍬') : '', ...inp(k * each), explain: `Divide by ${d}: ${total} ÷ ${d} = ${each}.${k > 1 ? ` Then × ${k}: ${each} × ${k} = ${k * each}.` : ''}` };
    },
    lvl => {
      const [n, d] = pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5]]), m = pick([2, 3, 4]);
      if (d * m > 20) return GEN[5][2](lvl);
      return { q: `Find the missing number:<div class="big">${FRAC(n, d)} = ${FRAC('?', d * m)}</div>`, vis: V.fractionBar(d, n, '#74c0fc', 260) + V.fractionBar(d * m, n * m, '#74c0fc', 260), ...inp(n * m), explain: `The bottom was multiplied by ${m}, so multiply the top by ${m} too: ${n} × ${m} = ${n * m}.` };
    },
    lvl => {
      const same = lvl === 1 || Math.random() < 0.5;
      let a, b;
      if (same) { const d = pick([4, 5, 6, 8, 10]); const x = R(1, d - 1); let y = R(1, d - 1); while (y === x) y = R(1, d - 1); a = [x, d]; b = [y, d]; }
      else { const d1 = pick([2, 3, 4, 5]); let d2 = pick([3, 4, 5, 6, 8, 10]); while (d2 === d1) d2 = pick([3, 4, 5, 6, 8, 10]); a = [1, d1]; b = [1, d2]; }
      const ans = a[0] / a[1] > b[0] / b[1] ? a : b;
      return { q: `Which fraction is <b>bigger</b>?`, vis: V.fractionBar(a[1], a[0], '#ff8787', 260) + V.fractionBar(b[1], b[0], '#69db7c', 260), ...mc(`${ans[0]}/${ans[1]}`, [`${a[0]}/${a[1]}`, `${b[0]}/${b[1]}`], v => { const [p, q] = v.split('/'); return FRAC(p, q); }), explain: same ? `Same bottom number, so the bigger top number wins: ${ans[0]}/${ans[1]}.` : `Top numbers are both 1. The smaller bottom number means bigger pieces! ${ans[0]}/${ans[1]} is bigger.` };
    },
    lvl => {
      const d = pick([4, 5, 6, 8, 10]), a = R(1, d - 2), b = R(1, d - a - (lvl === 3 ? 0 : 1)), sub = lvl > 1 && Math.random() < 0.4;
      if (sub) return { q: `<div class="big">${FRAC(a + b, d)} − ${FRAC(b, d)} = ?</div>Type your answer like <b>3/5</b>`, ...inp(`${a}/${d}`, { frac: true }), explain: `Same bottom number: just take away the tops. ${a + b} − ${b} = ${a}, so ${a}/${d}.` };
      return { q: `<div class="big">${FRAC(a, d)} + ${FRAC(b, d)} = ?</div>Type your answer like <b>3/5</b>`, ...inp(`${a + b}/${d}`, { frac: true }), explain: `Same bottom number: just add the tops. ${a} + ${b} = ${a + b}, so ${a + b}/${d}. The bottom number stays the same!` };
    },
    lvl => {
      const items = [['one half', 1, 2], ['one quarter', 1, 4], ['one third', 1, 3], ['three quarters', 3, 4], ['two thirds', 2, 3], ['one fifth', 1, 5], ['three tenths', 3, 10]];
      const [w, n, d] = pick(lvl === 1 ? items.slice(0, 4) : items);
      return { q: `Which fraction is <b>${w}</b>?`, ...mc(`${n}/${d}`, items.map(i => `${i[1]}/${i[2]}`).filter(x => x !== `${n}/${d}`).sort(() => Math.random() - .5), v => { const [p, q] = v.split('/'); return FRAC(p, q); }), explain: `${w} = ${n}/${d}` };
    },
    lvl => {
      const d = pick([2, 3, 4, 5, 6, 8, 10]);
      return { q: `How many ${FRAC(1, d)}s make <b>one whole</b>?`, vis: V.fractionBar(d, d, '#ffd43b', 260), ...mc(d, near(d, [1, 2], 1)), explain: `${d} pieces of ${FRAC(1, d)} make ${FRAC(d, d)} = 1 whole.` };
    },
  ],

  // ================= 6. MEASUREMENTS =================
  6: [
    lvl => {
      let h = R(1, 12), m = lvl === 1 ? pick([0, 30]) : lvl === 2 ? pick([0, 15, 30, 45]) : R(0, 11) * 5;
      const fmt = (hh, mm) => `${hh}:${String(mm).padStart(2, '0')}`;
      const wrong = [fmt(h, (m + 30) % 60), fmt((h % 12) + 1, m), fmt(m === 0 ? 12 : Math.max(1, Math.round(m / 5)), h * 5 % 60), fmt(h === 1 ? 12 : h - 1, m)];
      const words = m === 0 ? `${h} o'clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : m === 45 ? `quarter to ${h % 12 + 1}` : '';
      return { q: `What time does the clock show?`, vis: V.clock(h, m), ...mc(fmt(h, m), wrong), explain: `The short red hand points to the hour, the long blue hand to the minutes. It is ${fmt(h, m)}${words ? ` (${words})` : ''}.` };
    },
    lvl => {
      const facts = [['minutes in 1 hour', 60], ['days in 1 week', 7], ['months in 1 year', 12], ['hours in 1 day', 24], ['seconds in 1 minute', 60], ['days in a year (not a leap year)', 365]];
      const [t, a] = pick(lvl === 1 ? facts.slice(0, 3) : facts);
      return { q: `How many <b>${t}</b>?`, ...mc(a, [7, 10, 12, 24, 30, 60, 100, 365]), explain: `There are ${a} ${t}.` };
    },
    lvl => {
      const conv = [['m', 'cm', 100], ['kg', 'g', 1000], ['l', 'ml', 1000], ['cm', 'mm', 10], ['km', 'm', 1000]];
      const [big, small, f] = pick(lvl === 1 ? conv.slice(0, 3) : conv);
      if (lvl === 3 && Math.random() < 0.5) {
        const a = R(1, 5), b = f === 10 ? R(1, 9) : f === 100 ? R(1, 9) * 10 : R(1, 9) * 100;
        return { q: `<div class="big">${a} ${big} ${b} ${small} = <span class="box">?</span> ${small}</div>`, ...inp(a * f + b), explain: `${a} ${big} = ${a * f} ${small}. Add ${b}: ${a * f + b} ${small}` };
      }
      const a = lvl === 1 ? 1 : R(2, 9);
      return { q: `<div class="big">${a} ${big} = <span class="box">?</span> ${small}</div>`, ...inp(a * f), explain: `1 ${big} = ${f} ${small}, so ${a} ${big} = ${a * f} ${small}.` };
    },
    lvl => {
      const items = [['the length of a pencil', 'cm'], ['the height of a door', 'm'], ['the weight of an apple', 'g'], ['the weight of a dog', 'kg'], ['water in a bucket', 'l'], ['medicine in a spoon', 'ml'], ['the distance from Chennai to Delhi', 'km'], ['the length of an ant', 'mm']];
      const [t, u] = pick(items);
      const unitName = { mm: 'millimetres (mm)', cm: 'centimetres (cm)', m: 'metres (m)', km: 'kilometres (km)', g: 'grams (g)', kg: 'kilograms (kg)', ml: 'millilitres (ml)', l: 'litres (l)' };
      const pool = Object.keys(unitName).filter(x => x !== u);
      return { q: `Which unit is best to measure <b>${t}</b>?`, ...mc(unitName[u], shuffle(pool).map(x => unitName[x])), explain: `We use ${unitName[u]} for ${t}.` };
    },
    lvl => {
      const len = lvl === 1 ? R(2, 11) : R(2, 22) / 2;
      return { q: `How long is the pencil? (in cm)`, vis: V.ruler(len, ''), ...inp(len, { decimal: true }), explain: `It starts at 0 and ends at ${len}, so it is ${len} cm long.` };
    },
    lvl => {
      const n = pick(NAMES);
      const items = [['pencil', '✏️'], ['eraser', '🧽'], ['notebook', '📒'], ['ice cream', '🍦'], ['juice', '🧃'], ['ball', '⚽']];
      const [a, b] = shuffle(items);
      const pa = R(5, lvl === 1 ? 20 : 60), pb = R(5, lvl === 1 ? 20 : 40);
      if (lvl === 1 || Math.random() < 0.5) return { q: `${a[1]} A ${a[0]} costs <b>₹${pa}</b>. ${b[1]} A ${b[0]} costs <b>₹${pb}</b>. How much for both?`, ...inp(pa + pb), explain: `₹${pa} + ₹${pb} = ₹${pa + pb}` };
      const paid = (pa + pb) <= 50 ? 50 : 100;
      return { q: `${n} buys a ${a[0]} ${a[1]} for <b>₹${pa}</b> and a ${b[0]} ${b[1]} for <b>₹${pb}</b>, and pays with a <b>₹${paid}</b> note. How much change?`, ...inp(paid - pa - pb), explain: `Total: ₹${pa + pb}. Change: ₹${paid} − ₹${pa + pb} = ₹${paid - pa - pb}` };
    },
    lvl => {
      const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      const s = R(0, 6), k = R(1, lvl === 1 ? 2 : 6), after = Math.random() < 0.6;
      const ans = days[(s + (after ? k : 7 - k)) % 7];
      return { q: `📅 What day is <b>${k} day${k > 1 ? 's' : ''} ${after ? 'after' : 'before'}</b> ${days[s]}?`, ...mc(ans, shuffle(days)), explain: `Count ${after ? 'forward' : 'back'} ${k} from ${days[s]}: ${ans}.` };
    },
    lvl => {
      const st = R(7, 10), dur = R(1, lvl === 1 ? 3 : 5), half = lvl === 3 && Math.random() < 0.5;
      const sm = half ? 30 : 0;
      const act = pick(['🎨 Art class', '⚽ Football practice', '🎂 A birthday party', '🏊 Swimming', '🎬 A movie']);
      const end = st + dur;
      return { q: `${act} starts at <b>${st}:${sm ? '30' : '00'}</b> and ends at <b>${end > 12 ? end - 12 : end}:${sm ? '30' : '00'}</b>. How many hours does it last?`, ...inp(dur), explain: `Count the hours from ${st} to ${end > 12 ? end - 12 : end}: ${dur} hour${dur > 1 ? 's' : ''}.` };
    },
  ],

  // ================= 7. DATA HANDLING =================
  7: [
    lvl => {
      const n = R(lvl === 1 ? 3 : 6, lvl === 1 ? 12 : 23);
      return { q: `What number does this tally show?`, vis: V.tally(n), ...inp(n), explain: `Each gate (with a line across) is 5. Count the 5s, then the extra lines: ${n}.` };
    },
    lvl => dataQ(lvl, 'picto'),
    lvl => dataQ(lvl, 'bar'),
    lvl => dataQ(lvl, Math.random() < 0.5 ? 'picto' : 'bar'),
    lvl => {
      const sets = [
        ['Even', 'More than 10', x => x % 2 === 0, x => x > 10],
        ['Odd', 'Less than 20', x => x % 2 === 1, x => x < 20],
        ['Multiple of 5', 'Even', x => x % 5 === 0, x => x % 2 === 0],
      ];
      const [la, lb, fa, fb] = pick(sets);
      const region = pick(['both', 'onlyA', 'onlyB', 'neither']);
      const test = x => region === 'both' ? fa(x) && fb(x) : region === 'onlyA' ? fa(x) && !fb(x) : region === 'onlyB' ? !fa(x) && fb(x) : !fa(x) && !fb(x);
      const cands = []; for (let x = 1; x <= 40; x++) if (test(x)) cands.push(x);
      const others = []; for (let x = 1; x <= 40; x++) if (!test(x)) others.push(x);
      const ans = pick(cands);
      const where = { both: 'in the <b>middle</b> (in both circles)', onlyA: `only in the <b>“${la}”</b> circle`, onlyB: `only in the <b>“${lb}”</b> circle`, neither: '<b>outside</b> both circles' }[region];
      return { q: `Which number belongs ${where}?`, vis: V.venn(la, lb), ...mc(ans, shuffle(others).slice(0, 5)), explain: `${ans} is ${fa(ans) ? '' : 'NOT '}${la.toLowerCase()} and ${fb(ans) ? '' : 'NOT '}${lb.toLowerCase()}.` };
    },
  ],

  // ================= 8. DECIMALS =================
  8: [
    lvl => {
      const k = R(1, 9);
      return { q: `What part is shaded? Write it as a <b>decimal</b>.`, vis: V.tenths(k), ...inp(`0.${k}`, { decimal: true }), explain: `${k} out of 10 parts = ${k} tenths = 0.${k}` };
    },
    lvl => {
      const k = R(1, 9), toDec = Math.random() < 0.5;
      if (toDec) return { q: `Write ${FRAC(k, 10)} as a decimal.`, ...mc(`0.${k}`, [`${k}.0`, `0.0${k}`, `${k}.10`, `1.${k}`]), explain: `${k} tenths = 0.${k}` };
      return { q: `Write <b>0.${k}</b> as a fraction.`, ...mc(`${k}/10`, [`1/${k}`, `${k}/100`, `10/${k}`, `${k}/1`], v => { const [p, q] = v.split('/'); return FRAC(p, q); }), explain: `0.${k} means ${k} tenths = ${k}/10` };
    },
    lvl => {
      const o = R(1, 9), t = R(1, 9), n = `${o}.${t}`, askT = Math.random() < 0.6;
      const val = askT ? `${t} tenths` : `${o} ones`;
      return { q: `In <b>${n}</b>, what is the value of the digit <span class="hl">${askT ? t : o}</span>?`, ...mc(val, askT ? [`${t} ones`, `${t} tens`, `${t} hundredths`] : [`${o} tenths`, `${o} tens`, `${o} hundreds`]), explain: `In ${n}, ${o} is in the ones place and ${t} is in the tenths place (after the decimal point).` };
    },
    lvl => {
      const k = R(1, 9), whole = lvl === 3 ? R(1, 3) : 0;
      return { q: `What decimal is the arrow pointing to?`, vis: V.numberLine(whole, whole + 1, 0.1, whole + k / 10, { labelEvery: 10, fmt: v => +v.toFixed(1) }), ...inp((whole + k / 10).toFixed(1), { decimal: true }), explain: `There are 10 small steps between ${whole} and ${whole + 1}, so each step is 0.1. The arrow is ${k} steps along: ${(whole + k / 10).toFixed(1)}.` };
    },
    lvl => {
      let a, b;
      if (lvl === 1) { a = R(1, 9) / 10; do { b = R(1, 9) / 10; } while (b === a); }
      else {
        const o = R(1, 9); let t = R(1, 9); while (t === o) t = R(1, 9);
        a = o + t / 10;
        b = lvl === 3 && Math.random() < 0.6 ? t + o / 10 : (() => { let v; do { v = R(10, 99) / 10; } while (v === a); return v; })();
      }
      const big = Math.random() < 0.5, ans = big ? Math.max(a, b) : Math.min(a, b);
      return { q: `Which is <b>${big ? 'bigger' : 'smaller'}</b>?`, ...mc(ans.toFixed(1), [a.toFixed(1), b.toFixed(1)]), explain: `Compare the ones first, then the tenths. ${ans.toFixed(1)} is ${big ? 'bigger' : 'smaller'}.` };
    },
    lvl => {
      if (lvl === 1) { const a = R(1, 5), b = R(1, 9 - a); return { q: `<div class="big">0.${a} + 0.${b} = ?</div>`, ...inp(`0.${a + b}`, { decimal: true }), explain: `${a} tenths + ${b} tenths = ${a + b} tenths = 0.${a + b}` }; }
      if (Math.random() < 0.5) { const a = R(1, 9); return { q: `<div class="big">1 − 0.${a} = ?</div>`, ...inp((1 - a / 10).toFixed(1), { decimal: true }), explain: `1 whole = 10 tenths. 10 tenths − ${a} tenths = ${10 - a} tenths = ${(1 - a / 10).toFixed(1)}` }; }
      const a = R(11, 49) / 10, b = R(1, 9) / 10, s = Math.round((a + b) * 10) / 10;
      return { q: `<div class="big">${a.toFixed(1)} + ${b.toFixed(1)} = ?</div>`, ...inp(s.toFixed(1), { decimal: true }), explain: `Add the tenths: if they make 10 tenths, that's 1 more whole! ${a.toFixed(1)} + ${b.toFixed(1)} = ${s.toFixed(1)}` };
    },
    lvl => {
      const wh = R(1, 4), t = R(1, 9), cm = wh * 100 + t * 10;
      const forms = [
        [`How many <b>tenths</b> make 1 whole?`, '10', 'Ten tenths make one whole: 10 × 0.1 = 1'],
        [`<b>${wh}.${t} m</b> is how many centimetres? (1 m = 100 cm)`, String(cm), `${wh} m = ${wh * 100} cm, and 0.${t} m = ${t * 10} cm. Total ${cm} cm.`],
        [`Write <b>${wh} and ${t} tenths</b> as a decimal.`, `${wh}.${t}`, `${wh} ones and ${t} tenths = ${wh}.${t}`],
      ];
      const [q, a, e] = pick(lvl === 1 ? [forms[0], forms[2]] : forms);
      return { q, ...inp(a, { decimal: true }), explain: e };
    },
  ],
};

// pictogram / bar chart questions
function dataQ(lvl, kind) {
  const themes = [
    { title: 'Favourite fruits', items: [['🍎', 'Apple'], ['🍌', 'Banana'], ['🍇', 'Grapes'], ['🥭', 'Mango'], ['🍊', 'Orange']] },
    { title: 'Pets in our class', items: [['🐶', 'Dog'], ['🐱', 'Cat'], ['🐟', 'Fish'], ['🐰', 'Rabbit'], ['🐦', 'Bird']] },
    { title: 'How we come to school', items: [['🚌', 'Bus'], ['🚗', 'Car'], ['🚶', 'Walk'], ['🚲', 'Cycle'], ['🛺', 'Auto']] },
    { title: 'Favourite colours', items: [['🔴', 'Red'], ['🔵', 'Blue'], ['🟢', 'Green'], ['🟡', 'Yellow'], ['🟣', 'Purple']] },
  ];
  const th = pick(themes), nItems = lvl === 1 ? 3 : 4;
  const scale = kind === 'picto' ? (lvl === 1 ? 1 : 2) : (lvl === 1 ? 1 : lvl === 2 ? 2 : 5);
  const maxV = scale === 1 ? 9 : scale === 2 ? 16 : 40;
  const used = new Set();
  const items = shuffle(th.items).slice(0, nItems).map(([emoji, label]) => {
    let v; do { v = R(1, maxV / scale) * scale + (kind === 'picto' && scale === 2 && Math.random() < 0.3 ? -1 : 0); } while (used.has(v) || v < 1);
    used.add(v); return { emoji, label, value: v };
  });
  const vis = `<div class="chart-title">${th.title}</div>` + (kind === 'picto' ? V.pictogram(items, scale, '😊') : V.barChart(items, scale));
  const [x, y] = shuffle(items);
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const t = R(0, lvl === 1 ? 1 : 3);
  if (t === 0) return { q: `How many chose <b>${x.emoji} ${x.label}</b>?`, vis, ...inp(x.value), explain: kind === 'picto' && scale === 2 ? `Each 😊 is 2 and a half 😊 is 1. ${x.label} = ${x.value}` : `Read across from the top of the bar: ${x.value}.` };
  if (t === 1) { const most = Math.random() < 0.5, a = most ? sorted[0] : sorted[sorted.length - 1]; return { q: `Which was chosen the <b>${most ? 'most' : 'least'}</b>?`, vis, ...mc(a.label, items.map(i => i.label)), explain: `${a.label} has the ${most ? 'biggest' : 'smallest'} number: ${a.value}.` }; }
  if (t === 2) { const [p, q] = x.value > y.value ? [x, y] : [y, x]; return { q: `How many <b>more</b> chose ${p.emoji} ${p.label} than ${q.emoji} ${q.label}?`, vis, ...inp(p.value - q.value), explain: `${p.value} − ${q.value} = ${p.value - q.value}` }; }
  const tot = items.reduce((s, i) => s + i.value, 0);
  return { q: `How many were asked <b>altogether</b>?`, vis, ...inp(tot), explain: `Add them all: ${items.map(i => i.value).join(' + ')} = ${tot}` };
}

function makeQuestion(ch, lvl) {
  for (let tries = 0; tries < 10; tries++) {
    const q = pick(GEN[ch])(lvl);
    if (q && !q._skip) { q.ch = ch; return q; }
  }
  return GEN[ch][0](lvl);
}

function makeRound(ch, lvl, n = 10) {
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < n && guard++ < 200) {
    const c = ch === 'mix' ? R(1, 8) : ch;
    const q = makeQuestion(c, lvl);
    const key = q.q + (q.vis || '');
    if (seen.has(key)) continue;
    seen.add(key); out.push(q);
  }
  return out;
}

function checkAnswer(q, given) {
  const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '');
  const a = norm(q.answer), g = norm(given);
  if (a === g) return true;
  const na = Number(a), ng = Number(g);
  if (g !== '' && !isNaN(na) && !isNaN(ng)) return Math.abs(na - ng) < 1e-9;
  return false;
}
