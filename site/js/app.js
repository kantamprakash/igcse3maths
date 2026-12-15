// ===== Maths Adventure: app shell, state, quiz engine =====
const KEY = 'mathsAdventure.v1';
const AVATARS = [
  { e: '🦉', cost: 0 }, { e: '🐱', cost: 0 }, { e: '🐶', cost: 0 }, { e: '🐼', cost: 0 },
  { e: '🐧', cost: 80 }, { e: '🦊', cost: 100 }, { e: '🐯', cost: 150 }, { e: '🦁', cost: 200 },
  { e: '🦄', cost: 250 }, { e: '🐬', cost: 300 }, { e: '🦖', cost: 400 }, { e: '🐲', cost: 500 },
  { e: '🧚', cost: 600 }, { e: '👸', cost: 750 }, { e: '🚀', cost: 900 }, { e: '👑', cost: 1200 },
];
const BADGES = [
  { id: 'first', e: '🌱', t: 'First Steps', d: 'Finish your first practice round' },
  { id: 'reader', e: '📚', t: 'Bookworm', d: 'Read all the lessons in one chapter' },
  { id: 'perfect', e: '💯', t: 'Perfect 10', d: 'Get 10 out of 10 in a round' },
  { id: 'stars10', e: '⭐', t: 'Star Collector', d: 'Collect 10 stars' },
  { id: 'stars30', e: '🌟', t: 'Superstar', d: 'Collect 30 stars' },
  { id: 'explorer', e: '🗺️', t: 'Explorer', d: 'Practise every chapter' },
  { id: 'speedy', e: '⚡', t: 'Speedy', d: 'Score 15+ in Speed Challenge' },
  { id: 'lightning', e: '🌩️', t: 'Lightning', d: 'Score 25+ in Speed Challenge' },
  { id: 'streak10', e: '🔥', t: 'On Fire', d: 'Get 10 right in a row' },
  { id: 'daily', e: '📅', t: 'Daily Hero', d: 'Finish a Daily Quiz' },
  { id: 'rich', e: '💰', t: 'Coin Saver', d: 'Earn 1000 coins in total' },
  { id: 'hard', e: '🦁', t: 'Brave Lion', d: 'Get 3 stars on a Hard round' },
  { id: 'ttblast', e: '🚀', t: 'Rocket Brain', d: 'Score 30+ in a 60-Second Blast' },
  { id: 'tttest', e: '🎯', t: 'Bullseye', d: 'Get 25/25 in the Times Table Speed Test' },
  { id: 'ttrobot', e: '🤖', t: 'Robot Beater', d: 'Win a Race the Robot game' },
];
const CHEERS = ['Awesome! 🎉', 'Super! ⭐', 'Brilliant! 🌟', 'You got it! 🙌', 'Fantastic! 🚀', 'Wow, clever! 🧠', 'Yay! 🥳', 'Perfect! 💯', 'Amazing! ✨'];
const OOPS = ['Not quite — try again! 💪', 'Almost! Have another go 🙂', 'Hmm, check again 🔍', 'Oops! One more try 🌈'];

const defaultState = () => ({ name: '', avatar: '🦉', owned: ['🦉', '🐱', '🐶', '🐼'], coins: 0, earned: 0, stars: {}, lessons: {}, stats: {}, badges: [], speedBest: 0, daily: '', sound: true, bestStreak: 0 });
let S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const $ = sel => document.querySelector(sel);
const app = () => $('#app');

// ---------- Sound ----------
let actx;
function tone(freq, dur = 0.12, type = 'sine', when = 0, vol = 0.15) {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + when;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* audio unavailable */ }
}
const SFX = {
  click: () => tone(660, 0.05, 'triangle', 0, 0.08),
  good: () => { tone(523, .1, 'triangle'); tone(659, .1, 'triangle', .09); tone(784, .18, 'triangle', .18); },
  bad: () => { tone(260, .15, 'sawtooth', 0, .06); tone(196, .25, 'sawtooth', .13, .06); },
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .16, 'triangle', i * .12)),
  coin: () => { tone(988, .07, 'square', 0, .05); tone(1319, .15, 'square', .07, .05); },
};

