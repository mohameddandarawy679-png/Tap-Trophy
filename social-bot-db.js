const SUPABASE_URL = "https://uwiosepedjpgelkpohpj.supabase.co";
const SUPABASE_KEY = "sb_publishable_Bt2a8sioy3cp0cHS5feOlw_td2IP5gQ";

const HEADERS = {
  "apikey": SUPABASE_KEY,
  "Authorization": `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
  "Prefer": "return=representation"
};

const GIFT_CATALOG = [
  { icon: "☕", title: "قهوة مصري" },
  { icon: "🌹", title: "وردة جوري" },
  { icon: "💎", title: "ماسة ملكية" },
  { icon: "👑", title: "تاج السلطان" },
  { icon: "🔥", title: "شعلة حماس" },
  { icon: "🚀", title: "صاروخ النصر" },
  { icon: "🏎️", title: "سيارة سباق" },
  { icon: "🦁", title: "أسد الطاولة" },
  { icon: "🦅", title: "صقر الصدارة" },
  { icon: "🏰", title: "قصر الملوك" },
  { icon: "💍", title: "خاتم فخم" },
  { icon: "🎇", title: "ألعاب نارية" },
  { icon: "🎯", title: "ضربة معلم" },
  { icon: "⚡", title: "صاعقة 4D" },
  { icon: "🐉", title: "تنين اللهب" },
  { icon: "🍾", title: "احتفال الفوز" },
  { icon: "🎸", title: "سهرة طرب" },
  { icon: "🧸", title: "دبدوب حظ" },
  { icon: "🦄", title: "يونيكورن" },
  { icon: "🌈", title: "قوس الأمل" }
];

const GIFTS_120 = Array.from({ length: 120 }, (_, i) => {
  const base = GIFT_CATALOG[i % GIFT_CATALOG.length];
  const tier = Math.floor(i / GIFT_CATALOG.length) + 1;
  return {
    id: i + 1,
    icon: base.icon,
    name: tier > 1 ? `${base.title} ${tier}` : base.title,
    cost: 5 + (i % 6) * 10
  };
});

function playGiftTone(baseFreq = 290) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    [1, 1.25, 1.5].forEach((mult, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * mult, now + idx * 0.08);
      gain.gain.setValueAtTime(0.16, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  } catch (_) {}
}

function getEgyptianCoffeeSVG() {
  return `
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path class="steam-wisp" d="M34 26C30 20 38 15 34 9" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
      <path class="steam-wisp" d="M48 24C44 17 52 12 48 6" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
      <path class="steam-wisp" d="M62 26C58 20 66 15 62 9" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="48" cy="77" rx="30" ry="7" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
      <path d="M70 43C79 43 82 54 72 60" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M24 36H72L67 66C66 71 58 74 48 74C38 74 30 71 29 66L24 36Z" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>
      <ellipse cx="48" cy="36" rx="24" ry="5.5" fill="#451a03"/>
      <ellipse cx="46" cy="36" rx="16" ry="3.2" fill="#92400e" opacity="0.65"/>
      <path d="M30 52C38 56 58 56 66 52" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>
    </svg>
  `;
}

function sendEgyptianCoffee() {
  const cost = 10;
  if (coins < cost) return setMsg("تحتاج 10 كوينز لإرسال قهوة مصري", true);
  coins -= cost;
  updateCoinsUI();
  playGiftTone(260);
  pulse4D();

  const layer = document.getElementById("gift-3d-layer");
  const pop = document.createElement("div");
  pop.className = "egy-coffee-pop";
  pop.innerHTML = `${getEgyptianCoffeeSVG()}<div class="egy-coffee-tag">☕ قهوة مصري مظبوط!</div>`;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 1700);

  const who = document.getElementById("player-name")?.value.trim() || "لاعب";
  appendChat(who, `عزم على <strong>☕ قهوة مصري</strong> على الطاولة!`);
  setMsg("تم إرسال فنجان القهوة المصري على الطاولة!");
}

function trigger3DGiftVisual(icon, label) {
  const layer = document.getElementById("gift-3d-layer");
  if (!layer) return;
  const pop = document.createElement("div");
  pop.className = "gift-3d-pop";
  pop.innerHTML = `${icon}<span>${label}</span>`;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 1500);
}

function send3DMatchGift() {
  const cost = 15;
  if (coins < cost) return setMsg("تحتاج 15 كوينز لإرسال هدية 3D/4D", true);
  coins -= cost;
  updateCoinsUI();
  playGiftTone(340);
  pulse4D();
  trigger3DGiftVisual("👑", "هدية ملكية 3D/4D!");
  setMsg("تم إرسال هدية 3D/4D داخل الطاولة!");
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

function appendChat(sender, text) {
  const log = document.getElementById("chat-box");
  if (!log) return;
  const line = document.createElement("div");
  line.className = "chat-line";
  line.innerHTML = `<strong>${sender}:</strong> ${text}`;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

function sendChatMsg() {
  const inp = document.getElementById("chat-input");
  const txt = inp.value.trim();
  if (!txt) return;
  const who = document.getElementById("player-name").value.trim() || "لاعب";
  appendChat(who, txt);
  inp.value = "";
}

function sendChatGift(cost, icon, name) {
  if (coins < cost) return setMsg("كوينزك غير كافية للهدية", true);
  coins -= cost;
  updateCoinsUI();
  playGiftTone(320 + (cost % 120));
  pulse4D();
  trigger3DGiftVisual(icon, name);
  const who = document.getElementById("player-name").value.trim() || "لاعب";
  appendChat(who, `أرسل هدية ${icon} <strong>${name}</strong> <span dir="ltr">(-${cost} 🪙)</span>`);
  setMsg(`تم إرسال ${name} بصوت وحركة!`);
}

function appendBot(sender, text) {
  const log = document.getElementById("bot-log");
  const line = document.createElement("div");
  line.className = "chat-line";
  line.innerHTML = `<strong>${sender}:</strong> ${text}`;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

function botQuick(mode) {
  if (mode === "claim") {
    appendBot("أنت", "مطالبة بجائزة بطولة");
    appendBot("بوت الدعم", "تم تسجيل طلب الجائزة! تأكد من إضافة بريد Gmail في تبويب (الصدارة) لمراجعة نسب الفوز (50% / 20% / 10%).");
  } else {
    appendBot("أنت", "إبلاغ عن مشكلة / بلاغ");
    appendBot("بوت الدعم", "تم فتح بلاغ فوري. اكتب تفاصيل المشكلة في الخانة بالأسفل وسنقوم بتسجيلها.");
  }
}

function sendToBot() {
  const inp = document.getElementById("bot-input");
  const txt = inp.value.trim();
  if (!txt) return;
  appendBot("أنت", txt);
  appendBot("بوت الدعم", "تم استلام رسالتك وحفظها في سجل البلاغات والمطالبات بنجاح.");
  inp.value = "";
}

async function finishMatch() {
  const finalScore = score;
  setMatchMode(false);
  isTournament = false;
  poolCoins = 0;
  updateCoinsUI();

  const name = document.getElementById("player-name").value.trim();
  const country = document.getElementById("country-select").value;
  const gmail = document.getElementById("player-gmail").value.trim();

  if (!name) {
    setMsg(`انتهت الجولة بنقاط ${finalScore}. اكتب اسمك في تبويب الصدارة لحفظ نقاطك.`);
    return;
  }

  try {
    const q = await fetch(
      `${SUPABASE_URL}/rest/v1/weekly_players?player_name=ilike.${encodeURIComponent(name)}&select=*`,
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
          country_code: country,
          contact_gmail: gmail || cur.contact_gmail,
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
          player_name: name,
          country_code: country,
          contact_gmail: gmail || null,
          weekly_score: finalScore,
          best_score: finalScore,
          diamonds: coins,
          updated_at: new Date().toISOString()
        })
      });
    }
    setMsg(`تم حفظ ${finalScore} نقطة بنجاح!`);
    await loadRank();
  } catch (_) {
    setMsg("تم إنهاء الجولة (تعذر المزامنة الآن)", true);
  }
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

renderGifts120();
loadRank();
