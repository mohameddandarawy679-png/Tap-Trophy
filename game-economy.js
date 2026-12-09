/* البطولات مقسمة لـ 3 فئات: المبتدئين، المحترفين، الملوك */
const TOURNAMENTS_BY_TIER = {
  beginners: [
    { fee: 50,  title: "بطولة البرونز",  round: 104 },
    { fee: 100, title: "بطولة الفرسان", round: 88  },
    { fee: 250, title: "بطولة النخبة",  round: 62  }
  ],
  pros: [
    { fee: 500,  title: "بطولة التحدي",   round: 49 },
    { fee: 750,  title: "بطولة القمة",    round: 37 },
    { fee: 1000, title: "بطولة المحترف",  round: 29 },
    { fee: 1500, title: "بطولة السلاطين", round: 21 }
  ],
  kings: [
    { fee: 2000, title: "بطولة الأباطرة",     round: 16 },
    { fee: 4000, title: "بطولة الأساطير",     round: 11 },
    { fee: 5000, title: "الكأس الذهبي الأعظم", round: 7  }
  ]
};

const BASE_PACKS = [
  { coins: 100,  usd: 0.99 },
  { coins: 350,  usd: 2.99 },
  { coins: 1000, usd: 6.99 }
];

/* مولّد رسومات فنية SVG مفصّلة لكل ترابيزة (أفخم من ترابيزات لودو) */
function getRoyalTableSVG(accent, motif) {
  return `
    <svg width="190" height="116" viewBox="0 0 190 116" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="178" height="104" rx="16" stroke="${accent}" stroke-width="2.5" stroke-dasharray="6 3"/>
      <polygon points="95,14 148,58 95,102 42,58" stroke="${accent}" stroke-width="1.8" fill="rgba(255,255,255,0.03)"/>
      <circle cx="95" cy="58" r="32" stroke="${accent}" stroke-width="2.5" fill="rgba(0,0,0,0.45)"/>
      <circle cx="95" cy="58" r="25" stroke="${accent}" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="95" y="67" text-anchor="middle" font-size="26">${motif}</text>
      <circle cx="22" cy="22" r="4" fill="${accent}"/>
      <circle cx="168" cy="22" r="4" fill="${accent}"/>
      <circle cx="22" cy="94" r="4" fill="${accent}"/>
      <circle cx="168" cy="94" r="4" fill="${accent}"/>
    </svg>
  `;
}

