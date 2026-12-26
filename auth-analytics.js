// =========================================================================
// Overseas Engineer Academy — Auth Gate, Roster Import & Learning Analytics
// Supports Student (学号+姓名), Multi-Teacher (工号+姓名), CSV Roster Import,
// Practice Duration Timer, Learning Trajectory, Mistakes Log & CSV Export.
// =========================================================================

const AUTH_DB_KEY = "sinopower_academy_db_v1";
const SESSION_KEY = "sinopower_academy_session_v1";
const TEACHER_PASSCODE = "SINOPOWER2025";

window.AUTH_STATE = {
  user: null, // { role: 'student'|'teacher', id, name, className, major }
  db: {
    whitelistOnly: true, // true = only imported roster students can log in
    roster: [
      { id: "20240101", name: "张明", className: "新能源2401", major: "新能源科学与工程" },
      { id: "20240102", name: "李思远", className: "电气2402", major: "电气工程及其自动化" },
      { id: "20240103", name: "王欣怡", className: "机械2401", major: "机械设计制造及其自动化" },
      { id: "20240104", name: "陈浩然", className: "土木2401", major: "土木工程" }
    ],
    teachers: [
      { id: "T202501", name: "王老师", dept: "海外工程师项目组" }
    ],
    records: {}, // keyed by studentId -> { totalSec, chSec:{ch1,ch2,ch3}, trajectory:[], mistakes:{}, progress:0, litCount:0, lastActive, appState }
    cloud: { supabaseUrl: "", supabaseKey: "" }
  },
  gateRole: "student", // 'student' | 'teacher'
  gateMode: "login",   // 'login' | 'register'
  adminTab: "roster",  // 'roster' | 'analytics' | 'cloud'
  selectedStudentDetail: null,
  timerHandle: null
};

// -------------------------------------------------------------------------
// DB Persistence & Preload data/roster.csv from GitHub Pages repo
// -------------------------------------------------------------------------
function loadAuthDB() {
  try {
    const raw = localStorage.getItem(AUTH_DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      AUTH_STATE.db = Object.assign({}, AUTH_STATE.db, parsed);
      if (!AUTH_STATE.db.records) AUTH_STATE.db.records = {};
      if (!AUTH_STATE.db.teachers) AUTH_STATE.db.teachers = [{ id: "T202501", name: "王老师", dept: "海外工程师项目组" }];
      if (!AUTH_STATE.db.cloud) AUTH_STATE.db.cloud = { supabaseUrl: "", supabaseKey: "" };
    }
    const sess = localStorage.getItem(SESSION_KEY);
    if (sess) AUTH_STATE.user = JSON.parse(sess);
  } catch (_) {}
}

