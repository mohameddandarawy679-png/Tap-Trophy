const TOURNAMENTS_10 = [
  { fee: 50,   title: "بطولة البرونز",      round: 104 },
  { fee: 100,  title: "بطولة الفرسان",     round: 88  },
  { fee: 250,  title: "بطولة النخبة",      round: 62  },
  { fee: 500,  title: "بطولة التحدي",      round: 49  },
  { fee: 750,  title: "بطولة القمة",       round: 37  },
  { fee: 1000, title: "بطولة الملوك",      round: 29  },
  { fee: 1500, title: "بطولة السلاطين",    round: 21  },
  { fee: 2000, title: "بطولة الأباطرة",    round: 16  },
  { fee: 4000, title: "بطولة الأساطير",    round: 11  },
  { fee: 5000, title: "الكأس الذهبي الأعظم", round: 7 }
];

const BASE_PACKS = [
  { coins: 100,  usd: 0.99 },
  { coins: 350,  usd: 2.99 },
  { coins: 1000, usd: 6.99 }
];

/* 20 ترابيزة ملكية وأسود ونمور وملوك */
const TABLES_20 = [
  { id: "t1",  name: "ترابيزة الملك الأسود والذهبي",   cost: 120,  bg: "#0b0b0d", border: "#f5c542", icon: "👑" },
  { id: "t2",  name: "ترابيزة النمر الذهبي المفترس",   cost: 180,  bg: "#1a1205", border: "#f59e0b", icon: "🐅" },
  { id: "t3",  name: "ترابيزة الإمبراطور القرمزي",      cost: 220,  bg: "#2b090e", border: "#fbbf24", icon: "🏰" },
  { id: "t4",  name: "ترابيزة السلطان الزمردي",        cost: 260,  bg: "#07261d", border: "#f5c542", icon: "🕌" },
  { id: "t5",  name: "ترابيزة الأسد الملكي",           cost: 300,  bg: "#1f1608", border: "#eab308", icon: "🦁" },
  { id: "t6",  name: "ترابيزة الفهد الأسود",           cost: 340,  bg: "#111115", border: "#a855f7", icon: "🐆" },
  { id: "t7",  name: "ترابيزة التاج الفرعوني",         cost: 380,  bg: "#1c1506", border: "#fde047", icon: "🏺" },
  { id: "t8",  name: "ترابيزة السفير الأزرق الملكي",   cost: 420,  bg: "#0a1938", border: "#38bdf8", icon: "💎" },
  { id: "t9",  name: "ترابيزة الكربون الماسي",         cost: 460,  bg: "#141417", border: "#e2e8f0", icon: "💠" },
  { id: "t10", name: "ترابيزة النمر الأبيض الجليدي",   cost: 500,  bg: "#0f1e26", border: "#67e8f9", icon: "❄️" },
  { id: "t11", name: "ترابيزة قصر الأندلس",            cost: 550,  bg: "#261209", border: "#f59e0b", icon: "✨" },
  { id: "t12", name: "ترابيزة الصقر الذهبي",           cost: 600,  bg: "#17140d", border: "#fbbf24", icon: "🦅" },
  { id: "t13", name: "ترابيزة التنين الناري",          cost: 680,  bg: "#290c08", border: "#f97316", icon: "🐉" },
  { id: "t14", name: "ترابيزة البلاتينيوم الفاخر",     cost: 750,  bg: "#1c1d21", border: "#cbd5e1", icon: "🛡️" },
  { id: "t15", name: "ترابيزة عرش القيصر",             cost: 820,  bg: "#210b26", border: "#f5c542", icon: "⚜️" },
  { id: "t16", name: "ترابيزة النمر البنغالي",         cost: 900,  bg: "#241504", border: "#fb923c", icon: "🔥" },
  { id: "t17", name: "ترابيزة الليل المخملي",          cost: 1000, bg: "#08080a", border: "#d97706", icon: "🌙" },
  { id: "t18", name: "ترابيزة الياقوت الأحمر",         cost: 1150, bg: "#300814", border: "#f43f5e", icon: "♦️" },
  { id: "t19", name: "ترابيزة الذهب الخالص 24K",      cost: 1300, bg: "#291e05", border: "#fde047", icon: "🏆" },
  { id: "t20", name: "ترابيزة أسطورة الملوك المطلقة",  cost: 1500, bg: "#050505", border: "#fde047", icon: "👑" }
];