const TABLES_20 = [
  { id: "t1",  name: "ترابيزة العرش الأسود والذهبي",   cost: 120,  grad: "radial-gradient(circle at 50% 50%, #2b2109 0%, #09090b 85%)", border: "#f5c542", icon: "👑", sub: "نقش ملكي محفور 24K" },
  { id: "t2",  name: "ترابيزة النمر الذهبي المفترس",   cost: 180,  grad: "radial-gradient(circle at 50% 50%, #452907 0%, #0d0904 85%)", border: "#f59e0b", icon: "🐅", sub: "مخالب الذهب الخالص" },
  { id: "t3",  name: "ترابيزة القصر القرمزي",         cost: 220,  grad: "radial-gradient(circle at 50% 50%, #540d19 0%, #120407 85%)", border: "#fbbf24", icon: "🏰", sub: "مخمل إمبراطوري" },
  { id: "t4",  name: "ترابيزة السلطان الزمردي",        cost: 260,  grad: "radial-gradient(circle at 50% 50%, #074735 0%, #04140f 85%)", border: "#f5c542", icon: "🕌", sub: "زمرد القصور الشرقية" },
  { id: "t5",  name: "ترابيزة الأسد الملكي",           cost: 300,  grad: "radial-gradient(circle at 50% 50%, #47300a 0%, #120c04 85%)", border: "#eab308", icon: "🦁", sub: "عرش الأسود الذهبي" },
  { id: "t6",  name: "ترابيزة الفهد البنفسجي",         cost: 340,  grad: "radial-gradient(circle at 50% 50%, #2e154a 0%, #09060f 85%)", border: "#c084fc", icon: "🐆", sub: "أمسيات الملوك" },
  { id: "t7",  name: "ترابيزة التاج الفرعوني",         cost: 380,  grad: "radial-gradient(circle at 50% 50%, #4a3408 0%, #120d03 85%)", border: "#fde047", icon: "🏺", sub: "ذهب الفراعنة الخالد" },
  { id: "t8",  name: "ترابيزة السفير الأزرق",         cost: 420,  grad: "radial-gradient(circle at 50% 50%, #0f3069 0%, #050d1f 85%)", border: "#38bdf8", icon: "💎", sub: "ياقوت أزرق نادر" },
  { id: "t9",  name: "ترابيزة الكربون الماسي",         cost: 460,  grad: "radial-gradient(circle at 50% 50%, #2f313b 0%, #0b0b0e 85%)", border: "#e2e8f0", icon: "💠", sub: "درع كربون فاخر" },
  { id: "t10", name: "ترابيزة النمر الأبيض الجليدي",   cost: 500,  grad: "radial-gradient(circle at 50% 50%, #153c4d 0%, #061117 85%)", border: "#67e8f9", icon: "❄️", sub: "كريستال الشمال" },
  { id: "t11", name: "ترابيزة قصر الأندلس",            cost: 550,  grad: "radial-gradient(circle at 50% 50%, #4f220e 0%, #140804 85%)", border: "#f59e0b", icon: "✨", sub: "أرابيسك أندلسي" },
  { id: "t12", name: "ترابيزة الصقر الذهبي",           cost: 600,  grad: "radial-gradient(circle at 50% 50%, #382e15 0%, #0d0b06 85%)", border: "#fbbf24", icon: "🦅", sub: "أجنحة الصقر الحر" },
  { id: "t13", name: "ترابيزة التنين الناري",          cost: 680,  grad: "radial-gradient(circle at 50% 50%, #591509 0%, #140503 85%)", border: "#f97316", icon: "🐉", sub: "لهب التنين الأسطوري" },
  { id: "t14", name: "ترابيزة البلاتينيوم الفاخر",     cost: 750,  grad: "radial-gradient(circle at 50% 50%, #373b45 0%, #101114 85%)", border: "#cbd5e1", icon: "🛡️", sub: "معدن البلاتينيوم" },
  { id: "t15", name: "ترابيزة عرش القيصر",             cost: 820,  grad: "radial-gradient(circle at 50% 50%, #471254 0%, #110514 85%)", border: "#f5c542", icon: "⚜️", sub: "تاج القيصر" },
  { id: "t16", name: "ترابيزة النمر البنغالي",         cost: 900,  grad: "radial-gradient(circle at 50% 50%, #522b07 0%, #140a02 85%)", border: "#fb923c", icon: "🔥", sub: "خطوط النار الذهبية" },
  { id: "t17", name: "ترابيزة الليل المخملي",          cost: 1000, grad: "radial-gradient(circle at 50% 50%, #20202b 0%, #050507 85%)", border: "#d97706", icon: "🌙", sub: "سكون القمر الملكي" },
  { id: "t18", name: "ترابيزة الياقوت الأحمر",         cost: 1150, grad: "radial-gradient(circle at 50% 50%, #5e0d25 0%, #170309 85%)", border: "#f43f5e", icon: "♦️", sub: "بريق الياقوت" },
  { id: "t19", name: "ترابيزة السبائك الذهبية",       cost: 1300, grad: "radial-gradient(circle at 50% 50%, #573e09 0%, #171003 85%)", border: "#fde047", icon: "🏆", sub: "ذهب خالص عيار 24" },
  { id: "t20", name: "ترابيزة أسطورة الملوك المطلقة",  cost: 1500, grad: "radial-gradient(circle at 50% 50%, #382b09 0%, #050505 85%)", border: "#fde047", icon: "👑", sub: "الإصدار الملكي الأعلى" }
];

