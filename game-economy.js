const BASE_PACKS = [
  { coins: 100,  usd: 0.99 },
  { coins: 350,  usd: 2.99 },
  { coins: 1000, usd: 6.99 }
];

const UNLOCKABLES = [
  { id: "tbl_gold",   type: "table", name: "ترابيزة الملك الذهبية",     cost: 120, color: "#1e3a2f", border: "#eab308" },
  { id: "tbl_royal",  type: "table", name: "ترابيزة السفير الزرقاء",    cost: 220, color: "#172554", border: "#38bdf8" },
  { id: "tile_ivory", type: "tile",  name: "أحجار العاج الملكي",        cost: 150, bg: "#fffbeb" },
  { id: "lvl_up",     type: "level", name: "ترقية المستوى (+1 Level)", cost: 180 }
];

let coins = 250;
let level = 1;
let score = 0;
let inMatch = false;
let isTournament = false;
let poolCoins = 0;
let chain = [];
let leftEnd = null;
let rightEnd = null;
let hand = [];
let unlocked = [];
let tileBg = "#fffbeb";
let audioCtx = null;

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
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (id === "sec-rank" && typeof loadRank === "function") loadRank();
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
}

function renderCoinPacks() {
  const sel = document.getElementById("country-select");
  const opt = sel.options[sel.selectedIndex];
  const curr = opt.getAttribute("data-curr") || "USD";
  const rate = Number(opt.getAttribute("data-rate") || 1);

  document.getElementById("coin-packs").innerHTML = BASE_PACKS.map(p => {
    const localPrice = curr === "USD" ? `$${p.usd.toFixed(2)}` : `${(p.usd * rate).toFixed(2)} ${curr}`;
    return `
      <div class="box-item">
        <strong style="color:var(--gold);">🪙 ${p.coins}</strong>
        <span style="font-size:0.75rem;color:var(--muted);">${localPrice}</span>
        <button class="btn-gold" style="padding:6px;font-size:0.74rem;" onclick="buyCoinsPack(${p.coins}, '${localPrice}')">شراء</button>
      </div>
    `;
  }).join("");
}

function buyCoinsPack(amount, priceLabel) {
  coins += amount;
  updateCoinsUI();
  clack(260);
  setMsg(`تم شحن ${amount} كوينز (${priceLabel})`);
}

function renderUnlockables() {
  document.getElementById("unlock-list").innerHTML = UNLOCKABLES.map(u => {
    const owned = unlocked.includes(u.id) && u.type !== "level";
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.25);border:1px solid var(--line);border-radius:12px;padding:9px 11px;margin-bottom:7px;">
        <div>
          <strong>${u.name}</strong><br>
          <small style="color:var(--gold);">🪙 ${u.cost}</small>
        </div>
        <button class="btn-mini" onclick="buyUnlockable('${u.id}')">
          ${owned ? "مفعّل ✓" : "شراء"}
        </button>
      </div>
    `;
  }).join("");
}

function buyUnlockable(id) {
  const u = UNLOCKABLES.find(x => x.id === id);
  if (!u) return;
  if (coins < u.cost) return setMsg("كوينزك غير كافية", true);
  coins -= u.cost;
  if (u.type === "table") {
    const board = document.getElementById("domino-board");
    board.style.background = u.color;
    board.style.borderColor = u.border;
    if (!unlocked.includes(id)) unlocked.push(id);
  } else if (u.type === "tile") {
    tileBg = u.bg;
    if (!unlocked.includes(id)) unlocked.push(id);
    renderHand();
  } else if (u.type === "level") {
    level += 1;
  }
  updateCoinsUI();
  renderUnlockables();
  clack(250);
  setMsg(`تم تفعيل ${u.name}`);
}

function updatePoolCalc() {
  const total = Math.max(0, Number(document.getElementById("pool-calc").value || 0));
  const p1 = Math.round(total * 0.50);
  const p2 = Math.round(total * 0.20);
  const p3 = Math.round(total * 0.10);
  const admin = total - (p1 + p2 + p3);
  document.getElementById("split-summary").innerHTML =
    `🥇 الأول (50%): <strong>${p1} 🪙</strong> • 🥈 الثاني (20%): <strong>${p2} 🪙</strong><br>` +
    `🥉 الثالث (10%): <strong>${p3} 🪙</strong> • ⚙️ الإدارة (20%): <strong>${admin} 🪙</strong>`;
}

function makeRandomTile() {
  return [Math.floor(Math.random() * 7), Math.floor(Math.random() * 7)];
}

function setMatchMode(active) {
  inMatch = active;
  document.body.classList.toggle("in-match", active);
}

function startTournamentMatch() {
  const entry = 50;
  if (coins < entry) return setMsg("تحتاج 50 كوينز لدخول البطولة", true);
  coins -= entry;
  poolCoins = entry * 4;
  score = 0;
  isTournament = true;
  chain = [];
  const first = makeRandomTile();
  chain.push(first);
  leftEnd = first[0];
  rightEnd = first[1];
  hand = Array.from({ length: 7 }, makeRandomTile);

  setMatchMode(true);
  updateCoinsUI();
  renderBoard();
  renderHand();
  clack(220);
  setMsg("بدأت البطولة! العب حجر يطابق أحد الطرفين.");
}

function playHandTile(idx) {
  if (!inMatch) {
    startTournamentMatch();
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
    setMsg("هذا الحجر لا يطابق أطراف الطاولة الآن؛ اسحب حجراً.", true);
    return;
  }

  hand.splice(idx, 1);
  score += 20 * level;
  document.getElementById("ui-score").textContent = score;
  clack(180 + level * 15);
  renderBoard();
  renderHand();

  if (hand.length === 0 && typeof finishMatch === "function") {
    finishMatch();
  }
}

function drawStone() {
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

updateCoinsUI();
updatePoolCalc();
renderCoinPacks();
renderUnlockables();
