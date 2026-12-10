/* =========================================================
   DOMINO KINGS — GAME & ECONOMY ENGINE
   إدارة اللعب، المتجر، البطولات، الهدايا، والواجهة بناءً على AppState
   ========================================================= */

const AppState = {
  user: null,
  coins: 0,
  level: 1,
  activeTableId: "t1",
  tileBg: "#fffbeb",
  unlockedItems: [],
  tournamentsByTier: { beginners: [], pros: [], kings: [] },
  tablesCatalog: [],
  accessoriesCatalog: [],
  giftsCatalog: [],
  activeRoom: null,
  roomMessages: [],
  leaderboard: []
};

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

const WIN_TARGET_PTS = 100;
let myMatchPts = 0;
let oppMatchPts = 0;
let inMatch = false;
let matchMode = "idle";
let activeTourney = null;
let poolCoins = 0;
let chain = [];
let leftEnd = null;
let rightEnd = null;
let hand = [];
let oppHand = [];
let boneyard = [];
let playerTurn = true;
let currentShopTab = "tables";
let currentTourneyTier = "beginners";
let lastGiftKey = "";
let giftComboCount = 0;
let giftHideTimer = null;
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

function playTikTokSound(power = 1) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const notes = power > 1 ? [330, 440, 554, 660, 880] : [294, 370, 440, 587];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.24, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.28);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.3);
    });
  } catch (_) {}
}

function pulse4D() {
  document.body.classList.remove("pulse-4d");
  void document.body.offsetWidth;
  document.body.classList.add("pulse-4d");
}

function syncUIFromState() {
  document.getElementById("ui-coins").textContent = AppState.coins;
  document.getElementById("ui-prize-pool").textContent = poolCoins;
  if (AppState.user) {
    document.getElementById("auth-gate").classList.add("hidden");
    document.getElementById("ui-player-tag").textContent = `${AppState.user.name} • ${AppState.user.country}`;
    document.getElementById("match-player-name").textContent = `👑 ${AppState.user.name}`;
  } else {
    document.getElementById("auth-gate").classList.remove("hidden");
  }
  renderTournamentsTier();
  renderShopItems();
  renderGiftsGrid();
  if (typeof renderRoomUI === "function") renderRoomUI();
  if (typeof renderLeaderboard === "function") renderLeaderboard();
}

function requireAuth() {
  if (!AppState.user) {
    document.getElementById("auth-gate").classList.remove("hidden");
    return false;
  }
  return true;
}