function saveAuthDB() {
  try {
    localStorage.setItem(AUTH_DB_KEY, JSON.stringify(AUTH_STATE.db));
    if (AUTH_STATE.user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(AUTH_STATE.user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch (_) {}
}

async function fetchRepoRosterCSV() {
  try {
    const resp = await fetch("data/roster.csv", { cache: "no-store" });
    if (!resp.ok) return;
    const text = await resp.text();
    const parsed = parseRosterText(text);
    if (parsed.length) {
      const existingIds = new Set(AUTH_STATE.db.roster.map(r => r.id));
      parsed.forEach(row => {
        if (!existingIds.has(row.id)) {
          AUTH_STATE.db.roster.push(row);
          existingIds.add(row.id);
        }
      });
      saveAuthDB();
    }
  } catch (_) {}
}

function parseRosterText(rawText) {
  const clean = (rawText || "").replace(/^\uFEFF/, "").trim();
  if (!clean) return [];
  const lines = clean.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const out = [];
  lines.forEach((line, idx) => {
    const parts = line.split(/[,\t，;]+/).map(s => s.trim().replace(/^"|"$/g, ""));
    if (parts.length < 2) return;
    if (idx === 0 && (parts[0].includes("学号") || parts[0].toLowerCase().includes("id"))) return;
    const id = parts[0];
    const name = parts[1];
    if (!id || !name) return;
    out.push({
      id,
      name,
      className: parts[2] || "未分班",
      major: parts[3] || "理工科"
    });
  });
  return out;
}

// -------------------------------------------------------------------------
// Student Learning Record Helpers (Timer, Trajectory, Mistakes)
// -------------------------------------------------------------------------
function ensureStudentRecord(studentId) {
  if (!AUTH_STATE.db.records[studentId]) {
    AUTH_STATE.db.records[studentId] = {
      totalSec: 0,
      chSec: { ch1: 0, ch2: 0, ch3: 0 },
      trajectory: [],
      mistakes: {}, // key -> { title, chapter, count, lastTime, hint }
      flaggedHard: [], // [{ chapter, taskTitle, time }]
      progress: 0,
      litCount: 0,
      lastActive: formatNow()
    };
  }
  return AUTH_STATE.db.records[studentId];
}

function formatNow() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${r}s`;
  return `${r}s`;
}

window.recordTrajectory = function (actionText, chapterTag) {
  if (!AUTH_STATE.user || AUTH_STATE.user.role !== "student") return;
  const rec = ensureStudentRecord(AUTH_STATE.user.id);
  rec.lastActive = formatNow();
  rec.trajectory.unshift({
    time: formatNow(),
    chapter: chapterTag || (window.STATE ? STATE.view.toUpperCase() : "HOME"),
    action: actionText
  });
  if (rec.trajectory.length > 80) rec.trajectory.length = 80;
  syncCurrentStudentSnapshot();
  saveAuthDB();
};

window.recordMistake = function (key, title, chapter, hint) {
  if (!AUTH_STATE.user || AUTH_STATE.user.role !== "student") return;
  const rec = ensureStudentRecord(AUTH_STATE.user.id);
  rec.lastActive = formatNow();
  if (!rec.mistakes[key]) {
    rec.mistakes[key] = { title, chapter, count: 0, lastTime: formatNow(), hint: hint || "" };
  }
  rec.mistakes[key].count += 1;
  rec.mistakes[key].lastTime = formatNow();
  rec.trajectory.unshift({
    time: formatNow(),
    chapter,
    action: `错题记录：${title}`
  });
  saveAuthDB();
};

window.flagCurrentTaskHard = function (chapter, taskTitle) {
  if (!AUTH_STATE.user || AUTH_STATE.user.role !== "student") {
    if (window.showToast) showToast("当前为教师预览模式，学生登录后可标记不会的题目~");
    return;
  }
  const rec = ensureStudentRecord(AUTH_STATE.user.id);
  const key = `hard_${chapter}_${taskTitle}`;
  if (!rec.mistakes[key]) {
    rec.mistakes[key] = {
      title: `【主动标记不会】${taskTitle}`,
      chapter,
      count: 1,
      lastTime: formatNow(),
      hint: "学生主动标记此任务需要老师课堂讲解或课后复习"
    };
  } else {
    rec.mistakes[key].count += 1;
    rec.mistakes[key].lastTime = formatNow();
  }
  rec.trajectory.unshift({
    time: formatNow(),
    chapter,
    action: `标记不会的题目：${taskTitle}`
  });
  saveAuthDB();
  if (window.showToast) showToast(`📌 已将【${taskTitle}】加入你的错题/难点本，老师后台同步可见！`);
};

function syncCurrentStudentSnapshot() {
  if (!AUTH_STATE.user || AUTH_STATE.user.role !== "student") return;
  const rec = ensureStudentRecord(AUTH_STATE.user.id);
  if (typeof computeScores === "function") {
    rec.progress = computeScores().overall;
  }
  if (typeof getStationProgress === "function") {
    rec.litCount = ["beijing", "jeddah", "riyadh", "jakarta"].filter(id => getStationProgress(id).lit).length;
  }
  rec.lastActive = formatNow();
}

function startPracticeTimer() {
  if (AUTH_STATE.timerHandle) clearInterval(AUTH_STATE.timerHandle);
  AUTH_STATE.timerHandle = setInterval(() => {
    if (!AUTH_STATE.user || AUTH_STATE.user.role !== "student") return;
    if (document.visibilityState !== "visible") return;
    const rec = ensureStudentRecord(AUTH_STATE.user.id);
    rec.totalSec += 1;
    if (window.STATE && (STATE.view === "ch1" || STATE.view === "ch2" || STATE.view === "ch3")) {
      rec.chSec[STATE.view] = (rec.chSec[STATE.view] || 0) + 1;
    }
    const chip = document.getElementById("userTimerText");
    if (chip) chip.textContent = formatDuration(rec.totalSec);
    if (rec.totalSec % 10 === 0) {
      syncCurrentStudentSnapshot();
      saveAuthDB();
    }
  }, 1000);
}

// -------------------------------------------------------------------------
// Auth Gate UI & Login / Register Handlers
// -------------------------------------------------------------------------
function renderAuthGate() {
  const gate = document.getElementById("authGate");
  if (!gate) return;
  if (AUTH_STATE.user) {
    gate.classList.add("hidden");
    updateTopUserBar();
    return;
  }
  gate.classList.remove("hidden");
  const isStu = AUTH_STATE.gateRole === "student";
  const isReg = AUTH_STATE.gateMode === "register";

  gate.innerHTML = `
    <div class="auth-card">
      <div class="auth-banner">
        <img src="assets/images/scene-solar-park.jpg" alt="Gulf Horizon Solar Park" />
        <div class="auth-banner-scrim"></div>
        <div class="auth-banner-text">
          <span class="brand-badge">SINOPOWER · 海外工程师项目</span>
          <h1>Global Engineer Academy</h1>
          <p>请先使用学号/工号登录，系统将自动记录你的学习轨迹、错题本与练习时长</p>
        </div>
      </div>

      <div class="auth-body">
        <div class="auth-role-tabs">
          <button class="auth-role-btn ${isStu ? "active" : ""}" onclick="setAuthGate('student', 'login')">👨‍🎓 学生入口 (学号+姓名)</button>
          <button class="auth-role-btn ${!isStu ? "active" : ""}" onclick="setAuthGate('teacher', 'login')">👩‍🏫 教师入口 (工号+姓名)</button>
        </div>

        <div class="auth-submode">
          <button class="auth-mode-link ${!isReg ? "active" : ""}" onclick="setAuthGate('${AUTH_STATE.gateRole}', 'login')">${isStu ? "学生登录" : "教师登录"}</button>
          <span>|</span>
          <button class="auth-mode-link ${isReg ? "active" : ""}" onclick="setAuthGate('${AUTH_STATE.gateRole}', 'register')">${isStu ? "学生注册" : "新教师注册"}</button>
        </div>

        <form onsubmit="handleAuthSubmit(event)" class="auth-form">
          <div class="auth-field">
            <label>${isStu ? "学号 (Student ID)" : "教师工号 (Teacher ID)"}</label>
            <input id="authIdInput" type="text" required placeholder="${isStu ? "例如：20240101" : "例如：T202501"}" />
          </div>
          <div class="auth-field">
            <label>${isStu ? "真实姓名 (Full Name)" : "教师姓名 (Teacher Name)"}</label>
            <input id="authNameInput" type="text" required placeholder="${isStu ? "例如：张明" : "例如：王老师"}" />
          </div>

          ${isStu ? `
            <div class="auth-field">
              <label>所属工程专业大类 (Engineering Track)</label>
              <select id="authMajorInput" style="width:100%;background:#081224;border:1px solid var(--border);border-radius:10px;padding:11px 13px;color:#fff;font-size:14.5px;font-family:inherit">
                <option value="energy">⚡ 电气与能源动力类（电气/电网/储能/能源/能动/应物）</option>
                <option value="mech">⚙️ 机械、智造、车辆与仪器类（机械/机卓/智造/车辆/仪器/力学）</option>
                <option value="civil">🏗️ 土木、建造、水利与工程管理类（土木/智建/建筑/城地/水文/工管/工卓）</option>
                <option value="chem">🧪 环境、化工与制药工程类（环境/给排水/化工/制药）</option>
                <option value="media">📦 印刷、包装与数字媒体工程类（印卓/包装/数字媒体）</option>
              </select>
            </div>
          ` : ""}

          ${isStu && isReg ? `
            <div class="auth-field">
              <label>班级 (Class)</label>
              <input id="authClassInput" type="text" placeholder="例如：机253 / 电气251 / 土木252" />
            </div>
          ` : ""}

          ${!isStu ? `
            <div class="auth-field">
              <label>教师通行码 (Passcode)</label>
              <input id="authPassInput" type="password" required value="SINOPOWER2025" placeholder="默认通行码：SINOPOWER2025" />
            </div>
          ` : ""}

          <div id="authErrorBox" class="auth-error hidden"></div>

          <button type="submit" class="btn btn-gold" style="width:100%;min-height:48px;font-size:15.5px">
            ${isReg ? (isStu ? "注册并进入学习沙盘 →" : "注册并进入教师管理后台 →") : (isStu ? "验证学号并开始学习 →" : "登录教师管理后台 →")}
          </button>
        </form>

        <div class="auth-hint-box">
          ${isStu ? `
            <div><strong>📌 当前准入模式：</strong>${AUTH_STATE.db.whitelistOnly ? "🔒 白名单模式（仅限教师已导入名单内的学生登录）" : "🔓 开放注册模式（支持学生自助注册）"}</div>
            <div style="margin-top:4px;color:var(--text-muted)">体验示例学号：<code>20240101</code> / <code>张明</code>（或由教师登录后台批量导入全班名单）</div>
          ` : `
            <div><strong>👩‍🏫 教师默认演示账号：</strong>工号 <code>T202501</code> · 姓名 <code>王老师</code> · 通行码 <code>SINOPOWER2025</code></div>
            <div style="margin-top:4px;color:var(--text-muted)">不同任课教师可点击上方“新教师注册”，用各自工号与姓名独立登录管理。</div>
          `}
        </div>
      </div>
    </div>
  `;
}

function setAuthGate(role, mode) {
  AUTH_STATE.gateRole = role;
  AUTH_STATE.gateMode = mode;
  renderAuthGate();
}

function showAuthError(msg) {
  const el = document.getElementById("authErrorBox");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const id = (document.getElementById("authIdInput")?.value || "").trim();
  const name = (document.getElementById("authNameInput")?.value || "").trim();
  if (!id || !name) {
    showAuthError("请完整填写编号和姓名！");
    return;
  }

  if (AUTH_STATE.gateRole === "student") {
    const selectedMajor = document.getElementById("authMajorInput")?.value || "energy";
    const found = AUTH_STATE.db.roster.find(r => r.id === id && r.name === name);
    if (AUTH_STATE.gateMode === "login") {
      if (AUTH_STATE.db.whitelistOnly && !found) {
        showAuthError("未在已导入的学生名单中找到该【学号+姓名】组合！请核对输入，或联系任课教师在后台导入名单。");
        return;
      }
      if (!AUTH_STATE.db.whitelistOnly && !found) {
        showAuthError("该学号尚未注册，请切换到【学生注册】完成首次登记。");
        return;
      }
      const detected = selectedMajor || (window.detectMajorFromClass ? detectMajorFromClass(found.className, found.major) : "energy");
      loginAsUser({ role: "student", id: found.id, name: found.name, className: found.className, major: found.major, majorTrack: detected });
    } else {
      if (AUTH_STATE.db.whitelistOnly && !found) {
        showAuthError("当前已开启【仅限名单内学生登录】，请让老师在后台导入您的学号与姓名，或关闭白名单限制。");
        return;
      }
      const className = (document.getElementById("authClassInput")?.value || "").trim() || "理工大二班";
      const trackObj = window.MAJOR_TRACKS && MAJOR_TRACKS[selectedMajor];
      if (!found) {
        AUTH_STATE.db.roster.push({ id, name, className, major: trackObj ? trackObj.name : "理工科", majorTrack: selectedMajor });
        saveAuthDB();
      }
      loginAsUser({ role: "student", id, name, className, major: trackObj ? trackObj.name : "理工科", majorTrack: selectedMajor });
    }
  } else {
    const pass = (document.getElementById("authPassInput")?.value || "").trim();
    if (pass !== TEACHER_PASSCODE) {
      showAuthError("教师通行码不正确（默认通行码为 SINOPOWER2025）。");
      return;
    }
    const existing = AUTH_STATE.db.teachers.find(t => t.id === id && t.name === name);
    if (AUTH_STATE.gateMode === "login" && !existing) {
      showAuthError("未找到该教师账号，请切换到【新教师注册】用工号与姓名完成登记。");
      return;
    }
    if (!existing) {
      AUTH_STATE.db.teachers.push({ id, name, dept: "海外工程师项目教师" });
      saveAuthDB();
    }
    loginAsUser({ role: "teacher", id, name, className: "教师管理端" });
  }
}

function loginAsUser(userObj) {
  AUTH_STATE.user = userObj;
  saveAuthDB();
  if (userObj.role === "student") {
    ensureStudentRecord(userObj.id);
    recordTrajectory("登录海外工程师实战沙盘", "LOGIN");
    if (typeof loadStateForUser === "function") loadStateForUser(userObj.id);
    if (userObj.majorTrack && typeof setMajorTrack === "function") setMajorTrack(userObj.majorTrack, true);
    startPracticeTimer();
  }
  renderAuthGate();
  updateTopUserBar();
  if (userObj.role === "teacher" && typeof navigateTo === "function") {
    navigateTo("admin");
  } else if (typeof renderApp === "function") {
    renderApp();
  }
  if (window.showToast) {
    showToast(`👋 欢迎回来，${userObj.name} (${userObj.id})！`);
  }
}

function logoutUser() {
  if (typeof stopAllAudio === "function") stopAllAudio();
  if (AUTH_STATE.user && AUTH_STATE.user.role === "student") {
    syncCurrentStudentSnapshot();
    recordTrajectory("退出登录", "LOGOUT");
  }
  AUTH_STATE.user = null;
  saveAuthDB();
  updateTopUserBar();
  renderAuthGate();
}

function updateTopUserBar() {
  const adminNav = document.getElementById("navAdminBtn");
  const userPill = document.getElementById("topUserPill");
  if (!AUTH_STATE.user) {
    if (adminNav) adminNav.classList.add("hidden");
    if (userPill) userPill.classList.add("hidden");
    return;
  }
  if (adminNav) adminNav.classList.toggle("hidden", AUTH_STATE.user.role !== "teacher");
  if (userPill) {
    userPill.classList.remove("hidden");
    const rec = AUTH_STATE.user.role === "student" ? ensureStudentRecord(AUTH_STATE.user.id) : null;
    userPill.innerHTML = `
      <span class="user-badge-name">${AUTH_STATE.user.role === "teacher" ? "👩‍🏫" : "👨‍🎓"} ${AUTH_STATE.user.name} (${AUTH_STATE.user.id})</span>
      ${rec ? `<span class="user-timer-tag" title="累计有效练习时长">⏱️ <b id="userTimerText">${formatDuration(rec.totalSec)}</b></span>` : ""}
      <button class="logout-mini-btn" onclick="logoutUser()" title="切换账号 / 退出登录">退出</button>
    `;
  }
}

// -------------------------------------------------------------------------
// CSV Download Helpers (Roster Template, Roster Backup, Class Analytics)
// -------------------------------------------------------------------------
function downloadCSVFile(filename, content) {
  const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadRosterTemplate() {
  const csv = [
    "学号,姓名,班级,专业方向",
    "20240101,张明,新能源2401,新能源科学与工程",
    "20240102,李思远,电气2402,电气工程及其自动化",
    "20240103,王欣怡,机械2401,机械设计制造及其自动化"
  ].join("\r\n");
  downloadCSVFile("student_roster_template.csv", csv);
  if (window.showToast) showToast("📥 已下载学生名单导入模板（Excel 可直接打开编辑）！");
}

function exportRepoRosterCSV() {
  const rows = ["学号,姓名,班级,专业方向"].concat(
    AUTH_STATE.db.roster.map(r => `${r.id},${r.name},${r.className || ""},${r.major || ""}`)
  );
  downloadCSVFile("roster.csv", rows.join("\r\n"));
  if (window.showToast) showToast("📤 已导出 roster.csv，上传替换 GitHub 仓库的 data/roster.csv 即可全班生效！");
}

function exportClassAnalyticsCSV() {
  const header = "学号,姓名,班级,综合进度(%),点亮站点数,累计练习时长,错题/不会题目数,高频错题详情,最近活跃时间";
  const rows = AUTH_STATE.db.roster.map(st => {
    const rec = AUTH_STATE.db.records[st.id] || { totalSec: 0, progress: 0, litCount: 0, mistakes: {}, lastActive: "尚未登录" };
    const mList = Object.values(rec.mistakes || {});
    const mDetail = mList.map(m => `${m.title}(${m.count}次)`).join(" | ").replace(/,/g, "；");
    return `${st.id},${st.name},${st.className || ""},${rec.progress || 0},${rec.litCount || 0}/4,${formatDuration(rec.totalSec)},${mList.length},"${mDetail}",${rec.lastActive || "尚未登录"}`;
  });
  downloadCSVFile(`overseas_engineer_analytics_${formatNow().slice(0, 10)}.csv`, [header].concat(rows).join("\r\n"));
  if (window.showToast) showToast("📊 已导出全班学情分析与练习时长报表 (CSV)！");
}

function exportMyStudyPacket() {
  if (!AUTH_STATE.user || AUTH_STATE.user.role !== "student") return;
  syncCurrentStudentSnapshot();
  const rec = ensureStudentRecord(AUTH_STATE.user.id);
  const packet = {
    student: AUTH_STATE.user,
    record: rec,
    exportedAt: formatNow()
  };
  const blob = new Blob([JSON.stringify(packet, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `study_record_${AUTH_STATE.user.id}_${AUTH_STATE.user.name}.json`;
  a.click();
  URL.revokeObjectURL(url);
  if (window.showToast) showToast("📤 已导出个人学习轨迹数据包，可直接发送给老师汇总！");
}

function handleRosterFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const added = mergeRosterRows(parseRosterText(reader.result));
    if (window.showToast) showToast(`✅ 成功导入 ${added} 名学生（当前名单共 ${AUTH_STATE.db.roster.length} 人）！`);
    renderApp();
  };
  reader.readAsText(file, "UTF-8");
}

function handlePasteRosterImport() {
  const txt = document.getElementById("pasteRosterInput")?.value || "";
  const rows = parseRosterText(txt);
  if (!rows.length) {
    if (window.showToast) showToast("未识别到有效名单，请按“学号,姓名,班级”格式每行粘贴一人~");
    return;
  }
  const added = mergeRosterRows(rows);
  if (window.showToast) showToast(`✅ 批量导入成功！新增/更新 ${added} 名学生。`);
  renderApp();
}

function mergeRosterRows(rows) {
  let count = 0;
  rows.forEach(r => {
    const idx = AUTH_STATE.db.roster.findIndex(x => x.id === r.id);
    if (idx !== -1) AUTH_STATE.db.roster[idx] = r;
    else AUTH_STATE.db.roster.push(r);
    count += 1;
  });
  saveAuthDB();
  return count;
}

function removeRosterStudent(id) {
  AUTH_STATE.db.roster = AUTH_STATE.db.roster.filter(x => x.id !== id);
  saveAuthDB();
  renderApp();
}

function handleStudentPacketImport(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  let imported = 0;
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (data.student && data.student.id && data.record) {
          mergeRosterRows([data.student]);
          AUTH_STATE.db.records[data.student.id] = data.record;
          saveAuthDB();
          imported += 1;
          if (imported === files.length) {
            if (window.showToast) showToast(`✅ 已成功汇总 ${imported} 份学生学习轨迹数据包！`);
            renderApp();
          }
        }
      } catch (_) {}
    };
    reader.readAsText(file, "UTF-8");
  });
}

// -------------------------------------------------------------------------
// TEACHER ADMIN CONSOLE VIEW
// -------------------------------------------------------------------------
window.renderAdminView = function () {
  if (!AUTH_STATE.user || AUTH_STATE.user.role !== "teacher") {
    return `<div class="card"><h2>🔒 仅限教师账号访问</h2><p>请退出后使用教师工号登录管理后台。</p></div>`;
  }

  const roster = AUTH_STATE.db.roster;
  const records = AUTH_STATE.db.records;
  const activeStudents = roster.filter(s => records[s.id] && records[s.id].totalSec > 0);
  const avgSec = activeStudents.length
    ? Math.round(activeStudents.reduce((acc, s) => acc + (records[s.id].totalSec || 0), 0) / activeStudents.length)
    : 0;

  // Aggregate class-wide mistakes
  const mistakeAgg = {};
  Object.values(records).forEach(rec => {
    Object.entries(rec.mistakes || {}).forEach(([k, m]) => {
      if (!mistakeAgg[k]) mistakeAgg[k] = { title: m.title, chapter: m.chapter, totalCount: 0, students: 0 };
      mistakeAgg[k].totalCount += m.count;
      mistakeAgg[k].students += 1;
    });
  });
  const topMistakes = Object.values(mistakeAgg).sort((a, b) => b.totalCount - a.totalCount).slice(0, 6);

  let tabBody = "";
  if (AUTH_STATE.adminTab === "roster") {
    tabBody = `
      <div class="grid-2">
        <div class="card card-gold">
          <div class="eyebrow">STEP 1 · STUDENT ROSTER IMPORT</div>
          <h3 style="margin-bottom:8px">📥 批量导入学生名单（CSV / Excel 粘贴）</h3>
          <p style="font-size:14px;color:var(--text-muted);margin-bottom:12px">先下载模板用 Excel 填好全班【学号、姓名、班级】，再上传 CSV 或直接复制粘贴进来。</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">
            <button class="btn btn-gold btn-sm" onclick="downloadRosterTemplate()">📄 下载学生名单导入模板 (.csv)</button>
            <label class="btn btn-cyan btn-sm" style="cursor:pointer">
              📤 上传 CSV 名单文件
              <input type="file" accept=".csv,.txt" style="display:none" onchange="handleRosterFileUpload(event)" />
            </label>
            <button class="btn btn-outline btn-sm" onclick="exportRepoRosterCSV()">💾 导出 roster.csv（同步到 GitHub）</button>
          </div>
          <textarea class="rewrite-area" id="pasteRosterInput" style="min-height:95px" placeholder="也可以直接从 Excel 复制粘贴（每行一人，逗号或制表符分隔）：&#10;20240201,赵子涵,自动化2401,自动化&#10;20240202,刘宇航,能源2402,能源与动力工程"></textarea>
          <button class="btn btn-outline btn-sm" style="margin-top:8px" onclick="handlePasteRosterImport()">＋ 批量粘贴导入</button>
        </div>

        <div class="card">
          <div class="eyebrow">ACCESS CONTROL · 登录准入控制</div>
          <h3 style="margin-bottom:10px">🔐 学生登录权限与教师团队</h3>
          <div class="ab-card">
            <label style="display:flex;align-items:center;gap:10px;cursor:pointer;font-size:15px;font-weight:700">
              <input type="checkbox" ${AUTH_STATE.db.whitelistOnly ? "checked" : ""} onchange="AUTH_STATE.db.whitelistOnly=this.checked;saveAuthDB();renderApp()" style="width:18px;height:18px" />
              开启白名单准入（仅限已导入名单内的学生凭学号+姓名登录）
            </label>
            <p style="font-size:13px;color:var(--text-muted);margin-top:6px">取消勾选则允许大二学生自行输入学号、姓名和班级注册登录。</p>
          </div>
          <div class="ab-card">
            <strong style="font-size:14px;color:var(--gold-bright)">已登记教师 (${AUTH_STATE.db.teachers.length} 位)：</strong>
            <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:8px">
              ${AUTH_STATE.db.teachers.map(t => `<span class="meta-tag">👩‍🏫 ${t.name} (${t.id})</span>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:18px">
        <h3 style="margin-bottom:12px">📋 当前生效学生名单（共 ${roster.length} 人）</h3>
        <div class="table-scroll">
          <table class="admin-table">
            <thead><tr><th>学号</th><th>姓名</th><th>班级</th><th>专业方向</th><th>操作</th></tr></thead>
            <tbody>
              ${roster.map(r => `
                <tr>
                  <td><code>${r.id}</code></td>
                  <td><strong>${r.name}</strong></td>
                  <td>${r.className || "-"}</td>
                  <td>${r.major || "-"}</td>
                  <td><button class="star-btn" onclick="removeRosterStudent('${r.id}')">移除</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (AUTH_STATE.adminTab === "analytics") {
    const detailId = AUTH_STATE.selectedStudentDetail;
    const detailStudent = roster.find(r => r.id === detailId);
    const detailRec = detailId ? records[detailId] : null;

    tabBody = `
      <div class="grid-3" style="margin-bottom:18px">
        <div class="card"><div class="eyebrow">ROSTER SIZE</div><div style="font-size:30px;font-weight:800;color:var(--gold-bright)">${roster.length} 人</div><div style="font-size:13px;color:var(--text-muted)">已活跃 ${activeStudents.length} 人</div></div>
        <div class="card"><div class="eyebrow">AVG PRACTICE TIME</div><div style="font-size:30px;font-weight:800;color:var(--cyan)">${formatDuration(avgSec)}</div><div style="font-size:13px;color:var(--text-muted)">活跃学生平均练习时长</div></div>
        <div class="card"><div class="eyebrow">TRACKED WEAK POINTS</div><div style="font-size:30px;font-weight:800;color:var(--coral)">${topMistakes.length} 项</div><div style="font-size:13px;color:var(--text-muted)">已捕获高频错题与难点</div></div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <h3>📊 学生学习轨迹、练习时长与错题统计</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <label class="btn btn-outline btn-sm" style="cursor:pointer">
              📥 汇总学生数据包 (.json)
              <input type="file" accept=".json" multiple style="display:none" onchange="handleStudentPacketImport(event)" />
            </label>
            <button class="btn btn-gold btn-sm" onclick="exportClassAnalyticsCSV()">📊 导出全班学情报表 (.csv)</button>
          </div>
        </div>
        <div class="table-scroll">
          <table class="admin-table">
            <thead><tr><th>学号</th><th>姓名</th><th>班级</th><th>进度</th><th>点亮地图</th><th>练习时长</th><th>错题/难点</th><th>最近活跃</th><th>详情</th></tr></thead>
            <tbody>
              ${roster.map(st => {
                const rec = records[st.id] || { totalSec: 0, progress: 0, litCount: 0, mistakes: {}, lastActive: "未登录" };
                const mCount = Object.keys(rec.mistakes || {}).length;
                return `
                  <tr>
                    <td><code>${st.id}</code></td>
                    <td><strong>${st.name}</strong></td>
                    <td>${st.className || "-"}</td>
                    <td><span style="color:var(--gold-bright);font-weight:700">${rec.progress || 0}%</span></td>
                    <td>${rec.litCount || 0}/4 站</td>
                    <td>${formatDuration(rec.totalSec)}</td>
                    <td><span style="color:${mCount > 0 ? "var(--coral)" : "var(--emerald)"};font-weight:700">${mCount} 题</span></td>
                    <td style="font-size:12.5px;color:var(--text-muted)">${rec.lastActive || "未登录"}</td>
                    <td><button class="play-line-btn" onclick="AUTH_STATE.selectedStudentDetail='${st.id}';renderApp()">查看轨迹</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      ${detailStudent ? `
        <div class="card card-gold" style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h3>🔍 ${detailStudent.name} (${detailStudent.id}) — 个人学习轨迹与不会的题目</h3>
            <button class="btn btn-outline btn-sm" onclick="AUTH_STATE.selectedStudentDetail=null;renderApp()">关闭</button>
          </div>
          ${!detailRec ? `<p style="color:var(--text-muted)">该学生尚未开始练习。</p>` : `
            <div class="grid-2">
              <div>
                <h4 style="color:var(--coral);margin-bottom:8px">❌ 错题与标记不会的题目 (${Object.keys(detailRec.mistakes || {}).length})</h4>
                ${Object.values(detailRec.mistakes || {}).length ? Object.values(detailRec.mistakes).map(m => `
                  <div class="ab-card" style="padding:12px">
                    <strong>[${m.chapter}] ${m.title}</strong> <span style="color:var(--coral)">（出错 ${m.count} 次）</span>
                    <div style="font-size:13px;color:var(--text-muted);margin-top:4px">${m.hint} · ${m.lastTime}</div>
                  </div>
                `).join("") : `<p style="color:var(--emerald)">暂无错题记录！</p>`}
              </div>
              <div>
                <h4 style="color:var(--cyan);margin-bottom:8px">🧭 最近学习轨迹 (累计 ${formatDuration(detailRec.totalSec)})</h4>
                ${(detailRec.trajectory || []).slice(0, 12).map(t => `
                  <div style="font-size:13.5px;padding:6px 0;border-bottom:1px solid var(--border)">
                    <span style="color:var(--text-dim)">${t.time}</span> · <span style="color:var(--gold-bright)">[${t.chapter}]</span> ${t.action}
                  </div>
                `).join("")}
              </div>
            </div>
          `}
        </div>
      ` : ""}

      <div class="card">
        <h3 style="margin-bottom:10px">🔥 全班高频错题 / 难点排行榜（课堂重点讲评依据）</h3>
        ${topMistakes.length ? topMistakes.map((m, i) => `
          <div class="order-item">
            <div><strong>#${i + 1} [${m.chapter}] ${m.title}</strong></div>
            <span class="meta-tag" style="color:var(--coral)">${m.students} 人出错 · 共 ${m.totalCount} 次</span>
          </div>
        `).join("") : `<p style="color:var(--text-muted)">学生开始答题后，这里会自动汇总全班最容易出错的题目。</p>`}
      </div>
    `;
  } else {
    tabBody = `
      <div class="card card-gold">
        <div class="eyebrow">GITHUB PAGES + OPTIONAL REAL-TIME CLOUD SYNC</div>
        <h3 style="margin-bottom:8px">☁️ GitHub Pages 静态部署与跨设备云同步说明</h3>
        <p style="font-size:14.5px;color:#cbd5e1;margin-bottom:14px">
          GitHub Pages 本身是免费静态托管，已支持：<strong>① 将 <code>data/roster.csv</code> 放入仓库实现全班统一白名单</strong>；<strong>② 学生在自己手机/电脑自动记录轨迹、错题与时长，并一键导出 JSON 发给老师批量汇总</strong>。<br/>
          如果您希望<strong>上百名学生在各自手机做题时，老师电脑端实时自动看到全班数据</strong>，只需配置免费 Supabase 云数据库即可无缝开启云同步：
        </p>
        <div class="slot-grid">
          <div class="slot-box">
            <label>SUPABASE PROJECT URL</label>
            <input id="sbUrlInput" class="rewrite-area" style="min-height:42px" value="${AUTH_STATE.db.cloud.supabaseUrl || ""}" placeholder="https://xxxx.supabase.co" />
          </div>
          <div class="slot-box">
            <label>SUPABASE ANON KEY</label>
            <input id="sbKeyInput" class="rewrite-area" style="min-height:42px" value="${AUTH_STATE.db.cloud.supabaseKey || ""}" placeholder="eyJhbGciOi..." />
          </div>
        </div>
        <button class="btn btn-gold btn-sm" onclick="saveCloudConfig()">💾 保存云端配置</button>
      </div>
    `;
  }

  return `
    <div class="card card-gold" style="margin-bottom:18px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div>
          <div class="eyebrow">TEACHER ADMIN CONSOLE · 教师管理与学情分析后台</div>
          <h1 style="font-size:26px">欢迎，${AUTH_STATE.user.name}（工号 ${AUTH_STATE.user.id}）</h1>
        </div>
        <button class="btn btn-outline btn-sm" onclick="navigateTo('home')">👀 切换到学生端预览</button>
      </div>
    </div>

    <div class="subtabs">
      <button class="subtab ${AUTH_STATE.adminTab === "roster" ? "active" : ""}" onclick="AUTH_STATE.adminTab='roster';renderApp()">📋 学生名单管理与导入</button>
      <button class="subtab ${AUTH_STATE.adminTab === "analytics" ? "active" : ""}" onclick="AUTH_STATE.adminTab='analytics';renderApp()">📊 全班学情、错题与时长</button>
      <button class="subtab ${AUTH_STATE.adminTab === "cloud" ? "active" : ""}" onclick="AUTH_STATE.adminTab='cloud';renderApp()">☁️ GitHub 与云同步配置</button>
    </div>
    ${tabBody}
  `;
};

function saveCloudConfig() {
  AUTH_STATE.db.cloud.supabaseUrl = (document.getElementById("sbUrlInput")?.value || "").trim();
  AUTH_STATE.db.cloud.supabaseKey = (document.getElementById("sbKeyInput")?.value || "").trim();
  saveAuthDB();
  if (window.showToast) showToast("✅ 云端同步配置已保存！");
}

// Initialize auth DB on load
loadAuthDB();
fetchRepoRosterCSV();
