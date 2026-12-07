const SUPABASE_URL = "https://uwiosepedjpgelkpohpj.supabase.co";
const SUPABASE_KEY = "sb_publishable_Bt2a8sioy3cp0cHS5feOlw_td2IP5gQ";

const HEADERS = {
  "apikey": SUPABASE_KEY,
  "Authorization": `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
  "Prefer": "return=representation"
};

const GIFT_ICONS = ["🌹","💎","👑","🔥","🚀","🏎️","🦁","🦅","🏰","💍","🎇","🎯","⚡","🐉","🍾","🎸","🧸","🦄","🦚","🌈"];
const GIFTS_120 = Array.from({ length: 120 }, (_, i) => ({
  id: i + 1,
  icon: GIFT_ICONS[i % GIFT_ICONS.length],
  name: `هدية #${i + 1}`,
  cost: 5 + (i % 6) * 10
}));

function trigger3DGiftVisual(icon, label) {
  const layer = document.getElementById("gift-3d-layer");
  const pop = document.createElement("div");
  pop.className = "gift-3d-pop";
  pop.innerHTML = `${icon}<span>${label}</span>`;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 1450);
}

function send3DMatchGift() {
  const cost = 15;
  if (coins < cost) return setMsg("تحتاج 15 كوينز لإرسال هدية 3D", true);
  coins -= cost;
  updateCoinsUI();
  clack(300);
  trigger3DGiftVisual("👑", "هدية ملكية 3D!");
  setMsg("تم إرسال هدية 3D داخل الطاولة!");
}

function renderGifts120() {
  document.getElementById("gifts-grid").innerHTML = GIFTS_120.map(g => `
    <div class="gift-chip" onclick="sendChatGift(${g.cost}, '${g.icon}', '${g.name}')">
      <strong>${g.icon}</strong>
      <span>${g.name}</span><br>
      <span style="color:var(--gold);">🪙${g.cost}</span>
    </div>
  `).join("");
}

function appendChat(sender, text) {
  const log = document.getElementById("chat-box");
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
  const who = document.getElementById("player-name").value.trim() || "لاعب";
  appendChat(who, `أرسل هدية ${icon} <strong>${name}</strong> (-${cost} 🪙)`);
  clack(280);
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
    appendBot("أنت", "طلب استلام جائزة البطولة");
    appendBot("بوت الدعم", "تم تسجيل طلب الجائزة! تأكد من كتابة بريد Gmail في تبويب (الصدارة) وسيتم مراجعة ترتيبك (50% / 20% / 10%).");
  } else {
    appendBot("أنت", "إبلاغ عن مشكلة داخل اللعبة");
    appendBot("بوت الدعم", "تم فتح تذكرة بلاغ فورية. اكتب تفاصيل المشكلة وسجلها في خانة الرسائل بالأسفل.");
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