function speak(html) {
  if (!('speechSynthesis' in window)) return;
  const d = document.createElement('div'); d.innerHTML = html;
  d.querySelectorAll('table, svg, .pvt').forEach(x => x.remove());
  d.querySelectorAll('li').forEach((li, i) => li.prepend(`Step ${i + 1}. `)); d.querySelectorAll('li, p').forEach(x => x.append('. '));
  d.querySelectorAll('.frac').forEach(f => { f.textContent = ` ${f.children[0].textContent} over ${f.children[1].textContent} `; });
  const text = d.textContent.replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/\?/g, ' what? ').replace(/₹/g, ' rupees ');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.rate = 0.9; u.lang = 'en-GB';
  speechSynthesis.speak(u);
}

// ---------- Confetti ----------
function confetti(n = 160) {
  const c = $('#confetti'), ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const ps = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 6, col: COLORS[R(0, COLORS.length - 1)], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
  let frames = 0;
  (function loop() {
    ctx.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
    if (frames++ < 220) requestAnimationFrame(loop); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}

function toast(html) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
}

// ---------- Helpers ----------
const chapterStars = ch => [1, 2, 3].reduce((s, l) => s + ((S.stars[ch] || {})[l] || 0), 0);
const totalStars = () => CHAPTERS.reduce((s, c) => s + chapterStars(c.id), 0);
function addCoins(n) { S.coins += n; S.earned += n; }
function award(id) {
  if (S.badges.includes(id)) return;
  S.badges.push(id); save();
  const b = BADGES.find(x => x.id === id);
  setTimeout(() => { toast(`<span class="tb">${b.e}</span> New badge: <b>${b.t}</b>!`); SFX.win(); }, 600);
}
function checkBadges() {
  const ts = totalStars();
  if (ts >= 10) award('stars10');
  if (ts >= 30) award('stars30');
  if (CHAPTERS.every(c => S.stats[c.id] && S.stats[c.id].n > 0)) award('explorer');
  if (S.earned >= 1000) award('rich');
}

function topbar() {
  return `<header class="top">
    <a href="#/" class="logo">🦉 <span>Maths Adventure</span></a>
    <div class="pills">
      <span class="pill" title="Stars">⭐ ${totalStars()}</span>
      <a class="pill" href="#/shop" title="Coins — visit the shop!">🪙 ${S.coins}</a>
      <a class="pill" href="#/progress" title="My progress">🏆 ${S.badges.length}</a>
      <button class="pill icon" id="snd" title="Sound on/off">${S.sound ? '🔊' : '🔇'}</button>
      <a class="pill avatar" href="#/shop" title="Change avatar">${S.avatar}</a>
    </div></header>`;
}
function bindTop() {
  const b = $('#snd'); if (b) b.onclick = () => { S.sound = !S.sound; save(); render(); };
}

// ---------- Views ----------
function viewWelcome() {
  app().innerHTML = `<div class="welcome card pop">
    <div class="mascot bob">🦉</div>
    <h1>Welcome to Maths Adventure!</h1>
    <p>Hi! I'm <b>Ollie the Owl</b>. Let's learn and play maths together! What's your name?</p>
    <input id="nm" maxlength="20" placeholder="Type your name" autocomplete="off">
    <p>Pick your buddy:</p>
    <div class="av-pick">${S.owned.map(a => `<button class="av ${a === S.avatar ? 'sel' : ''}" data-a="${a}">${a}</button>`).join('')}</div>
    <button class="btn big primary" id="go">Let's go! 🚀</button></div>`;
  app().querySelectorAll('.av').forEach(b => b.onclick = () => { S.avatar = b.dataset.a; app().querySelectorAll('.av').forEach(x => x.classList.toggle('sel', x === b)); SFX.click(); });
  const go = () => { const n = $('#nm').value.trim(); if (!n) { $('#nm').classList.add('shake'); setTimeout(() => $('#nm').classList.remove('shake'), 500); return; } S.name = n; save(); SFX.win(); location.hash = '#/'; render(); };
  $('#go').onclick = go; $('#nm').addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); $('#nm').focus();
}

