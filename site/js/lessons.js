// Chapter metadata + lesson cards (kid-friendly explanations with pictures).
const F = (n, d) => V.fracHTML(n, d);

const CHAPTERS = [
  { id: 1, title: 'Numbers', emoji: '🔢', color: '#ff6b6b', world: 'Number Island', sub: 'up to 10,000' },
  { id: 2, title: 'Addition & Subtraction', emoji: '➕', color: '#4dabf7', world: 'Plus-Minus Park' },
  { id: 3, title: 'Geometry', emoji: '🔺', color: '#51cf66', world: 'Shape Forest' },
  { id: 4, title: 'Multiplication & Division', emoji: '✖️', color: '#fcc419', world: 'Times Table Town' },
  { id: 5, title: 'Fractions', emoji: '🍕', color: '#ff922b', world: 'Pizza Palace' },
  { id: 6, title: 'Measurements', emoji: '📏', color: '#cc5de8', world: 'Measure Mountain' },
  { id: 7, title: 'Data Handling', emoji: '📊', color: '#20c997', world: 'Chart Castle' },
  { id: 8, title: 'Decimals', emoji: '🔟', color: '#f06595', world: 'Decimal Desert' },
];

const LESSONS = {
  1: [], // Numbers: see ch1-numbers.js
  2: [
    { t: 'Number Bonds', h: `Number bonds are pairs of numbers that make a total.
      <p><b>Bonds to 10:</b> 1+9, 2+8, 3+7, 4+6, 5+5</p><p><b>Bonds to 100:</b> 30+70, 64+36, 25+75</p>
      <p>If you know <b>3 + 7 = 10</b>, then you know <b>30 + 70 = 100</b>!</p>`, v: () => V.fractionBar(10, 3, '#4dabf7', 300), tip: '3 blue + 7 white = 10' },
    { t: 'Adding in Columns', h: `Line up the digits: ones under ones, tens under tens.
      <pre class="column">  2 4 5
+ 1 3 2
-------
  3 7 7</pre><p>Add the <b>ones</b> first (5+2=7), then the <b>tens</b> (4+3=7), then the <b>hundreds</b> (2+1=3).</p>` },
    { t: 'Carrying Over', h: `When a column adds up to <b>10 or more</b>, we carry 1 to the next column.
      <pre class="column">  ¹
  5 8
+ 2 7
-----
  8 5</pre><p>8 + 7 = 15. Write <b>5</b>, carry the <b>1</b> ten.<br>5 + 2 + 1 = <b>8</b> tens. Answer: <b>85</b></p>` },
    { t: 'Subtracting & Borrowing', h: `When the top digit is too small, we <b>borrow</b> a ten from the next column.
      <pre class="column">  ⁴ ¹
  5 2
- 2 7
-----
  2 5</pre><p>2 − 7? Too small! Borrow 1 ten: 12 − 7 = <b>5</b>.<br>Now 4 − 2 = <b>2</b>. Answer: <b>25</b></p>` },
    { t: 'Fact Families', h: `Addition and subtraction are <b>opposites</b> (inverse operations).
      <p>From 3 numbers — <b>23, 15, 38</b> — we get 4 facts:</p>
      <p class="big">23 + 15 = 38<br>15 + 23 = 38<br>38 − 15 = 23<br>38 − 23 = 15</p><p>Use the inverse to <b>check</b> your answers! ✅</p>` },
    { t: 'Word Problem Clues 🕵️', h: `Look for clue words in the story:
      <table class="pv"><tr><th>➕ Add</th><th>➖ Subtract</th></tr><tr><td>altogether<br>in total<br>sum<br>more (gets more)</td><td>left<br>difference<br>how many more than<br>fewer, take away</td></tr></table>
      <p>Aisha has 24 stickers and gets 12 more. How many <b>altogether</b>? 24 + 12 = <b>36</b></p>` },
  ],
  3: [
    { t: '2D Shapes', h: `2D shapes are <b>flat</b>. They have <b>sides</b> and <b>vertices</b> (corners).
      <table class="pv"><tr><th>Shape</th><th>Sides</th></tr><tr><td>Triangle</td><td>3</td></tr><tr><td>Square / Rectangle</td><td>4</td></tr><tr><td>Pentagon</td><td>5</td></tr><tr><td>Hexagon</td><td>6</td></tr><tr><td>Octagon</td><td>8</td></tr></table>`, v: () => ['triangle', 'square', 'pentagon', 'hexagon', 'octagon'].map((s, i) => V.shape(s, COLORS[i], 80)).join('') },
    { t: '3D Shapes', h: `3D shapes are <b>solid</b>. They have <b>faces</b> (flat or curved surfaces), <b>edges</b> (where faces meet) and <b>vertices</b> (corners).
      <p>🎲 cube &nbsp; 📦 cuboid &nbsp; 🥫 cylinder &nbsp; 🍦 cone &nbsp; ⚽ sphere</p>
      <p>A <b>cube</b> has 6 faces, 12 edges and 8 vertices.</p>`, v: () => ['cube', 'cylinder', 'cone', 'sphere', 'pyramid'].map(s => V.solid(s)).join('') },
    { t: 'Symmetry 🦋', h: `A shape is <b>symmetrical</b> if a line can split it into two halves that are <b>mirror images</b>.
      <p>If you fold along the <b>line of symmetry</b>, both halves match exactly!</p><p class="emoji-big">🦋</p>`, v: () => V.symmetry('heart', 'v') + V.symmetry('rectangle', 'h') },
    { t: 'Right Angles', h: `A <b>right angle</b> is a square corner — like the corner of a book 📕 or a door 🚪.
      <p>We mark it with a little square.</p><p>A <b>square</b> and a <b>rectangle</b> each have <b>4</b> right angles.</p>`, v: () => V.angle(45) + V.angle(90) + V.angle(135), tip: 'Smaller • Right angle • Bigger' },
    { t: 'Compass & Turns 🧭', h: `The four compass points are <b>North, East, South, West</b>.
      <p>Remember: <b>N</b>ever <b>E</b>at <b>S</b>oggy <b>W</b>affles!</p>
      <ul><li><b>Quarter turn</b> = 1 right angle</li><li><b>Half turn</b> = 2 right angles</li><li><b>Full turn</b> = 4 right angles (back to the start!)</li></ul>
      <p><b>Clockwise ↻</b> is the way clock hands move. <b>Anticlockwise ↺</b> is the other way.</p>`, v: () => V.compass('🙂') },
  ],
  4: [
    { t: 'Equal Groups', h: `Multiplication is <b>adding equal groups</b>.
      <p>3 groups of 4 = 4 + 4 + 4 = <b>12</b></p><p class="big">3 × 4 = 12</p>`, v: () => V.groups(3, 4, '🍎') },
    { t: 'Arrays', h: `An <b>array</b> is objects in rows and columns.
      <p>3 rows of 5 = <b>3 × 5 = 15</b></p><p>Turn it around: 5 rows of 3 = <b>5 × 3 = 15</b> — same answer! You can multiply in any order. 🔄</p>`, v: () => V.array(3, 5) },
    { t: 'Times Table Tricks ✨', h: `<ul>
      <li><b>× 2</b> → double it</li><li><b>× 4</b> → double, then double again</li><li><b>× 8</b> → double, double, double!</li>
      <li><b>× 10</b> → every digit moves one place left (7 × 10 = 70)</li><li><b>× 5</b> → half of × 10 (6 × 5 = 30)</li><li><b>× 9</b> → × 10 then take away one group (9 × 6 = 60 − 6 = 54)</li></ul>` },
    { t: 'Division: Sharing', h: `Division means <b>sharing equally</b> or <b>making equal groups</b>.
      <p>12 sweets shared between 3 friends:</p><p class="big">12 ÷ 3 = 4</p><p>Each friend gets 4 🍬</p>`, v: () => V.groups(3, 4, '🍬') },
    { t: 'Fact Families', h: `Multiplication and division are <b>opposites</b>.
      <p class="big">4 × 6 = 24<br>6 × 4 = 24<br>24 ÷ 4 = 6<br>24 ÷ 6 = 4</p><p>If you know your times tables, you know your division facts too! 🎉</p>` },
    { t: 'Remainders', h: `Sometimes things don't share out exactly. What is left over is the <b>remainder</b>.
      <p>13 cookies shared between 4 plates:</p><p class="big">13 ÷ 4 = 3 r 1</p><p>Each plate gets 3, and 1 cookie is left over. 🍪</p>`, v: () => V.groups(4, 3, '🍪') + '<div class="groups"><div class="group leftover">🍪</div></div>' },
  ],
  5: [
    { t: 'What is a Fraction?', h: `A fraction is a part of a whole that has been split into <b>equal</b> parts.
      <p class="big">${F(3, 4)}</p><p>The <b>bottom number</b> (denominator) tells how many equal parts.<br>The <b>top number</b> (numerator) tells how many parts we have.</p>`, v: () => V.pie(4, 3, '#ff922b') },
    { t: 'Halves, Thirds, Quarters', h: `<p>${F(1, 2)} one half — 2 equal parts</p><p>${F(1, 3)} one third — 3 equal parts</p><p>${F(1, 4)} one quarter — 4 equal parts</p>`, v: () => V.pie(2, 1, '#ff6b6b') + V.pie(3, 1, '#51cf66') + V.pie(4, 1, '#4dabf7') },
    { t: 'Fraction of an Amount', h: `To find ${F(1, 4)} of 12, <b>divide by the bottom number</b>:
      <p class="big">12 ÷ 4 = 3</p><p>To find ${F(3, 4)} of 12, divide by 4, then <b>multiply by the top</b>:</p><p class="big">12 ÷ 4 = 3, &nbsp; 3 × 3 = 9</p>`, v: () => V.groups(4, 3, '🍓') },
    { t: 'Equivalent Fractions', h: `Different fractions can be the <b>same amount</b>!
      <p class="big">${F(1, 2)} = ${F(2, 4)} = ${F(4, 8)}</p><p>Multiply the top and bottom by the same number.</p>`, v: () => V.fractionBar(2, 1, '#ffa94d') + V.fractionBar(4, 2, '#ffa94d') + V.fractionBar(8, 4, '#ffa94d') },
    { t: 'Comparing Fractions', h: `<p><b>Same bottom number?</b> The bigger top wins: ${F(3, 5)} &gt; ${F(2, 5)}</p>
      <p><b>Same top number?</b> The <b>smaller</b> bottom wins: ${F(1, 3)} &gt; ${F(1, 5)}</p><p>Why? A pizza 🍕 shared by 3 people gives bigger slices than one shared by 5!</p>`, v: () => V.fractionBar(3, 1, '#ff8787') + V.fractionBar(5, 1, '#69db7c') },
    { t: 'Adding Fractions', h: `When the bottom numbers are the <b>same</b>, just add the top numbers!
      <p class="big">${F(2, 5)} + ${F(1, 5)} = ${F(3, 5)}</p><p>The bottom number stays the same. ✋ Don't add the bottoms!</p>`, v: () => V.fractionBar(5, 3, '#74c0fc') },
  ],
  6: [
    { t: 'Length 📏', h: `We measure length in <b>millimetres (mm)</b>, <b>centimetres (cm)</b>, <b>metres (m)</b> and <b>kilometres (km)</b>.
      <ul><li>10 mm = 1 cm</li><li>100 cm = 1 m</li><li>1000 m = 1 km</li></ul><p>Always start measuring from <b>0</b> on the ruler!</p>`, v: () => V.ruler(7, '✏️'), tip: 'This pencil is 7 cm long.' },
    { t: 'Mass ⚖️', h: `Mass tells us how heavy something is.
      <p>We use <b>grams (g)</b> for light things 🍎 and <b>kilograms (kg)</b> for heavy things 🐕.</p><p class="big">1000 g = 1 kg</p><p>Half a kilogram = 500 g</p>` },
    { t: 'Capacity 🥛', h: `Capacity is how much liquid a container can hold.
      <p>We use <b>millilitres (ml)</b> for small amounts 🥄 and <b>litres (l)</b> for big amounts 🪣.</p><p class="big">1000 ml = 1 l</p><p>A glass holds about 250 ml. 4 glasses = 1 litre!</p>` },
    { t: 'Telling the Time ⏰', h: `The <b style="color:#e03131">short hand</b> shows the <b>hour</b>.<br>The <b style="color:#1c7ed6">long hand</b> shows the <b>minutes</b>.
      <p>When the long hand points to <b>12</b> → o'clock<br>When it points to <b>6</b> → half past</p>`, v: () => V.clock(3, 0) + V.clock(7, 30), tip: "3 o'clock • half past 7" },
    { t: 'Quarter Past & Quarter To', h: `<p>Long hand on <b>3</b> → <b>quarter past</b> (15 minutes)</p><p>Long hand on <b>9</b> → <b>quarter to</b> (45 minutes)</p>
      <p>Each number on the clock is <b>5 minutes</b>. Count in 5s round the clock!</p>`, v: () => V.clock(2, 15) + V.clock(4, 45), tip: 'quarter past 2 (2:15) • quarter to 5 (4:45)' },
    { t: 'Time Facts 📅', h: `<ul><li>60 seconds = 1 minute</li><li>60 minutes = 1 hour</li><li>24 hours = 1 day</li><li>7 days = 1 week</li><li>12 months = 1 year</li><li>365 days = 1 year</li></ul>` },
    { t: 'Money 💰', h: `We add prices to find the <b>total</b>, and subtract to find the <b>change</b>.
      <p>A book costs ₹35 and a pen costs ₹12.<br>Total: ₹35 + ₹12 = <b>₹47</b></p><p>Pay with ₹50. Change: ₹50 − ₹47 = <b>₹3</b></p>` },
  ],
  7: [
    { t: 'Tally Charts', h: `A tally chart helps us count things quickly.
      <p>Draw one line for each thing. The <b>5th</b> line goes <b>across</b> to make a gate! 🚪</p>`, v: () => V.tally(13), tip: 'This tally shows 5 + 5 + 3 = 13' },
    { t: 'Pictograms', h: `A pictogram uses <b>pictures</b> to show data.
      <p>Always check the <b>key</b>! It tells you what one picture is worth.</p>`, v: () => '<div class="chart-title">Favourite fruits</div>' + V.pictogram([{ emoji: '🍎', label: 'Apple', value: 6 }, { emoji: '🍌', label: 'Banana', value: 3 }, { emoji: '🥭', label: 'Mango', value: 8 }], 2, '😊'), tip: 'Each 😊 = 2, so half a 😊 = 1. Banana = 3.' },
    { t: 'Bar Charts', h: `A bar chart uses <b>bars</b> to show data.
      <p>Read across from the top of each bar to the <b>scale</b> on the side. The scale might go up in 1s, 2s, 5s or 10s!</p>`, v: () => '<div class="chart-title">Pets in our class</div>' + V.barChart([{ emoji: '🐶', label: 'Dog', value: 8 }, { emoji: '🐱', label: 'Cat', value: 6 }, { emoji: '🐟', label: 'Fish', value: 3 }, { emoji: '🐰', label: 'Rabbit', value: 5 }], 1) },
    { t: 'Venn Diagrams', h: `A Venn diagram <b>sorts</b> things into circles.
      <p>The <b>middle</b> part is for things that belong in <b>both</b> circles. Things that fit neither go <b>outside</b>.</p>`, v: () => V.venn('Even', 'More than 10', [4, 8], [13, 15], [12, 20], [7]), tip: '12 and 20 are even AND more than 10.' },
    { t: 'Carroll Diagrams', h: `A Carroll diagram sorts things into a <b>table</b>.
      <table class="pv"><tr><th></th><th>Even</th><th>Not even</th></tr><tr><th>Less than 10</th><td>2, 6</td><td>3, 7</td></tr><tr><th>Not less than 10</th><td>14, 20</td><td>11, 15</td></tr></table>` },
  ],
  8: [
    { t: 'Tenths', h: `When we split 1 whole into <b>10 equal parts</b>, each part is <b>one tenth</b>.
      <p class="big">${F(1, 10)} = 0.1</p><p>3 tenths = ${F(3, 10)} = <b>0.3</b></p>`, v: () => V.tenths(3), tip: '3 out of 10 parts shaded = 0.3' },
    { t: 'The Decimal Point', h: `The <b>decimal point</b> separates the <b>ones</b> from the <b>tenths</b>.
      <table class="pv"><tr><th>Ones</th><th>.</th><th>Tenths</th></tr><tr><td>2</td><td>.</td><td>4</td></tr></table><p><b>2.4</b> = 2 ones and 4 tenths</p>` },
    { t: 'Decimals on a Number Line', h: `Between 0 and 1 there are <b>10 tenths</b>.<p>Count: 0.1, 0.2, 0.3 … 0.9, <b>1</b>!</p>`, v: () => V.numberLine(0, 1, 0.1, 0.7, { labelEvery: 1, fmt: v => +v.toFixed(1), pointerLabel: '0.7' }) },
    { t: 'Comparing Decimals', h: `Compare the <b>ones</b> first. If they are the same, compare the <b>tenths</b>.
      <p class="big">3.2 &gt; 2.9<br>0.8 &gt; 0.5<br>4.1 &lt; 4.6</p>` },
    { t: 'Adding Tenths', h: `Add tenths just like ones!<p class="big">0.3 + 0.4 = 0.7</p><p><b>10 tenths = 1 whole</b>, so 0.6 + 0.4 = <b>1</b></p><p>1 − 0.3 = <b>0.7</b> (10 tenths − 3 tenths)</p>` },
    { t: 'Decimals Around Us', h: `We see decimals in real life!<ul><li>📏 A desk is <b>1.2 m</b> long</li><li>🌡️ Body temperature is about <b>37.0 °C</b></li><li>🏃 She ran <b>2.5 km</b></li></ul><p>1.5 m = 1 m and 5 tenths of a metre = <b>150 cm</b></p>`, v: () => V.hundredSquare(50) },
  ],
};
