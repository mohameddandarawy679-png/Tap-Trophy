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

let currentRoomId = "DK-1001";
const roomMessages = {
  "DK-1001": [
    { sender: "النظام", text: "أهلاً بك في الغرفة العامة (DK-1001). يمكنك إنشاء غرفتك الخاصة ومشاركة الـ ID." }
  ]
};

let selectedTicketCategory = "prize";

function playTikTokSound(power = 1) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const notes = power > 1 ? [330, 440, 554, 660] : [294, 370, 440];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.2, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.28);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  } catch (_) {}
}

/* عرض تيك توك التفاعلي على الشاشة */
function showTikTokGiftOnScreen(sender, icon, title, cost) {
  const overlay = document.getElementById("tiktok-overlay");
  if (!overlay) return;
  overlay.innerHTML = `
    <div class="tiktok-stage-card">
      <div class="tiktok-stage-sender">🎁 ${sender} أرسل هدية</div>
      <span class="tiktok-stage-icon">${icon}</span>
      <div class="tiktok-stage-title">${title} (${cost} 🪙)</div>
    </div>
  `;
  playTikTokSound(cost >= 50 ? 2 : 1);
  pulse4D();
  setTimeout(() => {
    overlay.innerHTML = "";
  }, 2150);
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
  if (coins < cost) return setMsg("تحتاج 10 كوينز لإرسال قهوة مصري", true);
  coins -= cost;
  updateCoinsUI();

  const layer = document.getElementById("gift-3d-layer");
  const pop = document.createElement("div");
  pop.className = "egy-coffee-pop";
  pop.innerHTML = `${getEgyptianCoffeeSVG()}<div class="egy-coffee-tag">☕ قهوة مصري مظبوط!</div>`;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 1900);

  showTikTokGiftOnScreen(currentUser.name, "☕", "قهوة مصري مظبوط", cost);
  pushRoomMessage(currentRoomId, currentUser.name, `عزم على <strong>☕ قهوة مصري</strong>!`);
  setMsg("تم إرسال فنجان القهوة المصري!");
}

function send3DMatchGift() {
  if (!requireAuth()) return;
  const cost = 25;
  if (coins < cost) return setMsg("تحتاج 25 كوينز للتاج الملكي", true);
  coins -= cost;
  updateCoinsUI();
  showTikTokGiftOnScreen(currentUser.name, "👑", "تاج الملوك 4D", cost);
  setMsg("تم إطلاق التاج الملكي 4D!");
}

/* غرف الدردشة بنظام ID */
function renderRoomMessages() {
  const log = document.getElementById("chat-box");
  if (!log) return;
  const list = roomMessages[currentRoomId] || [];
  log.innerHTML = list.map(m => `
    <div class="chat-line"><strong>${m.sender}:</strong> ${m.text}</div>
  `).join("");
  log.scrollTop = log.scrollHeight;
}

function pushRoomMessage(roomId, sender, text) {
  if (!roomMessages[roomId]) roomMessages[roomId] = [];
  roomMessages[roomId].push({ sender, text });
  if (roomId === currentRoomId) renderRoomMessages();
}

function createNewRoom() {
  if (!requireAuth()) return;
  const newId = "DK-" + Math.floor(1000 + Math.random() * 9000);
  currentRoomId = newId;
  roomMessages[newId] = [
    { sender: "النظام", text: `تم إنشاء الغرفة الخاصة (${newId}) بواسطة ${currentUser.name}. شارك الـ ID مع أصدقائك!` }
  ];
  document.getElementById("active-room-id").textContent = newId;
  renderRoomMessages();
  clack(260);
  pulse4D();
}

function joinRoomById() {
  if (!requireAuth()) return;
  const raw = document.getElementById("join-room-input").value.trim().toUpperCase();
  if (!raw) return;
  currentRoomId = raw;
  if (!roomMessages[raw]) {
    roomMessages[raw] = [
      { sender: "النظام", text: `انضم ${currentUser.name} إلى الغرفة (${raw}).` }
    ];
  } else {
    roomMessages[raw].push({ sender: "النظام", text: `انضم ${currentUser.name} إلى الغرفة.` });
  }
  document.getElementById("active-room-id").textContent = raw;
  document.getElementById("join-room-input").value = "";
  renderRoomMessages();
  clack(240);
}