function viewHome() {
  const today = new Date().toDateString(), dailyDone = S.daily === today;
  const hour = new Date().getHours(), greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  app().innerHTML = topbar() + `<main>
    <section class="hero card">
      <div class="mascot bob">${S.avatar}</div>
      <div><h1>${greet}, ${esc(S.name)}! 👋</h1><p class="sub">Pick an island to explore, or try a challenge!</p></div>
    </section>
    <section class="challenges">
      <a class="chal daily ${dailyDone ? 'done' : ''}" href="#/play/daily"><span class="ce">📅</span><b>Daily Quiz</b><small>${dailyDone ? 'Done today! ✅ Play again for fun' : '10 mixed questions • +50 bonus 🪙'}</small></a>
      <a class="chal speed" href="#/play/speed"><span class="ce">⚡</span><b>Speed Challenge</b><small>60 seconds! Best: ${S.speedBest}</small></a>
      <a class="chal ttc" href="#/tt"><span class="ce">🚀</span><b>Times Table Blast</b><small>Tables 1–10 • ${ttRank().e} ${ttRank().t}</small></a>
    </section>
    <h2 class="section-title">🗺️ Adventure Map</h2>
    <section class="map">${CHAPTERS.map((c, i) => {
      const st = chapterStars(c.id), read = S.lessons[c.id];
      return `<a class="island" href="#/ch/${c.id}" style="--c:${c.color};animation-delay:${i * 60}ms">
        <span class="num">${c.id}</span><span class="ie">${c.emoji}</span>
        <b>${c.title}</b><small>${c.world}</small>
        <span class="stars">${'⭐'.repeat(st)}${'<i>☆</i>'.repeat(9 - st)}</span>
        ${read ? '<span class="read">📖✓</span>' : ''}</a>`;
    }).join('')}</section>
    <footer class="foot">Made with ❤️ for ${esc(S.name)} • IGCSE Stage 3 Maths</footer></main>`;
  bindTop();
}

