// ===== Times Table Blast 🚀 — quick-fire times tables practice (tables 1–10) =====
// Modes: Training (no clock), 60-second Blast, Speed Test (25 Qs, 6 s each), Race the Robot.
// Every answer is timed and stored per fact, so a heat map + space rank show what to practise.

const TT_RANKS = [ // [average ms needed, emoji, name]
  [Infinity, '🧑‍🚀', 'Space Cadet'], [8000, '🛸', 'Rocket Rookie'], [5000, '🌙', 'Moon Walker'],
  [3500, '🪐', 'Planet Pilot'], [2500, '☄️', 'Comet Captain'], [1800, '🌟', 'Star Commander'], [1300, '🌌', 'Galaxy Legend'],
];
const TT_MODES = {
  train: { e: '🎓', t: 'Training', d: '20 questions, no clock. Learn from mistakes!', cls: 'm-train' },
  blast: { e: '🚀', t: '60-Second Blast', d: 'How many can you answer in one minute?', cls: 'm-blast' },
  test: { e: '🎯', t: 'Speed Test', d: '25 questions, 6 seconds each. All tables!', cls: 'm-test' },
  race: { e: '🤖', t: 'Race the Robot', d: 'First to 20 wins. The robot gets faster!', cls: 'm-race' },
};
const RACE_GOAL = 20, TEST_N = 25, TEST_MS = 6000, BLAST_S = 60, TRAIN_N = 20, SLOW_MS = 10000;

let G = null, ttTimer = null;

function TS() {
  S.tt = Object.assign({ facts: {}, tables: [2, 3, 4, 5, 10], op: 'x', recent: [], best: { blast: 0, test: 0 }, robot: 5000, wins: 0 }, S.tt || {});
  return S.tt;
}
const factKey = (a, b) => `${Math.min(a, b)}x${Math.max(a, b)}`; // 3×7 and 7×3 are the same fact
const avgMs = () => { const r = TS().recent; return r.length ? r.reduce((s, x) => s + x, 0) / r.length : 0; };
function ttRank() {
  const r = TS().recent; if (r.length < 20) return { i: -1, e: '🧑‍🚀', t: 'Unranked', need: 20 - r.length };
  const a = avgMs(); let i = 0;
  TT_RANKS.forEach(([ms], k) => { if (a < ms) i = k; });
  return { i, e: TT_RANKS[i][1], t: TT_RANKS[i][2] };
}
const secs = ms => (ms / 1000).toFixed(1);
function ttStop() { clearInterval(ttTimer); ttTimer = null; if (G) G.done = true; }

// ---------- Question picking (weaker / slower facts come up more often) ----------
function ttWeight(a, b) {
  const f = TS().facts[factKey(a, b)];
  if (!f) return 2;
  let w = 1 + 4 * (1 - f.c / f.n);
  if (f.ms > 4000) w += 1.5; else if (f.ms > 2500) w += 0.7;
  return w;
}
function ttMake(tables, op, last) {
  const pool = [];
  tables.forEach(a => { for (let b = 1; b <= 10; b++) if (!last || factKey(a, b) !== last.key) pool.push([a, b, ttWeight(a, b)]); });
  let r = Math.random() * pool.reduce((s, p) => s + p[2], 0), a, b;
  for (const p of pool) { r -= p[2]; if (r <= 0) { [a, b] = p; break; } }
  if (a === undefined) [a, b] = pool[pool.length - 1];
  const o = op === 'mix' ? pick(['x', 'd']) : op;
  if (o === 'd') return { key: factKey(a, b), q: `${a * b} ÷ ${a}`, ans: b, full: `${a * b} ÷ ${a} = ${b}` };
  const [x, y] = Math.random() < 0.5 ? [a, b] : [b, a];
  return { key: factKey(a, b), q: `${x} × ${y}`, ans: a * b, full: `${x} × ${y} = ${a * b}` };
}

function ttRecord(q, ok, ms, timed) {
  const T = TS(), f = T.facts[q.key] = T.facts[q.key] || { n: 0, c: 0, ms: 0 };
  f.n++;
  if (ok) { f.c++; f.ms = f.ms ? Math.round(f.ms * 0.6 + ms * 0.4) : Math.round(ms); }
  if (timed) { T.recent.push(ok ? Math.round(ms) : SLOW_MS); if (T.recent.length > 50) T.recent.shift(); }
}