function goSec(id, btn) {
  if (!requireAuth()) return;
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (id === "sec-rank" && typeof loadLeaderboardFromDB === "function") loadLeaderboardFromDB();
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
  const packs = [
    { coins: 100, usd: 0.99 },
    { coins: 350, usd: 2.99 },
    { coins: 1000, usd: 6.99 }
  ];
  document.getElementById("coin-packs").innerHTML = packs.map(p => {
    const localPrice = curr === "USD" ? `$${p.usd.toFixed(2)}` : `${(p.usd * rate).toFixed(2)} ${curr}`;
    return `
      <div class="box-item">
        <strong style="color:var(--gold);">🪙 <span dir="ltr">${p.coins}</span></strong>
        <span style="font-size:0.74rem;color:var(--muted);" dir="ltr">${localPrice}</span>
        <button class="btn-gold" style="padding:6px;font-size:0.74rem;" onclick="purchaseCoinPack(${p.coins})">شحن</button>
      </div>
    `;
  }).join("");
}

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
  const list = AppState.tournamentsByTier[currentTourneyTier] || [];
  const box = document.getElementById("tourney-list");
  if (!box) return;
  if (!list.length) {
    box.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:0.8rem;padding:12px;">بانتظار بيانات البطولات من Supabase...</div>`;
    return;
  }
  box.innerHTML = list.map((t, idx) => {
    const firstPrize = Math.round(t.fee * 4 * 0.50);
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

function filterShop(tab, btn) {
  currentShopTab = tab;
  document.querySelectorAll(".shop-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderShopItems();
}

function renderShopItems() {
  const { curr, rate } = getLocaleRate();
  const container = document.getElementById("shop-items-container");
  if (!container) return;

  if (currentShopTab === "tables") {
    if (!AppState.tablesCatalog.length) {
      container.innerHTML = `<div style="text-align:center;color:var(--muted);font-size:0.8rem;padding:12px;">بانتظار كتالوج الترابيزات من Supabase...</div>`;
      return;
    }
    container.innerHTML = AppState.tablesCatalog.map(t => {
      const owned = AppState.unlockedItems.includes(t.id);
      const isActive = AppState.activeTableId === t.id;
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
            <button class="btn-gold" style="padding:8px 13px;font-size:0.76rem;" onclick='buyOrEquipItem(${JSON.stringify(t)})'>
              ${isActive ? "مفعّلة ★" : owned ? "تفعيل ✓" : "شراء"}
            </button>
          </div>
        </div>
      `;
    }).join("");
  } else {
    if (!AppState.accessoriesCatalog.length) {
      container.innerHTML = `<div style="text-align:center;color:var(--muted);font-size:0.8rem;padding:12px;">بانتظار كتالوج الإكسسوارات من Supabase...</div>`;
      return;
    }
    container.innerHTML = AppState.accessoriesCatalog.map(a => {
      const owned = AppState.unlockedItems.includes(a.id) && a.type !== "level";
      return `
        <div class="shop-preview-card">
          <div class="preview-swatch" style="background:#1c1917;border:2px solid var(--gold);color:var(--gold);font-size:1.3rem;">${a.icon}</div>
          <div style="flex:1;">
            <strong style="font-size:0.84rem;">${a.name}</strong><br>
            <small style="color:var(--gold);">🪙 <span dir="ltr">${a.cost}</span></small>
          </div>
          <button class="btn-gold" style="padding:7px 11px;font-size:0.75rem;" onclick='buyOrEquipItem(${JSON.stringify(a)})'>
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
    board.style.background = t.grad;
    board.style.borderColor = t.border;
  }
  if (art && t) {
    art.innerHTML = getRoyalTableSVG(t.border, t.icon);
  }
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

function updateMatchScoreboard() {
  document.getElementById("ui-my-pts").textContent = myMatchPts;
  document.getElementById("ui-opp-pts").textContent = oppMatchPts;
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
  const curTbl = AppState.tablesCatalog.find(x => x.id === AppState.activeTableId);
  if (curTbl) applyTableTheme(curTbl);
  setMatchMode(true);
  document.getElementById("ui-prize-pool").textContent = poolCoins;
  dealNewHandRound();
}

function startFreeMatch() {
  if (!requireAuth()) return;
  activeTourney = null;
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
    finishMatch(true);
    return;
  }
  if (oppMatchPts >= WIN_TARGET_PTS) {
    finishMatch(false);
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
    } else if (!hasAnyPlayable(oppHand)) {
      evaluateRoundEndAndNext();
    } else {
      playerTurn = false;
      runOpponentTurn();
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
  finishMatch(false);
}

function renderBoneyard() {
  document.getElementById("boneyard-count").textContent = boneyard.length;
  document.getElementById("boneyard-visual").innerHTML =
    Array.from({ length: boneyard.length }, () => `<div class="boneyard-chip"></div>`).join("");
}

function renderOppHand() {
  document.getElementById("opp-count").textContent = oppHand.length;
  document.getElementById("opp-hand-box").innerHTML =
    oppHand.map((_, i) => `<div class="opp-tile-back" style="animation-delay:${i * 0.04}s">👑</div>`).join("");
}

function renderBoard() {
  document.getElementById("end-left").textContent = leftEnd ?? "-";
  document.getElementById("end-right").textContent = rightEnd ?? "-";
  const box = document.getElementById("chain-box");
  box.innerHTML = chain.map(t => `
    <div class="d-tile" style="background:${AppState.tileBg};">
      ${renderPipGridHTML(t[0], false)}
      <span class="sep"></span>
      ${renderPipGridHTML(t[1], false)}
    </div>
  `).join("");
  box.scrollLeft = box.scrollWidth;
}

function renderHand() {
  document.getElementById("hand-box").innerHTML = hand.map((t, i) => {
    const ok = playerTurn && canTileFit(t);
    return `
      <div class="hand-tile-lg ${ok ? "playable" : ""}" style="background:${AppState.tileBg};animation-delay:${i * 0.04}s" onclick="playHandTile(${i})">
        ${renderPipGridHTML(t[0], true)}
        <span class="h-divider"></span>
        ${renderPipGridHTML(t[1], true)}
      </div>
    `;
  }).join("");
}

function toggleMatchGiftBag() {
  document.getElementById("match-gift-drawer").classList.toggle("open");
}

function showTikTokGiftOnScreen(sender, icon, title, cost) {
  const overlay = document.getElementById("tiktok-overlay");
  if (!overlay) return;

  const key = `${sender}_${title}`;
  if (lastGiftKey === key) {
    giftComboCount += 1;
  } else {
    lastGiftKey = key;
    giftComboCount = 1;
  }

  overlay.innerHTML = `
    <div class="tiktok-banner-slide">
      <span style="font-size:1.85rem;">${icon}</span>
      <div>
        <strong style="font-size:0.84rem;color:#fff;">${sender}</strong><br>
        <small style="font-size:0.72rem;color:#fef08a;">أرسل ${title} (${cost} 🪙)</small>
      </div>
      <span class="tiktok-combo-pill">x${giftComboCount}</span>
    </div>
    <div class="tiktok-stage-card">
      <span class="tiktok-stage-icon">${icon}</span>
      <div class="tiktok-stage-title">${title} ×${giftComboCount}</div>
    </div>
  `;

  playTikTokSound(cost >= 50 || giftComboCount >= 2 ? 2 : 1);
  pulse4D();

  clearTimeout(giftHideTimer);
  giftHideTimer = setTimeout(() => {
    overlay.innerHTML = "";
    lastGiftKey = "";
    giftComboCount = 0;
  }, 2400);
}

function renderGiftsGrid() {
  const html = AppState.giftsCatalog.map(g => `
    <div class="gift-chip" onclick='sendGiftToDB(${JSON.stringify(g)})'>
      <strong>${g.icon}</strong>
      <span>${g.name}</span><br>
      <span style="color:var(--gold);" dir="ltr">🪙${g.cost}</span>
    </div>
  `).join("");
  const g1 = document.getElementById("gifts-grid");
  const g2 = document.getElementById("match-gifts-grid");
  if (g1) g1.innerHTML = html;
  if (g2) g2.innerHTML = html;
}

function requestSendCoffee() {
  if (typeof sendGiftToDB === "function") {
    sendGiftToDB({ id: "coffee_4d", icon: "☕", name: "قهوة مصري مظبوط", cost: 10 });
  }
}

function openGuideModal() { document.getElementById("guide-modal").classList.add("open"); }
function closeGuideModal() { document.getElementById("guide-modal").classList.remove("open"); }
function openSettingsModal() {
  if (!requireAuth()) return;
  document.getElementById("settings-account-card").innerHTML =
    `<strong>👤 اللاعب:</strong> ${AppState.user.name} (${AppState.user.country})<br>` +
    `<strong>📧 البريد:</strong> ${AppState.user.email || "—"}<br>` +
    `<strong>🪙 الرصيد:</strong> <span dir="ltr">${AppState.coins}</span> كوينز • <strong>🎯 المستوى:</strong> Level ${AppState.level}`;
  document.getElementById("settings-modal").classList.add("open");
}
function closeSettingsModal() { document.getElementById("settings-modal").classList.remove("open"); }

renderCoinPacks();
syncUIFromState();
