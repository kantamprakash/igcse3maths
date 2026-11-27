// Chapter 1 — Numbers up to 10,000 (follows the class workbook, pages 2–12).
// Every question carries a step-by-step explanation (shown after each answer) and a hint.

const fmtN = n => Number(n).toLocaleString('en-US');
const PLACE = ['thousands', 'hundreds', 'tens', 'ones'];
const PLACE1 = ['thousand', 'hundred', 'ten', 'one'];
const MULT = [1000, 100, 10, 1];
const digits4 = n => String(n).padStart(4, '0').split('').map(Number);
const steps = arr => `<ol class="steps">${arr.map(s => `<li>${s}</li>`).join('')}</ol>`;
const pl = (d, i) => `${d} ${d === 1 ? PLACE1[i] : PLACE[i]}`;
// colour-coded digits: thousands purple, hundreds orange, tens blue, ones green
const cnum = n => { const s = String(n), L = s.length; return s.split('').map((x, i) => `<span class="d${Math.max(0, 4 - L + i)}">${x}</span>${L === 4 && i === 0 ? ',' : ''}`).join(''); };

function pvTable(nums, hi = [], values = false) {
  nums = [].concat(nums);
  const head = `<tr>${PLACE.map((p, i) => `<th class="d${i} ${hi.includes(i) ? 'hi' : ''}">${p[0].toUpperCase() + p.slice(1)}</th>`).join('')}</tr>`;
  const rows = nums.map(n => `<tr>${digits4(n).map((d, i) => `<td class="d${i} ${hi.includes(i) ? 'hi' : ''}">${d}</td>`).join('')}</tr>`).join('');
  const vals = values && nums.length === 1 ? `<tr class="vals">${digits4(nums[0]).map((d, i) => `<td class="${hi.includes(i) ? 'hi' : ''}">${fmtN(d * MULT[i])}</td>`).join('')}</tr>` : '';
  return `<table class="pvt">${head}${rows}${vals}</table>`;
}

const ONES_W = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS_W = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const under100 = x => x < 20 ? ONES_W[x] : TENS_W[Math.floor(x / 10)] + (x % 10 ? '-' + ONES_W[x % 10] : '');
function words4(n) {
  if (n === 10000) return 'ten thousand';
  const th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, r = n % 100;
  let s = [th ? ONES_W[th] + ' thousand' : '', h ? ONES_W[h] + ' hundred' : ''].filter(Boolean).join(' ');
  if (r) s += (s ? ' and ' : '') + under100(r);
  return s;
}
const cap = s => s[0].toUpperCase() + s.slice(1);

// a 4-digit number; harder levels include zeros
function num4(lvl) {
  const d = [R(1, 9), R(lvl === 1 ? 1 : 0, 9), R(lvl === 1 ? 1 : 0, 9), R(lvl === 1 ? 1 : 0, 9)];
  if (lvl === 3 && Math.random() < 0.6) d[R(1, 3)] = 0;
  return +d.join('');
}

// step-by-step comparison of two numbers
function compareWhy(a, b) {
  const da = digits4(a), db = digits4(b), st = [`Put both numbers in a place value chart. Start at the <b>left</b> (the biggest place) and compare <b>one column at a time</b>.`];
  for (let i = 0; i < 4; i++) {
    if (da[i] === db[i]) st.push(`<b>${cap(PLACE[i])}:</b> ${da[i]} and ${db[i]} are the <b>same</b> → move to the next column.`);
    else {
      const big = da[i] > db[i] ? a : b;
      st.push(`<b>${cap(PLACE[i])}:</b> ${da[i]} and ${db[i]} are different! ${Math.max(da[i], db[i])} is more than ${Math.min(da[i], db[i])}, so <b>${fmtN(big)}</b> is the bigger number.`);
      if (i > 0) st.push(`We don't need to look at the other columns — the first column that is different decides!`);
      return { st, col: i };
    }
  }
  st.push('Every column is the same, so the numbers are <b>equal</b>.');
  return { st, col: -1 };
}