function viewChapter(id) {
  const c = CHAPTERS.find(x => x.id === id); if (!c) return go('#/');
  const s = S.stats[id] || { n: 0, c: 0 };
  const lv = [['Easy', '🐣', 1], ['Medium', '🐯', 2], ['Hard', '🦁', 3]];
  app().innerHTML = topbar() + `<main>
    <a class="back" href="#/">⬅ Map</a>
    <section class="ch-head card" style="--c:${c.color}">
      <span class="ie">${c.emoji}</span><div><small>Chapter ${c.id} • ${c.world}</small><h1>${c.title}</h1>
      <p>${s.n ? `You've answered ${s.n} questions — ${Math.round(100 * s.c / s.n)}% right!` : 'Start with the lesson, then practise!'}</p></div>
    </section>
    <a class="bigbtn learn" href="#/learn/${id}/0"><span>📖</span><div><b>Learn</b><small>${LESSONS[id].length} fun lesson cards ${S.lessons[id] ? '✓' : ''}</small></div></a>
    <h2 class="section-title">🎯 Practise</h2>
    <div class="levels">${lv.map(([n, e, l]) => {
      const st = (S.stars[id] || {})[l] || 0;
      return `<a class="level l${l}" href="#/play/${id}/${l}"><span class="le">${e}</span><b>${n}</b><span class="stars">${'⭐'.repeat(st)}${'<i>☆</i>'.repeat(3 - st)}</span></a>`;
    }).join('')}</div></main>`;
  bindTop();
}

function viewLearn(id, page) {
  const c = CHAPTERS.find(x => x.id === id), L = LESSONS[id]; if (!c) return go('#/');
  page = Math.max(0, Math.min(page, L.length - 1));
  const card = L[page], last = page === L.length - 1;
  if (last && !S.lessons[id]) { S.lessons[id] = true; addCoins(20); save(); setTimeout(() => { toast('📖 Lessons finished! <b>+20 🪙</b>'); SFX.coin(); }, 300); award('reader'); }
  app().innerHTML = topbar() + `<main>
    <a class="back" href="#/ch/${id}">⬅ ${c.title}</a>
    <article class="lesson card pop" style="--c:${c.color}">
      <div class="lhead"><span class="ie">${c.emoji}</span><h2>${card.t}</h2><button class="say" id="say" title="Read aloud">🔊</button></div>
      <div class="lbody">${card.h}</div>
      ${card.v ? `<div class="lvis">${card.v()}</div>` : ''}
      ${card.tip ? `<div class="tip">🦉 ${card.tip}</div>` : ''}
    </article>
    <div class="dots">${L.map((_, i) => `<a href="#/learn/${id}/${i}" class="${i === page ? 'on' : ''}"></a>`).join('')}</div>
    <div class="lnav">
      ${page > 0 ? `<a class="btn" href="#/learn/${id}/${page - 1}">⬅ Back</a>` : '<span></span>'}
      ${last ? `<a class="btn primary big" href="#/play/${id}/1">Let's practise! 🎯</a>` : `<a class="btn primary" href="#/learn/${id}/${page + 1}">Next ➡</a>`}
    </div></main>`;
  bindTop();
  $('#say').onclick = () => speak(`<p>${card.t}.</p>${card.h}${card.tip ? '<p>' + card.tip + '</p>' : ''}`);
}

// ---------- Quiz engine ----------
let Q = null, timer = null;

function startQuiz(mode, ch, lvl) {
  clearInterval(timer);
  Q = { mode, ch, lvl, i: 0, score: 0, coins: 0, tries: 0, streak: 0, done: false, list: [] };
  if (mode === 'practice') Q.list = makeRound(ch, lvl, 10);
  else if (mode === 'daily') { Q.list = makeRound('mix', 2, 10); Q.ch = 'mix'; Q.lvl = 2; }
  else { Q.ch = 'mix'; Q.lvl = 1; Q.list = makeRound('mix', 1, 60); Q.time = 60; }
  renderQ();
  if (mode === 'speed') {
    timer = setInterval(() => {
      Q.time--; const t = $('#time'); if (t) { t.textContent = Q.time; t.parentElement.classList.toggle('low', Q.time <= 10); }
      if (Q.time <= 10 && Q.time > 0) tone(880, .04, 'square', 0, .03);
      if (Q.time <= 0) { clearInterval(timer); finishQuiz(); }
    }, 1000);
  }
}

function renderQ() {
  const q = Q.list[Q.i], n = Q.list.length;
  if (!q) return finishQuiz();
  Q.tries = 0; Q.keyHandler = null; Q.clearInput = () => {};
  const isSpeed = Q.mode === 'speed';
  const ch = CHAPTERS.find(c => c.id === q.ch);
  const backHref = Q.mode === 'practice' ? `#/ch/${Q.ch}` : '#/';
  let answers;
  if (q.type === 'mc') {
    const long = q.options.some(o => o.html.replace(/<[^>]+>/g, '').length > 16);
    answers = `<div class="opts n${q.options.length} ${long ? 'long' : ''}">${q.options.map((o, i) => `<button class="opt" data-v="${esc(o.v)}"><span class="k">${i + 1}</span>${o.html}</button>`).join('')}</div>`;
  } else if (q.type === 'order') {
    answers = `<div class="slots" id="slots"></div><div class="tiles">${q.options.map((o, i) => `<button class="tile" data-i="${i}">${o.html}</button>`).join('')}</div>
      <div class="inrow"><button class="btn" id="undo">↩ Undo</button><button class="btn primary check" id="check" disabled>Check ✔</button></div>`;
  } else {
    answers = `<div class="inrow"><div class="inbox" id="inbox"><span id="val"></span><span class="caret">|</span></div><button class="btn primary check" id="check">Check ✔</button></div>
      <div class="pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', q.frac ? '/' : q.decimal ? '.' : '', '0', '⌫'].map(k => k ? `<button class="key" data-k="${k}">${k}</button>` : '<span></span>').join('')}</div>`;
  }
  app().innerHTML = topbar() + `<main class="quiz">
    <div class="qtop">
      <a class="back" href="${backHref}">✖</a>
      ${isSpeed ? `<div class="timer">⏱️ <b id="time">${Q.time}</b>s</div><div class="qscore">✅ ${Q.score}</div>`
        : `<div class="bar"><div style="width:${(Q.i / n) * 100}%"></div></div><div class="qscore">${Q.i + 1}/${n}</div>`}
    </div>
    ${Q.streak >= 3 ? `<div class="streak">🔥 ${Q.streak} in a row!</div>` : ''}
    <section class="qcard card pop" style="--c:${ch.color}">
      <div class="qch">${ch.emoji} ${ch.title}<span class="qtools">${q.hint && !isSpeed ? '<button class="hintbtn" id="hintbtn">💡 Hint</button>' : ''}<button class="say" id="say" title="Read aloud">🔊</button></span></div>
      <div class="qtext">${q.q}</div>
      ${q.vis ? `<div class="qvis">${q.vis}</div>` : ''}
      <div id="hintbox"></div>
      <div class="answers">${answers}</div>
      <div id="fb" class="fb"></div>
    </section></main>`;
  bindTop();
  $('#say').onclick = () => speak(q.q + (q.type === 'mc' ? '. ' + q.options.map(o => o.html).join(', or ') : ''));
  if ($('#hintbtn')) $('#hintbtn').onclick = () => showHint(q);

  if (q.type === 'mc') {
    app().querySelectorAll('.opt').forEach(b => b.onclick = () => answer(b.dataset.v, b));
  } else if (q.type === 'order') {
    let picked = [];
    const draw = () => {
      $('#slots').innerHTML = q.options.map((_, k) => picked[k] !== undefined ? `<span class="slot full${k === picked.length - 1 && Q.justAdded ? ' new' : ''}">${q.options[picked[k]].html}</span>` : '<span class="slot"></span>').join(`<span class="arr">${q.answer && /least to greatest/.test(q.q) ? '&lt;' : '&gt;'}</span>`);
      app().querySelectorAll('.tile').forEach(t => t.classList.toggle('used', picked.includes(+t.dataset.i)));
      $('#check').disabled = picked.length !== q.options.length;
    };
    app().querySelectorAll('.tile').forEach(t => t.onclick = () => { if (Q.locked || picked.includes(+t.dataset.i)) return; SFX.click(); picked.push(+t.dataset.i); Q.justAdded = true; draw(); Q.justAdded = false; });
    $('#undo').onclick = () => { if (Q.locked) return; picked.pop(); draw(); };
    $('#check').onclick = () => { if (picked.length === q.options.length) answer(picked.map(k => q.options[k].v).join('|')); };
    Q.clearInput = () => { picked = []; draw(); };
    draw();
  } else {
    let val = '';
    const upd = () => { $('#val').textContent = val; };
    const press = k => {
      if (Q.locked) return;
      SFX.click();
      if (k === '⌫') val = val.slice(0, -1);
      else if (val.length < 7) val += k;
      upd();
    };
    app().querySelectorAll('.key').forEach(b => b.onclick = () => press(b.dataset.k));
    $('#check').onclick = () => { if (val) answer(val); };
    Q.keyHandler = e => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('⌫');
      else if ((e.key === '.' && q.decimal) || (e.key === '/' && q.frac)) press(e.key);
      else if (e.key === 'Enter' && val) answer(val);
    };
    Q.clearInput = () => { val = ''; upd(); };
  }
  Q.locked = false;
}

