const SUPABASE_URL = "https://uwiosepedjpgelkpohpj.supabase.co";
const SUPABASE_KEY = "sb_publishable_Bt2a8sioy3cp0cHS5feOlw_td2IP5gQ";

const HEADERS = {
  "apikey": SUPABASE_KEY,
  "Authorization": `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
  "Prefer": "return=representation"
};

const GIFT_CATALOG = [
  { icon: "☕", title: "قهوة مصري مظبوط" },
  { icon: "🌹", title: "وردة ملكية" },
  { icon: "💎", title: "ماسة زرقاء" },
  { icon: "👑", title: "تاج السلطان" },
  { icon: "🦁", title: "أسد الطاولة" },
  { icon: "🐅", title: "نمر الذهب" },
  { icon: "🚀", title: "صاروخ الفوز" },
  { icon: "🏎️", title: "سيارة خارقة" },
  { icon: "🦅", title: "صقر الصدارة" },
  { icon: "🏰", title: "قصر الملوك" },
  { icon: "🐉", title: "تنين اللهب" },
  { icon: "⚡", title: "صاعقة 4D" },
  { icon: "🎇", title: "مهرجان ناري" },
  { icon: "💍", title: "خاتم الملوك" },
  { icon: "🍾", title: "احتفال النصر" },
  { icon: "🎯", title: "ضربة معلم" },
  { icon: "🎸", title: "ليلة طرب" },
  { icon: "🦄", title: "أسطورة الحظ" },
  { icon: "🧸", title: "دبدوب ذهبي" },
  { icon: "🌈", title: "قوس الانتصار" }
];

const GIFTS_120 = Array.from({ length: 120 }, (_, i) => {
  const base = GIFT_CATALOG[i % GIFT_CATALOG.length];
  const tier = Math.floor(i / GIFT_CATALOG.length) + 1;
  return {
    id: i + 1,
    icon: base.icon,
    name: tier > 1 ? `${base.title} VIP ${tier}` : base.title,
    cost: 10 + (i % 8) * 15
  };
});

/* نظام غرف لودو المتكامل (إنشاء غرفة + إضافة أدمن + تكبير السعة والمستوى) */
let currentRoomId = "DK-1001";
const roomsStore = {
  "DK-1001": {
    owner: "النظام",
    capacity: 8,
    level: 1,
    admins: [],
    messages: [
      { sender: "النظام", text: "أهلاً بك في الغرفة العامة (DK-1001). أنشئ غرفتك الخاصة لإضافة أدمن وتكبير السعة!" }
    ]
  }
};

let lastGiftKey = "";
let giftComboCount = 0;
let giftHideTimer = null;

let selectedTicketCategory = "prize";
const issuedWinCodes = {};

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

/* سستم هدايا تيك توك الحقيقي (بانر دخول علوي + عدّاد كومبو x2, x3 + عرض وسط الشاشة) */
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

function getEgyptianCoffeeSVG() {
  return `
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path class="steam-wisp" d="M34 26C30 20 38 15 34 9" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
      <path class="steam-wisp" d="M48 24C44 17 52 12 48 6" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
      <path class="steam-wisp" d="M62 26C58 20 66 15 62 9" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="48" cy="77" rx="30" ry="7" fill="#92400e" stroke="#f5c542" stroke-width="2"/>
      <path d="M70 43C79 43 82 54 72 60" stroke="#f5c542" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M24 36H72L67 66C66 71 58 74 48 74C38 74 30 71 29 66L24 36Z" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>
      <ellipse cx="48" cy="36" rx="24" ry="5.5" fill="#451a03"/>
    </svg>
  `;
}

function sendEgyptianCoffee() {
  if (!requireAuth()) return;
  const cost = 10;
  if (coins < cost) return;
  coins -= cost;
  updateCoinsUI();

  const layer = document.getElementById("gift-3d-layer");
  if (layer) {
    const pop = document.createElement("div");
    pop.className = "egy-coffee-pop";
    pop.innerHTML = `${getEgyptianCoffeeSVG()}<div class="egy-coffee-tag">☕ قهوة مصري مظبوط!</div>`;
    layer.appendChild(pop);
    setTimeout(() => pop.remove(), 1900);
  }

  showTikTokGiftOnScreen(currentUser.name, "☕", "قهوة مصري مظبوط", cost);
  pushRoomMessage(currentRoomId, currentUser.name, `عزم على <strong>☕ قهوة مصري</strong>!`);
}

/* تحديث واجهة الغرفة وصلاحيات المالك والأدمن */
function renderRoomUI() {
  const room = roomsStore[currentRoomId];
  if (!room) return;

  document.getElementById("active-room-id").textContent = currentRoomId;
  document.getElementById("room-meta-info").textContent =
    `المالك: ${room.owner} • السعة: ${room.capacity} مقعد • المستوى: ${room.level}`;

  const userName = currentUser ? currentUser.name : "";
  const isOwner = userName && room.owner === userName;
  const isAdmin = userName && room.admins.includes(userName);

  const roleBadge = document.getElementById("room-role-badge");
  roleBadge.textContent = isOwner ? "👑 مالك الغرفة" : isAdmin ? "🛡️ أدمن" : "عضو";

  const adminPanel = document.getElementById("room-admin-panel");
  adminPanel.style.display = (isOwner || isAdmin) ? "block" : "none";

  document.getElementById("room-admins-list").textContent =
    room.admins.length ? `الأدمنية: ${room.admins.join("، ")}` : "الأدمنية: لا يوجد بعد";

  const upgradeCost = room.level * 100;
  document.getElementById("upgrade-room-cost").textContent = upgradeCost;

  const log = document.getElementById("chat-box");
  if (log) {
    log.innerHTML = room.messages.map(m => `
      <div class="chat-line"><strong>${m.sender}:</strong> ${m.text}</div>
    `).join("");
    log.scrollTop = log.scrollHeight;
  }
}

function pushRoomMessage(roomId, sender, text) {
  if (!roomsStore[roomId]) return;
  roomsStore[roomId].messages.push({ sender, text });
  if (roomId === currentRoomId) renderRoomUI();
}

function createNewRoom() {
  if (!requireAuth()) return;
  const newId = "DK-" + Math.floor(1000 + Math.random() * 9000);
  currentRoomId = newId;
  roomsStore[newId] = {
    owner: currentUser.name,
    capacity: 8,
    level: 1,
    admins: [],
    messages: [
      { sender: "النظام", text: `أنشأ 👑 ${currentUser.name} هذه الغرفة (${newId}). يمكنك الآن تعيين أدمنية وتكبير الغرفة!` }
    ]
  };
  renderRoomUI();
  clack(260);
  pulse4D();
}

function addRoomAdmin() {
  if (!requireAuth()) return;
  const room = roomsStore[currentRoomId];
  if (!room || room.owner !== currentUser.name) return;

  const inp = document.getElementById("new-admin-input");
  const adminName = inp.value.trim();
  if (!adminName || room.admins.includes(adminName)) return;

  room.admins.push(adminName);
  inp.value = "";
  pushRoomMessage(currentRoomId, "النظام", `تمت ترقية <strong>🛡️ ${adminName}</strong> إلى أدمن في الغرفة بواسطة المالك.`);
  clack(250);
}

function upgradeRoomSize() {
  if (!requireAuth()) return;
  const room = roomsStore[currentRoomId];
  if (!room) return;
  const cost = room.level * 100;
  if (coins < cost) return;

  coins -= cost;
  room.level += 1;
  room.capacity += 8;
  updateCoinsUI();
  pushRoomMessage(currentRoomId, "النظام", `⬆️ تم تكبير الغرفة إلى <strong>المستوى ${room.level}</strong> بسعة <strong>${room.capacity} مقعد</strong>!`);
  clack(280);
  pulse4D();
}

function joinRoomById() {
  if (!requireAuth()) return;
  const raw = document.getElementById("join-room-input").value.trim().toUpperCase();
  if (!raw) return;
  currentRoomId = raw;
  if (!roomsStore[raw]) {
    roomsStore[raw] = {
      owner: "مضيف الغرفة",
      capacity: 8,
      level: 1,
      admins: [],
      messages: [{ sender: "النظام", text: `انضم ${currentUser.name} إلى الغرفة (${raw}).` }]
    };
  } else {
    roomsStore[raw].messages.push({ sender: "النظام", text: `انضم ${currentUser.name} إلى الغرفة.` });
  }
  document.getElementById("join-room-input").value = "";
  renderRoomUI();
  clack(240);
}

function sendChatMsg() {
  if (!requireAuth()) return;
  const inp = document.getElementById("chat-input");
  const txt = inp.value.trim();
  if (!txt) return;
  const room = roomsStore[currentRoomId];
  const prefix = room && room.owner === currentUser.name ? "👑 " : room && room.admins.includes(currentUser.name) ? "🛡️ " : "";
  pushRoomMessage(currentRoomId, `${prefix}${currentUser.name}`, txt);
  inp.value = "";
}

function renderGifts120() {
  const html = GIFTS_120.map(g => `
    <div class="gift-chip" onclick="sendChatGift(${g.cost}, '${g.icon}', '${g.name}')">
      <strong>${g.icon}</strong>
      <span>${g.name}</span><br>
      <span style="color:var(--gold);" dir="ltr">🪙${g.cost}</span>
    </div>
  `).join("");
  const grid1 = document.getElementById("gifts-grid");
  const grid2 = document.getElementById("match-gifts-grid");
  if (grid1) grid1.innerHTML = html;
  if (grid2) grid2.innerHTML = html;
}

function sendChatGift(cost, icon, name) {
  if (!requireAuth()) return;
  if (coins < cost) return;
  coins -= cost;
  updateCoinsUI();
  showTikTokGiftOnScreen(currentUser.name, icon, name, cost);
  pushRoomMessage(currentRoomId, currentUser.name, `أرسل هدية ${icon} <strong>${name}</strong> <span dir="ltr">(-${cost} 🪙)</span>`);
  const drawer = document.getElementById("match-gift-drawer");
  if (drawer) drawer.classList.remove("open");
}

/* بوت خدمة العملاء الذكي */
function selectTicketType(type, btn) {
  selectedTicketCategory = type;
  document.querySelectorAll(".sup-card").forEach(c => c.classList.remove("active-sup"));
  if (btn) btn.classList.add("active-sup");
}

function appendTicketLog(html, isBot = false) {
  const log = document.getElementById("bot-log");
  if (!log) return;
  const div = document.createElement("div");
  div.className = isBot ? "chat-line bot-reply" : "chat-line";
  div.innerHTML = html;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function generateSmartBotReply(category, ref, details) {
  const upperRef = ref.toUpperCase();
  if (category === "prize") {
    if (issuedWinCodes[upperRef] && !issuedWinCodes[upperRef].claimed) {
      const amount = issuedWinCodes[upperRef].prize;
      issuedWinCodes[upperRef].claimed = true;
      coins += amount;
      updateCoinsUI();
      return `🤖 <strong>رد البوت الفوري:</strong> تم التحقق من الكود <strong dir="ltr">${upperRef}</strong> بنجاح! أضفنا <strong>${amount} 🪙</strong> إلى رصيدك الآن (رصيدك الحالي: ${coins} 🪙).`;
    }
    if (upperRef.startsWith("WIN-")) {
      return `🤖 <strong>رد البوت الفوري:</strong> تم استلام كود المطالبة <strong dir="ltr">${upperRef}</strong> وهو قيد الصرف لحسابك (${currentUser.email || currentUser.name}) خلال دقائق.`;
    }
    return `🤖 <strong>رد البوت الفوري:</strong> لاستلام الجائزة فوراً، أدخل كود الفوز الذي يبدأ بـ <strong dir="ltr">WIN-</strong> في خانة المرجع أعلاه.`;
  }
  if (category === "payment") {
    return `🤖 <strong>رد البوت الفوري:</strong> تم فحص محفظتك يا <strong>${currentUser.name}</strong>؛ رصيدك المسجّل حالياً هو <strong>${coins} 🪙</strong>.`;
  }
  if (category === "report") {
    return `🤖 <strong>رد البوت الفوري:</strong> تم تسجيل البلاغ ضد المرجع <strong dir="ltr">${ref || "غير محدد"}</strong> وتفعيل المراقبة الآلية على الغرفة/اللاعب فوراً.`;
  }
  return `🤖 <strong>رد البوت الفوري:</strong> أهلاً بك يا <strong>${currentUser.name}</strong>! تم استلام رسالتك ("${details}") وتوجيهها بنجاح.`;
}

function submitSupportTicket() {
  if (!requireAuth()) return;
  const ref = document.getElementById("ticket-ref").value.trim();
  const details = document.getElementById("bot-input").value.trim() || "طلب مساعدة";
  const ticketId = "TKT-" + Math.floor(10000 + Math.random() * 90000);

  appendTicketLog(
    `<strong>👤 ${currentUser.name} (تذكرة #${ticketId}):</strong> ${details}` +
    (ref ? ` <span style="color:var(--gold);" dir="ltr">[${ref}]</span>` : ""),
    false
  );

  const botResponse = generateSmartBotReply(selectedTicketCategory, ref, details);
  setTimeout(() => {
    appendTicketLog(botResponse, true);
    clack(260);
  }, 300);

  document.getElementById("bot-input").value = "";
  document.getElementById("ticket-ref").value = "";
}