// elimination steps to find the largest/smallest of a set
function pickWhy(nums, largest) {
  let cand = [...nums]; const st = [`Compare the <b>thousands</b> digits first. Only if they are the same do we look at the next column.`];
  let col = 0;
  for (; col < 4 && cand.length > 1; col++) {
    const ds = cand.map(n => digits4(n)[col]);
    const best = largest ? Math.max(...ds) : Math.min(...ds);
    const keep = cand.filter(n => digits4(n)[col] === best);
    if (keep.length < cand.length) st.push(`<b>${cap(PLACE[col])}:</b> ${cand.map(n => `${fmtN(n)} has <b>${digits4(n)[col]}</b>`).join(', ')}. The ${largest ? 'biggest' : 'smallest'} is ${best}, so ${keep.length === 1 ? `<b>${fmtN(keep[0])}</b> wins!` : `${keep.map(fmtN).join(' and ')} stay in.`}`);
    else st.push(`<b>${cap(PLACE[col])}:</b> all are ${best} — the same, so look at the next column.`);
    cand = keep;
  }
  return { st, col: col - 1, ans: cand[0] };
}

LESSONS[1] = [
  { t: 'Numbers up to 10,000', h: `We use <b>base ten blocks</b> to build numbers:
    <ul class="blk"><li>🟩 <b>1 cube</b> = 1</li><li>🟦 <b>1 long</b> = 10 cubes = 10</li><li>🟧 <b>1 flat</b> = 10 longs = 100</li><li>🟪 <b>1 big cube</b> = 10 flats = 1,000</li></ul>
    <p>Each block is <b>10 times</b> bigger than the one before! These blocks show <b>${cnum(2314)}</b>: 2 thousands, 3 hundreds, 1 ten and 4 ones.</p>`, v: () => V.blocks(2, 3, 1, 4), tip: 'Count the big cubes first, then flats, then longs, then small cubes.' },
  { t: 'Place Value', h: `Every digit lives in a <b>place</b>. The place tells us what the digit is <b>worth</b>.
    <p>In <b>${cnum(5381)}</b>:</p>${pvTable(5381, [], true)}
    <p>5 thousands = 5,000 • 3 hundreds = 300 • 8 tens = 80 • 1 one = 1</p>
    <p>The <b>same digit</b> can be worth different amounts: in 7,<b>7</b>12 the underlined 7 is worth 700, but the first 7 is worth 7,000!</p>` },
  { t: 'Which Place? 🔍', h: `To find the place of a digit, count from the <b>right</b>:
    <p class="big">1st → ones &nbsp; 2nd → tens<br>3rd → hundreds &nbsp; 4th → thousands</p>
    <p>In 9,1<u class="ul">8</u>6 the 8 is the <b>2nd</b> digit from the right → it is in the <b>tens</b> place. Its value is 80.</p>`, v: () => pvTable(9186, [2], true) },
  { t: 'Zero Holds the Place', h: `<b>0</b> means "none" — but we must still write it, or the other digits move to the wrong place!
    <p>2 thousands + 5 hundreds + 6 tens + <b>0 ones</b> = <b>2,560</b></p>
    <p>7 thousands + 3 hundreds + <b>0 tens</b> + 6 ones = <b>7,306</b></p>
    <p>If we forgot the 0 in 7,306 we would write 736 — a totally different number! 😮</p>`, v: () => pvTable(7306, [2]) },
  { t: 'Mixed-up Parts 🧩', h: `Sometimes the parts are in a <b>mixed-up order</b>. That's a trick! Sort each part into its own column.
    <p>7 thousands + 4 <b>tens</b> + 5 <b>hundreds</b> + 1 one</p>
    <ol class="steps"><li>Thousands: 7</li><li>Hundreds: 5 (not 4!)</li><li>Tens: 4</li><li>Ones: 1</li></ol>
    <p>Answer: <b>${cnum(7541)}</b></p>`, v: () => pvTable(7541) },
  { t: 'Expanded Form', h: `Expanded form shows what each digit is worth, added together.
    <p class="big">${cnum(6521)} = 6,000 + 500 + 20 + 1</p>
    <p>If a digit is <b>0</b>, we can leave it out:</p>
    <p class="big">9,060 = 9,000 + 60</p>
    <p>Going back: 2,000 + 400 + 70 + 3 → put each part in its column → <b>2,473</b></p>` },
  { t: 'Number Names', h: `Read a number from the <b>left</b>, saying the thousands first:
    <ul><li><b>9,453</b> → nine thousand four hundred and fifty-three</li><li><b>9,042</b> → nine thousand <b>and</b> forty-two <small>(no hundreds!)</small></li>
    <li><b>2,800</b> → two thousand eight hundred</li><li><b>1,005</b> → one thousand and five</li></ul>
    <p>Writing words as a number? If a place is <b>not said</b>, write a <b>0</b> there. "One thousand and five" has no hundreds and no tens → 1,<b>00</b>5</p>` },
  { t: 'Comparing Numbers 🐊', h: `<p class="big-sign"><b>&gt;</b> greater than &nbsp; <b>&lt;</b> less than &nbsp; <b>=</b> equal to</p>
    <p>Hungry Croc 🐊 opens his mouth towards the <b>bigger</b> number!</p>
    <p>Compare <b>2,569</b> and <b>2,956</b> column by column from the <b>left</b>:</p>
    ${pvTable([2569, 2956], [1])}
    <p>Thousands: 2 and 2 — same. Hundreds: 5 and 9 — different! 9 is bigger, so <b>2,569 &lt; 2,956</b></p>`, tip: "Don't look at the ones first! The first column that is different decides." },
  { t: 'Ordering Numbers', h: `<p><b>Least to greatest</b> = smallest first ⬆️ &nbsp; <b>Greatest to least</b> = biggest first ⬇️</p>
    <p>Order 3,245 • 1,098 • 2,561 • 1,312 from least to greatest:</p>
    <ol class="steps"><li>Look at the thousands: 1, 1, 2, 3. The two numbers with 1 thousand are the smallest.</li>
    <li>1,098 and 1,312 both have 1 thousand → compare hundreds: 0 &lt; 3, so 1,098 comes first.</li>
    <li>Answer: <b>1,098 → 1,312 → 2,561 → 3,245</b></li></ol>` },
  { t: 'Counting on in 100s', h: `When we count on in <b>100s</b>, only the <b>hundreds</b> digit changes… until it passes 9!
    <p class="big">7,803 → 7,903 → <b>8,003</b> → 8,103</p>
    <p>7,903 + 100: 9 hundreds + 1 hundred = <b>10 hundreds = 1 thousand</b>. So the thousands go up by 1 (7 → 8) and the hundreds become 0.</p>
    <p>Counting <b>back</b> works the other way: 4,015 − 100 = <b>3,915</b></p>`, v: () => V.numberLine(7800, 8200, 100, null, { fmt: fmtN, hops: [[7803, 7903], [7903, 8003], [8003, 8103]] }) },
  { t: 'Number Line to 10,000', h: `On this number line each jump is <b>1,000</b>. The missing numbers are 1,000 • 3,000 • 5,000 • 7,000 • 9,000.
    <p>How to find the size of each jump: (end − start) ÷ number of jumps.<br>(10,000 − 0) ÷ 10 = <b>1,000</b></p>`, v: () => V.numberLine(0, 10000, 1000, 7000, { labelEvery: 2, fmt: fmtN, pointerLabel: '7,000' }) },
  { t: 'Rounding to the Nearest 100', h: `<ol class="steps"><li>Find the two hundreds the number sits between. 3,285 is between <b>3,200</b> and <b>3,300</b>.</li>
    <li>Look at the <b>tens</b> digit: 3,2<b>8</b>5 → 8.</li><li>0–4 → round <b>down</b> ⬇️ &nbsp; 5–9 → round <b>up</b> ⬆️. 8 → round up to <b>3,300</b>.</li></ol>
    <p>⚠️ <b>Keep the thousands!</b> 3,285 rounds to 3,300 — <b>not</b> 300. Rounding makes a number <i>close</i> to the old one.</p>
    <p>Watch out: 3,979 → between 3,900 and 4,000 → tens is 7 → round up to <b>4,000</b></p>`, v: () => V.numberLine(3200, 3300, 10, 3285, { labelEvery: 5, fmt: fmtN, pointerLabel: '3,285' }), tip: '3,285 is closer to 3,300 than to 3,200.' },
];

