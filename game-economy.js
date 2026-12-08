const TOURNAMENTS_10 = [
  { fee: 50,   title: "بطولة البرونز",       round: 104 },
  { fee: 100,  title: "بطولة الفرسان",      round: 88  },
  { fee: 250,  title: "بطولة النخبة",       round: 62  },
  { fee: 500,  title: "بطولة التحدي",       round: 49  },
  { fee: 750,  title: "بطولة القمة",        round: 37  },
  { fee: 1000, title: "بطولة الملوك",       round: 29  },
  { fee: 1500, title: "بطولة السلاطين",     round: 21  },
  { fee: 2000, title: "بطولة الأباطرة",     round: 16  },
  { fee: 4000, title: "بطولة الأساطير",     round: 11  },
  { fee: 5000, title: "الكأس الذهبي الأعظم", round: 7  }
];

const BASE_PACKS = [
  { coins: 100,  usd: 0.99 },
  { coins: 350,  usd: 2.99 },
  { coins: 1000, usd: 6.99 }
];

/* 20 ترابيزة ملكية بتدرجات فخمة وشعارات كبيرة */
const TABLES_20 = [
  { id: "t1",  name: "ترابيزة الملك الأسود والذهبي",   cost: 120,  grad: "linear-gradient(145deg,#1f1808,#09090b)", border: "#f5c542", icon: "👑", sub: "نقش ملكي 24K" },
  { id: "t2",  name: "ترابيزة النمر الذهبي المفترس",   cost: 180,  grad: "linear-gradient(145deg,#382206,#0f0b05)", border: "#f59e0b", icon: "🐅", sub: "مخالب الذهب" },
  { id: "t3",  name: "ترابيزة الإمبراطور القرمزي",      cost: 220,  grad: "linear-gradient(145deg,#450a14,#120407)", border: "#fbbf24", icon: "🏰", sub: "مخمل قرمزي" },
  { id: "t4",  name: "ترابيزة السلطان الزمردي",        cost: 260,  grad: "linear-gradient(145deg,#063b2c,#04140f)", border: "#f5c542", icon: "🕌", sub: "زمرد شرقي" },
  { id: "t5",  name: "ترابيزة الأسد الملكي",           cost: 300,  grad: "linear-gradient(145deg,#3b2809,#120c04)", border: "#eab308", icon: "🦁", sub: "عرش الأسود" },
  { id: "t6",  name: "ترابيزة الفهد الأسود",           cost: 340,  grad: "linear-gradient(145deg,#231138,#09060f)", border: "#a855f7", icon: "🐆", sub: "ليلي ملكي" },
  { id: "t7",  name: "ترابيزة التاج الفرعوني",         cost: 380,  grad: "linear-gradient(145deg,#3d2b07,#120d03)", border: "#fde047", icon: "🏺", sub: "ذهب الفراعنة" },
  { id: "t8",  name: "ترابيزة السفير الأزرق الملكي",   cost: 420,  grad: "linear-gradient(145deg,#0c2654,#050d1f)", border: "#38bdf8", icon: "💎", sub: "ياقوت أزرق" },
  { id: "t9",  name: "ترابيزة الكربون الماسي",         cost: 460,  grad: "linear-gradient(145deg,#26272e,#0b0b0e)", border: "#e2e8f0", icon: "💠", sub: "ألياف كربون" },
  { id: "t10", name: "ترابيزة النمر الأبيض الجليدي",   cost: 500,  grad: "linear-gradient(145deg,#12303d,#061117)", border: "#67e8f9", icon: "❄️", sub: "كريستال جليدي" },
  { id: "t11", name: "ترابيزة قصر الأندلس",            cost: 550,  grad: "linear-gradient(145deg,#421d0c,#140804)", border: "#f59e0b", icon: "✨", sub: "زخرفة أندلسية" },
  { id: "t12", name: "ترابيزة الصقر الذهبي",           cost: 600,  grad: "linear-gradient(145deg,#2e2612,#0d0b06)", border: "#fbbf24", icon: "🦅", sub: "أجنحة الذهب" },
  { id: "t13", name: "ترابيزة التنين الناري",          cost: 680,  grad: "linear-gradient(145deg,#4a1208,#140503)", border: "#f97316", icon: "🐉", sub: "لهب التنين" },
  { id: "t14", name: "ترابيزة البلاتينيوم الفاخر",     cost: 750,  grad: "linear-gradient(145deg,#2e3138,#101114)", border: "#cbd5e1", icon: "🛡️", sub: "درع بلاتيني" },
  { id: "t15", name: "ترابيزة عرش القيصر",             cost: 820,  grad: "linear-gradient(145deg,#380f42,#110514)", border: "#f5c542", icon: "⚜️", sub: "أرجوان ملكي" },
  { id: "t16", name: "ترابيزة النمر البنغالي",         cost: 900,  grad: "linear-gradient(145deg,#422306,#140a02)", border: "#fb923c", icon: "🔥", sub: "خطوط النار" },
  { id: "t17", name: "ترابيزة الليل المخملي",          cost: 1000, grad: "linear-gradient(145deg,#181820,#050507)", border: "#d97706", icon: "🌙", sub: "سكون الملوك" },
  { id: "t18", name: "ترابيزة الياقوت الأحمر",         cost: 1150, grad: "linear-gradient(145deg,#4f0b1f,#170309)", border: "#f43f5e", icon: "♦️", sub: "بريق الياقوت" },
  { id: "t19", name: "ترابيزة الذهب الخالص 24K",      cost: 1300, grad: "linear-gradient(145deg,#4a3508,#171003)", border: "#fde047", icon: "🏆", sub: "سبائك ذهبية" },
  { id: "t20", name: "ترابيزة أسطورة الملوك المطلقة",  cost: 1500, grad: "linear-gradient(145deg,#2b2107,#050505)", border: "#fde047", icon: "👑", sub: "الإصدار الأسطوري" }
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

let currentUser = null;
let coins = 500;
let level = 1;
let score = 0;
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

function goSec(id, btn) {
  if (!requireAuth()) return;
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (id === "sec-rank" && typeof loadRank === "function") loadRank();
}

function switchPlayMode(mode, btn) {
  if (!requireAuth()) return;
  document.querySelectorAll(".hub-tile").forEach(b => b.classList.remove("active-hub"));
  if (btn) btn.classList.add("active-hub");
  document.getElementById("tourney-lobby-card").style.display = mode === "tourney" ? "block" : "none";
  document.getElementById("free-lobby-card").style.display = mode === "free" ? "block" : "none";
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
            <div class="emblem-big">${t.icon}</div>
            <div class="mini-tiles-demo">
              <span class="demo-stone">6|6</span>
              <span class="demo-stone">6|4</span>
              <span class="demo-stone">4|4</span>
            </div>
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
  const wm = document.getElementById("table-watermark");
  if (board && t) {
    board.style.background = `${t.grad}`;
    board.style.borderColor = t.border;
  }
  if (wm && t) wm.textContent = t.icon;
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

function renderTournaments10() {
  document.getElementById("tourney-list").innerHTML = TOURNAMENTS_10.map((t, idx) => {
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
        <button class="btn-gold" style="padding:7px;font-size:0.75rem;" onclick="enterTournament(${idx})">
          دخول البطولة الآن
        </button>
      </div>
    `;
  }).join("");
}

/* بناء مجموعة أحجار الدومينو الـ 28 وتوزيعها بصرياً */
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

/* توزيع الأوراق أول الجولة وعند انتهاء الورق */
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
  score = 0;
  document.getElementById("ui-score").textContent = "0";
  const curTbl = TABLES_20.find(x => x.id === activeTableId) || TABLES_20[0];
  applyTableTheme(curTbl);
  setMatchMode(true);
  updateCoinsUI();
  dealNewHandRound();
}

function enterTournament(idx) {
  if (!requireAuth()) return;
  const t = TOURNAMENTS_10[idx];
  if (!t || coins < t.fee) return;

  coins -= t.fee;
  activeTourneyFee = t.fee;
  poolCoins = t.fee * 4;
  matchMode = "tourney";
  t.round += 1;
  renderTournaments10();

  document.getElementById("ui-mode-badge").textContent = `${t.title} (${t.fee})`;
  setupTableRound();
}

function startFreeMatch() {
  if (!requireAuth()) return;
  activeTourneyFee = 0;
  poolCoins = 0;
  matchMode = "free";
  document.getElementById("ui-mode-badge").textContent = "لعب حر";
  setupTableRound();
}

/* السحب التلقائي للاعب من كومة البنك */
function autoDrawIfNeededForPlayer() {
  if (!inMatch || !playerTurn) return;
  const badge = document.getElementById("turn-badge");
  badge.textContent = "دورك الآن";

  if (!hasAnyPlayable(hand)) {
    if (boneyard.length > 0) {
      badge.textContent = "سحب تلقائي...";
      setTimeout(() => {
        if (!inMatch) return;
        const drawn = boneyard.pop();
        hand.push(drawn);
        clack(165);
        renderBoneyard();
        renderHand();
        autoDrawIfNeededForPlayer();
      }, 420);
    } else {
      // تمرير الدور للخصم عند فراغ البنك
      playerTurn = false;
      runOpponentTurn();
    }
  }
}

/* دور الخصم الذكي مع السحب التلقائي */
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
      setTimeout(() => {
        if (inMatch) dealNewHandRound();
      }, 750);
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
  score += 30 * level;
  document.getElementById("ui-score").textContent = score;
  clack(205);
  renderBoard();
  renderHand();

  // إذا خلص ورق اللاعب: فوز بالجولة وإعادة توزيع تلقائية أو إنهاء البطولة
  if (hand.length === 0) {
    score += 100 * level;
    document.getElementById("ui-score").textContent = score;
    if (matchMode === "tourney" && typeof finishMatch === "function") {
      setTimeout(() => finishMatch(true), 600);
    } else {
      setTimeout(() => {
        if (inMatch) dealNewHandRound();
      }, 750);
    }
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
    <div class="d-tile h" style="background:${tileBg};">
      <span>${t[0]}</span><span class="sep"></span><span>${t[1]}</span>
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
        <span>${t[0]}</span>
        <span class="h-divider"></span>
        <span>${t[1]}</span>
      </div>
    `;
  }).join("");
}

initSession();
updateCoinsUI();
renderTournaments10();
renderCoinPacks();
renderShopItems();