const LUDO_ACCESSORIES = [
  { id: "acc_ivory", type: "tile",  name: "أحجار العاج والذهب",        cost: 150, bg: "#fffbeb", icon: "🁣" },
  { id: "acc_onyx",  type: "tile",  name: "أحجار الأونيكس الملكي",     cost: 220, bg: "#fde68a", icon: "⬛" },
  { id: "acc_dice1", type: "badge", name: "نرد لودو الذهبي 4D",        cost: 180, icon: "🎲" },
  { id: "acc_crown", type: "badge", name: "إطار أفاتار التاج الملكي",  cost: 240, icon: "👑" },
  { id: "acc_tiger", type: "badge", name: "شارة زئير النمر",           cost: 280, icon: "🐅" },
  { id: "acc_aura",  type: "badge", name: "هالة البرق الذهبي 4D",      cost: 320, icon: "⚡" },
  { id: "acc_chest", type: "badge", name: "صندوق كنوز لودو",           cost: 360, icon: "🧰" },
  { id: "acc_lvl",   type: "level", name: "ترقية المستوى (+1 Level)",  cost: 200, icon: "📈" }
];

/* خريطة مواقع النقط الحقيقية للدومينو على شبكة 3×3 (مؤشرات 0..8) */
const PIP_PATTERNS = {
  0: [],
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

function renderPipGridHTML(val, small = false) {
  const active = PIP_PATTERNS[val] || [];
  const colorCls = val === 6 ? "six-color" : val === 1 ? "one-color" : "";
  let cells = "";
  for (let i = 0; i < 9; i++) {
    cells += active.includes(i) ? `<span class="pip-dot ${colorCls}"></span>` : `<span></span>`;
  }
  return `<div class="pip-grid ${small ? "sm" : ""}">${cells}</div>`;
}

let currentUser = null;
let coins = 500;
let level = 1;
let myMatchPts = 0;
let oppMatchPts = 0;
const WIN_TARGET_PTS = 100;

let inMatch = false;
let matchMode = "idle";
let activeTourneyFee = 0;
let poolCoins = 0;
let chain = [];
let leftEnd = null;
let rightEnd = null;
let hand = [];
let oppHand = [];
let boneyard = [];
let playerTurn = true;
let unlocked = ["t1"];
let activeTableId = "t1";
let tileBg = "#fffbeb";
let currentShopTab = "tables";
let currentTourneyTier = "beginners";
let audioCtx = null;

function initSession() {
  try {
    const saved = JSON.parse(localStorage.getItem("dk_user") || "null");
    if (saved && saved.name) {
      currentUser = saved;
      document.getElementById("auth-gate").classList.add("hidden");
      document.getElementById("ui-player-tag").textContent = `${saved.name} • ${saved.country}`;
      document.getElementById("match-player-name").textContent = `👑 ${saved.name}`;
      const cSel = document.getElementById("country-select");
      if (cSel) {
        cSel.value = saved.country || "EG";
        applyCountryLocale();
      }
    }
  } catch (_) {}
}

function submitLogin() {
  const name = document.getElementById("login-name").value.trim();
  const email = document.getElementById("login-email").value.trim();
  const country = document.getElementById("login-country").value;
  const err = document.getElementById("login-err");

  if (name.length < 2) {
    err.textContent = "اكتب اسم اللاعب أولاً للدخول";
    return;
  }
  currentUser = { name, email, country };
  localStorage.setItem("dk_user", JSON.stringify(currentUser));
  document.getElementById("auth-gate").classList.add("hidden");
  document.getElementById("ui-player-tag").textContent = `${name} • ${country}`;
  document.getElementById("match-player-name").textContent = `👑 ${name}`;
  document.getElementById("country-select").value = country;
  applyCountryLocale();
  clack(260);
  pulse4D();
}

function logoutPlayer() {
  localStorage.removeItem("dk_user");
  currentUser = null;
  setMatchMode(false);
  document.getElementById("auth-gate").classList.remove("hidden");
}

function requireAuth() {
  if (!currentUser) {
    document.getElementById("auth-gate").classList.remove("hidden");
    return false;
  }
  return true;
}

function clack(pitch = 190) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(68, audioCtx.currentTime + 0.065);
    gain.gain.setValueAtTime(0.28, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.075);
  } catch (_) {}
}

function pulse4D() {
  document.body.classList.remove("pulse-4d");
  void document.body.offsetWidth;
  document.body.classList.add("pulse-4d");
}

function updateCoinsUI() {
  document.getElementById("ui-coins").textContent = coins;
  document.getElementById("ui-prize-pool").textContent = poolCoins;
}

function updateMatchScoreboard() {
  document.getElementById("ui-my-pts").textContent = myMatchPts;
  document.getElementById("ui-opp-pts").textContent = oppMatchPts;
}