GEN[1] = [
  // Base ten blocks
  lvl => {
    const th = R(1, lvl === 1 ? 2 : 4), h = R(lvl === 1 ? 1 : 0, lvl === 1 ? 3 : 5), t = R(0, lvl === 1 ? 4 : 6), o = R(0, lvl === 1 ? 5 : 9);
    const n = th * 1000 + h * 100 + t * 10 + o;
    return { q: `What number do these base ten blocks show?`, vis: V.blocks(th, h, t, o), ...inp(n), hint: 'Count each kind of block: big cubes = thousands, flats = hundreds, longs = tens, small cubes = ones.',
      explain: steps([`Count the 🟪 big cubes: <b>${th}</b> → ${th} thousands = ${fmtN(th * 1000)}`, `Count the 🟧 flats: <b>${h}</b> → ${h} hundreds = ${h * 100}`, `Count the 🟦 longs: <b>${t}</b> → ${t} tens = ${t * 10}`, `Count the 🟩 small cubes: <b>${o}</b> → ${o} ones = ${o}`,
        ...(h === 0 || t === 0 || o === 0 ? ['If a kind of block is missing, write <b>0</b> in that place.'] : []), `Put the digits in the chart and read across: <b>${cnum(n)}</b>`]) + pvTable(n, [], true) };
  },
  // Build a number from (possibly mixed-up) parts
  lvl => {
    const n = num4(lvl), d = digits4(n);
    let parts = d.map((x, i) => [x, i]);
    if (lvl === 3 && Math.random() < 0.4) parts = parts.filter(([x, i]) => !(x === 0 && i > 0) || Math.random() < 0.5);
    if (lvl > 1) parts = shuffle(parts);
    const mixed = parts.some(([, i], k) => k > 0 && i < parts[k - 1][1]);
    const missing = [0, 1, 2, 3].filter(i => !parts.some(p => p[1] === i));
    return { q: `<div class="big">${parts.map(([x, i]) => pl(x, i)).join(' + ')} = ?</div>`, ...inp(n), hint: 'Put each part into its own column: thousands, hundreds, tens, ones. Watch out for mixed-up order!',
      explain: steps([
        ...(mixed ? ['The parts are in a <b>mixed-up order</b> — sort them into the right columns first!'] : []),
        ...[0, 1, 2, 3].map(i => `<b>${cap(PLACE[i])}:</b> ${missing.includes(i) ? 'not given → write <b>0</b>' : d[i]}`),
        `Read the chart from left to right: <b>${cnum(n)}</b>`]) + pvTable(n) };
  },
  // Split a number into thousands/hundreds/tens/ones (one blank)
  lvl => {
    const n = num4(lvl), d = digits4(n), k = R(0, 3);
    const shown = d.map((x, i) => `${i === k ? '<span class="box">?</span>' : x} ${PLACE[i]}`).join(' + ');
    return { q: `<div class="big">${fmtN(n)} =</div><div class="mid">${shown}</div>`, ...inp(d[k]), hint: `Which digit is in the ${PLACE[k]} place? Count from the right: ones, tens, hundreds, thousands.`,
      explain: steps([`Write ${fmtN(n)} in a place value chart.`, `The <b>${PLACE[k]}</b> column has the digit <b>${d[k]}</b>.`, `So ${fmtN(n)} = ${d.map((x, i) => `${x} ${PLACE[i]}`).join(' + ')}`]) + pvTable(n, [k]) };
  },
  // Name the place of the underlined digit
  lvl => {
    const n = num4(lvl), d = digits4(n), k = R(0, 3);
    const shown = d.map((x, i) => i === k ? `<u class="ul">${x}</u>` : x).map((x, i) => i === 0 ? x + ',' : x).join('');
    const pos = 4 - k;
    return { q: `What is the place of the <b>underlined</b> digit?<div class="big">${shown}</div>`, ...mc(PLACE[k], PLACE), hint: 'Count from the RIGHT: 1st = ones, 2nd = tens, 3rd = hundreds, 4th = thousands.',
      explain: steps([`Count from the <b>right</b> to the underlined digit: it is digit number <b>${pos}</b>.`, `1st = ones, 2nd = tens, 3rd = hundreds, 4th = thousands.`, `So the ${d[k]} is in the <b>${PLACE[k]}</b> place. Its value is ${d[k]} × ${fmtN(MULT[k])} = <b>${fmtN(d[k] * MULT[k])}</b>.`]) + pvTable(n, [k], true) };
  },
  // Value of the underlined digit
  lvl => {
    const n = num4(lvl), d = digits4(n);
    const ks = [0, 1, 2, 3].filter(i => d[i] > 0), k = pick(ks), v = d[k] * MULT[k];
    const shown = d.map((x, i) => i === k ? `<u class="ul">${x}</u>` : x).map((x, i) => i === 0 ? x + ',' : x).join('');
    return { q: `What is the <b>value</b> of the underlined digit?<div class="big">${shown}</div>`, ...mc(fmtN(v), [0, 1, 2, 3].map(i => fmtN(d[k] * MULT[i]))), hint: `First find its place. A digit in the hundreds place is worth digit × 100.`,
      explain: steps([`The underlined digit <b>${d[k]}</b> is in the <b>${PLACE[k]}</b> place.`, `Its value = ${d[k]} × ${fmtN(MULT[k])} = <b>${fmtN(v)}</b>`, `Think of it as ${d[k]} ${PLACE[k]}${k < 3 ? ` → ${d[k]} followed by ${3 - k} zero${3 - k > 1 ? 's' : ''}` : ''}.`]) + pvTable(n, [k], true) };
  },
  // Expanded form → number
  lvl => {
    const n = num4(lvl), d = digits4(n);
    let parts = d.map((x, i) => x * MULT[i]).filter(Boolean);
    if (lvl === 3 && Math.random() < 0.4) parts = shuffle(parts);
    return { q: `<div class="big">${parts.map(fmtN).join(' + ')} = ?</div>`, ...inp(n), hint: 'Each part goes into one column. If a place is missing, it gets a 0.',
      explain: steps([...[0, 1, 2, 3].map(i => d[i] ? `${fmtN(d[i] * MULT[i])} → <b>${d[i]}</b> in the ${PLACE[i]} column` : `No ${PLACE[i]} part → write <b>0</b> in the ${PLACE[i]} column`), `Read across: <b>${cnum(n)}</b>`]) + pvTable(n) };
  },
  // Number → expanded form
  lvl => {
    const n = num4(Math.max(lvl, 2)), d = digits4(n);
    const ex = arr => arr.filter(Boolean).map(fmtN).join(' + ');
    const right = ex(d.map((x, i) => x * MULT[i]));
    const wrong = [ex(d.map((x, i) => x * MULT[Math.min(3, i + 1)])), ex([d[0] * 1000, d[1] * 100 + d[2] * 10 + d[3]]), ex([d[0] * 1000, d[1] * 100, d[2], d[3] * 10]), d.join(' + '), ex([d[0] * 100, d[1] * 1000, d[2] * 10, d[3]])];
    return { q: `Which is the <b>expanded form</b> of <b>${fmtN(n)}</b>?`, ...mc(right, wrong), hint: 'Write what each digit is worth: thousands digit × 1,000, hundreds × 100, tens × 10, ones × 1.',
      explain: steps([...[0, 1, 2, 3].map(i => `${d[i]} ${PLACE[i]} = ${d[i]} × ${fmtN(MULT[i])} = <b>${fmtN(d[i] * MULT[i])}</b>${d[i] === 0 ? ' (we can leave this out)' : ''}`), `So ${fmtN(n)} = <b>${right}</b>`]) + pvTable(n, [], true) };
  },
  // Words → number
  lvl => {
    const n = num4(lvl), d = digits4(n), w = words4(n);
    const bits = [`“${ONES_W[d[0]]} thousand” → <b>${d[0]}</b> thousands`, d[1] ? `“${ONES_W[d[1]]} hundred” → <b>${d[1]}</b> hundreds` : `no hundreds are said → <b>0</b> hundreds`,
      d[2] * 10 + d[3] ? `“${under100(d[2] * 10 + d[3])}” → <b>${d[2]}</b> tens and <b>${d[3]}</b> ones` : `no tens or ones are said → <b>0</b> tens and <b>0</b> ones`];
    return { q: `Write this number in digits:<div class="words">“${cap(w)}”</div>`, ...inp(n), hint: 'Fill a place value chart: thousands, hundreds, then tens and ones. A place that is not said gets a 0.',
      explain: steps([...bits, `Put them in the chart: <b>${cnum(n)}</b>`]) + pvTable(n) };
  },
  // Number → words
  lvl => {
    const n = num4(lvl), d = digits4(n);
    const alt = [+[d[0], d[2], d[1], d[3]].join(''), +[d[0], d[1], d[3], d[2]].join(''), +[d[0], 0, d[1] || 1, d[2]].join(''), +[d[0], d[3] || 2, d[2], d[1]].join(''), n + 100, n - 10];
    return { q: `Which words match <b>${fmtN(n)}</b>?`, ...mc(cap(words4(n)), alt.filter(x => x >= 1000 && x <= 9999 && x !== n).map(x => cap(words4(x)))), hint: 'Read the thousands first, then the hundreds, then the tens and ones.',
      explain: steps([`${d[0]} thousands → “${ONES_W[d[0]]} thousand”`, d[1] ? `${d[1]} hundreds → “${ONES_W[d[1]]} hundred”` : '0 hundreds → we say nothing for the hundreds', d[2] * 10 + d[3] ? `${d[2]} tens and ${d[3]} ones → “and ${under100(d[2] * 10 + d[3])}”` : '0 tens and 0 ones → nothing more to say', `Together: <b>${cap(words4(n))}</b>`]) + pvTable(n) };
  },
  // Compare with < > =
  lvl => {
    let a = num4(lvl), b;
    const r = Math.random();
    if (r < 0.12) b = a;
    else if (lvl === 1) { do { b = num4(1); } while (Math.floor(b / 1000) === Math.floor(a / 1000)); }
    else if (lvl === 2) { const d = digits4(a); d[1] = (d[1] + R(1, 8)) % 10; d[2] = R(0, 9); d[3] = R(0, 9); b = +d.join(''); }
    else { const d = digits4(a); if (Math.random() < 0.5) { [d[1], d[2]] = [d[2], d[1]]; if (d[1] === d[2]) d[2] = (d[2] + 3) % 10; } else { d[2] = (d[2] + R(1, 9)) % 10; d[3] = R(0, 9); } b = +d.join(''); if (Math.random() < 0.3) { const e = digits4(a); e[0] = Math.max(1, e[0] - 1); e[1] = 9; a = +e.join(''); } }
    const ans = a > b ? '>' : a < b ? '<' : '=';
    const why = compareWhy(a, b);
    return { q: `Which sign goes in the box?<div class="big">${fmtN(a)} <span class="box">?</span> ${fmtN(b)}</div>`, ...mc(ans, ['<', '>', '=']), hint: 'Compare the thousands first. Only if they are the same, compare the hundreds, then tens, then ones.',
      explain: steps([...why.st, ans === '=' ? 'So we write <b>=</b>' : `So <b>${fmtN(a)} ${ans} ${fmtN(b)}</b>. 🐊 The open side faces the bigger number.`]) + pvTable([a, b], why.col >= 0 ? [why.col] : []) };
  },
  // Largest / smallest of three
  lvl => {
    const base = num4(lvl), d = digits4(base), col = lvl === 1 ? 0 : lvl === 2 ? R(0, 1) : R(1, 2);
    const set = new Set([base]);
    let g = 0;
    while (set.size < 3 && g++ < 50) { const e = [...d]; e[col] = col === 0 ? R(1, 9) : R(0, 9); for (let i = col + 1; i < 4; i++) e[i] = R(0, 9); set.add(+e.join('')); }
    const nums = shuffle([...set]), largest = Math.random() < 0.5, why = pickWhy(nums, largest);
    return { q: `Which number is the <b>${largest ? 'largest' : 'smallest'}</b>?`, ...mc(fmtN(why.ans), nums.map(fmtN)), hint: 'Line them up in a place value chart. Compare the thousands first, then the hundreds…',
      explain: steps([...why.st, `So the ${largest ? 'largest' : 'smallest'} number is <b>${fmtN(why.ans)}</b>.`]) + pvTable(nums, [why.col]) };
  },
  // Order numbers (tap in order)
  lvl => {
    const cnt = lvl === 1 ? 4 : 5, set = new Set();
    const th = R(1, 8);
    while (set.size < cnt) set.add(lvl === 3 ? th * 1000 + R(0, 999) : lvl === 2 && Math.random() < 0.5 ? th * 1000 + R(0, 1999) : R(1000, 9999));
    const nums = [...set], asc = Math.random() < 0.5;
    const sorted = [...nums].sort((x, y) => asc ? x - y : y - x);
    const ties = [];
    const up = [...nums].sort((x, y) => x - y);
    for (let i = 1; i < up.length; i++) { const c = compareWhy(up[i - 1], up[i]).col; if (c > 0) ties.push(`${fmtN(up[i - 1])} and ${fmtN(up[i])} have the same ${PLACE.slice(0, c).join(' and ')} → compare the <b>${PLACE[c]}</b>: ${digits4(up[i - 1])[c]} &lt; ${digits4(up[i])[c]}, so ${fmtN(up[i - 1])} is smaller.`); }
    return { q: `Tap the numbers in order from <b>${asc ? 'least to greatest ⬆️' : 'greatest to least ⬇️'}</b>`, type: 'order', options: shuffle(nums).map(v => ({ v: String(v), html: fmtN(v) })), answer: sorted.join('|'),
      hint: asc ? 'Find the smallest number first (look at the thousands!), then the next smallest…' : 'Find the biggest number first (look at the thousands!), then the next biggest…',
      explain: steps([`<b>${asc ? 'Least to greatest' : 'Greatest to least'}</b> means ${asc ? 'smallest' : 'biggest'} first.`, `Look at the thousands digits: ${nums.map(n => `${fmtN(n)} → <b>${digits4(n)[0]}</b>`).join(', ')}. ${asc ? 'Smaller' : 'Bigger'} thousands come first.`, ...ties, `The order is: <b>${sorted.map(fmtN).join(' → ')}</b>`]) + pvTable(sorted) };
  },
  // Counting on and back
  lvl => {
    const step = lvl === 1 ? pick([100, 1000]) : lvl === 2 ? pick([100, 100, 10, 1000]) : pick([100, 100, 10]);
    const back = lvl > 1 && Math.random() < 0.4;
    const cross = step < 1000 && (lvl === 3 || Math.random() < 0.4);
    let a0;
    if (cross) {
      // a multiple of (step × 10) that the sequence will pass, e.g. 8,000 for 7,803 → 7,903 → 8,003
      const boundary = step === 100 ? R(2, 9) * 1000 : R(1, 9) * 1000 + R(1, 9) * 100;
      a0 = boundary - R(1, 3) * step + R(0, step - 1);
    } else a0 = R(1000, 9999 - 3 * step);
    let seq = [0, 1, 2, 3].map(i => a0 + i * step);
    if (back) seq = seq.reverse();
    const hole = lvl === 1 ? 3 : R(1, 3), ans = seq[hole], prev = seq[hole - 1];
    const col = MULT.indexOf(step);
    // where (if anywhere) the sequence passes into a new thousand/hundred
    const j = step < 1000 ? [1, 2, 3].find(i => digits4(seq[i - 1])[col - 1] !== digits4(seq[i])[col - 1]) : undefined;
    const crossed = j !== undefined;
    const cp = crossed ? `${fmtN(seq[j - 1])} → ${fmtN(seq[j])}` : '';
    const shown = seq.map((v, i) => i === hole ? '<span class="box">?</span>' : fmtN(v)).join(' → ');
    return { q: `Count ${back ? 'back' : 'on'}. What is the missing number?<div class="big">${shown}</div>`, ...inp(ans), hint: 'Find the rule first: how much does each number go up or down by? Which digit changes?',
      explain: steps([`Find the rule: ${fmtN(seq[0])} → ${fmtN(seq[1])} is <b>${back ? '−' : '+'}${fmtN(step)}</b> each time. The <b>${PLACE[col]}</b> digit changes by 1.`,
        `${fmtN(prev)} ${back ? '−' : '+'} ${fmtN(step)} = <b>${fmtN(ans)}</b>`,
        ...(crossed ? [back ? `Careful at ${cp}! The ${PLACE[col]} digit was 0, so we take 1 from the next place: the ${PLACE[col - 1]} digit goes <b>down by 1</b> and the ${PLACE[col]} digit becomes <b>9</b>.` : `Careful at ${cp}! 9 ${PLACE[col]} + 1 more = 10 ${PLACE[col]} = 1 ${PLACE1[col - 1]}. So the ${PLACE[col - 1]} digit goes <b>up by 1</b> and the ${PLACE[col]} digit becomes <b>0</b>.`] : [])]) + pvTable(crossed ? [seq[j - 1], seq[j]] : [prev, ans], [col]) };
  },
  // Number line
  lvl => {
    let min, max, stp, p, lab;
    if (lvl === 1) { min = 0; max = 10000; stp = 1000; p = R(1, 9) * 1000; lab = 2; }
    else if (lvl === 2) { min = R(0, 9) * 1000; max = min + 1000; stp = 100; p = min + R(1, 9) * 100; lab = 5; }
    else { min = R(1, 8) * 1000; max = min + 1000; stp = 100; p = min + R(1, 9) * 100; lab = 10; }
    const jumps = (max - min) / stp, k = (p - min) / stp;
    return { q: `What number is the arrow pointing to?`, vis: V.numberLine(min, max, stp, p, { labelEvery: lab, fmt: fmtN }), ...inp(p), hint: 'Work out how much each small jump is worth, then count the jumps to the arrow.',
      explain: steps([`The line goes from ${fmtN(min)} to ${fmtN(max)} in <b>${jumps}</b> equal jumps.`, `Each jump = (${fmtN(max)} − ${fmtN(min)}) ÷ ${jumps} = <b>${fmtN(stp)}</b>`, `From ${fmtN(min)}, count <b>${k}</b> jumps to the arrow: ${fmtN(min)} + ${k} × ${fmtN(stp)} = <b>${fmtN(p)}</b>`]) };
  },
  // Rounding
  lvl => {
    const to = lvl === 3 ? pick([10, 100, 100, 1000]) : 100;
    let n = lvl === 1 ? R(101, 989) : R(1001, 9899);
    if (n % to === 0) n += R(1, to - 1) % 10 || 3;
    const lo = Math.floor(n / to) * to, hi = lo + to, ans = Math.round(n / to) * to;
    const lookCol = MULT.indexOf(to) + 1, lookD = digits4(n)[lookCol];
    return { q: `Round <b>${fmtN(n)}</b> to the nearest <b>${fmtN(to)}</b>.`, ...inp(ans), hint: `Find the two ${to === 10 ? 'tens' : to === 100 ? 'hundreds' : 'thousands'} it is between. Then look at the ${PLACE[lookCol]} digit.`,
      explain: steps([`${fmtN(n)} is between <b>${fmtN(lo)}</b> and <b>${fmtN(hi)}</b>. The halfway point is ${fmtN(lo + to / 2)}.`, `Look at the <b>${PLACE[lookCol]}</b> digit: ${cnum(n)} → <b>${lookD}</b>`,
        `${lookD} is ${lookD >= 5 ? '5 or more → round <b>UP</b> ⬆️' : 'less than 5 → round <b>DOWN</b> ⬇️'} to <b>${fmtN(ans)}</b>`,
        ...(n >= 1000 && to < 1000 ? [`⚠️ Keep the thousands! ${fmtN(n)} rounds to ${fmtN(ans)} — not ${fmtN(ans % 1000)}. A rounded number stays <b>close</b> to the old number.`] : []),
        ...(digits4(ans)[0] !== digits4(n)[0] && n >= 1000 ? [`Rounding up crossed into the next thousand: ${fmtN(lo)} → ${fmtN(hi)}.`] : [])])
        + V.numberLine(lo, hi, to / 10, n, { labelEvery: 5, fmt: fmtN, pointerLabel: fmtN(n) }) };
  },
];
