/* =========================================================
   DOMINO KINGS — SUPABASE SOCIAL, SUPPORT & DATA LAYER
   طبقة الاتصال بقاعدة بيانات Supabase، الغرف، خدمة العملاء، والصدارة
   ========================================================= */

const SUPABASE_CONFIG = {
  url: "",
  anonKey: ""
};

let selectedTicketCategory = "prize";

function isSupabaseConfigured() {
  return Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey);
}

async function submitLogin() {
  const name = document.getElementById("login-name").value.trim();
  const email = document.getElementById("login-email").value.trim();
  const country = document.getElementById("login-country").value;
  const err = document.getElementById("login-err");

  if (name.length < 2) {
    err.textContent = "اكتب اسم اللاعب أولاً للدخول";
    return;
  }
  err.textContent = "";
  AppState.user = { name, email, country };
  document.getElementById("country-select").value = country;
  applyCountryLocale();
  syncUIFromState();
  clack(260);
  pulse4D();

  if (isSupabaseConfigured()) {
    // سيتم ربط مزامنة الحساب والرصيد والمشتريات والغرف والبطولات هنا عند تفعيل Supabase
  }
}

async function logoutPlayer() {
  AppState.user = null;
  setMatchMode(false);
  syncUIFromState();
}

async function purchaseCoinPack(_packCoins) {
  if (!requireAuth()) return;
  if (!isSupabaseConfigured()) {
    appendTicketLog("<strong>النظام:</strong> اربط بيانات Supabase أولاً لتحديث رصيد الكوينز في قاعدة البيانات.", true);
  }
}

async function buyOrEquipItem(_item) {
  if (!requireAuth()) return;
  if (!isSupabaseConfigured()) {
    appendTicketLog("<strong>النظام:</strong> اربط بيانات Supabase أولاً لحفظ الشراء وتفعيل العنصر.", true);
  }
}

async function enterTournament(_tier, _idx) {
  if (!requireAuth()) return;
  if (!isSupabaseConfigured()) {
    appendTicketLog("<strong>النظام:</strong> اربط بيانات Supabase أولاً لتسجيل الدخول في البطولات.", true);
  }
}

async function finishMatch(_result) {
  setMatchMode(false);
  matchMode = "idle";
  poolCoins = 0;
  syncUIFromState();
}

function renderRoomUI() {
  const room = AppState.activeRoom;
  if (!room) {
    document.getElementById("active-room-id").textContent = "—";
    document.getElementById("room-meta-info").textContent = isSupabaseConfigured()
      ? "جاهز للاتصال بالغرف"
      : "أضف بيانات Supabase لبدء تشغيل الغرف";
    return;
  }

  document.getElementById("active-room-id").textContent = room.room_id;
  document.getElementById("room-meta-info").textContent =
    `المالك: ${room.owner_name} • السعة: ${room.capacity} مقعد • المستوى: ${room.room_level}`;

  const uName = AppState.user ? AppState.user.name : "";
  const isOwner = uName && room.owner_name === uName;
  const isAdmin = uName && (room.admins || []).includes(uName);

  document.getElementById("room-role-badge").textContent = isOwner ? "👑 مالك الغرفة" : isAdmin ? "🛡️ أدمن" : "عضو";
  document.getElementById("room-admin-panel").style.display = (isOwner || isAdmin) ? "block" : "none";
  document.getElementById("room-admins-list").textContent =
    (room.admins && room.admins.length) ? `الأدمنية: ${room.admins.join("، ")}` : "الأدمنية: لا يوجد بعد";
  document.getElementById("upgrade-room-cost").textContent = room.room_level * 100;

  const log = document.getElementById("chat-box");
  if (log) {
    log.innerHTML = (AppState.roomMessages || []).map(m =>
      `<div class="chat-line"><strong>${m.sender_name}:</strong> ${m.message_text}</div>`
    ).join("");
    log.scrollTop = log.scrollHeight;
  }
}

async function requestCreateRoom() {
  if (!requireAuth()) return;
  if (!isSupabaseConfigured()) {
    appendTicketLog("<strong>النظام:</strong> اربط بيانات Supabase أولاً لإنشاء غرفة جديدة.", true);
  }
}