function goSec(id, btn) {
  if (!requireAuth()) return;
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (id === "sec-rank" && typeof loadRank === "function") loadRank();
}

/* إظهار/إخفاء لوحة البطولات عند الضغط على أيقونة البطولات فقط */
function toggleTournamentsPanel(btn) {
  if (!requireAuth()) return;
  const panel = document.getElementById("tourney-lobby-card");
  const isHidden = panel.style.display === "none";
  panel.style.display = isHidden ? "block" : "none";
  if (btn) btn.classList.toggle("active-hub", isHidden);
  if (isHidden) renderTournamentsTier();
}

function selectTourneyTier(tier, btn) {
  currentTourneyTier = tier;
  document.querySelectorAll(".tier-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderTournamentsTier();
}

function renderTournamentsTier() {
  const list = TOURNAMENTS_BY_TIER[currentTourneyTier] || [];
  document.getElementById("tourney-list").innerHTML = list.map((t, idx) => {
    const totalPool = t.fee * 4;
    const firstPrize = Math.round(totalPool * 0.50);
    return `
      <div class="tourney-card">
        <div class="tourney-top">
          <span>${t.title}</span>
          <span dir="ltr">🪙 ${t.fee}</span>
        </div>
        <div class="tourney-meta">
          <span>جولة #<span dir="ltr">${t.round}</span></span>
          <span>الأول: <strong style="color:var(--gold);" dir="ltr">${firstPrize} 🪙</strong></span>
        </div>
        <button class="btn-gold" style="padding:7px;font-size:0.75rem;" onclick="enterTournament('${currentTourneyTier}', ${idx})">
          دخول البطولة الآن
        </button>
      </div>
    `;
  }).join("");
}

function openGuideModal() {
  document.getElementById("guide-modal").classList.add("open");
}

function closeGuideModal() {
  document.getElementById("guide-modal").classList.remove("open");
}

function openSettingsModal() {
  if (!requireAuth()) return;
  const tbl = TABLES_20.find(x => x.id === activeTableId) || TABLES_20[0];
  document.getElementById("settings-account-card").innerHTML =
    `<strong>👤 اللاعب:</strong> ${currentUser.name} (${currentUser.country})<br>` +
    `<strong>📧 البريد:</strong> ${currentUser.email || "غير مسجّل"}<br>` +
    `<strong>🪙 الرصيد:</strong> <span dir="ltr">${coins}</span> كوينز • <strong>🎯 المستوى:</strong> Level ${level}<br>` +
    `<strong>🪑 الترابيزة النشطة:</strong> ${tbl.icon} ${tbl.name}`;
  document.getElementById("settings-modal").classList.add("open");
}

function closeSettingsModal() {
  document.getElementById("settings-modal").classList.remove("open");
}

function toggleLang() {
  const isAr = document.documentElement.lang === "ar";
  document.documentElement.lang = isAr ? "en" : "ar";
  document.documentElement.dir = isAr ? "ltr" : "rtl";
  document.getElementById("ui-lang").textContent = isAr ? "عربي" : "EN";
}

function applyCountryLocale() {
  const sel = document.getElementById("country-select");
  const opt = sel.options[sel.selectedIndex];
  const langCode = opt.getAttribute("data-lang") || "ar";
  document.documentElement.lang = langCode;
  document.documentElement.dir = langCode === "ar" ? "rtl" : "ltr";
  document.getElementById("ui-lang").textContent = langCode === "ar" ? "EN" : "عربي";
  renderCoinPacks();
  renderShopItems();
}

function getLocaleRate() {
  const sel = document.getElementById("country-select");
  const opt = sel.options[sel.selectedIndex];
  return {
    curr: opt.getAttribute("data-curr") || "USD",
    rate: Number(opt.getAttribute("data-rate") || 1)
  };
}

function renderCoinPacks() {
  const { curr, rate } = getLocaleRate();
  document.getElementById("coin-packs").innerHTML = BASE_PACKS.map(p => {
    const localPrice = curr === "USD" ? `$${p.usd.toFixed(2)}` : `${(p.usd * rate).toFixed(2)} ${curr}`;
    return `
      <div class="box-item">
        <strong style="color:var(--gold);">🪙 <span dir="ltr">${p.coins}</span></strong>
        <span style="font-size:0.74rem;color:var(--muted);" dir="ltr">${localPrice}</span>
        <button class="btn-gold" style="padding:6px;font-size:0.74rem;" onclick="buyCoinsPack(${p.coins})">شحن</button>
      </div>
    `;
  }).join("");
}

function buyCoinsPack(amount) {
  if (!requireAuth()) return;
  coins += amount;
  updateCoinsUI();
  clack(260);
  pulse4D();
}

function filterShop(tab, btn) {
  currentShopTab = tab;
  document.querySelectorAll(".shop-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderShopItems();
}

function renderShopItems() {
  const { curr, rate } = getLocaleRate();
  const container = document.getElementById("shop-items-container");
  if (currentShopTab === "tables") {
    container.innerHTML = TABLES_20.map(t => {
      const owned = unlocked.includes(t.id);
      const isActive = activeTableId === t.id;
      const fiatEq = curr === "USD" ? `$${(t.cost / 100).toFixed(2)}` : `${((t.cost / 100) * rate).toFixed(1)} ${curr}`;
      return `
        <div class="table-showcase-card">
          <div class="table-visual-render" style="background:${t.grad};border:3px solid ${t.border};">
            <div class="inner-frame"></div>
            <div class="ornate-ring"></div>
            ${getRoyalTableSVG(t.border, t.icon)}
          </div>
          <div class="table-card-footer">
            <div>
              <strong style="font-size:0.86rem;color:var(--gold-bright);">${t.name}</strong><br>
              <small style="color:var(--muted);">${t.sub} • 🪙 <span dir="ltr">${t.cost}</span> (${fiatEq})</small>
            </div>
            <button class="btn-gold" style="padding:8px 13px;font-size:0.76rem;" onclick="buyTable('${t.id}')">
              ${isActive ? "مفعّلة ★" : owned ? "تفعيل ✓" : "شراء"}
            </button>
          </div>
        </div>
      `;
    }).join("");
  } else {
    container.innerHTML = LUDO_ACCESSORIES.map(a => {
      const owned = unlocked.includes(a.id) && a.type !== "level";
      return `
        <div class="shop-preview-card">
          <div class="preview-swatch" style="background:#1c1917;border:2px solid var(--gold);color:var(--gold);font-size:1.3rem;">
            ${a.icon}
          </div>
          <div style="flex:1;">
            <strong style="font-size:0.84rem;">${a.name}</strong><br>
            <small style="color:var(--gold);">🪙 <span dir="ltr">${a.cost}</span></small>
          </div>
          <button class="btn-gold" style="padding:7px 11px;font-size:0.75rem;" onclick="buyAccessory('${a.id}')">
            ${owned ? "مفعّل ✓" : "شراء"}
          </button>
        </div>
      `;
    }).join("");
  }
}

function applyTableTheme(t) {
  const board = document.getElementById("domino-board");
  const art = document.getElementById("table-art-layer");
  if (board && t) {
    board.style.background = `${t.grad}`;
    board.style.borderColor = t.border;
  }
  if (art && t) {
    art.innerHTML = getRoyalTableSVG(t.border, t.icon);
  }
}

function buyTable(id) {
  if (!requireAuth()) return;
  const t = TABLES_20.find(x => x.id === id);
  if (!t) return;
  if (!unlocked.includes(id)) {
    if (coins < t.cost) return;
    coins -= t.cost;
    unlocked.push(id);
  }
  activeTableId = id;
  applyTableTheme(t);
  updateCoinsUI();
  renderShopItems();
  clack(250);
  pulse4D();
}

function buyAccessory(id) {
  if (!requireAuth()) return;
  const a = LUDO_ACCESSORIES.find(x => x.id === id);
  if (!a || coins < a.cost) return;
  coins -= a.cost;
  if (a.type === "tile") {
    tileBg = a.bg;
    if (!unlocked.includes(id)) unlocked.push(id);
    renderHand();
    renderBoard();
  } else if (a.type === "level") {
    level += 1;
  } else if (!unlocked.includes(id)) {
    unlocked.push(id);
  }
  updateCoinsUI();
  renderShopItems();
  clack(250);
  pulse4D();
}

function buildFullDominoSet() {
  const deck = [];
  for (let i = 0; i <= 6; i++) {
    for (let j = i; j <= 6; j++) {
      deck.push([i, j]);
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const r = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[r]] = [deck[r], deck[i]];
  }
  return deck;
}

function sumTilesPips(arr) {
  return arr.reduce((acc, t) => acc + t[0] + t[1], 0);
}

function setMatchMode(active) {
  inMatch = active;
  document.body.classList.toggle("in-match", active);
  const fs = document.getElementById("fullscreen-match");
  if (fs) fs.classList.toggle("open", active);
}

function canTileFit(tile) {
  if (!tile) return false;
  return tile[0] === leftEnd || tile[1] === leftEnd || tile[0] === rightEnd || tile[1] === rightEnd;
}

function hasAnyPlayable(tilesArr) {
  return tilesArr.some(canTileFit);
}

function dealNewHandRound() {
  const deck = buildFullDominoSet();
  hand = deck.slice(0, 7);
  oppHand = deck.slice(7, 14);
  boneyard = deck.slice(14);

  const starter = hand.shift();
  chain = [starter];
  leftEnd = starter[0];
  rightEnd = starter[1];
  playerTurn = true;

  renderBoneyard();
  renderOppHand();
  renderBoard();
  renderHand();
  clack(230);
  autoDrawIfNeededForPlayer();
}

function setupTableRound() {
  myMatchPts = 0;
  oppMatchPts = 0;
  updateMatchScoreboard();
  const curTbl = TABLES_20.find(x => x.id === activeTableId) || TABLES_20[0];
  applyTableTheme(curTbl);
  setMatchMode(true);
  updateCoinsUI();
  dealNewHandRound();
}

function enterTournament(tier, idx) {
  if (!requireAuth()) return;
  const t = (TOURNAMENTS_BY_TIER[tier] || [])[idx];
  if (!t || coins < t.fee) return;

  coins -= t.fee;
  activeTourneyFee = t.fee;
  poolCoins = t.fee * 4;
  matchMode = "tourney";
  t.round += 1;
  renderTournamentsTier();

  document.getElementById("ui-mode-badge").textContent = `${t.title}`;
  setupTableRound();
}

function startFreeMatch() {
  if (!requireAuth()) return;
  activeTourneyFee = 0;
  poolCoins = 0;
  matchMode = "free";
  document.getElementById("ui-mode-badge").textContent = "حر";
  setupTableRound();
}

function evaluateRoundEndAndNext() {
  const myRem = sumTilesPips(hand);
  const oppRem = sumTilesPips(oppHand);
  if (hand.length === 0 || myRem < oppRem) {
    myMatchPts += Math.max(10, oppRem);
  } else if (oppHand.length === 0 || oppRem < myRem) {
    oppMatchPts += Math.max(10, myRem);
  }
  updateMatchScoreboard();

  if (myMatchPts >= WIN_TARGET_PTS) {
    if (typeof finishMatch === "function") finishMatch(true);
    return;
  }
  if (oppMatchPts >= WIN_TARGET_PTS) {
    if (typeof finishMatch === "function") finishMatch(false);
    return;
  }
  setTimeout(() => {
    if (inMatch) dealNewHandRound();
  }, 850);
}

function autoDrawIfNeededForPlayer() {
  if (!inMatch || !playerTurn) return;
  const badge = document.getElementById("turn-badge");
  badge.textContent = "دورك الآن";

  if (!hasAnyPlayable(hand)) {
    if (boneyard.length > 0) {
      badge.textContent = "سحب تلقائي...";
      setTimeout(() => {
        if (!inMatch) return;
        hand.push(boneyard.pop());
        clack(165);
        renderBoneyard();
        renderHand();
        autoDrawIfNeededForPlayer();
      }, 400);
    } else {
      if (!hasAnyPlayable(oppHand)) {
        evaluateRoundEndAndNext();
      } else {
        playerTurn = false;
        runOpponentTurn();
      }
    }
  }
}

function runOpponentTurn() {
  if (!inMatch) return;
  const badge = document.getElementById("turn-badge");
  badge.textContent = "دور الخصم...";

  setTimeout(() => {
    if (!inMatch) return;
    while (!hasAnyPlayable(oppHand) && boneyard.length > 0) {
      oppHand.push(boneyard.pop());
      clack(155);
      renderBoneyard();
      renderOppHand();
    }

    const idx = oppHand.findIndex(canTileFit);
    if (idx !== -1) {
      const tile = oppHand.splice(idx, 1)[0];
      if (tile[0] === leftEnd || tile[1] === leftEnd) {
        const placed = tile[1] === leftEnd ? [tile[0], tile[1]] : [tile[1], tile[0]];
        chain.unshift(placed);
        leftEnd = placed[0];
      } else {
        const placed = tile[0] === rightEnd ? [tile[0], tile[1]] : [tile[1], tile[0]];
        chain.push(placed);
        rightEnd = placed[1];
      }
      clack(185);
      renderOppHand();
      renderBoard();
    }

    if (oppHand.length === 0 || (!hasAnyPlayable(hand) && !hasAnyPlayable(oppHand) && boneyard.length === 0)) {
      evaluateRoundEndAndNext();
      return;
    }

    playerTurn = true;
    renderHand();
    autoDrawIfNeededForPlayer();
  }, 650);
}

function playHandTile(idx) {
  if (!requireAuth() || !inMatch || !playerTurn) return;
  const tile = hand[idx];
  if (!tile || !canTileFit(tile)) return;

  if (tile[0] === leftEnd || tile[1] === leftEnd) {
    const placed = tile[1] === leftEnd ? [tile[0], tile[1]] : [tile[1], tile[0]];
    chain.unshift(placed);
    leftEnd = placed[0];
  } else {
    const placed = tile[0] === rightEnd ? [tile[0], tile[1]] : [tile[1], tile[0]];
    chain.push(placed);
    rightEnd = placed[1];
  }

  hand.splice(idx, 1);
  clack(205);
  renderBoard();
  renderHand();

  if (hand.length === 0) {
    evaluateRoundEndAndNext();
    return;
  }

  playerTurn = false;
  runOpponentTurn();
}

function forfeitAndExit() {
  if (typeof finishMatch === "function") {
    finishMatch(false);
  } else {
    setMatchMode(false);
  }
}

function toggleMatchGiftBag() {
  const drawer = document.getElementById("match-gift-drawer");
  if (drawer) drawer.classList.toggle("open");
}

function renderBoneyard() {
  const countEl = document.getElementById("boneyard-count");
  const visEl = document.getElementById("boneyard-visual");
  if (countEl) countEl.textContent = boneyard.length;
  if (visEl) {
    visEl.innerHTML = Array.from({ length: boneyard.length }, () => `<div class="boneyard-chip"></div>`).join("");
  }
}

function renderOppHand() {
  const countEl = document.getElementById("opp-count");
  const box = document.getElementById("opp-hand-box");
  if (countEl) countEl.textContent = oppHand.length;
  if (box) {
    box.innerHTML = oppHand.map((_, i) => `<div class="opp-tile-back" style="animation-delay:${i * 0.04}s">👑</div>`).join("");
  }
}

function renderBoard() {
  document.getElementById("end-left").textContent = leftEnd ?? "-";
  document.getElementById("end-right").textContent = rightEnd ?? "-";
  const box = document.getElementById("chain-box");
  if (!box) return;
  box.innerHTML = chain.map(t => `
    <div class="d-tile" style="background:${tileBg};">
      ${renderPipGridHTML(t[0], false)}
      <span class="sep"></span>
      ${renderPipGridHTML(t[1], false)}
    </div>
  `).join("");
  box.scrollLeft = box.scrollWidth;
}

function renderHand() {
  const box = document.getElementById("hand-box");
  if (!box) return;
  box.innerHTML = hand.map((t, i) => {
    const ok = playerTurn && canTileFit(t);
    return `
      <div class="hand-tile-lg ${ok ? "playable" : ""}" style="background:${tileBg};animation-delay:${i * 0.04}s" onclick="playHandTile(${i})">
        ${renderPipGridHTML(t[0], true)}
        <span class="h-divider"></span>
        ${renderPipGridHTML(t[1], true)}
      </div>
    `;
  }).join("");
}

initSession();
updateCoinsUI();
renderTournamentsTier();
renderCoinPacks();
renderShopItems();