/* إكسسوارات بأسلوب لودو في نفس المتجر */
const LUDO_ACCESSORIES = [
  { id: "acc_ivory",   type: "tile",  name: "أحجار العاج والذهب",        cost: 150, bg: "#fffbeb", icon: "🁣" },
  { id: "acc_onyx",    type: "tile",  name: "أحجار الأونيكس الملكي",     cost: 220, bg: "#fde68a", icon: "⬛" },
  { id: "acc_dice1",   type: "badge", name: "نرد لودو الذهبي 4D",        cost: 180, icon: "🎲" },
  { id: "acc_crown",   type: "badge", name: "إطار أفاتار التاج الملكي",  cost: 240, icon: "👑" },
  { id: "acc_tiger",   type: "badge", name: "شارة زئير النمر",           cost: 280, icon: "🐅" },
  { id: "acc_aura",    type: "badge", name: "هالة البرق الذهبي 4D",      cost: 320, icon: "⚡" },
  { id: "acc_chest",   type: "badge", name: "صندوق كنوز لودو",           cost: 360, icon: "🧰" },
  { id: "acc_lvl",     type: "level", name: "ترقية المستوى (+1 Level)",  cost: 200, icon: "📈" }
];

let currentUser = null;
let coins = 500;
let level = 1;
let score = 0;
let inMatch = false;
let matchMode = "idle"; // 'tourney' | 'free' | 'idle'
let activeTourneyFee = 0;
let poolCoins = 0;
let chain = [];
let leftEnd = null;
let rightEnd = null;
let hand = [];
let unlocked = ["t1"];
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
  document.getElementById("country-select").value = country;
  applyCountryLocale();
  clack(260);
  pulse4D();
}