function showHint(q) {
  const h = $('#hintbox'); if (!h || h.innerHTML) return;
  h.innerHTML = `<div class="hint pop">💡 ${q.hint}</div>`;
  if ($('#hintbtn')) $('#hintbtn').disabled = true;
}

// The "Here's why" panel: shown after every answer (except in Speed Challenge).
function explainPanel(q, head) {
  return `<div class="exbox pop"><div class="exhead">${head}<button class="say small" id="sayex" title="Read the explanation aloud">🔊</button></div>
    <div class="exbody">${q.explain}</div><button class="btn primary big" id="nx">Next ➡</button></div>`;
}
function bindExplain(q) {
  $('#nx').onclick = next;
  $('#sayex').onclick = () => speak($('.exbody').innerHTML);
  setTimeout(() => { const e = $('.exbox'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 150);
}

function answer(v, btn) {
  if (Q.locked) return;
  const q = Q.list[Q.i], ok = checkAnswer(q, v), fb = $('#fb');
  Q.tries++;
  const st = S.stats[q.ch] = S.stats[q.ch] || { n: 0, c: 0 };
  if (ok) {
    Q.locked = true;
    if (Q.tries === 1) { Q.score++; Q.streak++; st.c++; }
    st.n++;
    const coins = Q.tries === 1 ? 10 : 5; Q.coins += coins;
    if (Q.streak > S.bestStreak) S.bestStreak = Q.streak;
    if (Q.streak >= 10) award('streak10');
    save();
    SFX.good();
    if (btn) btn.classList.add('right');
    else if ($('#inbox')) $('#inbox').classList.add('right');
    else if ($('#slots')) $('#slots').classList.add('right');
    if (Q.mode === 'speed') { fb.className = 'fb good'; fb.innerHTML = `<b>${pick(CHEERS)}</b>`; setTimeout(next, 450); return; }
    fb.className = 'fb';
    fb.innerHTML = explainPanel(q, `<span class="good">✅ ${pick(CHEERS)} <span class="plus">+${coins} 🪙</span></span><span class="why">Here's why:</span>`);
    bindExplain(q);
  } else {
    Q.streak = 0;
    SFX.bad();
    if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
    else if ($('#inbox')) { $('#inbox').classList.add('shake'); setTimeout(() => $('#inbox') && $('#inbox').classList.remove('shake'), 500); }
    else if ($('#slots')) { $('#slots').classList.add('shake'); setTimeout(() => $('#slots') && $('#slots').classList.remove('shake'), 500); }
    Q.clearInput();
    if (Q.mode === 'speed') { st.n++; save(); Q.locked = true; fb.className = 'fb bad'; fb.innerHTML = `Answer: <b>${fmtAns(q)}</b>`; setTimeout(next, 900); return; }
    if (Q.tries === 1) {
      fb.className = 'fb bad'; fb.innerHTML = pick(OOPS);
      if (q.hint) showHint(q);
    } else {
      st.n++; save();
      Q.locked = true;
      if (q.type === 'mc') app().querySelectorAll('.opt').forEach(b => { if (b.dataset.v === q.answer) b.classList.add('right'); });
      fb.className = 'fb';
      fb.innerHTML = explainPanel(q, `<span class="bad">The answer is <b>${fmtAns(q)}</b></span><span class="why">Let's understand it step by step:</span>`);
      bindExplain(q);
    }
  }
}
function fmtAns(q) {
  if (q.type === 'mc') return q.options.find(o => o.v === q.answer).html;
  if (q.type === 'order') return q.answer.split('|').map(x => fmtN(+x)).join(' , ');
  if (/^\d+\/\d+$/.test(q.answer)) { const [a, b] = q.answer.split('/'); return V.fracHTML(a, b); }
  return /^\d{4,}$/.test(q.answer) ? fmtN(+q.answer) : q.answer;
}
function next() { if (!Q || Q.done) return; Q.i++; if (Q.i >= Q.list.length) { if (Q.mode === 'speed') Q.list.push(...makeRound('mix', 1, 30)); else return finishQuiz(); } renderQ(); }

function finishQuiz() {
  clearInterval(timer);
  if (!Q || Q.done) return; Q.done = true;
  const n = Q.list.length;
  let stars = 0, title, extra = '';
  if (Q.mode === 'speed') {
    stars = Q.score >= 25 ? 3 : Q.score >= 15 ? 2 : Q.score >= 8 ? 1 : 0;
    const best = Q.score > S.speedBest; if (best) S.speedBest = Q.score;
    if (Q.score >= 15) award('speedy'); if (Q.score >= 25) award('lightning');
    title = `You answered <b>${Q.score}</b> correctly!`;
    if (best && Q.score > 0) extra = '<div class="newbest">🏅 New best score!</div>';
  } else {
    stars = Q.score === n ? 3 : Q.score >= 8 ? 2 : Q.score >= 5 ? 1 : 0;
    title = `You got <b>${Q.score}</b> out of <b>${n}</b> right first time!`;
    if (Q.mode === 'practice') {
      S.stars[Q.ch] = S.stars[Q.ch] || {};
      if (stars > (S.stars[Q.ch][Q.lvl] || 0)) { S.stars[Q.ch][Q.lvl] = stars; if (stars) extra = '<div class="newbest">🏅 New star record!</div>'; }
      if (stars === 3 && Q.lvl === 3) award('hard');
    }
    if (Q.score === n) award('perfect');
    if (Q.mode === 'daily') {
      const today = new Date().toDateString();
      if (S.daily !== today) { S.daily = today; Q.coins += 50; extra += '<div class="newbest">📅 Daily bonus +50 🪙</div>'; }
      award('daily');
    }
  }
  addCoins(Q.coins);
  award('first');
  save(); checkBadges();
  const msg = stars === 3 ? `Superstar, ${esc(S.name)}! 🌟` : stars === 2 ? 'Great work! 🎉' : stars === 1 ? 'Good job! Keep going! 💪' : "Nice try! Practice makes perfect! 🌈";
  const again = Q.mode === 'practice' ? `#/play/${Q.ch}/${Q.lvl}` : `#/play/${Q.mode}`;
  const nextLvl = Q.mode === 'practice' && stars >= 2 && Q.lvl < 3 ? `<a class="btn primary" href="#/play/${Q.ch}/${Q.lvl + 1}">Try ${['', '', 'Medium 🐯', 'Hard 🦁'][Q.lvl + 1]} ➡</a>` : '';
  app().innerHTML = topbar() + `<main><section class="result card pop">
    <div class="mascot bob">${stars >= 2 ? '🥳' : stars === 1 ? '😊' : '🤗'}</div>
    <h1>${msg}</h1>
    <div class="bigstars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="animation-delay:${300 + i * 350}ms">⭐</span>`).join('')}</div>
    <p>${title}</p>
    <div class="earned">+${Q.coins} 🪙</div>${extra}
    <div class="row">
      <a class="btn" href="${Q.mode === 'practice' ? `#/ch/${Q.ch}` : '#/'}">⬅ Back</a>
      <a class="btn" href="${again}" id="again">🔁 Play again</a>${nextLvl}
    </div></section></main>`;
  bindTop();
  if (stars > 0) { SFX.win(); confetti(stars * 70); }
  $('#again').onclick = e => { e.preventDefault(); if (location.hash === again) render(); else location.hash = again; };
}

function viewProgress() {
  const rows = CHAPTERS.map(c => {
    const s = S.stats[c.id] || { n: 0, c: 0 }, pct = s.n ? Math.round(100 * s.c / s.n) : 0;
    return `<tr><td>${c.emoji} ${c.title}</td><td>${'⭐'.repeat(chapterStars(c.id)) || '–'}</td><td>${s.n}</td><td><div class="mini"><div style="width:${pct}%;background:${c.color}"></div></div>${s.n ? pct + '%' : ''}</td><td>${S.lessons[c.id] ? '✅' : ''}</td></tr>`;
  }).join('');
  app().innerHTML = topbar() + `<main>
    <a class="back" href="#/">⬅ Map</a>
    <h1 class="page-title">🏆 ${esc(S.name)}'s Trophy Room</h1>
    <section class="statgrid">
      <div class="stat card"><b>⭐ ${totalStars()}</b><small>of 72 stars</small></div>
      <div class="stat card"><b>🪙 ${S.earned}</b><small>coins earned</small></div>
      <div class="stat card"><b>⚡ ${S.speedBest}</b><small>speed best</small></div>
      <div class="stat card"><b>🔥 ${S.bestStreak}</b><small>best streak</small></div>
    </section>
    <h2 class="section-title">🎖️ Badges</h2>
    <section class="badges">${BADGES.map(b => `<div class="badge ${S.badges.includes(b.id) ? 'got' : ''}"><span>${b.e}</span><b>${b.t}</b><small>${b.d}</small></div>`).join('')}</section>
    <h2 class="section-title">📈 For Parents</h2>
    <p class="center"><a class="btn" href="#/tt">🚀 Times tables: ${ttRank().e} ${ttRank().t} • Blast best ${TS().best.blast} • see the heat map ➡</a></p>
    <div class="card tablewrap"><table class="prog"><tr><th>Chapter</th><th>Stars</th><th>Answered</th><th>First-try accuracy</th><th>Lessons</th></tr>${rows}</table></div>
    <div class="row settings">
      <button class="btn" id="rename">✏️ Change name</button>
      <button class="btn danger" id="reset">🗑️ Reset all progress</button>
    </div></main>`;
  bindTop();
  $('#rename').onclick = () => { const n = prompt('New name?', S.name); if (n && n.trim()) { S.name = n.trim().slice(0, 20); save(); render(); } };
  $('#reset').onclick = () => { if (confirm('Reset ALL progress, stars, coins and badges? This cannot be undone.')) { const nm = S.name; S = defaultState(); S.name = nm; save(); render(); } };
}

function viewShop() {
  app().innerHTML = topbar() + `<main>
    <a class="back" href="#/">⬅ Map</a>
    <h1 class="page-title">🛍️ Buddy Shop</h1>
    <p class="center">Earn coins 🪙 by answering questions, then pick a new buddy! You have <b>${S.coins} 🪙</b></p>
    <section class="shop">${AVATARS.map(a => {
      const own = S.owned.includes(a.e), sel = S.avatar === a.e;
      return `<button class="shopitem ${own ? 'own' : ''} ${sel ? 'sel' : ''} ${!own && S.coins < a.cost ? 'locked' : ''}" data-e="${a.e}" data-c="${a.cost}">
        <span>${a.e}</span><small>${sel ? 'Chosen ✓' : own ? 'Choose' : `🪙 ${a.cost}`}</small></button>`;
    }).join('')}</section></main>`;
  bindTop();
  app().querySelectorAll('.shopitem').forEach(b => b.onclick = () => {
    const e = b.dataset.e, cost = +b.dataset.c;
    if (S.owned.includes(e)) { S.avatar = e; SFX.click(); }
    else if (S.coins >= cost) { S.coins -= cost; S.owned.push(e); S.avatar = e; SFX.coin(); confetti(80); toast(`New buddy: <span class="tb">${e}</span>`); }
    else { SFX.bad(); toast(`You need ${cost - S.coins} more 🪙. Keep practising!`); return; }
    save(); viewShop();
  });
}

// ---------- Router ----------
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function go(h) { location.hash = h; }
function render() {
  clearInterval(timer); ttStop();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  Q && (Q.keyHandler = null);
  window.scrollTo(0, 0);
  if (!S.name) return viewWelcome();
  const p = location.hash.replace(/^#\/?/, '').split('/');
  switch (p[0]) {
    case 'ch': return viewChapter(+p[1]);
    case 'learn': return viewLearn(+p[1], +p[2] || 0);
    case 'play':
      if (p[1] === 'daily') return startQuiz('daily');
      if (p[1] === 'speed') return startQuiz('speed');
      if (GEN[+p[1]]) return startQuiz('practice', +p[1], Math.min(3, Math.max(1, +p[2] || 1)));
      return viewHome();
    case 'progress': return viewProgress();
    case 'shop': return viewShop();
    case 'tt': return p[1] === 'play' ? ttStart(p[2]) : viewTT();
    default: return viewHome();
  }
}
document.addEventListener('keydown', e => {
  if (!Q || Q.done || !location.hash.startsWith('#/play')) return;
  if (e.key === 'Enter' && $('#nx')) { e.preventDefault(); $('#nx').click(); }
  else if (Q.keyHandler) Q.keyHandler(e);
  else if (/^[1-4]$/.test(e.key)) { const b = app().querySelectorAll('.opt')[+e.key - 1]; if (b && !b.disabled) b.click(); }
  else if (e.key === 'Enter' && $('#nx')) $('#nx').click();
});
window.addEventListener('hashchange', render);
render();