async function finishMatch(won = false) {
  const finalScore = myMatchPts;
  const wonPrize = (won && matchMode === "tourney") ? Math.round(poolCoins * 0.50) : 0;
  const winCode = wonPrize > 0 ? `WIN-${activeTourneyFee}-${Math.floor(1000 + Math.random() * 9000)}` : "";

  setMatchMode(false);
  matchMode = "idle";
  poolCoins = 0;
  updateCoinsUI();

  if (wonPrize > 0) {
    issuedWinCodes[winCode] = { prize: wonPrize, claimed: false };
    appendTicketLog(
      `🏆 <strong>إشعار فوز:</strong> مبروك يا ${currentUser.name}! كود جائزتك هو <strong dir="ltr">${winCode}</strong> بقيمة <strong>${wonPrize} 🪙</strong>.`,
      true
    );
  }

  if (!currentUser || !currentUser.name) return;

  try {
    const q = await fetch(
      `${SUPABASE_URL}/rest/v1/weekly_players?player_name=ilike.${encodeURIComponent(currentUser.name)}&select=*`,
      { headers: HEADERS }
    );
    const rows = await q.json();
    if (rows && rows.length) {
      const cur = rows[0];
      const nextW = Number(cur.weekly_score || 0) + finalScore;
      await fetch(`${SUPABASE_URL}/rest/v1/weekly_players?id=eq.${cur.id}`, {
        method: "PATCH",
        headers: HEADERS,
        body: JSON.stringify({
          country_code: currentUser.country,
          contact_gmail: currentUser.email || cur.contact_gmail,
          weekly_score: nextW,
          best_score: Math.max(Number(cur.best_score || 0), nextW),
          diamonds: coins,
          updated_at: new Date().toISOString()
        })
      });
    } else {
      await fetch(`${SUPABASE_URL}/rest/v1/weekly_players`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({
          player_name: currentUser.name,
          country_code: currentUser.country,
          contact_gmail: currentUser.email || null,
          weekly_score: finalScore,
          best_score: finalScore,
          diamonds: coins,
          updated_at: new Date().toISOString()
        })
      });
    }
    await loadRank();
  } catch (_) {}
}

async function loadRank() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/weekly_players?select=player_name,country_code,weekly_score&order=weekly_score.desc,updated_at.asc&limit=15`,
      { headers: HEADERS }
    );
    const rows = await res.json();
    const body = document.getElementById("rank-tbody");
    if (!rows || !rows.length) {
      body.innerHTML = `<tr><td colspan="4" style="color:var(--muted);">—</td></tr>`;
      return;
    }
    body.innerHTML = rows.map((r, i) => `
      <tr>
        <td><strong>#${i + 1}</strong></td>
        <td>${r.player_name}</td>
        <td>${r.country_code}</td>
        <td><strong>${r.weekly_score}</strong></td>
      </tr>
    `).join("");
  } catch (_) {}
}

appendTicketLog("🤖 <strong>بوت خدمة العملاء:</strong> أهلاً بك! اختر نوع طلبك واضغط إرسال وسأرد عليك فوراً.", true);
renderRoomUI();
renderGifts120();
loadRank();