// ---------- Hub ----------
function viewTT() {
  const T = TS(), rk = ttRank(), a = avgMs();
  const nextR = rk.i >= 0 && rk.i < TT_RANKS.length - 1 ? TT_RANKS[rk.i + 1] : null;
  app().innerHTML = topbar() + `<main>
    <a class="back" href="#/">⬅ Map</a>
    <section class="tt-hero card">
      <div class="tt-rank"><span class="bob">${rk.e}</span></div>
      <div><small>Times Table Blast • tables 1–10</small><h1>${rk.t}</h1>
        <p>${rk.i < 0 ? `Answer <b>${rk.need}</b> more questions in a timed game to get your space rank!`
          : `Average answer time: <b>${secs(a)} s</b>${nextR ? ` • Get under <b>${secs(nextR[0])} s</b> to become ${nextR[1]} <b>${nextR[2]}</b>` : ' • Top rank! 🏆'}`}</p>
        <p class="tt-bests">🚀 Blast best: <b>${T.best.blast}</b> &nbsp; 🎯 Test best: <b>${T.best.test}/${TEST_N}</b> &nbsp; 🤖 Robot wins: <b>${T.wins}</b></p></div>
    </section>
    <h2 class="section-title">1️⃣ Pick your tables</h2>
    <section class="card tt-pick">
      <div class="tt-tables">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button class="tt-tb ${T.tables.includes(n) ? 'on' : ''}" data-n="${n}">${n}×</button>`).join('')}</div>
      <div class="tt-row"><button class="btn" id="ttall">Select all</button><button class="btn" id="ttnone">Clear</button></div>
      <div class="tt-ops">${[['x', '✖️ Times'], ['d', '➗ Divide'], ['mix', '🔀 Both']].map(([o, l]) => `<button class="tt-op ${T.op === o ? 'on' : ''}" data-o="${o}">${l}</button>`).join('')}</div>
    </section>
    <h2 class="section-title">2️⃣ Choose a game</h2>
    <section class="tt-modes">${Object.entries(TT_MODES).map(([k, m]) => `<a class="tt-mode ${m.cls}" href="#/tt/play/${k}"><span class="ce">${m.e}</span><b>${m.t}</b><small>${m.d}</small></a>`).join('')}</section>
    <h2 class="section-title">🔥 Heat map <small class="tt-hint">— which facts are fast, slow, or need practice</small></h2>
    <section class="card tablewrap">${ttHeatmap()}
      <div class="tt-legend"><span class="h0">not tried</span><span class="h1">needs practice</span><span class="h2">getting there</span><span class="h3">right but slow</span><span class="h4">good</span><span class="h5">super fast</span></div>
    </section></main>`;
  bindTop();
  const persist = () => { save(); viewTT(); };
  app().querySelectorAll('.tt-tb').forEach(b => b.onclick = () => {
    const n = +b.dataset.n; SFX.click();
    T.tables = T.tables.includes(n) ? T.tables.filter(x => x !== n) : [...T.tables, n].sort((x, y) => x - y); persist();
  });
  app().querySelectorAll('.tt-op').forEach(b => b.onclick = () => { SFX.click(); T.op = b.dataset.o; persist(); });
  $('#ttall').onclick = () => { T.tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; persist(); };
  $('#ttnone').onclick = () => { T.tables = []; persist(); };
  app().querySelectorAll('.tt-mode').forEach(m => m.onclick = e => {
    if (!m.href.endsWith('/test') && !T.tables.length) { e.preventDefault(); SFX.bad(); toast('Pick at least one table first! 👆'); }
  });
}

function ttHeat(f) {
  if (!f) return 0;
  const acc = f.c / f.n;
  if (acc < 0.6) return 1; if (acc < 0.85) return 2;
  if (f.ms > 4000) return 3; if (f.ms > 2000) return 4; return 5;
}
function ttHeatmap() {
  const F = TS().facts, nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return `<table class="tt-heat"><tr><th>×</th>${nums.map(n => `<th>${n}</th>`).join('')}</tr>${nums.map(a => `<tr><th>${a}</th>${nums.map(b => {
    const f = F[factKey(a, b)];
    const tip = f ? `${a} × ${b} = ${a * b}: ${f.c}/${f.n} right${f.c ? `, about ${secs(f.ms)} s` : ''}` : `${a} × ${b}: not tried yet`;
    return `<td class="h${ttHeat(f)}" title="${tip}">${a * b}</td>`;
  }).join('')}</tr>`).join('')}</table>`;
}

// ---------- Game ----------
function ttStart(mode) {
  ttStop();
  const T = TS();
  if (!TT_MODES[mode]) return go('#/tt');
  const tables = mode === 'test' ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : T.tables;
  if (!tables.length) return go('#/tt');
  G = { mode, tables, op: mode === 'test' ? 'x' : T.op, i: 0, score: 0, wrong: 0, coins: 0, missed: {}, times: [], val: '', locked: true, done: false, retry: [],
    timeLeft: BLAST_S * 1000, robot: 0, robotNext: 0, robotMs: T.robot };
  const m = TT_MODES[mode];
  let top;
  if (mode === 'blast') top = `<div class="timer" id="ttclock">⏱️ <b id="ttt">${BLAST_S}</b>s</div><div class="qscore" id="ttscore">✅ 0</div>`;
  else if (mode === 'race') top = `<div class="tt-lanes"><div class="lane"><span class="who">${S.avatar}</span><div class="track"><span class="rk" id="me" style="left:0%">🚀</span></div><b id="ttscore">0</b></div>
      <div class="lane"><span class="who">🤖</span><div class="track"><span class="rk bot" id="bot" style="left:0%">🛸</span></div><b id="botscore">0</b></div><span class="flag">🏁</span></div>`;
  else top = `<div class="bar"><div id="ttprog" style="width:0%"></div></div><div class="qscore" id="ttscore">1/${mode === 'test' ? TEST_N : TRAIN_N}</div>`;
  app().innerHTML = topbar() + `<main class="quiz tt-game">
    <div class="qtop"><a class="back" href="#/tt">✖</a>${mode === 'race' ? '' : top}</div>
    ${mode === 'race' ? top : ''}
    ${mode === 'test' ? '<div class="tt-qtime"><div id="ttqt"></div></div>' : ''}
    <section class="qcard card tt-card">
      <div class="qch">${m.e} ${m.t}<span class="qtools" id="ttstreak"></span></div>
      <div class="tt-sum"><span id="ttq"></span><span class="eq">=</span><div class="inbox" id="ttin"><span id="ttval"></span><span class="caret">|</span></div></div>
      <div id="ttfb" class="fb"></div>
      <div class="pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✔'].map(k => `<button class="key ${k === '✔' ? 'go' : ''}" data-k="${k}">${k}</button>`).join('')}</div>
    </section>
    <div class="tt-count" id="ttcount"></div></main>`;
  bindTop();
  app().querySelectorAll('.key').forEach(b => b.onclick = () => ttPress(b.dataset.k));
  const begin = () => { if (G.done) return; ttNext(); if (mode !== 'train') { G.last = performance.now(); ttTimer = setInterval(ttTick, 100); } };
  if (mode === 'train') { $('#ttcount').remove(); begin(); } else ttCountdown(begin);
}

function ttCountdown(cb) {
  const el = $('#ttcount'); let n = 3;
  const step = () => {
    if (!G || G.done || !el.isConnected) return;
    if (n === 0) { el.innerHTML = '<span class="pop">GO! 🚀</span>'; tone(1047, .25, 'triangle'); setTimeout(() => { el.remove(); cb(); }, 450); return; }
    el.innerHTML = `<span class="pop">${n}</span>`; tone(523, .12, 'triangle'); n--; setTimeout(step, 750);
  };
  step();
}

function ttNext() {
  if (G.done) return;
  const total = G.mode === 'test' ? TEST_N : G.mode === 'train' ? TRAIN_N : 0;
  if (total && G.i >= total) return ttFinish();
  // in Training, a missed fact comes back 3 questions later
  const due = G.retry.findIndex(r => r.at <= G.i);
  G.q = due >= 0 ? G.retry.splice(due, 1)[0].q : ttMake(G.tables, G.op, G.q);
  G.val = ''; G.locked = false; G.qStart = performance.now();
  $('#ttq').textContent = G.q.q; $('#ttval').textContent = '';
  $('#ttin').className = 'inbox'; $('#ttfb').className = 'fb'; $('#ttfb').innerHTML = '';
  if (total) { $('#ttprog').style.width = `${(G.i / total) * 100}%`; $('#ttscore').textContent = `${G.i + 1}/${total}`; }
  if (G.mode === 'test') { const b = $('#ttqt'); b.style.transition = 'none'; b.style.width = '100%'; b.offsetWidth; b.style.transition = `width ${TEST_MS}ms linear`; b.style.width = '0%'; }
}

function ttPress(k) {
  if (!G || G.done || G.locked) return;
  if (k === '✔') { if (G.val) ttAnswer(); return; }
  SFX.click();
  if (k === '⌫') G.val = G.val.slice(0, -1);
  else if (G.val.length < 3) G.val += k;
  $('#ttval').textContent = G.val;
  if (G.val.length >= String(G.q.ans).length) ttAnswer(); // auto-check once enough digits are typed
}

function ttAnswer(timedOut) {
  if (G.locked) return;
  G.locked = true;
  const q = G.q, ms = performance.now() - G.qStart, ok = !timedOut && +G.val === q.ans;
  ttRecord(q, ok, ms, G.mode !== 'train');
  const fb = $('#ttfb'), box = $('#ttin');
  G.i++;
  if (ok) {
    G.score++; G.streak = (G.streak || 0) + 1; G.coins += 2; G.times.push(ms);
    box.className = 'inbox right'; SFX.good();
    fb.className = 'fb good'; fb.innerHTML = ms < 1500 ? '⚡ Lightning fast!' : ms < 3000 ? pick(CHEERS) : '✅ Correct!';
    $('#ttstreak').textContent = G.streak >= 3 ? `🔥 ${G.streak}` : '';
    if (G.streak >= 10) award('streak10');
  } else {
    G.wrong++; G.streak = 0; G.missed[q.full] = true; SFX.bad();
    box.className = 'inbox shake wrong'; $('#ttstreak').textContent = '';
    fb.className = 'fb bad'; fb.innerHTML = `${timedOut ? '⏰ Time\'s up! ' : ''}<b>${q.full}</b>`;
    if (G.mode === 'train') G.retry.push({ q, at: G.i + 3 });
  }
  if (G.mode === 'race') ttRaceDraw();
  else if (G.mode === 'blast') $('#ttscore').textContent = `✅ ${G.score}`;
  save();
  const wait = ok ? (G.mode === 'train' ? 600 : 250) : (G.mode === 'train' ? 1800 : 1100);
  if (G.mode === 'race' && G.score >= RACE_GOAL) return setTimeout(() => ttFinish(true), 300);
  if (G.mode === 'test') $('#ttqt').style.transition = 'none';
  setTimeout(() => { if (G && !G.done) ttNext(); }, wait);
}

function ttTick() {
  if (!G || G.done) return ttStop();
  const now = performance.now(), dt = now - G.last; G.last = now;
  if (G.mode === 'blast') {
    G.timeLeft -= dt;
    const s = Math.max(0, Math.ceil(G.timeLeft / 1000)), t = $('#ttt');
    if (t && t.textContent !== String(s)) { t.textContent = s; $('#ttclock').classList.toggle('low', s <= 10); if (s <= 5 && s > 0) tone(880, .04, 'square', 0, .03); }
    if (G.timeLeft <= 0) ttFinish();
  } else if (G.mode === 'test') {
    if (!G.locked && now - G.qStart >= TEST_MS) ttAnswer(true);
  } else if (G.mode === 'race') {
    if (!G.robotNext) G.robotNext = now + G.robotMs * (0.7 + Math.random() * 0.6);
    if (now >= G.robotNext) {
      G.robot++; G.robotNext = now + G.robotMs * (0.7 + Math.random() * 0.6);
      tone(330, .05, 'square', 0, .03); ttRaceDraw();
      if (G.robot >= RACE_GOAL) ttFinish(false);
    }
  }
}
function ttRaceDraw() {
  const p = n => `${(Math.min(n, RACE_GOAL) / RACE_GOAL) * 88}%`;
  $('#me').style.left = p(G.score); $('#bot').style.left = p(G.robot);
  $('#ttscore').textContent = G.score; $('#botscore').textContent = G.robot;
}

function ttFinish(won) {
  if (!G || G.done) return;
  ttStop();
  const T = TS(), mode = G.mode, m = TT_MODES[mode], answered = G.score + G.wrong;
  const avg = G.times.length ? G.times.reduce((s, x) => s + x, 0) / G.times.length : 0;
  let stars, title, extra = '';
  if (mode === 'blast') {
    stars = G.score >= 30 ? 3 : G.score >= 20 ? 2 : G.score >= 10 ? 1 : 0;
    title = `You answered <b>${G.score}</b> correctly in 60 seconds!`;
    if (G.score > T.best.blast) { T.best.blast = G.score; if (G.score) extra = '<div class="newbest">🏅 New best score!</div>'; }
    if (G.score >= 30) award('ttblast');
  } else if (mode === 'test') {
    stars = G.score === TEST_N ? 3 : G.score >= 20 ? 2 : G.score >= 13 ? 1 : 0;
    title = `You scored <b>${G.score}</b> out of <b>${TEST_N}</b>!`;
    if (G.score > T.best.test) { T.best.test = G.score; extra = '<div class="newbest">🏅 New best score!</div>'; }
    if (G.score === TEST_N) award('tttest');
  } else if (mode === 'race') {
    stars = won ? (G.wrong === 0 ? 3 : 2) : G.score >= RACE_GOAL / 2 ? 1 : 0;
    if (won) { T.wins++; G.coins += 30; T.robot = Math.max(1200, Math.round(T.robot * 0.88)); award('ttrobot'); extra = '<div class="newbest">🤖 You beat the robot! +30 🪙 — it will be faster next time!</div>'; }
    else { T.robot = Math.min(9000, Math.round(T.robot * 1.1)); extra = '<div class="newbest">🤖 The robot won this time. It will go a bit slower next time!</div>'; }
    title = won ? `You won <b>${G.score}</b> – ${G.robot}!` : `The robot won ${G.robot} – <b>${G.score}</b>.`;
  } else {
    stars = G.wrong === 0 ? 3 : G.wrong <= 2 ? 2 : G.wrong <= 5 ? 1 : 0;
    title = `<b>${G.score}</b> right out of <b>${answered}</b> questions.`;
  }
  addCoins(G.coins); award('first'); save(); checkBadges();
  const missed = Object.keys(G.missed);
  const msg = stars === 3 ? `Out of this world, ${esc(S.name)}! 🌌` : stars === 2 ? 'Great flying! 🚀' : stars === 1 ? 'Good job! Keep practising! 💪' : 'Nice try! Every practice makes you faster! 🌈';
  app().innerHTML = topbar() + `<main><section class="result card pop">
    <div class="mascot bob">${stars >= 2 ? '🥳' : stars === 1 ? '😊' : '🤗'}</div>
    <h1>${msg}</h1>
    <div class="bigstars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="animation-delay:${300 + i * 350}ms">⭐</span>`).join('')}</div>
    <p>${m.e} ${title}${avg ? `<br>Average time for a right answer: <b>${secs(avg)} s</b>` : ''}</p>
    <div class="earned">+${G.coins} 🪙</div>${extra}
    ${missed.length ? `<div class="tt-missed"><b>Let's remember these:</b>${missed.map(x => `<span>${x}</span>`).join('')}</div>` : ''}
    <div class="row">
      <a class="btn" href="#/tt">⬅ Back</a>
      <a class="btn primary" href="#/tt/play/${mode}" id="again">🔁 Play again</a>
    </div></section></main>`;
  bindTop();
  if (stars > 0) { SFX.win(); confetti(stars * 70); }
  $('#again').onclick = e => { e.preventDefault(); ttStart(mode); };
}

document.addEventListener('keydown', e => {
  if (!G || G.done || !location.hash.startsWith('#/tt/play')) return;
  if (/^[0-9]$/.test(e.key)) ttPress(e.key);
  else if (e.key === 'Backspace') { e.preventDefault(); ttPress('⌫'); }
  else if (e.key === 'Enter') ttPress('✔');
});