async function requestJoinRoom() {
  if (!requireAuth()) return;
  const id = document.getElementById("join-room-input").value.trim().toUpperCase();
  if (!id) return;
  if (!isSupabaseConfigured()) {
    appendTicketLog("<strong>النظام:</strong> اربط بيانات Supabase أولاً للانضمام إلى الغرفة.", true);
  }
}

async function requestAddRoomAdmin() {
  if (!requireAuth()) return;
  const inp = document.getElementById("new-admin-input");
  if (!inp.value.trim()) return;
  inp.value = "";
}

async function requestUpgradeRoomSize() {
  if (!requireAuth()) return;
}

async function requestSendChat() {
  if (!requireAuth()) return;
  const inp = document.getElementById("chat-input");
  if (!inp.value.trim()) return;
  inp.value = "";
}

async function sendGiftToDB(gift) {
  if (!requireAuth() || !gift) return;
  showTikTokGiftOnScreen(AppState.user.name, gift.icon, gift.name, gift.cost);
}

/* خدمة العملاء: الواجهة والرد الفوري هنا، وتخزين التذاكر والأكواد في Supabase */
function selectTicketType(type, btn) {
  selectedTicketCategory = type;
  document.querySelectorAll(".sup-card").forEach(c => c.classList.remove("active-sup"));
  if (btn) btn.classList.add("active-sup");
}

function buildInstantBotReply(category, ref, details) {
  if (category === "prize") {
    return ref
      ? `تم استلام طلب فحص كود الجائزة (<code>${ref}</code>). سيتم التحقق من الحالة عبر قاعدة البيانات وإشعارك.`
      : "يرجى إدخال كود الفوز (مثال: <code>WIN-...</code>) ليتم فحص الجائزة وتسجيل التذكرة.";
  }
  if (category === "payment") {
    return "تم تسجيل طلب مراجعة شحن الكوينز؛ يُرجى إرفاق رقم العملية أو التفاصيل ليتم التحقق من الرصيد.";
  }
  if (category === "report") {
    return ref
      ? `تم تسجيل البلاغ ضد المعرّف (<code>${ref}</code>) للمراجعة واتخاذ الإجراء المناسب.`
      : "يرجى كتابة اسم اللاعب أو رقم الغرفة أو البطولة مع سبب البلاغ لتسجيله بدقة.";
  }
  return details
    ? "تم استلام استفسارك الفني؛ راجع تعليمات اللعبة أو انتظر تحديث التذكرة من الدعم."
    : "اكتب تفاصيل استفسارك الفني ليتم تسجيله والرد عليه.";
}

async function requestSubmitTicket() {
  if (!requireAuth()) return;
  const ref = document.getElementById("ticket-ref").value.trim();
  const details = document.getElementById("bot-input").value.trim();
  const reply = buildInstantBotReply(selectedTicketCategory, ref, details);

  appendTicketLog(
    `<strong>${AppState.user.name}:</strong> ${details || "طلب متابعة"}${ref ? ` <small>(${ref})</small>` : ""}`,
    false
  );
  appendTicketLog(`<strong>بوت خدمة العملاء:</strong> ${reply}`, true);

  document.getElementById("ticket-ref").value = "";
  document.getElementById("bot-input").value = "";

  if (isSupabaseConfigured()) {
    // سيتم حفظ التذكرة وكود المرجع في جدول التذاكر/الجوائز في Supabase
  }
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

async function loadLeaderboardFromDB() {
  renderLeaderboard();
}

function renderLeaderboard() {
  const body = document.getElementById("rank-tbody");
  if (!body) return;
  if (!AppState.leaderboard.length) {
    body.innerHTML = `<tr><td colspan="4" style="color:var(--muted);">—</td></tr>`;
    return;
  }
  body.innerHTML = AppState.leaderboard.map((r, i) => `
    <tr>
      <td><strong>#${i + 1}</strong></td>
      <td>${r.player_name}</td>
      <td>${r.country_code}</td>
      <td><strong>${r.weekly_score}</strong></td>
    </tr>
  `).join("");
}

renderRoomUI();
renderLeaderboard();