function logoutPlayer() {
  localStorage.removeItem("dk_user");
  currentUser = null;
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

function setMsg(t, err = false) {
  const el = document.getElementById("ui-msg");
  el.textContent = t;
  el.className = err ? "msg err" : "msg";
}

function updateCoinsUI() {
  document.getElementById("ui-coins").textContent = coins;
  document.getElementById("ui-level-lbl").textContent = `Level ${level}`;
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
  updatePoolCalc();
}

function closeGuideModal() {
  document.getElementById("guide-modal").classList.remove("open");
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
        <button class="btn-gold" style="padding:6px;font-size:0.74rem;" onclick="buyCoinsPack(${p.coins}, '${localPrice}')">شحن</button>
      </div>
    `;
  }).join("");
}

function buyCoinsPack(amount, priceLabel) {
  if (!requireAuth()) return;
  coins += amount;
  updateCoinsUI();
  clack(260);
  pulse4D();
  setMsg(`تم شحن ${amount} كوينز (${priceLabel})`);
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
      const fiatEq = curr === "USD" ? `$${(t.cost / 100).toFixed(2)}` : `${((t.cost / 100) * rate).toFixed(1)} ${curr}`;
      return `
        <div class="shop-preview-card">
          <div class="preview-swatch" style="background:${t.bg};border:3px solid ${t.border};color:${t.border};">
            ${t.icon}
          </div>
          <div style="flex:1;">
            <strong style="font-size:0.84rem;">${t.name}</strong><br>
            <small style="color:var(--gold);">🪙 <span dir="ltr">${t.cost}</span> <span style="color:var(--muted);">(${fiatEq})</span></small>
          </div>
          <button class="btn-gold" style="padding:7px 11px;font-size:0.75rem;" onclick="buyTable('${t.id}')">
            ${owned ? "تفعيل ✓" : "شراء"}
          </button>
        </div>
      `;
    }).join("");
  } else {
    container.innerHTML = LUDO_ACCESSORIES.map(a => {
      const owned = unlocked.includes(a.id) && a.type !== "level";
      return `
        <div class="shop-preview-card">
          <div class="preview-swatch" style="background:#1c1917;border:2px solid var(--gold);color:var(--gold);font-size:1.25rem;">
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

function buyTable(id) {
  if (!requireAuth()) return;
  const t = TABLES_20.find(x => x.id === id);
  if (!t) return;
  if (!unlocked.includes(id)) {
    if (coins < t.cost) return setMsg("كوينزك غير كافية لشراء الترابيزة", true);
    coins -= t.cost;
    unlocked.push(id);
  }
  const board = document.getElementById("domino-board");
  board.style.background = `radial-gradient(circle at center, rgba(245,197,66,0.12), transparent 72%), ${t.bg}`;
  board.style.borderColor = t.border;
  updateCoinsUI();
  renderShopItems();
  clack(250);
  pulse4D();
  setMsg(`تم تفعيل ${t.name}`);
}

function buyAccessory(id) {
  if (!requireAuth()) return;
  const a = LUDO_ACCESSORIES.find(x => x.id === id);
  if (!a) return;
  if (coins < a.cost) return setMsg("كوينزك غير كافية", true);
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
  setMsg(`تم اقتناء ${a.name}`);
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

function updatePoolCalc() {
  const total = Math.max(0, Number(document.getElementById("pool-calc").value || 0));
  const p1 = Math.round(total * 0.50);
  const p2 = Math.round(total * 0.20);
  const p3 = Math.round(total * 0.10);
  const admin = total - (p1 + p2 + p3);
  document.getElementById("split-summary").innerHTML =
    `🥇 الأول (50%): <strong><span dir="ltr">${p1}</span> 🪙</strong> • 🥈 الثاني (20%): <strong><span dir="ltr">${p2}</span> 🪙</strong><br>` +
    `🥉 الثالث (10%): <strong><span dir="ltr">${p3}</span> 🪙</strong> • ⚙️ الإدارة (20%): <strong><span dir="ltr">${admin}</span> 🪙</strong>`;
}

function makeRandomTile() {
  return [Math.floor(Math.random() * 7), Math.floor(Math.random() * 7)];
}

function setMatchMode(active) {
  inMatch = active;
  document.body.classList.toggle("in-match", active);
}

function setupTableRound() {
  score = 0;
  chain = [];
  const first = makeRandomTile();
  chain.push(first);
  leftEnd = first[0];
  rightEnd = first[1];
  hand = Array.from({ length: 7 }, makeRandomTile);
  document.getElementById("ui-score").textContent = "0";
  setMatchMode(true);
  updateCoinsUI();
  renderBoard();
  renderHand();
  clack(220);
  pulse4D();
}

function enterTournament(idx) {
  if (!requireAuth()) return;
  const t = TOURNAMENTS_10[idx];
  if (!t) return;
  if (coins < t.fee) return setMsg(`تحتاج ${t.fee} كوينز لدخول ${t.title}`, true);

  coins -= t.fee;
  activeTourneyFee = t.fee;
  poolCoins = t.fee * 4;
  matchMode = "tourney";
  t.round += 1; // البطولة مستمرة ولا تتوقف
  renderTournaments10();

  document.getElementById("ui-mode-badge").textContent = `${t.title} (${t.fee})`;
  setupTableRound();
  setMsg(`بدأت ${t.title}! الجائزة الأولى 50% = ${Math.round(poolCoins * 0.50)} كوينز`);
}

function startFreeMatch() {
  if (!requireAuth()) return;
  activeTourneyFee = 0;
  poolCoins = 0;
  matchMode = "free";
  document.getElementById("ui-mode-badge").textContent = "لعب حر";
  setupTableRound();
  setMsg("بدأت جولة اللعب الحر! استمتع باللعب.");
}

function playHandTile(idx) {
  if (!requireAuth()) return;
  if (!inMatch) {
    setMsg("اختر بطولة من القائمة أو ابدأ لعباً حراً أولاً", true);
    return;
  }
  const tile = hand[idx];
  if (!tile) return;

  if (tile[0] === leftEnd || tile[1] === leftEnd) {
    const placed = tile[1] === leftEnd ? [tile[0], tile[1]] : [tile[1], tile[0]];
    chain.unshift(placed);
    leftEnd = placed[0];
  } else if (tile[0] === rightEnd || tile[1] === rightEnd) {
    const placed = tile[0] === rightEnd ? [tile[0], tile[1]] : [tile[1], tile[0]];
    chain.push(placed);
    rightEnd = placed[1];
  } else {
    setMsg("هذا الحجر لا يطابق أطراف الطاولة؛ اسحب حجراً.", true);
    return;
  }

  hand.splice(idx, 1);
  score += 25 * level;
  document.getElementById("ui-score").textContent = score;
  clack(180 + level * 15);
  renderBoard();
  renderHand();

  if (hand.length === 0 && typeof finishMatch === "function") {
    finishMatch();
  }
}

function drawStone() {
  if (!requireAuth()) return;
  if (!inMatch) return setMsg("ابدأ الجولة أولاً", true);
  hand.push(makeRandomTile());
  clack(160);
  renderHand();
}

function renderBoard() {
  document.getElementById("end-left").textContent = leftEnd ?? "-";
  document.getElementById("end-right").textContent = rightEnd ?? "-";
  const box = document.getElementById("chain-box");
  if (!chain.length) return;
  box.innerHTML = chain.map(t => `
    <div class="d-tile h" style="background:${tileBg};">
      <span>${t[0]}</span><span class="sep"></span><span>${t[1]}</span>
    </div>
  `).join("");
  box.scrollLeft = box.scrollWidth;
}

function renderHand() {
  const box = document.getElementById("hand-box");
  box.innerHTML = hand.map((t, i) => `
    <div class="hand-tile" style="background:${tileBg};" onclick="playHandTile(${i})">
      ${t[0]}|${t[1]}
    </div>
  `).join("");
}

initSession();
updateCoinsUI();
renderTournaments10();
renderCoinPacks();
renderShopItems();