function sendChatMsg() {
  if (!requireAuth()) return;
  const inp = document.getElementById("chat-input");
  const txt = inp.value.trim();
  if (!txt) return;
  pushRoomMessage(currentRoomId, currentUser.name, txt);
  inp.value = "";
}

function renderGifts120() {
  document.getElementById("gifts-grid").innerHTML = GIFTS_120.map(g => `
    <div class="gift-chip" onclick="sendChatGift(${g.cost}, '${g.icon}', '${g.name}')">
      <strong>${g.icon}</strong>
      <span>${g.name}</span><br>
      <span style="color:var(--gold);" dir="ltr">🪙${g.cost}</span>
    </div>
  `).join("");
}

function sendChatGift(cost, icon, name) {
  if (!requireAuth()) return;
  if (coins < cost) return setMsg("كوينزك غير كافية للهدية", true);
  coins -= cost;
  updateCoinsUI();
  showTikTokGiftOnScreen(currentUser.name, icon, name, cost);
  pushRoomMessage(currentRoomId, currentUser.name, `أرسل هدية ${icon} <strong>${name}</strong> <span dir="ltr">(-${cost} 🪙)</span>`);
}

/* خدمة العملاء الاحترافية */
function selectTicketType(type, btn) {
  selectedTicketCategory = type;
  document.querySelectorAll(".sup-card").forEach(c => c.classList.remove("active-sup"));
  if (btn) btn.classList.add("active-sup");
}

function appendTicketLog(html) {
  const log = document.getElementById("bot-log");
  const div = document.createElement("div");
  div.className = "chat-line";
  div.innerHTML = html;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function submitSupportTicket() {
  if (!requireAuth()) return;
  const ref = document.getElementById("ticket-ref").value.trim() || "بدون مرجع";
  const details = document.getElementById("bot-input").value.trim();
  if (!details) return;

  const ticketId = "TKT-" + Math.floor(10000 + Math.random() * 90000);
  const labels = {
    prize: "استلام جائزة بطولة",
    payment: "مشكلة شحن / كوينز",
    report: "بلاغ ضد لاعب / غرفة",
    tech: "دعم فني"
  };

  appendTicketLog(
    `<strong>تذكرة #${ticketId} (${labels[selectedTicketCategory]})</strong><br>` +
    `اللاعب: ${currentUser.name} | المرجع: <span dir="ltr">${ref}</span><br>` +
    `التفاصيل: ${details}<br>` +
    `<span style="color:#4ade80;">✓ الحالة: قيد المراجعة الفورية من فريق الإدارة</span>`
  );

  document.getElementById("bot-input").value = "";
  document.getElementById("ticket-ref").value = "";
  clack(250);
}

/* إنهاء الجولة وحفظ النقاط */
async function finishMatch() {
  const finalScore = score;
  const wonPrize = matchMode === "tourney" ? Math.round(poolCoins * 0.50) : 0;
  const winCode = matchMode === "tourney" ? `WIN-${activeTourneyFee}-${Math.floor(1000 + Math.random() * 9000)}` : "";

  setMatchMode(false);
  matchMode = "idle";
  poolCoins = 0;
  updateCoinsUI();

  if (wonPrize > 0) {
    setMsg(`انتهت البطولة بنقاط ${finalScore}! كود جائزتك (50% = ${wonPrize} كوينز): ${winCode}`);
    appendTicketLog(`🏆 <strong>إشعار فوز:</strong> كود المطالبة الخاص بك هو <strong dir="ltr">${winCode}</strong> بقيمة <strong>${wonPrize} 🪙</strong>.`);
  } else {
    setMsg(`انتهت الجولة بنقاط ${finalScore}.`);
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

renderRoomMessages();
renderGifts120();
loadRank();
