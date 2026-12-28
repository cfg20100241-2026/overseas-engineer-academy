// Overseas Engineer Academy — Interactive 3-Chapter Web Application
// Supports authentic UK & US Neural MP3 voices, visual-novel dialogue theaters, and hands-on STEM exercises

// Merge Chapters 4-8 data into COURSE_DATA when loaded
if (window.COURSE_DATA && window.EXTRA_CHARACTERS) {
  Object.assign(COURSE_DATA.characters, window.EXTRA_CHARACTERS);
}
if (window.COURSE_DATA && window.EXTRA_DIALOGUES) {
  Object.assign(COURSE_DATA.dialogues, window.EXTRA_DIALOGUES);
}
if (window.COURSE_DATA && window.EXTRA_CHAPTERS) {
  Object.assign(COURSE_DATA, window.EXTRA_CHAPTERS);
}
if (window.COURSE_DATA && window.CHAPTER8_CHARACTERS) {
  Object.assign(COURSE_DATA.characters, window.CHAPTER8_CHARACTERS);
}
if (window.COURSE_DATA && window.CHAPTER8_DIALOGUES) {
  Object.assign(COURSE_DATA.dialogues, window.CHAPTER8_DIALOGUES);
}
if (window.COURSE_DATA && window.CHAPTER8_DATA) {
  COURSE_DATA.chapter8 = window.CHAPTER8_DATA;
}

const STATE = {
  view: "home",
  accent: "uk", // "uk" | "us"
  majorTrack: "energy", // "energy" | "mech" | "civil" | "chem" | "media"
  rewriteMode: "major", // "major" | "common"
  speed: 1.0,
  hideCn: false,
  sidebarOpen: window.innerWidth >= 1040 && !document.body.classList.contains("app-mobile-mode"),
  expandedCh: "ch1",
  selectedMapNode: "beijing", // "beijing" | "jeddah" | "riyadh" | "jakarta"
  litOverrides: {}, // allows demo/manual lighting of chapters on the map
  tourTimer: null,
  ch1Step: 0,
  ch2Step: 0,
  ch3Step: 0,
  ch4Step: 0,
  ch5Step: 0,
  ch6Step: 0,
  ch7Step: 0,
  ch8Step: 0,
  ch1ResumeTab: "order",
  ch1LetterTab: "rewrite",
  ch2IntroTab: "proc",
  ch2WriteTab: "email",
  ch3IntroTab: "pipe",
  ch4Doc: "p1",
  ch5Doc: "d1",
  ch6Doc: "m1",
  ch7Doc: "h1",
  ch8Doc: "c8_1",
  ch4Quiz: {},
  ch5Quiz: {},
  ch6Quiz: {},
  ch7Quiz: {},
  ch8Quiz: {},
  extraWriteDone: {},
  lastLocation: null, // { view, step, label }
  visitedTasks: {},   // { "ch1_0": true, ... }
  vocabQuiz: { active: false, ch: 1, idx: 0, score: 0, answered: null, showWord: false },
  // Interactive progress tracking
  playedLines: new Set(),
  ch1Order: [],
  ch1OrderDone: false,
  ch1ABDone: {},
  ch1Verb: "Design",
  ch1SavedBullets: [
    "Led a 5-person cross-disciplinary team through full-cycle design of a 500 kW rooftop PV system, delivering 2 weeks ahead of schedule."
  ],
  ch1JuryDone: {},
  ch1CLOrder: [],
  ch1CLMatches: {},
  ch1CLSelectedFn: null,
  ch1RewriteDone: false,
  ch1Dilemmas: {},
  ch1CultureDone: {},
  ch2LetterSec: "sec1",
  ch2ClauseMatches: {},
  ch2ClauseSelectedFn: null,
  ch2EmailDone: false,
  ch2Quiz: {},
  ch3LOIChoices: { opening: 1, scope: 1, commitment: 1, action: 1 },
  ch3Etiquette: {},
  // Audio & student-centered learning features
  rolePlayScenes: {}, // { sceneId: boolean }
  rolePlayBlind: {},  // { sceneId: boolean } false = 看着原句跟读(默认), true = 脱稿挑战(隐藏原句)
  revealedLines: {},  // { lineId: boolean }
  speechResults: {},  // { lineId: { text, hits, total } }
  recordingLineId: null,
  recognition: null,
  phrasebook: [],     // [{ id, en, cn, tag }]
  currentAudio: null,
  autoPlaySceneId: null,
  autoPlayIdx: -1,
  activeLineId: null,
  activeSpeakerId: null
};

const STORAGE_KEY = "sinopower_overseas_engineer_v2";

function getStorageKey() {
  const uid = (window.AUTH_STATE && AUTH_STATE.user) ? `${AUTH_STATE.user.role}_${AUTH_STATE.user.id}` : "guest";
  return `${STORAGE_KEY}_${uid}`;
}

function saveState() {
  try {
    const payload = {
      accent: STATE.accent,
      majorTrack: STATE.majorTrack,
      litOverrides: STATE.litOverrides,
      playedLines: Array.from(STATE.playedLines),
      ch1Order: STATE.ch1Order,
      ch1OrderDone: STATE.ch1OrderDone,
      ch1ABDone: STATE.ch1ABDone,
      ch1SavedBullets: STATE.ch1SavedBullets,
      ch1JuryDone: STATE.ch1JuryDone,
      ch1CLOrder: STATE.ch1CLOrder,
      ch1CLMatches: STATE.ch1CLMatches,
      ch1RewriteDone: STATE.ch1RewriteDone,
      ch1Dilemmas: STATE.ch1Dilemmas,
      ch1CultureDone: STATE.ch1CultureDone,
      ch2ClauseMatches: STATE.ch2ClauseMatches,
      ch2EmailDone: STATE.ch2EmailDone,
      ch2Quiz: STATE.ch2Quiz,
      ch3LOIChoices: STATE.ch3LOIChoices,
      ch3Etiquette: STATE.ch3Etiquette,
      ch1Step: STATE.ch1Step,
      ch2Step: STATE.ch2Step,
      ch3Step: STATE.ch3Step,
      ch4Step: STATE.ch4Step,
      ch5Step: STATE.ch5Step,
      ch6Step: STATE.ch6Step,
      ch7Step: STATE.ch7Step,
      ch4Quiz: STATE.ch4Quiz,
      ch5Quiz: STATE.ch5Quiz,
      ch6Quiz: STATE.ch6Quiz,
      ch7Quiz: STATE.ch7Quiz,
      lastLocation: STATE.lastLocation,
      visitedTasks: STATE.visitedTasks,
      phrasebook: STATE.phrasebook
    };
    localStorage.setItem(getStorageKey(), JSON.stringify(payload));
  } catch (_) {}
}

function resetInMemoryProgress() {
  STATE.litOverrides = {};
  STATE.playedLines = new Set();
  STATE.ch1Order = [];
  STATE.ch1OrderDone = false;
  STATE.ch1ABDone = {};
  STATE.ch1SavedBullets = ["Led a 5-person cross-disciplinary team through full-cycle design of a 500 kW rooftop PV system, delivering 2 weeks ahead of schedule."];
  STATE.ch1JuryDone = {};
  STATE.ch1CLOrder = [];
  STATE.ch1CLMatches = {};
  STATE.ch1RewriteDone = false;
  STATE.ch1Dilemmas = {};
  STATE.ch1CultureDone = {};
  STATE.ch2ClauseMatches = {};
  STATE.ch2EmailDone = false;
  STATE.ch2Quiz = {};
  STATE.ch3LOIChoices = { opening: 1, scope: 1, commitment: 1, action: 1 };
  STATE.ch3Etiquette = {};
  STATE.phrasebook = [];
}

function loadStateForUser() {
  resetInMemoryProgress();
  loadState();
}

function loadState() {
  try {
    const raw = localStorage.getItem(getStorageKey());
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.accent) STATE.accent = data.accent;
    if (data.majorTrack && window.MAJOR_TRACKS && MAJOR_TRACKS[data.majorTrack]) STATE.majorTrack = data.majorTrack;
    if (data.litOverrides) STATE.litOverrides = data.litOverrides;
    if (Array.isArray(data.playedLines)) STATE.playedLines = new Set(data.playedLines);
    if (Array.isArray(data.ch1Order)) STATE.ch1Order = data.ch1Order;
    if (data.ch1OrderDone) STATE.ch1OrderDone = data.ch1OrderDone;
    if (data.ch1ABDone) STATE.ch1ABDone = data.ch1ABDone;
    if (Array.isArray(data.ch1SavedBullets) && data.ch1SavedBullets.length) STATE.ch1SavedBullets = data.ch1SavedBullets;
    if (data.ch1JuryDone) STATE.ch1JuryDone = data.ch1JuryDone;
    if (Array.isArray(data.ch1CLOrder)) STATE.ch1CLOrder = data.ch1CLOrder;
    if (data.ch1CLMatches) STATE.ch1CLMatches = data.ch1CLMatches;
    if (data.ch1RewriteDone) STATE.ch1RewriteDone = data.ch1RewriteDone;
    if (data.ch1Dilemmas) STATE.ch1Dilemmas = data.ch1Dilemmas;
    if (data.ch1CultureDone) STATE.ch1CultureDone = data.ch1CultureDone;
    if (data.ch2ClauseMatches) STATE.ch2ClauseMatches = data.ch2ClauseMatches;
    if (data.ch2EmailDone) STATE.ch2EmailDone = data.ch2EmailDone;
    if (data.ch2Quiz) STATE.ch2Quiz = data.ch2Quiz;
    if (data.ch3LOIChoices) STATE.ch3LOIChoices = data.ch3LOIChoices;
    if (data.ch3Etiquette) STATE.ch3Etiquette = data.ch3Etiquette;
    if (typeof data.ch1Step === "number") STATE.ch1Step = data.ch1Step;
    if (typeof data.ch2Step === "number") STATE.ch2Step = data.ch2Step;
    if (typeof data.ch3Step === "number") STATE.ch3Step = data.ch3Step;
    if (typeof data.ch4Step === "number") STATE.ch4Step = data.ch4Step;
    if (typeof data.ch5Step === "number") STATE.ch5Step = data.ch5Step;
    if (typeof data.ch6Step === "number") STATE.ch6Step = data.ch6Step;
    if (typeof data.ch7Step === "number") STATE.ch7Step = data.ch7Step;
    if (data.ch4Quiz) STATE.ch4Quiz = data.ch4Quiz;
    if (data.ch5Quiz) STATE.ch5Quiz = data.ch5Quiz;
    if (data.ch6Quiz) STATE.ch6Quiz = data.ch6Quiz;
    if (data.ch7Quiz) STATE.ch7Quiz = data.ch7Quiz;
    if (data.lastLocation) STATE.lastLocation = data.lastLocation;
    if (data.visitedTasks) STATE.visitedTasks = data.visitedTasks;
    if (Array.isArray(data.phrasebook)) STATE.phrasebook = data.phrasebook;
  } catch (_) {}
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("studentToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
}

function copyText(text, label = "内容") {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`✅ 已复制${label}到剪贴板，可直接粘贴到简历/邮件！`));
  } else {
    showToast(`✅ ${label}已准备好，可手动复制`);
  }
}

// Inline Engineering Term Glossary (Hover / Click for instant Chinese gloss)
const INLINE_GLOSSARY = {
  "PVsyst": "PVsyst：行业标准光伏发电系统仿真软件",
  "bifacial": "双面发电组件：正反两面均可吸收太阳光与地面反射光",
  "mono-PERC": "单晶 PERC 钝化发射极背面电池技术",
  "MPPT": "MPPT：最大功率点跟踪，提升逆变器发电效率",
  "PR": "PR (Performance Ratio)：光伏电站性能比，衡量实际与理论发电比值",
  "Temperature derating": "温度降额：沙漠高温导致光伏电池输出功率下降",
  "Soiling": "积灰损耗：沙尘覆盖光伏板造成的发电损失",
  "EPC": "EPC：设计-采购-施工总承包模式",
  "HSE": "HSE：健康、安全与环境管理体系（海外工程绝对红线）",
  "Iqama": "Iqama：沙特阿拉伯合法居留许可卡（抵沙 90 天内办理）",
  "Ramadan": "斋月：伊斯兰教神圣月份，工作时间缩短，须尊重当地习俗",
  "PPA": "PPA (Power Purchase Agreement)：长期购电协议（如 25 年）",
  "vertical integration": "垂直整合：自产组件、支架、逆变器的全产业链优势",
  "tariff": "上网电价（电力工程语境指电价，非海关关税！）",
  "NREP": "NREP：沙特国家可再生能源计划",
  "Inshallah": "Inshallah：阿拉伯语“如真主意愿”，中东商务高频礼貌用语",
  "As-salamu alaykum": "As-salamu alaykum：阿拉伯语“祝您平安”（正式问候）",
  "Ma'a as-salamah": "Ma'a as-salamah：阿拉伯语“祝一路平安”（礼貌道别）"
};

function highlightEngineeringTerms(text) {
  let out = text;
  Object.keys(INLINE_GLOSSARY).forEach(term => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(`\\b(${escaped})\\b`, "i");
    const gloss = INLINE_GLOSSARY[term].replace(/'/g, "\\'");
    out = out.replace(rx, `<span class="term-hl" title="${INLINE_GLOSSARY[term]}" onclick="event.stopPropagation(); showToast('💡 ${gloss}')">$1</span>`);
  });
  return out;
}

function extractKeywords(text) {
  const stop = new Set(["the","and","for","with","that","this","from","your","have","will","about","into","their","they","them","would","could","should","what","when","where","which","there","here","been","were","also","more","than","very","just","only","some","most","such","make","like","need","want","know","well","good","thank","please","morning","afternoon"]);
  const words = (text.match(/[A-Za-z0-9%-]{4,}/g) || []).filter(w => !stop.has(w.toLowerCase()));
  const unique = [];
  for (const w of words) {
    const lw = w.toLowerCase();
    if (!unique.some(u => u.toLowerCase() === lw)) unique.push(w);
    if (unique.length >= 4) break;
  }
  return unique;
}

// ============================================================
// POCKET PHRASEBOOK (Student Reusable Cheat Sheet)
// ============================================================
function updatePhrasebookBadge() {
  const b = document.getElementById("pbCountBadge");
  if (b) b.textContent = STATE.phrasebook.length;
}

function togglePhrasebook() {
  const drawer = document.getElementById("pbDrawer");
  const backdrop = document.getElementById("pbBackdrop");
  const isOpen = !drawer.classList.contains("hidden");
  drawer.classList.toggle("hidden", isOpen);
  backdrop.classList.toggle("hidden", isOpen);
  if (!isOpen) renderPhrasebookBody();
}

function toggleStarPhrase(id, en, cn, tag) {
  const idx = STATE.phrasebook.findIndex(x => x.id === id);
  if (idx !== -1) {
    STATE.phrasebook.splice(idx, 1);
    showToast("已从口袋表达本移除");
  } else {
    STATE.phrasebook.push({ id, en, cn, tag });
    showToast("⭐ 已收藏到右上角【口袋本】，考前/面试前可一键复制！");
  }
  saveState();
  updatePhrasebookBadge();
  renderApp();
}

function renderPhrasebookBody() {
  const body = document.getElementById("pbBody");
  if (!body) return;
  if (!STATE.phrasebook.length) {
    body.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:40px 10px;font-size:13px">口袋本还是空的~<br/>在对话剧场或词汇卡里点击 <strong>⭐ 收藏</strong>，就能把最地道、最好用的工程英语装进这里！</div>`;
    return;
  }
  body.innerHTML = STATE.phrasebook.map(item => `
    <div class="pb-item">
      <div style="font-size:11px;color:var(--gold-bright);margin-bottom:4px">${item.tag}</div>
      <div class="pb-item-en">${item.en}</div>
      <div class="pb-item-cn">${item.cn}</div>
      <div style="display:flex;gap:8px">
        <button class="play-line-btn" onclick="playAudioItem('${item.id}', 'li_wei', '${item.en.replace(/'/g, "\\'")}', null)">🔊 朗读</button>
        <button class="star-btn" onclick="copyText('${item.en.replace(/'/g, "\\'")}', '该英文句式')">📋 复制</button>
        <button class="star-btn" onclick="toggleStarPhrase('${item.id}','','',''); renderPhrasebookBody()">移除</button>
      </div>
    </div>
  `).join("");
}

function copyAllPhrasebook() {
  if (!STATE.phrasebook.length) {
    showToast("口袋本还没有收藏句子哦！");
    return;
  }
  const text = STATE.phrasebook.map((x, i) => `${i + 1}. [${x.tag}] ${x.en}\n   ${x.cn}`).join("\n\n");
  copyText(text, `全部 ${STATE.phrasebook.length} 条收藏句式`);
}

function clearPhrasebook() {
  STATE.phrasebook = [];
  saveState();
  updatePhrasebookBadge();
  renderPhrasebookBody();
  showToast("已清空口袋表达本");
}

// ============================================================
// ROLE-PLAY SPEAKING COACH (Mic + Self-Audio Replay + 0-100 Score)
// ============================================================
const ORAL_MEDIA = {
  recorder: null,
  chunks: [],
  stream: null,
  audioUrls: {}, // lineId -> blob objectURL for student's own voice replay
  waitingLineId: null
};

function toggleRolePlay(sceneId) {
  stopAllAudio();
  STATE.rolePlayScenes[sceneId] = !STATE.rolePlayScenes[sceneId];
  const on = STATE.rolePlayScenes[sceneId];
  const protagonist = getStudentRoleForScene(sceneId).label;
  ORAL_MEDIA.waitingLineId = null;
  showToast(on ? `🎤 已进入角色扮演模式！点【▶ 开始实战对练】，对手说完会自动停在 ${protagonist} 等你开口~` : "已切回普通精听剧场模式");
  renderApp();
}

function isHeavyPVJargonLine(text) {
  return /\b(mono-PERC|MPPT|PVsyst|bifacial|aerosol|derating|string sizing|sub-arrays|inverters|soiling|550 W|380 kV)\b/i.test(text || "");
}

function toggleRolePlayBlind(sceneId) {
  STATE.rolePlayBlind[sceneId] = !STATE.rolePlayBlind[sceneId];
  showToast(STATE.rolePlayBlind[sceneId] ? "🚀 已切为【脱稿挑战】：隐藏原句，凭关键词自己说！" : "🌱 已切为【看着原句跟读】：一边看词一边练地道发音与流畅度！");
  renderApp();
}

function updateSpeakingUIInPlace(lineId, sceneId, nextLineIdx) {
  const btn = document.getElementById(`rec-btn-${lineId}`);
  const isRec = STATE.recordingLineId === lineId;
  if (btn) {
    const defaultLabel = btn.dataset.defaultLabel || "🎤 开始跟读录音";
    btn.textContent = isRec ? "⏹ 说完了，结束录音并评分" : defaultLabel;
    btn.classList.toggle("btn-gold", isRec);
    btn.classList.toggle("btn-cyan", !isRec);
  }
  const resBox = document.getElementById(`oral-res-${lineId}`);
  if (resBox) {
    const sr = STATE.speechResults[lineId];
    resBox.innerHTML = renderOralResultCard(lineId, sr, sceneId, nextLineIdx);
  }
  updateProgressChip();
  renderSidebar();
}

function toggleRevealLine(lineId) {
  STATE.revealedLines[lineId] = !STATE.revealedLines[lineId];
  const prevY = window.scrollY;
  const feed = document.querySelector(".dialogue-feed");
  const prevFeedTop = feed ? feed.scrollTop : 0;
  renderApp();
  const feed2 = document.querySelector(".dialogue-feed");
  if (feed2) feed2.scrollTop = prevFeedTop;
  window.scrollTo(0, prevY);
}

function evaluateSpokenEnglish(spokenText, targetText, customKws) {
  const spokenClean = (spokenText || "").trim();
  const spokenLower = spokenClean.toLowerCase();
  const kws = (customKws && customKws.length) ? customKws : extractKeywords(targetText);
  const hits = [];
  const missed = [];
  kws.forEach(k => {
    const token = k.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
    const firstWord = token.split(/\s+/)[0];
    if (token && (spokenLower.includes(token) || (firstWord.length >= 4 && spokenLower.includes(firstWord)))) {
      hits.push(k);
    } else {
      missed.push(k);
    }
  });

  const stop = new Set(["the","and","for","with","that","this","from","your","have","will","are","was","were","you","our","not","but","can","all","one","very"]);
  const targetWords = Array.from(new Set((targetText.toLowerCase().match(/[a-z0-9]{3,}/g) || []).filter(w => !stop.has(w))));
  const spokenWords = new Set((spokenLower.match(/[a-z0-9]{3,}/g) || []).filter(w => !stop.has(w)));
  let overlap = 0;
  targetWords.forEach(w => { if (spokenWords.has(w)) overlap += 1; });
  const completeness = targetWords.length ? Math.min(100, Math.round((overlap / Math.max(4, targetWords.length * 0.65)) * 100)) : 70;
  const kwScore = kws.length ? Math.round((hits.length / kws.length) * 100) : 70;
  const wordCount = (spokenClean.match(/[A-Za-z0-9']+/g) || []).length;
  const targetWordCount = Math.max(5, (targetText.match(/[A-Za-z0-9']+/g) || []).length);
  const fluency = Math.min(100, Math.round((wordCount / Math.min(18, targetWordCount * 0.7)) * 100));

  const score = Math.min(100, Math.round(kwScore * 0.5 + completeness * 0.35 + fluency * 0.15));
  let tier = "low", stars = "⭐", advice = "刚起步！建议先点【🔊 听示范】跟读 1 遍，重点把橙色关键词说出来再试一次。";
  if (score >= 85) {
    tier = "high";
    stars = "⭐⭐⭐";
    advice = "地道流利！核心工程词和句意表达都非常到位，可以回放对比一下语调细节~";
  } else if (score >= 60) {
    tier = "mid";
    stars = "⭐⭐";
    advice = missed.length
      ? `表达清晰不错！如果能把漏掉的【${missed.join(" / ")}】说进去，就能冲上 90+ 分！`
      : "表达清晰流畅！回放对比一下示范语速，会让面试官更有好感。";
  }

  return { text: spokenClean, hits, missed, total: kws.length, kwScore, completeness, fluency, score, tier, stars, advice };
}

function stopSpeakingPractice(finalizeScore) {
  const activeLineId = STATE.recordingLineId;
  const ctx = ORAL_MEDIA.activeCtx;
  STATE.recordingLineId = null;
  ORAL_MEDIA.activeCtx = null;

  if (STATE.recognition) {
    try {
      STATE.recognition.onresult = null;
      STATE.recognition.onerror = null;
      STATE.recognition.onend = null;
      STATE.recognition.stop();
    } catch (_) {}
    STATE.recognition = null;
  }

  const finishScoring = () => {
    if (!finalizeScore || !activeLineId || !ctx) {
      if (activeLineId) updateSpeakingUIInPlace(activeLineId, ctx && ctx.sceneId, ctx && ctx.nextLineIdx);
      return;
    }
    const spoken = (ctx.finalTranscript + " " + ctx.interimTranscript).trim();
    if (spoken.length >= 2) {
      const res = evaluateSpokenEnglish(spoken, ctx.targetText, ctx.customKws);
      STATE.speechResults[activeLineId] = res;
      STATE.playedLines.add(activeLineId);
      if (res.score < 60 && window.recordMistake) {
        recordMistake(`oral_${activeLineId}`, `口语实战表达待加强 (${res.score}分)`, (ctx.sceneId || "ORAL").toUpperCase(), res.advice);
      } else if (window.recordTrajectory) {
        recordTrajectory(`完成口语实战评分：${res.score} 分`, (ctx.sceneId || "ORAL").toUpperCase());
      }
      saveState();
      showToast(`${res.stars} 录音结束！口语综合得分 ${res.score} 分`);
    } else {
      // Local voice recorded cleanly even if browser Speech API was unreachable (e.g. network restriction)
      STATE.speechResults[activeLineId] = {
        mode: "voice_only",
        text: "",
        score: null,
        tier: "mid",
        stars: "🎙️",
        advice: "你的原声录音已保存！请点击【🎧 回放我刚才的录音】与【🔊 听示范】对比语调，并在下方自评过关（或用打字自测获取关键词评分）。"
      };
      STATE.playedLines.add(activeLineId);
      saveState();
      showToast("🎧 录音已保存！可回听原声并与示范音频对比~");
    }
    updateSpeakingUIInPlace(activeLineId, ctx.sceneId, ctx.nextLineIdx);
  };

  if (ORAL_MEDIA.recorder && ORAL_MEDIA.recorder.state === "recording") {
    ORAL_MEDIA.recorder.onstop = () => {
      if (ORAL_MEDIA.chunks && ORAL_MEDIA.chunks.length && activeLineId) {
        const blob = new Blob(ORAL_MEDIA.chunks, { type: ORAL_MEDIA.recorder.mimeType || "audio/webm" });
        if (ORAL_MEDIA.audioUrls[activeLineId]) URL.revokeObjectURL(ORAL_MEDIA.audioUrls[activeLineId]);
        ORAL_MEDIA.audioUrls[activeLineId] = URL.createObjectURL(blob);
      }
      if (ORAL_MEDIA.stream) {
        ORAL_MEDIA.stream.getTracks().forEach(t => t.stop());
        ORAL_MEDIA.stream = null;
      }
      ORAL_MEDIA.recorder = null;
      finishScoring();
    };
    try { ORAL_MEDIA.recorder.stop(); } catch (_) { finishScoring(); }
  } else {
    if (ORAL_MEDIA.stream) {
      ORAL_MEDIA.stream.getTracks().forEach(t => t.stop());
      ORAL_MEDIA.stream = null;
    }
    finishScoring();
  }
}

function selfRateOralPractice(lineId, score, label, sceneId, nextLineIdx) {
  STATE.speechResults[lineId] = {
    mode: "self_rated",
    text: `（自评通过 · ${label}）`,
    score,
    tier: score >= 85 ? "high" : (score >= 70 ? "mid" : "low"),
    stars: score >= 85 ? "⭐⭐⭐" : (score >= 70 ? "⭐⭐" : "⭐"),
    kwScore: score,
    completeness: score,
    fluency: score,
    advice: score >= 85 ? "非常棒！继续保持大声开口练习的节奏，准备进入下一句对话吧~" : "建议再听一遍地道示范，模仿重音与连读后再录一次！"
  };
  STATE.playedLines.add(lineId);
  if (window.recordTrajectory) recordTrajectory(`完成跟读录音自评：${score} 分`, (sceneId || "ORAL").toUpperCase());
  saveState();
  showToast(`✅ 已记录本次口语自评：${score} 分`);
  updateSpeakingUIInPlace(lineId, sceneId, typeof nextLineIdx === "number" ? nextLineIdx : undefined);
}

function startSpeakingPracticeByIdx(sceneId, idx) {
  const scene = COURSE_DATA.dialogues[sceneId];
  if (!scene || !scene.lines[idx]) return;
  const line = scene.lines[idx];
  startSpeakingPractice(line.id, line.text, sceneId, "", idx + 1);
}

function submitTypedOralByIdx(sceneId, idx) {
  const scene = COURSE_DATA.dialogues[sceneId];
  if (!scene || !scene.lines[idx]) return;
  const line = scene.lines[idx];
  submitTypedOralPractice(line.id, line.text, sceneId, "", idx + 1);
}

function playMyVoiceRecording(lineId) {
  const url = ORAL_MEDIA.audioUrls[lineId];
  if (!url) {
    showToast("暂无本次录音，请先点击【🎤 开始开口说英语】录制一遍~");
    return;
  }
  stopAllAudio();
  const a = new Audio(url);
  STATE.currentAudio = a;
  showToast("🎧 正在回放你刚才录制的英语原声...");
  a.play().catch(() => {});
}

function submitTypedOralPractice(lineId, targetText, sceneId, customKwsStr, nextLineIdx) {
  const inp = document.getElementById(`typed-oral-${lineId}`);
  const val = (inp?.value || "").trim();
  if (val.length < 4) {
    showToast("请先输入一句英文表达再评分哦~");
    return;
  }
  const customKws = customKwsStr ? customKwsStr.split("||").filter(Boolean) : null;
  const res = evaluateSpokenEnglish(val, targetText, customKws);
  STATE.speechResults[lineId] = res;
  STATE.playedLines.add(lineId);
  if (res.score < 60 && window.recordMistake) {
    recordMistake(`oral_${lineId}`, `口语实战表达待加强 (${res.score}分)`, (sceneId || "ORAL").toUpperCase(), res.advice);
  } else if (window.recordTrajectory) {
    recordTrajectory(`完成口语实战评分：${res.score} 分`, (sceneId || "ORAL").toUpperCase());
  }
  saveState();
  showToast(`${res.stars} 综合得分 ${res.score} 分！`);
  updateSpeakingUIInPlace(lineId, sceneId, nextLineIdx);
}

function startSpeakingPractice(lineId, targetText, sceneId, customKwsStr, nextLineIdx) {
  // Clicking the button again while recording -> manually stop & score!
  if (STATE.recordingLineId === lineId) {
    stopSpeakingPractice(true);
    return;
  }
  stopAllAudio();
  stopSpeakingPractice(false);

  const customKws = customKwsStr ? customKwsStr.split("||").filter(Boolean) : null;
  ORAL_MEDIA.activeCtx = {
    lineId,
    targetText,
    sceneId,
    customKws,
    nextLineIdx,
    finalTranscript: "",
    interimTranscript: ""
  };
  STATE.recordingLineId = lineId;
  ORAL_MEDIA.waitingLineId = null;

  // 1. Primary: Local browser MediaRecorder (100% offline/China-friendly, NEVER auto-skips!)
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      if (STATE.recordingLineId !== lineId) {
        stream.getTracks().forEach(t => t.stop());
        return;
      }
      ORAL_MEDIA.stream = stream;
      ORAL_MEDIA.chunks = [];
      const mr = new MediaRecorder(stream);
      ORAL_MEDIA.recorder = mr;
      mr.ondataavailable = ev => { if (ev.data.size > 0) ORAL_MEDIA.chunks.push(ev.data); };
      mr.start();
    }).catch(() => {
      showToast("⚠️ 未获取到麦克风权限，你仍可点【✍️ 打字自测】完成口语评分~");
    });
  }

  // 2. Optional silent helper: Web Speech API in continuous mode (accumulates text ONLY; NEVER auto-stops!)
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    try {
      const rec = new SpeechRec();
      rec.lang = STATE.accent === "uk" ? "en-GB" : "en-US";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      STATE.recognition = rec;

      rec.onresult = (e) => {
        if (!ORAL_MEDIA.activeCtx || STATE.recordingLineId !== lineId) return;
        let fin = "";
        let inter = "";
        for (let i = 0; i < e.results.length; i++) {
          if (e.results[i].isFinal) fin += e.results[i][0].transcript + " ";
          else inter += e.results[i][0].transcript + " ";
        }
        ORAL_MEDIA.activeCtx.finalTranscript = fin.trim();
        ORAL_MEDIA.activeCtx.interimTranscript = inter.trim();
      };
      // Silently ignore network/no-speech errors so local recording NEVER aborts!
      rec.onerror = () => {};
      rec.onend = () => {};
      rec.start();
    } catch (_) {}
  }

  updateSpeakingUIInPlace(lineId, sceneId, nextLineIdx);
  showToast("🔴 正在录音中... 请从容朗读整句，说完后点击【⏹ 说完了，结束录音】！");
}

function renderOralResultCard(lineId, sr, sceneId, nextLineIdx) {
  if (!sr) return "";
  const hasAudio = !!ORAL_MEDIA.audioUrls[lineId];
  if (sr.mode === "voice_only") {
    return `
      <div class="speech-transcript">
        <div class="oral-score-head">
          <span class="oral-score-pill mid">🎙️ 录音已保存 · 请回听对比示范</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${hasAudio ? `<button class="play-line-btn" type="button" onclick="event.stopPropagation(); playMyVoiceRecording('${lineId}')">🎧 回放我刚才的录音</button>` : ""}
            ${(sceneId && typeof nextLineIdx === "number") ? `<button class="btn btn-gold btn-sm" type="button" onclick="event.stopPropagation(); continueRolePlayFrom('${sceneId}', ${nextLineIdx})">继续下一句 →</button>` : ""}
          </div>
        </div>
        <div style="color:#fde68a;font-size:13px;margin-bottom:8px">💡 ${sr.advice}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span style="font-size:12.5px;color:var(--text-muted)">听完对比给自己打分：</span>
          <button class="btn btn-cyan btn-sm" type="button" onclick="event.stopPropagation(); selfRateOralPractice('${lineId}', 92, '流畅地道', '${sceneId}', ${typeof nextLineIdx === "number" ? nextLineIdx : "null"})">⭐⭐⭐ 流畅地道 (92分)</button>
          <button class="btn btn-outline btn-sm" type="button" onclick="event.stopPropagation(); selfRateOralPractice('${lineId}', 78, '基本清晰', '${sceneId}', ${typeof nextLineIdx === "number" ? nextLineIdx : "null"})">⭐⭐ 基本清晰 (78分)</button>
          <button class="btn btn-outline btn-sm" type="button" onclick="event.stopPropagation(); selfRateOralPractice('${lineId}', 60, '还需多练', '${sceneId}', ${typeof nextLineIdx === "number" ? nextLineIdx : "null"})">⭐ 再练一遍 (60分)</button>
        </div>
      </div>
    `;
  }
  return `
    <div class="speech-transcript">
      <div class="oral-score-head">
        <span class="oral-score-pill ${sr.tier || "mid"}">${sr.stars || "⭐⭐"} 口语综合评分：${sr.score ?? 75} 分</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${hasAudio ? `<button class="play-line-btn" type="button" onclick="event.stopPropagation(); playMyVoiceRecording('${lineId}')">🎧 回放我刚才的录音</button>` : ""}
          ${(sceneId && typeof nextLineIdx === "number") ? `<button class="btn btn-gold btn-sm" type="button" onclick="event.stopPropagation(); continueRolePlayFrom('${sceneId}', ${nextLineIdx})">继续下一句对话 →</button>` : ""}
        </div>
      </div>
      <div style="margin-bottom:6px"><strong>🗣️ 你刚才说的是：</strong>"${sr.text}"</div>
      <div class="oral-metrics-row">
        <span class="oral-metric-chip">关键词覆盖：${sr.hits ? sr.hits.length : 0}/${sr.total || 0} (${sr.kwScore ?? 0}%)</span>
        <span class="oral-metric-chip">句意完整度：${sr.completeness ?? 0}%</span>
        <span class="oral-metric-chip">表达饱满度：${sr.fluency ?? 0}%</span>
      </div>
      <div style="color:${sr.tier === "high" ? "#a7f3d0" : (sr.tier === "mid" ? "#fde68a" : "#fecaca")};font-size:13px">💡 ${sr.advice || ""}</div>
    </div>
  `;
}

// ============================================================
// NEURAL AUDIO ENGINE (Pre-generated Edge Neural MP3 UK & US)
// ============================================================
function getCurrentMajor() {
  return (window.MAJOR_TRACKS && MAJOR_TRACKS[STATE.majorTrack]) || (window.MAJOR_TRACKS && MAJOR_TRACKS.energy);
}

function setMajorTrack(trackId, silent) {
  if (!window.MAJOR_TRACKS || !MAJOR_TRACKS[trackId]) return;
  STATE.majorTrack = trackId;
  const sel = document.getElementById("topMajorSelect");
  if (sel) sel.value = trackId;
  saveState();
  if (!silent && window.showToast) {
    const m = MAJOR_TRACKS[trackId];
    showToast(`${m.icon} 已切换为【${m.name}】专业：简历生成、改写题、专业面试追问与词汇已同步定制！`);
  }
  if (!silent && window.recordTrajectory) {
    recordTrajectory(`切换所属专业：${MAJOR_TRACKS[trackId].name}`, "MAJOR");
  }
  if (!silent) renderApp();
}

function speakTextFallback(text, speakerName) {
  stopAllAudio();
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = STATE.accent === "uk" ? "en-GB" : "en-US";
  u.rate = STATE.speed;
  const voices = window.speechSynthesis.getVoices() || [];
  const preferred = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(STATE.accent === "uk" ? "en-gb" : "en-us"));
  if (preferred) u.voice = preferred;
  window.speechSynthesis.speak(u);
  if (window.showToast && speakerName) showToast(`🔊 正在朗读 ${speakerName}（${STATE.accent === "uk" ? "英音 UK" : "美音 US"}）`);
}

function renderMajorFollowUp(chKey) {
  const m = getCurrentMajor();
  if (!m || !m.oralFollowUp || !m.oralFollowUp[chKey]) return "";
  const fu = m.oralFollowUp[chKey];
  const interviewer = COURSE_DATA.characters[fu.interviewer] || COURSE_DATA.characters.dr_zhang;
  const lid = `major_fu_${m.id}_${chKey}`;
  const sr = STATE.speechResults[lid];
  const isRec = STATE.recordingLineId === lid;
  const isRev = !!STATE.revealedLines[lid];
  const safeQ = fu.question.replace(/'/g, "\\'");
  const safeM = fu.model.replace(/'/g, "\\'");

  const isOpen = isRec || isRev || !!sr;
  return `
    <details class="major-followup-card" ${isOpen ? "open" : ""}>
      <summary style="cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <div class="eyebrow" style="margin:0">${m.icon} ${m.name}专属加试追问（点击展开 / 默认收起不干扰对话）</div>
        <span class="meta-tag">${m.classes} · ▾ 展开练习</span>
      </summary>
      <div style="margin-top:14px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <img src="${interviewer.avatar}" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid var(--gold)" alt="${interviewer.name}" />
        <div style="flex:1">
          <div style="font-size:13px;color:var(--gold-bright);font-weight:700">${interviewer.name} (${interviewer.cnName}) asks you:</div>
          <div class="en-primary" style="font-size:16.5px;margin-top:2px">"${fu.question}"</div>
        </div>
        <button class="play-line-btn" onclick="speakTextFallback('${safeQ}', '${interviewer.name}')">🔊 听提问</button>
      </div>
      <div class="cn-ref" style="margin-bottom:8px">💡 答题思路：${fu.cnHint}</div>
      ${fu.frame ? `
        <div class="preview-strip" style="margin:8px 0 10px;font-size:14.5px;border-color:var(--gold)">
          <div style="font-size:12px;color:var(--gold-bright);font-weight:800;margin-bottom:4px">🧩 大二开口句型脚手架（照着填空念出来即可！）：</div>
          <div style="color:#ffffff;font-weight:600">${fu.frame}</div>
        </div>
      ` : ""}
      <div class="kw-chips">
        ${fu.keywords.map(k => {
          const hit = sr && sr.hits && sr.hits.some(h => h.toLowerCase().includes(k.toLowerCase().split(" ")[0]));
          return `<span class="kw-chip ${hit ? "hit" : ""}">${hit ? "✓ " : ""}${k}</span>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button id="rec-btn-${lid}" data-default-label="🎤 开口回答本专业追问" class="btn btn-cyan btn-sm" onclick="startSpeakingPractice('${lid}', '${safeM}', '${chKey}', '${fu.keywords.join("||").replace(/'/g, "\\'")}')">${isRec ? "⏹ 停止录音并评分" : "🎤 开口回答本专业追问"}</button>
        <button class="btn btn-outline btn-sm" onclick="document.getElementById('typed-wrap-${lid}').classList.toggle('hidden')">✍️ 没麦克风/打字自测</button>
        <button class="btn btn-outline btn-sm" onclick="toggleRevealLine('${lid}')">${isRev ? "🙈 隐藏高分示范" : "👁️ 查看高分英文示范"}</button>
        <button class="btn btn-outline btn-sm" onclick="speakTextFallback('${safeM}', 'Model Answer')">🔊 听示范朗读</button>
        <button class="star-btn" onclick="toggleStarPhrase('${lid}', '${safeM}', '${m.name}专属面试加试回答', '${m.icon} ${m.shortName}')">☆ 收藏到口袋本</button>
      </div>
      <div id="typed-wrap-${lid}" class="hidden" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
        <input id="typed-oral-${lid}" type="text" class="rewrite-area" style="min-height:40px;flex:1" placeholder="在这里输入你想说的英文句子，点击右侧立即出 0–100 分评分..." />
        <button class="btn btn-gold btn-sm" onclick="submitTypedOralPractice('${lid}', '${safeM}', '${chKey}', '${fu.keywords.join("||").replace(/'/g, "\\'")}')">立即评分</button>
      </div>
      <div id="oral-res-${lid}">${renderOralResultCard(lid, sr, null, null)}</div>
      ${isRev ? `<div class="feedback-box" style="margin-top:10px;font-size:15px"><strong>Model Answer (${m.shortName}):</strong><br/>${fu.model}</div>` : ""}
      </div>
    </details>
  `;
}

function renderMajorVocabSection() {
  const m = getCurrentMajor();
  if (!m || !m.vocab) return "";
  return `
    <div style="margin-top:26px;padding-top:20px;border-top:1px dashed var(--border-gold)">
      <div class="eyebrow">${m.icon} MAJOR-SPECIFIC VOCABULARY · ${m.name}专属高频词</div>
      <h3 style="margin-bottom:12px">${m.icon} ${m.shortName}专属工程核心词（${m.classes}）</h3>
      <div class="vocab-grid">
        ${m.vocab.map(v => `
          <div class="vocab-card" style="border-color:var(--border-gold)">
            <div class="vocab-top">
              <span class="vocab-en">${v.en}</span>
              <button class="play-line-btn" onclick="speakTextFallback('${v.en.replace(/'/g, "\\'")}', '${v.en.replace(/'/g, "\\'")}')">🔊 听发音</button>
            </div>
            <div class="vocab-cn">${v.cn}</div>
            <div class="vocab-note">${v.note}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function setAccent(accent) {
  STATE.accent = accent;
  saveState();
  document.getElementById("btnAccentUK").classList.toggle("active", accent === "uk");
  document.getElementById("btnAccentUS").classList.toggle("active", accent === "us");
  // Update any inline accent indicators
  document.querySelectorAll(".accent-label-sync").forEach(el => {
    el.textContent = accent === "uk" ? "🇬🇧 英音 UK" : "🇺🇸 美音 US";
  });
}

function setSpeed(val) {
  STATE.speed = parseFloat(val) || 1.0;
  if (STATE.currentAudio) STATE.currentAudio.playbackRate = STATE.speed;
}

function toggleSubtitles() {
  STATE.hideCn = !STATE.hideCn;
  document.querySelectorAll(".dialogue-feed").forEach(el => {
    el.classList.toggle("hide-cn", STATE.hideCn);
  });
  const btn = document.getElementById("btnSubToggle");
  if (btn) btn.textContent = STATE.hideCn ? "显示中文辅助" : "纯英沉浸模式";
}

function stopAllAudio() {
  if (STATE.currentAudio) {
    STATE.currentAudio.pause();
    STATE.currentAudio.currentTime = 0;
    STATE.currentAudio = null;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  STATE.autoPlaySceneId = null;
  STATE.autoPlayIdx = -1;
  STATE.activeLineId = null;
  document.getElementById("audioToast").classList.add("hidden");
  document.querySelectorAll(".dialogue-line.active-playing").forEach(el => el.classList.remove("active-playing"));
  document.querySelectorAll(".stage-spotlight.speaking").forEach(el => el.classList.remove("speaking"));
  document.querySelectorAll(".btn-autoplay").forEach(btn => {
    btn.textContent = "▶ 自动播放整场对话";
  });
}

function playAudioItem(itemId, speakerId, fallbackText, onEndedCallback) {
  if (STATE.currentAudio) {
    STATE.currentAudio.pause();
    STATE.currentAudio = null;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();

  const accent = STATE.accent;
  const audioUrl = `assets/audio/${accent}/${itemId}.mp3`;
  const charInfo = COURSE_DATA.characters[speakerId] || COURSE_DATA.characters.li_wei;

  // Update floating toast
  const toast = document.getElementById("audioToast");
  toast.classList.remove("hidden");
  document.getElementById("toastAvatar").src = charInfo.avatar;
  document.getElementById("toastSpeaker").textContent = `${charInfo.name} (${charInfo.cnName}) · ${accent === "uk" ? "🇬🇧 英音" : "🇺🇸 美音"}`;
  document.getElementById("toastLine").textContent = fallbackText;

  // Highlight active line & update stage portrait
  STATE.activeLineId = itemId;
  STATE.playedLines.add(itemId);
  updateProgressChip();

  document.querySelectorAll(".dialogue-line").forEach(el => {
    el.classList.toggle("active-playing", el.dataset.lineId === itemId);
  });

  const activeEl = document.querySelector(`.dialogue-line[data-line-id="${itemId}"]`);
  if (activeEl) {
    activeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const theater = activeEl.closest(".theater-wrap");
    if (theater) {
      const portrait = theater.querySelector(".stage-portrait");
      const spotlight = theater.querySelector(".stage-spotlight");
      if (portrait) portrait.src = charInfo.avatar;
      if (spotlight) spotlight.classList.add("speaking");
    }
  }

  const audio = new Audio(audioUrl);
  audio.playbackRate = STATE.speed;
  STATE.currentAudio = audio;

  audio.onended = () => {
    document.querySelectorAll(".stage-spotlight.speaking").forEach(el => el.classList.remove("speaking"));
    if (onEndedCallback) {
      onEndedCallback();
    } else {
      document.getElementById("audioToast").classList.add("hidden");
      document.querySelectorAll(".dialogue-line.active-playing").forEach(el => el.classList.remove("active-playing"));
    }
  };

  audio.onerror = () => {
    // Graceful fallback to Web Speech API only if MP3 is missing
    if (window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(fallbackText);
      u.lang = accent === "uk" ? "en-GB" : "en-US";
      u.rate = STATE.speed;
      u.onend = () => {
        if (onEndedCallback) onEndedCallback();
        else document.getElementById("audioToast").classList.add("hidden");
      };
      window.speechSynthesis.speak(u);
    }
  };

  audio.play().catch(() => {});
}

function getStudentRoleForScene(sceneId) {
  if (sceneId.startsWith("ch3_") || sceneId.startsWith("ch4_")) return { id: "zhang_wei", label: "张伟" };
  if (sceneId.startsWith("ch5_")) return { id: "mr_liu", label: "刘总监" };
  if (sceneId.startsWith("ch6_")) return { id: "li_ming", label: "李明" };
  if (sceneId.startsWith("ch7_")) return { id: "sun_qiang", label: "孙强" };
  if (sceneId.startsWith("ch8_")) return { id: "chen_haifeng", label: "陈海峰" };
  return { id: "li_wei", label: "李伟" };
}

function continueRolePlayFrom(sceneId, startIdx) {
  stopAllAudio();
  const scene = COURSE_DATA.dialogues[sceneId];
  if (!scene || startIdx >= scene.lines.length) {
    showToast("🎉 整场角色扮演实战对话已全部通关！");
    return;
  }
  const isRolePlay = !!STATE.rolePlayScenes[sceneId];
  const isBlind = !!STATE.rolePlayBlind[sceneId];
  const studentRole = getStudentRoleForScene(sceneId).id;
  STATE.autoPlaySceneId = sceneId;
  STATE.autoPlayIdx = startIdx;
  const btn = document.getElementById(`autoplay-${sceneId}`);
  if (btn) btn.textContent = "⏸ 暂停对话";

  function playNext() {
    if (STATE.autoPlaySceneId !== sceneId) return;
    if (STATE.autoPlayIdx >= scene.lines.length) {
      stopAllAudio();
      showToast("🎉 本场对话已播完！");
      return;
    }
    const line = scene.lines[STATE.autoPlayIdx];
    if (isRolePlay && line.speaker === studentRole) {
      // Pause automatically on student's turn!
      STATE.autoPlaySceneId = null;
      ORAL_MEDIA.waitingLineId = line.id;
      const b = document.getElementById(`autoplay-${sceneId}`);
      if (b) b.textContent = "▶ 继续实战对练";
      renderApp();
      const el = document.querySelector(`.dialogue-line[data-line-id="${line.id}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("🎙️ 轮到你开口了！点击高亮卡片上的【🎤 开始说英语】作答，说完立刻出分~");
      return;
    }
    STATE.autoPlayIdx += 1;
    playAudioItem(line.id, line.speaker, line.text, () => {
      if (STATE.autoPlaySceneId === sceneId) {
        setTimeout(playNext, 350);
      }
    });
  }
  playNext();
}

function toggleAutoPlayScene(sceneId) {
  if (STATE.autoPlaySceneId === sceneId) {
    stopAllAudio();
    return;
  }
  continueRolePlayFrom(sceneId, 0);
}

function playSingleDialogueLine(sceneId, idx) {
  stopAllAudio();
  const line = COURSE_DATA.dialogues[sceneId].lines[idx];
  playAudioItem(line.id, line.speaker, line.text, null);
}

// ============================================================
// SCORING & PROGRESS CALCULATION
// ============================================================
function computeScores() {
  const c1Resume =
    (STATE.ch1OrderDone ? 25 : Math.min(20, STATE.ch1Order.length * 3)) +
    Object.values(STATE.ch1ABDone).filter(Boolean).length * 10 +
    Math.min(15, STATE.ch1SavedBullets.length * 5) +
    Object.values(STATE.ch1JuryDone).filter(Boolean).length * 4;

  const c1Letter =
    (STATE.ch1CLOrder.length === 5 ? 30 : STATE.ch1CLOrder.length * 5) +
    Object.keys(STATE.ch1CLMatches).length * 10 +
    (STATE.ch1RewriteDone ? 20 : 0);

  const c2Docs =
    Object.keys(STATE.ch2ClauseMatches).length * 15 +
    (STATE.ch2EmailDone ? 40 : 0);

  const c3LOI =
    (STATE.ch3LOIChoices.opening === 0 ? 25 : 0) +
    (STATE.ch3LOIChoices.scope === 0 ? 25 : 0) +
    (STATE.ch3LOIChoices.commitment === 0 ? 25 : 0) +
    (STATE.ch3LOIChoices.action === 0 ? 25 : 0);

  const listening = Math.min(100, Math.round((STATE.playedLines.size / 18) * 100));

  const crossCultural = Math.min(
    100,
    Object.values(STATE.ch1CultureDone).filter(Boolean).length * 15 +
    Object.values(STATE.ch2Quiz).filter(Boolean).length * 12 +
    Object.values(STATE.ch3Etiquette).filter(Boolean).length * 12
  );

  const crisis = Math.min(
    100,
    Object.values(STATE.ch1Dilemmas).reduce((a, b) => a + b, 0) / 2
  );

  const docsTotal = Math.min(100, Math.round((Math.min(100, c1Resume) + Math.min(100, c1Letter) + Math.min(100, c2Docs)) / 3));
  const overall = Math.round((docsTotal + c3LOI + listening + crossCultural + crisis) / 5);

  return {
    docsTotal,
    c3LOI,
    listening,
    crossCultural,
    crisis: Math.round(crisis),
    vocabAndFluency: Math.min(100, Math.round(listening * 0.7 + docsTotal * 0.3)),
    overall
  };
}

function updateProgressChip() {
  const s = computeScores();
  const el = document.getElementById("topProgressText");
  if (el) el.textContent = `综合进度 ${s.overall}%`;
}

// ============================================================
// NAVIGATION
// ============================================================
// ============================================================
// COLLAPSIBLE LEFT SIDEBAR, PWA INSTALL & PER-CHAPTER RADAR
// ============================================================
let DEFERRED_PWA_PROMPT = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  DEFERRED_PWA_PROMPT = e;
});

function dismissAppSplash() {
  const el = document.getElementById("appSplashCover");
  if (el) el.classList.add("hidden");
  sessionStorage.setItem("sinopower_splash_seen", "1");
}

function triggerPwaInstall() {
  if (DEFERRED_PWA_PROMPT) {
    DEFERRED_PWA_PROMPT.prompt();
    DEFERRED_PWA_PROMPT.userChoice.then(() => { DEFERRED_PWA_PROMPT = null; });
  } else {
    const tip = document.getElementById("pwaIosTip");
    if (tip) tip.classList.toggle("hidden");
    showToast("📱 请按下方提示将本页面【添加到主屏幕】，即可像 APP 一样一键打开！");
  }
}

const CHAPTER_CATALOG = [
  { id: "ch1", title: "Ch 1 · 求职与面试", tasks: ["简历工坊：排序与STAR","✍️ 求职信高分改造","🎙️ 剧场一：校招三对一","🎙️ 剧场二：海外派遣终面","危机模拟 & 工程自信","🔤 第 1 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch2", title: "Ch 2 · 入职与出征", tasks: ["双轨入职与派遣函精读","✍️ 正式英文邮件改写","🎙️ 剧场一：入职第一天","🎙️ 剧场二：沙特行前简报","沙特生存 & 心理曲线","🔤 第 2 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch3", title: "Ch 3 · 项目初访", tasks: ["启动五步法与 LOI 拆解","✍️ 印尼高铁 LOI 工坊","🎙️ 剧场：利雅得高层拜访","沙特商务礼仪快测","印尼高铁国家指南","🔤 第 3 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch4", title: "Ch 4 · 国际招投标", tasks: ["45 天投标六步流程","技术标精华精读","🎙️ 剧场：利雅得评标答辩","✍️ 起草 RFP 技术澄清函","投标策略快测","🔤 第 4 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch5", title: "Ch 5 · 合同谈判", tasks: ["合同谈判四大主线","尽调报告杠杆精读","🎙️ 剧场：利雅得条款谈判","✍️ 起草一揽子条款清单","FIDIC 银皮书策略测验","🔤 第 5 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch6", title: "Ch 6 · 合同执行动员", tasks: ["动员与执行六步法","月度进度报告精读","🎙️ 剧场：第 8 月进度例会","✍️ 撰写月报偏差纠偏邮件","延误纠偏策略测验","🔤 第 6 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch7", title: "Ch 7 · 现场安全控制", tasks: ["50°C 现场管控六步法","HSE 周检报告精读","🎙️ 剧场：46°C 班前晨会","✍️ 起草 HSE 整改通知单","沙漠 HSE 红线测验","🔤 第 7 章词汇快测","🏆 本章能力雷达"] },
  { id: "ch8", title: "Ch 8 · 交付调试与验收", tasks: ["交付与验收七步流程","PR 性能测试报告精读","🎙️ 剧场：最终验收移交会","✍️ 乌兹别克斯坦调试周报","验收测验 & 乌国指南","🔤 第 8 章词汇快测","🏆 本章能力雷达"] }
];

function toggleSidebar(forceState) {
  const sb = document.getElementById("courseSidebar");
  const bd = document.getElementById("sidebarBackdrop");
  if (!sb) return;
  const open = typeof forceState === "boolean" ? forceState : sb.classList.contains("collapsed");
  STATE.sidebarOpen = open;
  sb.classList.toggle("collapsed", !open);
  document.body.classList.toggle("sidebar-is-collapsed", !open);
  const isOverlay = window.innerWidth < 1040 || document.body.classList.contains("app-mobile-mode");
  if (bd) bd.classList.toggle("hidden", !(open && isOverlay));
}

function jumpSidebarTask(chId, idx) {
  STATE[`${chId}Step`] = idx;
  STATE.expandedCh = chId;
  STATE.vocabQuiz.active = false;
  navigateTo(chId);
  if (window.innerWidth < 1040 || document.body.classList.contains("app-mobile-mode")) {
    toggleSidebar(false);
  }
}

function renderSidebar() {
  const container = document.getElementById("sidebarContent");
  if (!container) return;
  const isTeacher = window.AUTH_STATE && AUTH_STATE.user && AUTH_STATE.user.role === "teacher";
  container.innerHTML = `
    <button class="sb-nav-item ${STATE.view === "home" ? "active" : ""}" onclick="navigateTo('home'); if(window.innerWidth<1040) toggleSidebar(false);">
      <span>🗺️ 全球进程地图 (总览)</span><span>→</span>
    </button>
    ${CHAPTER_CATALOG.map(ch => {
      const isExp = STATE.expandedCh === ch.id || STATE.view === ch.id;
      const curStep = STATE[`${ch.id}Step`] || 0;
      const doneCnt = ch.tasks.filter((_, i) => isTaskCompleted(`${ch.id}Step`, i)).length;
      return `
        <div class="sb-ch-group">
          <button class="sb-ch-btn ${STATE.view === ch.id ? "active" : ""}" onclick="STATE.expandedCh='${ch.id}'; if(STATE.view!=='${ch.id}') navigateTo('${ch.id}'); else renderSidebar();">
            <span>${ch.title}</span>
            <span style="font-size:11px;color:var(--emerald)">${doneCnt}/${ch.tasks.length} ${isExp ? "▾" : "▸"}</span>
          </button>
          ${isExp ? `
            <div class="sb-task-list">
              ${ch.tasks.map((tName, ti) => {
                const done = isTaskCompleted(`${ch.id}Step`, ti);
                const active = STATE.view === ch.id && curStep === ti;
                return `
                  <button class="sb-task-btn ${active ? "active" : (done ? "done" : "")}" onclick="jumpSidebarTask('${ch.id}', ${ti})">
                    <span>${done ? "✓" : (ti + 1) + "."}</span>
                    <span>${tName}</span>
                  </button>
                `;
              }).join("")}
            </div>
          ` : ""}
        </div>
      `;
    }).join("")}
    <button class="sb-nav-item ${STATE.view === "report" ? "active" : ""}" onclick="navigateTo('report'); if(window.innerWidth<1040) toggleSidebar(false);">
      <span>📊 全局胜任力档案</span><span>→</span>
    </button>
    ${isTeacher ? `
      <button class="sb-nav-item ${STATE.view === "admin" ? "active" : ""}" onclick="navigateTo('admin'); if(window.innerWidth<1040) toggleSidebar(false);">
        <span>👩‍🏫 教师学情后台</span><span>→</span>
      </button>
    ` : ""}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">
      <a href="${document.body.classList.contains("app-mobile-mode") ? "index.html" : "mobile.html"}" class="sb-nav-item" style="text-decoration:none;color:var(--cyan)">
        <span>${document.body.classList.contains("app-mobile-mode") ? "💻 切换电脑宽屏网页版" : "📱 切换手机 APP 适配版"}</span><span>↗</span>
      </a>
    </div>
  `;
}

function buildChapterRadarSVG(axes) {
  const cx = 155, cy = 150, R = 98;
  const pts = axes.map((a, i) => {
    const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const r = (Math.max(15, a.val) / 100) * R;
    return `${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`;
  }).join(" ");
  const grids = [0.33, 0.66, 1.0].map(sc => {
    const g = axes.map((_, i) => {
      const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
      return `${(cx + R * sc * Math.cos(ang)).toFixed(1)},${(cy + R * sc * Math.sin(ang)).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${g}" fill="none" stroke="rgba(148,163,184,0.24)" stroke-width="1" />`;
  }).join("");
  const labels = axes.map((a, i) => {
    const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const lx = cx + (R + 28) * Math.cos(ang);
    const ly = cy + (R + 20) * Math.sin(ang);
    return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">${a.label} ${a.val}%</text>`;
  }).join("");
  return `<svg viewBox="0 0 310 300" width="310" height="300" aria-label="本章能力雷达图">${grids}<polygon points="${pts}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5" />${labels}</svg>`;
}

function renderChapterEndRadar(chNum, chName, axes, tips) {
  const avg = Math.round(axes.reduce((s, a) => s + a.val, 0) / axes.length);
  const sorted = [...axes].sort((a, b) => b.val - a.val);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
      <div>
        <div class="eyebrow">CHAPTER ${chNum} COMPLETION RADAR · 本章结业评估</div>
        <h2>🏆 第 ${chNum} 章《${chName}》能力雷达与改进方案</h2>
      </div>
      <div style="background:rgba(245,176,65,0.16);border:1px solid var(--gold);border-radius:14px;padding:10px 20px;text-align:center">
        <div style="font-size:28px;font-weight:900;color:var(--gold-bright);line-height:1">${avg}</div>
        <div style="font-size:11px;color:var(--text-muted)">CHAPTER SCORE</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="ab-card radar-wrap" style="margin:0">
        ${buildChapterRadarSVG(axes)}
      </div>
      <div>
        <div class="feedback-box" style="margin-top:0;margin-bottom:12px">
          <strong>💪 本章强项：${strongest.label} (${strongest.val}%)</strong><br/>
          你在这项核心工程英语能力上表现最稳，继续保持！
        </div>
        <div class="feedback-box warn" style="margin-bottom:12px">
          <strong>🎯 优先打磨项：${weakest.label} (${weakest.val}%)</strong><br/>
          建议回看对应关卡并收藏 2–3 句高频表达进【🎒 口袋本】。
        </div>
        <div class="ab-card" style="margin:0">
          <strong style="color:var(--gold-bright);display:block;margin-bottom:8px">📋 本章 3 步针对性改进方案：</strong>
          <ol style="padding-left:18px;font-size:14px;color:#e2e8f0;line-height:1.75">
            ${tips.map(t => `<li>${t}</li>`).join("")}
          </ol>
        </div>
      </div>
    </div>
  `;
}

function navigateTo(view) {
  stopAllAudio();
  STATE.view = view;
  if (view.startsWith("ch")) STATE.expandedCh = view;
  document.querySelectorAll(".nav-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  document.querySelectorAll(".mbar-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mview === view);
  });
  const bc = document.getElementById("topBreadcrumb");
  if (bc) {
    const found = CHAPTER_CATALOG.find(c => c.id === view);
    bc.textContent = found ? found.title : (view === "report" ? "全局胜任力档案" : (view === "admin" ? "教师管理后台" : "海外工程师 (Ch 1–8)"));
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderApp() {
  const root = document.getElementById("appRoot");
  if (STATE.view === "home") root.innerHTML = renderHome();
  else if (STATE.view === "ch1") root.innerHTML = renderChapter1();
  else if (STATE.view === "ch2") root.innerHTML = renderChapter2();
  else if (STATE.view === "ch3") root.innerHTML = renderChapter3();
  else if (STATE.view === "ch4") root.innerHTML = renderChapter4();
  else if (STATE.view === "ch5") root.innerHTML = renderChapter5();
  else if (STATE.view === "ch6") root.innerHTML = renderChapter6();
  else if (STATE.view === "ch7") root.innerHTML = renderChapter7();
  else if (STATE.view === "ch8") root.innerHTML = renderChapter8();
  else if (STATE.view === "report") root.innerHTML = renderReport();
  else if (STATE.view === "admin" && typeof window.renderAdminView === "function") root.innerHTML = window.renderAdminView();
  updateProgressChip();
  updatePhrasebookBadge();
  renderSidebar();
  saveState();
}

// ============================================================
// REUSABLE COMPONENTS: DIALOGUE THEATER & VOCAB DECK
// ============================================================
function renderDialogueTheater(sceneId) {
  const scene = COURSE_DATA.dialogues[sceneId];
  const firstChar = COURSE_DATA.characters[scene.participants[0]];
  const isRolePlay = !!STATE.rolePlayScenes[sceneId];
  const isBlind = !!STATE.rolePlayBlind[sceneId];
  const roleMeta = getStudentRoleForScene(sceneId);
  const studentRole = roleMeta.id;
  const studentRoleName = roleMeta.label;

  const castHtml = scene.participants.map(pid => {
    const c = COURSE_DATA.characters[pid];
    return `<span class="cast-pill"><img src="${c.avatar}" alt="${c.name}" />${c.name} · ${c.cnName}</span>`;
  }).join("");

  const linesHtml = scene.lines.map((line, idx) => {
    const c = COURSE_DATA.characters[line.speaker];
    const isMyTurn = isRolePlay && line.speaker === studentRole;
    const isRevealed = !!STATE.revealedLines[line.id];
    const isJargon = isHeavyPVJargonLine(line.text);
    const isNonEnergyJargon = isJargon && STATE.majorTrack !== "energy";
    const hideSentence = isBlind && !isNonEnergyJargon && !isRevealed;
    const isStarred = STATE.phrasebook.some(x => x.id === line.id);
    const kws = extractKeywords(line.text);
    const sr = STATE.speechResults[line.id];
    const isRec = STATE.recordingLineId === line.id;
    const safeText = line.text.replace(/'/g, "\\'");
    const safeCn = line.cn.replace(/'/g, "\\'");

    return `
      <div class="dialogue-line" data-line-id="${line.id}" onclick="${isMyTurn ? "" : `playSingleDialogueLine('${sceneId}', ${idx})`}">
        <img class="line-avatar" src="${c.avatar}" alt="${c.name}" />
        <div class="line-body">
          <div class="line-header">
            <div>
              <span class="line-name" style="color:${c.accentColor}">${c.name} (${c.cnName})${isMyTurn ? " · 轮到你开口！" : ""}</span>
              <span class="line-step">${line.step}</span>
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              <button class="star-btn ${isStarred ? "starred" : ""}" type="button" onclick="event.stopPropagation(); toggleStarPhrase('${line.id}', '${safeText}', '${safeCn}', '${scene.cnTitle}')">${isStarred ? "★ 已收藏" : "☆ 收藏"}</button>
              <button class="play-line-btn" type="button" onclick="event.stopPropagation(); playSingleDialogueLine('${sceneId}', ${idx})">🔊 ${isMyTurn ? "听示范" : "朗读"}</button>
            </div>
          </div>

          ${isMyTurn ? `
            <div class="user-turn-card ${ORAL_MEDIA.waitingLineId === line.id ? "waiting-turn" : ""}" onclick="event.stopPropagation()">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                <span style="font-size:13px;color:var(--cyan);font-weight:700">
                  🎯 轮到你开口！${hideSentence ? "（🚀 脱稿模式：凭关键词说出英文）" : "（🌱 跟读模式：看着原句大声朗读）"}
                </span>
                <span class="meta-tag" style="font-size:11.5px;border-color:${isJargon ? "var(--cyan)" : "var(--gold)"};color:${isJargon ? "#bae6fd" : "#fde68a"}">
                  ${isJargon ? "📘 行业术语案例句（非光伏专业跟读学词即可）" : "🎯 通用职场必练句（全专业核心掌握）"}
                </span>
              </div>
              ${!hideSentence ? `<div class="line-en" style="margin-bottom:6px">${highlightEngineeringTerms(line.text)}</div>` : ""}
              <div class="line-cn" style="margin-bottom:8px">${line.cn}</div>
              <div class="kw-chips">
                ${kws.map(k => {
                  const hit = sr && sr.hits && sr.hits.includes(k);
                  return `<span class="kw-chip ${hit ? "hit" : ""}">${hit ? "✓ " : ""}${k}</span>`;
                }).join("")}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button id="rec-btn-${line.id}" data-default-label="${hideSentence ? "🎤 开始脱稿录音" : "🎤 开始跟读录音"}" class="btn ${isRec ? "btn-gold" : "btn-cyan"} btn-sm" type="button" onclick="event.stopPropagation(); startSpeakingPracticeByIdx('${sceneId}', ${idx})">${isRec ? "⏹ 说完了，结束录音并评分" : (hideSentence ? "🎤 开始脱稿录音" : "🎤 开始跟读录音")}</button>
                <button class="btn btn-outline btn-sm" type="button" onclick="event.stopPropagation(); document.getElementById('typed-wrap-${line.id}').classList.toggle('hidden')">✍️ 没麦克风/打字自测</button>
                ${(isBlind && !isNonEnergyJargon) ? `<button class="btn btn-outline btn-sm" type="button" onclick="event.stopPropagation(); toggleRevealLine('${line.id}')">${isRevealed ? "🙈 隐藏原句" : "👁️ 偷看原句"}</button>` : ""}
              </div>
              <div id="typed-wrap-${line.id}" class="hidden" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap" onclick="event.stopPropagation()">
                <input id="typed-oral-${line.id}" type="text" class="rewrite-area" style="min-height:38px;flex:1" placeholder="输入你想说的英文句子，点右侧立刻出 0–100 分评语..." />
                <button class="btn btn-gold btn-sm" type="button" onclick="event.stopPropagation(); submitTypedOralByIdx('${sceneId}', ${idx})">立即评分</button>
              </div>
              <div id="oral-res-${line.id}">${renderOralResultCard(line.id, sr, sceneId, idx + 1)}</div>
            </div>
          ` : `
            <div class="line-en">${highlightEngineeringTerms(line.text)}</div>
            <div class="line-cn">${line.cn}</div>
          `}
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theater-wrap">
      <div class="theater-stage">
        <img class="theater-stage-bg" src="${scene.banner}" alt="${scene.title}" />
        <div class="theater-stage-scrim"></div>
        <div class="theater-stage-content">
          <div class="stage-spotlight">
            <img class="stage-portrait" src="${firstChar.avatar}" alt="${firstChar.name}" />
          </div>
          <div class="stage-info">
            <div class="eyebrow">IMMERSIVE AUDIO THEATER · 真人神经双音剧场</div>
            <h3>${scene.cnTitle}</h3>
            <div class="stage-loc">📍 ${scene.location}</div>
            <p class="stage-summary">${scene.summary}</p>
            <div class="stage-cast">${castHtml}</div>
          </div>
        </div>
      </div>

      <div class="roleplay-banner">
        <div>
          <strong>🎭 推荐两步练法：</strong>
          <span style="color:var(--text-muted)"><strong>Step 1</strong> 先精听对话、点黄色术语学词汇 → <strong>Step 2</strong> 点右侧开启角色扮演，先【🌱 看着原句跟读】拿高分，熟了再切【🚀 脱稿挑战】！</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${isRolePlay ? `
            <button class="btn ${isBlind ? "btn-gold" : "btn-outline"} btn-sm" onclick="toggleRolePlayBlind('${sceneId}')">
              ${isBlind ? "🚀 脱稿挑战中（切回跟读）" : "🌱 看着原句跟读中（切脱稿）"}
            </button>
          ` : ""}
          <button class="btn ${isRolePlay ? "btn-cyan" : "btn-outline"} btn-sm" onclick="toggleRolePlay('${sceneId}')">
            ${isRolePlay ? "✓ 角色扮演中（退出）" : `🎤 我来演 ${studentRoleName.split(" ")[0]}`}
          </button>
        </div>
      </div>

      <div class="theater-toolbar">
        <div class="toolbar-left">
          <button class="btn btn-gold btn-sm btn-autoplay" id="autoplay-${sceneId}" onclick="toggleAutoPlayScene('${sceneId}')">▶ 自动播放整场对话</button>
          <button class="btn btn-outline btn-sm" onclick="stopAllAudio()">■ 停止</button>
          <span class="meta-tag accent-label-sync">${STATE.accent === "uk" ? "🇬🇧 英音 UK" : "🇺🇸 美音 US"}</span>
        </div>
        <div class="toolbar-right">
          <label style="font-size:12px;color:var(--text-muted)">语速:</label>
          <select class="speed-select" onchange="setSpeed(this.value)">
            <option value="0.85" ${STATE.speed === 0.85 ? "selected" : ""}>0.85x 慢速精听</option>
            <option value="1" ${STATE.speed === 1 ? "selected" : ""}>1.0x 原速地道</option>
            <option value="1.15" ${STATE.speed === 1.15 ? "selected" : ""}>1.15x 职场快节奏</option>
          </select>
          <button class="btn btn-outline btn-sm" id="btnSubToggle" onclick="toggleSubtitles()">${STATE.hideCn ? "显示中文辅助" : "纯英沉浸模式"}</button>
        </div>
      </div>

      <div class="dialogue-feed ${STATE.hideCn ? "hide-cn" : ""}">
        ${linesHtml}
      </div>

      <details class="takeaways-box">
        <summary style="cursor:pointer;font-weight:700;color:var(--gold-bright);list-style:none;display:flex;align-items:center;justify-content:space-between">
          <span>💡 本场核心要点与表达策略（点击展开 / 默认收起不干扰朗读）</span>
          <span style="font-size:12px;color:var(--text-muted)">▾ 展开查看</span>
        </summary>
        <ul style="margin-top:10px">${scene.keyTakeaways.map(t => `<li>${t}</li>`).join("")}</ul>
      </details>
    </div>
  `;
}

function resumeLastStudy() {
  if (!STATE.lastLocation) return;
  const { view, step } = STATE.lastLocation;
  if (view === "ch1") STATE.ch1Step = step || 0;
  if (view === "ch2") STATE.ch2Step = step || 0;
  if (view === "ch3") STATE.ch3Step = step || 0;
  navigateTo(view);
}

// ============================================================
// 30-SECOND AUDIO VOCABULARY FLASH-QUIZ
// ============================================================
function startVocabQuiz(chNum) {
  STATE.vocabQuiz = { active: true, ch: chNum, idx: 0, score: 0, answered: null, showWord: false };
  renderApp();
}

function exitVocabQuiz() {
  STATE.vocabQuiz.active = false;
  renderApp();
}

function answerVocabQuiz(chNum, chosenCn, correctItem) {
  if (STATE.vocabQuiz.answered !== null) return;
  const ok = chosenCn === correctItem.cn;
  STATE.vocabQuiz.answered = ok;
  if (ok) {
    STATE.vocabQuiz.score += 1;
    if (window.recordTrajectory) recordTrajectory(`词汇快测答对：${correctItem.en}`, `CH${chNum}`);
  } else if (window.recordMistake) {
    recordMistake(`vocab_${correctItem.id}`, `词汇听音选义：${correctItem.en} (${correctItem.cn})`, `CH${chNum}`, correctItem.note);
  }
  renderApp();
}

function nextVocabQuizItem(total) {
  if (STATE.vocabQuiz.idx + 1 >= total) {
    STATE.vocabQuiz.idx = total;
  } else {
    STATE.vocabQuiz.idx += 1;
    STATE.vocabQuiz.answered = null;
    STATE.vocabQuiz.showWord = false;
  }
  renderApp();
}

function renderVocabWithQuiz(chNum, vocabList) {
  const q = STATE.vocabQuiz;
  const inQuiz = q.active && q.ch === chNum;
  if (!inQuiz) {
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
        <h2>🔊 Chapter ${chNum} Core Vocabulary（全专业共通核心词 · 英美双音）</h2>
        <button class="btn btn-gold btn-sm" onclick="startVocabQuiz(${chNum})">⚡ 开启 30 秒听音选义快测</button>
      </div>
      ${renderVocabDeck(vocabList)}
      ${renderMajorVocabSection()}
    `;
  }

  if (q.idx >= vocabList.length) {
    const pct = Math.round((q.score / vocabList.length) * 100);
    return `
      <div class="vquiz-card" style="text-align:center">
        <div class="eyebrow">30-SECOND FLASH-QUIZ COMPLETE</div>
        <h2 style="font-size:28px;margin:8px 0">🏆 本章词汇快测完成：${q.score} / ${vocabList.length} (${pct}%)</h2>
        <p style="color:var(--text-muted);margin-bottom:18px">${pct >= 80 ? "太稳了！本章核心工程术语你已经听得滚瓜烂熟！" : "不错！答错的词已自动收进你的【错题本】，可以再刷一轮冲满分~"}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-gold" onclick="startVocabQuiz(${chNum})">🔄 再来一轮冲满分</button>
          <button class="btn btn-outline" onclick="exitVocabQuiz()">📖 返回词汇卡片</button>
        </div>
      </div>
    `;
  }

  const item = vocabList[q.idx];
  // Deterministic 3 choices (1 correct + 2 distractors from same list)
  const distractors = vocabList.filter((_, i) => i !== q.idx);
  const d1 = distractors[q.idx % distractors.length];
  const d2 = distractors[(q.idx + 3) % distractors.length];
  const choices = [item, d1, d2].sort((a, b) => a.cn.localeCompare(b.cn));
  const safeEn = item.en.replace(/'/g, "\\'");

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
      <h2>⚡ Chapter ${chNum} · 30 秒听音选义快测（第 ${q.idx + 1} / ${vocabList.length} 题）</h2>
      <button class="btn btn-outline btn-sm" onclick="exitVocabQuiz()">📖 返回词汇卡片</button>
    </div>
    <div class="vquiz-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <span class="meta-tag">当前答对：${q.score} 题</span>
        <span class="meta-tag accent-label-sync">${STATE.accent === "uk" ? "🇬🇧 英音 UK" : "🇺🇸 美音 US"}</span>
      </div>
      <div style="text-align:center;padding:16px 0">
        <button class="btn btn-cyan" style="font-size:17px;padding:14px 28px;border-radius:999px" onclick="playAudioItem('${item.id}', 'ms_chen', '${safeEn}', null)">🔊 点击听地道英语发音</button>
        <div style="margin-top:12px">
          ${q.showWord || q.answered !== null
            ? `<div class="en-primary-gold" style="font-size:22px">${item.en}</div>`
            : `<button class="star-btn" onclick="STATE.vocabQuiz.showWord=true;renderApp()">👁️ 听不清？显示英文拼写</button>`}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px">
        ${choices.map(c => {
          let cls = "";
          if (q.answered !== null) {
            if (c.cn === item.cn) cls = "correct";
          }
          return `<button class="ab-choice ${cls}" onclick="answerVocabQuiz(${chNum}, '${c.cn.replace(/'/g, "\\'")}', COURSE_DATA.chapter${chNum}.vocab[${q.idx}])">${c.cn}</button>`;
        }).join("")}
      </div>
      ${q.answered !== null ? `
        <div class="feedback-box ${q.answered ? "" : "warn"}" style="margin-top:14px">
          <strong>${q.answered ? "✅ 回答正确！" : `❌ 正确答案是：${item.cn}`}</strong> — ${item.note}
        </div>
        <button class="btn btn-gold" style="width:100%;margin-top:12px" onclick="nextVocabQuizItem(${vocabList.length})">
          ${q.idx + 1 >= vocabList.length ? "查看本轮战绩 →" : "下一题 →"}
        </button>
      ` : ""}
    </div>
  `;
}

function renderVocabDeck(vocabList) {
  return `
    <div class="vocab-grid">
      ${vocabList.map(v => `
        <div class="vocab-card">
          <div class="vocab-top">
            <span class="vocab-en">${v.en}</span>
            <button class="play-line-btn" onclick="playAudioItem('${v.id}', 'ms_chen', '${v.en.replace(/'/g, "\\'")}', null)">🔊 听发音</button>
          </div>
          <div class="vocab-cn">${v.cn}</div>
          <div class="vocab-note">${v.note}</div>
        </div>
      `).join("")}
    </div>
  `;
}

// ============================================================
// GLOBAL EXPEDITION MAP DATA & CHAPTER PROGRESS
// ============================================================
const MAP_STATIONS = [
  {
    id: "beijing",
    stageNum: "01",
    chapterView: "ch1",
    chapterTab: null,
    country: "中国 · 北京",
    cityEn: "Beijing HQ, China",
    coords: "39.9°N, 116.4°E",
    x: 688,
    y: 66,
    labelX: 680,
    labelY: 92,
    envChips: ["🏢 SinoPower 总部", "🌤️ 18°C · 校园招聘季", "🎯 第 1 章：求职闯关"],
    title: "第一站：北京总部 · 校园求职与海外终面",
    desc: "从中国出发！在 SinoPower 北京总部打磨一页纸英文工程简历、锻造求职信，闯过三对一技术面试与王总监海外终面，拿到通往中东的入场券。",
    sceneImg: "assets/images/scene-beijing-hq.jpg",
    guideId: "ms_chen",
    guideQuote: "“欢迎来到 SinoPower 北京总部！先用量化数据证明你的工程实力，我们送你飞往沙特！”",
    ctaLabel: "进入第 1 章 · 北京总部闯关 →"
  },
  {
    id: "jeddah",
    stageNum: "02",
    chapterView: "ch2",
    chapterTab: null,
    country: "沙特 · 吉达 / 麦加省",
    cityEn: "Gulf Horizon Solar Park (2.6 GW)",
    coords: "21.5°N, 39.2°E",
    x: 78,
    y: 205,
    labelX: 88,
    labelY: 234,
    envChips: ["☀️ 50°C 沙漠酷热", "⚡ 2.6 GW 单体光伏", "🎯 第 2 章：入职出征"],
    title: "第二站：飞越丝路 · 驻扎沙特 2.6 GW 沙漠营地",
    desc: "跨越 7,000 公里西进红海之滨！完成国内/海外双轨入职、签收《海外派遣确认函》，在刘文军导师带领下适应周日至周四工作制、斋月作息与沙漠营地生活。",
    sceneImg: "assets/images/scene-ch2-departure.jpg",
    guideId: "mr_liu",
    guideQuote: "“抵达吉达东南 80 公里沙漠营地！记住：技术是底气，跨文化适应力和韧性决定你走多远。”",
    ctaLabel: "飞往第 2 章 · 入职与沙特营地 →"
  },
  {
    id: "riyadh",
    stageNum: "03",
    chapterView: "ch3",
    chapterStep: 3,
    country: "沙特 · 利雅得 KAFD",
    cityEn: "GHEDC Headquarters, Riyadh",
    coords: "24.7°N, 46.7°E",
    x: 132,
    y: 185,
    labelX: 152,
    labelY: 156,
    envChips: ["☕ 阿拉伯咖啡与椰枣", "🤝 2030 愿景谈判", "🎯 第 3 章：商务初访"],
    title: "第三站：利雅得金融区 · GHEDC 高层礼节性拜访",
    desc: "走进阿卜杜拉国王金融区 (KAFD)！用右手接过传统阿拉伯咖啡破冰，以“垂直整合 + 4 GW 沙漠经验 + 沙特本地组件厂”赢得业主方信任并敲定 LOI。",
    sceneImg: "assets/images/scene-riyadh-office.jpg",
    guideId: "mr_al_rashid",
    guideQuote: "“As-salamu alaykum! 我们寻找的不是建完就走的承包商，而是共建 2030 愿景的长期伙伴。”",
    ctaLabel: "进入第 3 章 · 利雅得高层会晤 →"
  },
  {
    id: "jakarta",
    stageNum: "04",
    chapterView: "ch3",
    chapterStep: 2,
    country: "印尼 · 雅加达—西爪哇",
    cityEn: "Terra Arc High-Speed Corridor",
    coords: "6.2°S, 106.8°E",
    x: 608,
    y: 416,
    labelX: 608,
    labelY: 388,
    envChips: ["🚄 350 km/h 高铁走廊", "🌋 火山软土地质", "🎯 第 3 章：印尼 LOI 实战"],
    title: "第四站：南下东南亚 · 印尼高铁 LOI 与国家指南",
    desc: "从沙漠光伏拓展至海上丝路高铁工程！为 PT TARI 组装专业高管级合作意向函 (LOI)，掌握印尼 Rukun 和谐文化、Bapak/Ibu 敬语与 KITAS 签证合规。",
    sceneImg: "assets/images/scene-indonesia-rail.jpg",
    guideId: "zhang_wei",
    guideQuote: "“Selamat pagi! 从中东光伏到印尼高铁，真正成熟的海外工程师能在不同文明间游刃有余。”",
    ctaLabel: "进入第 3 章 · 印尼高铁 LOI 工坊 →"
  }
];

function getStationProgress(stationId) {
  const ch1DoneCount =
    (STATE.ch1OrderDone ? 1 : 0) +
    Object.values(STATE.ch1ABDone).filter(Boolean).length +
    Object.values(STATE.ch1JuryDone).filter(Boolean).length +
    (STATE.ch1RewriteDone ? 1 : 0) +
    Object.keys(STATE.ch1Dilemmas).length +
    Array.from(STATE.playedLines).filter(id => id.startsWith("ch1_")).length;

  const ch2DoneCount =
    Object.keys(STATE.ch2ClauseMatches).length +
    (STATE.ch2EmailDone ? 1 : 0) +
    Object.values(STATE.ch2Quiz).filter(Boolean).length +
    Array.from(STATE.playedLines).filter(id => id.startsWith("ch2_")).length;

  const ch3RiyadhCount =
    Object.values(STATE.ch3Etiquette).filter(Boolean).length +
    Array.from(STATE.playedLines).filter(id => id.startsWith("ch3_")).length;

  const ch3IndoCount =
    Object.values(STATE.ch3LOIChoices).filter(v => v === 0).length;

  let pct = 0;
  if (stationId === "beijing") pct = Math.min(100, Math.round((ch1DoneCount / 8) * 100));
  if (stationId === "jeddah") pct = Math.min(100, Math.round((ch2DoneCount / 6) * 100));
  if (stationId === "riyadh") pct = Math.min(100, Math.round((ch3RiyadhCount / 5) * 100));
  if (stationId === "jakarta") pct = Math.min(100, Math.round((ch3IndoCount / 4) * 100));

  if (STATE.litOverrides[stationId]) pct = 100;
  const lit = pct >= 50 || !!STATE.litOverrides[stationId];
  return { pct, lit };
}

function selectMapNode(stationId) {
  if (STATE.tourTimer) {
    clearInterval(STATE.tourTimer);
    STATE.tourTimer = null;
  }
  STATE.selectedMapNode = stationId;
  renderApp();
}

function enterStation(stationId) {
  const st = MAP_STATIONS.find(x => x.id === stationId);
  if (!st) return;
  if (st.chapterView === "ch3" && typeof st.chapterStep === "number") STATE.ch3Step = st.chapterStep;
  navigateTo(st.chapterView);
}

function toggleLightStation(stationId) {
  STATE.litOverrides[stationId] = !STATE.litOverrides[stationId];
  renderApp();
}

function playExpeditionTour() {
  if (STATE.tourTimer) {
    clearInterval(STATE.tourTimer);
    STATE.tourTimer = null;
    renderApp();
    return;
  }
  const order = ["beijing", "jeddah", "riyadh", "jakarta"];
  let idx = 0;
  STATE.selectedMapNode = order[0];
  STATE.litOverrides[order[0]] = true;
  renderApp();

  STATE.tourTimer = setInterval(() => {
    idx += 1;
    if (idx >= order.length) {
      clearInterval(STATE.tourTimer);
      STATE.tourTimer = null;
      renderApp();
      return;
    }
    STATE.selectedMapNode = order[idx];
    STATE.litOverrides[order[idx]] = true;
    renderApp();
  }, 1500);
}

// ============================================================
// HOME VIEW (INTERACTIVE EXPEDITION MAP + CHARACTER GALLERY)
// ============================================================
function renderHome() {
  const s = computeScores();
  const mainChars = ["li_wei", "ms_chen", "dr_zhang", "director_wang", "mr_liu", "mr_al_rashid", "zhang_wei"];
  const activeStation = MAP_STATIONS.find(st => st.id === STATE.selectedMapNode) || MAP_STATIONS[0];
  const activeProg = getStationProgress(activeStation.id);
  const guideChar = COURSE_DATA.characters[activeStation.guideId];

  const pBeijing = getStationProgress("beijing");
  const pJeddah = getStationProgress("jeddah");
  const pRiyadh = getStationProgress("riyadh");
  const pJakarta = getStationProgress("jakarta");
  const litCount = [pBeijing, pJeddah, pRiyadh, pJakarta].filter(p => p.lit).length;

  return `
    ${STATE.lastLocation ? `
      <div class="resume-banner">
        <div>
          <div style="font-size:12px;color:var(--gold-bright);font-weight:800;letter-spacing:0.06em">⚡ CONTINUE WHERE YOU LEFT OFF</div>
          <div style="font-size:15.5px;font-weight:700;margin-top:2px">上次学习到：${STATE.lastLocation.label}</div>
        </div>
        <button class="btn btn-gold btn-sm" onclick="resumeLastStudy()">一键接着学 →</button>
      </div>
    ` : ""}

    <section class="expedition-section">
      <div class="expedition-header">
        <div>
          <div class="eyebrow">GLOBAL ENGINEER EXPEDITION MAP · 从中国出发的海外工程师征途</div>
          <h1>海外工程师全球项目进程地图（已点亮 ${litCount}/4 站）</h1>
          <p>点击地图上的城市坐标切换实景体验——每完成一章任务，自动点亮对应国家地标与跨国航线！</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-gold btn-sm" onclick="playExpeditionTour()">
            ${STATE.tourTimer ? "⏹ 停止航线巡礼" : "✈️ 演示：从中国出征全球航线"}
          </button>
          <button class="btn btn-outline btn-sm" onclick="STATE.litOverrides={};renderApp()">重置点亮状态</button>
        </div>
      </div>

      <div class="expedition-grid">
        <!-- Left: Real Cartographic Interactive Expedition Map (China -> Saudi Arabia -> Indonesia) -->
        <div class="map-canvas-wrap" style="padding:0;overflow:hidden">
          <svg class="map-svg" viewBox="0 0 800 450" role="img" aria-label="海外工程师全球航线进程地图">
            <defs>
              <linearGradient id="goldCyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#38bdf8" />
                <stop offset="50%" stop-color="#fbbf24" />
                <stop offset="100%" stop-color="#34d399" />
              </linearGradient>
            </defs>

            <!-- High-Resolution Accurate Dark-Mode Cartographic Map Backdrop -->
            <image href="assets/images/world-expedition-map.jpg" x="0" y="0" width="800" height="450" preserveAspectRatio="xMidYMid slice" />
            <rect x="0" y="0" width="800" height="450" fill="rgba(7, 14, 28, 0.16)" />

            <!-- Subtle Region Labels -->
            <text x="615" y="138" fill="rgba(253,230,138,0.55)" font-size="13" font-weight="800" letter-spacing="3">CHINA</text>
            <text x="106" y="216" fill="rgba(253,230,138,0.5)" font-size="9.5" font-weight="800" letter-spacing="1.5">SAUDI ARABIA</text>
            <text x="345" y="345" fill="rgba(148,163,184,0.42)" font-size="12" letter-spacing="4">INDIAN OCEAN</text>
            <text x="650" y="438" fill="rgba(52,211,153,0.65)" font-size="10.5" font-weight="800" letter-spacing="2">INDONESIA</text>

            <!-- Flight Route 1: Beijing -> Jeddah (Ch1 -> Ch2) -->
            <path class="flight-path-bg" d="M 688 66 Q 380 12 78 205" />
            ${(pBeijing.lit || pJeddah.lit || activeStation.id === "jeddah") ? `<path class="flight-path-lit" d="M 688 66 Q 380 12 78 205" />` : ""}

            <!-- Flight Route 2: Jeddah -> Riyadh (Ch2 -> Ch3 Saudi) -->
            <path class="flight-path-bg" d="M 78 205 Q 104 185 132 185" />
            ${(pJeddah.lit || pRiyadh.lit || activeStation.id === "riyadh") ? `<path class="flight-path-lit" d="M 78 205 Q 104 185 132 185" />` : ""}

            <!-- Flight Route 3: Riyadh -> Jakarta & Beijing -> Jakarta (Ch3 Indonesia HSR) -->
            <path class="flight-path-bg" d="M 132 185 Q 370 360 608 416" />
            ${(pRiyadh.lit || pJakarta.lit || activeStation.id === "jakarta") ? `<path class="flight-path-lit" d="M 132 185 Q 370 360 608 416" />` : ""}
            <path class="flight-path-bg" d="M 688 66 Q 715 245 608 416" />
            ${(pJakarta.lit || activeStation.id === "jakarta") ? `<path class="flight-path-lit" d="M 688 66 Q 715 245 608 416" />` : ""}

            <!-- Interactive Station Nodes -->
            ${MAP_STATIONS.map(st => {
              const prog = getStationProgress(st.id);
              const isSelected = activeStation.id === st.id;
              const fill = prog.lit ? "#fbbf24" : (isSelected ? "#38bdf8" : "#64748b");
              return `
                <g class="map-node ${prog.lit ? "lit" : ""} ${isSelected ? "selected" : ""}" onclick="selectMapNode('${st.id}')">
                  ${(isSelected || prog.lit) ? `<circle class="map-node-ring" cx="${st.x}" cy="${st.y}" r="15" />` : ""}
                  <circle class="map-node-core" cx="${st.x}" cy="${st.y}" r="${isSelected ? 11 : 9}" fill="${fill}" stroke="#ffffff" stroke-width="2" />
                  <text x="${st.x}" y="${st.y + 3.5}" text-anchor="middle" fill="#071022" font-size="9.5" font-weight="900">${prog.lit ? "✓" : st.stageNum}</text>
                  <rect x="${st.labelX - 64}" y="${st.labelY - 12}" width="128" height="22" rx="11" fill="rgba(7,14,28,0.92)" stroke="${isSelected ? "#fbbf24" : "rgba(148,163,184,0.45)"}" stroke-width="1.2" />
                  <text x="${st.labelX}" y="${st.labelY + 2.5}" text-anchor="middle" fill="${isSelected ? "#fbbf24" : "#f8fafc"}" font-size="11" font-weight="700">${st.country}</text>
                </g>
              `;
            }).join("")}
          </svg>

          <div class="map-legend" style="padding:10px 16px;background:rgba(7,14,28,0.92)">
            <div class="legend-items">
              <span><i class="legend-dot" style="background:#fbbf24;box-shadow:0 0 8px #fbbf24"></i>已点亮通关</span>
              <span><i class="legend-dot" style="background:#38bdf8"></i>当前聚焦站点</span>
              <span><i class="legend-dot" style="background:#475569"></i>待解锁海外站</span>
            </div>
            <span>航线轨迹：中国北京 → 沙特吉达 → 沙特利雅得 → 印尼雅加达</span>
          </div>
        </div>

        <!-- Right: Live Scene Immersion Card for Selected Map Station -->
        <div class="map-stage-panel">
          <div class="stage-preview-img-wrap">
            <img src="${activeStation.sceneImg}" alt="${activeStation.cityEn}" />
            <div class="stage-preview-scrim"></div>
            <span class="stage-geo-badge">📍 ${activeStation.country} · ${activeStation.coords}</span>
            <span class="stage-status-badge ${activeProg.lit ? "lit" : "active"}">
              ${activeProg.lit ? "✨ 已点亮通关" : `🚀 探索中 ${activeProg.pct}%`}
            </span>
          </div>
          <div class="stage-panel-body">
            <h3 style="font-size:17px;margin-bottom:4px">${activeStation.title}</h3>
            <div class="stage-env-row">
              ${activeStation.envChips.map(ch => `<span class="stage-env-chip">${ch}</span>`).join("")}
            </div>
            <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px">${activeStation.desc}</p>

            <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--gold-bright);font-weight:700">
              <span>本站完成度</span>
              <span>${activeProg.pct}%</span>
            </div>
            <div class="stage-progress-track">
              <div class="stage-progress-fill" style="width:${Math.max(8, activeProg.pct)}%"></div>
            </div>

            <div class="stage-guide-row">
              <img src="${guideChar.avatar}" alt="${guideChar.name}" />
              <div style="font-size:11.5px;color:#e2e8f0;line-height:1.45">
                <strong style="color:${guideChar.accentColor}">${guideChar.name} (${guideChar.cnName})</strong>：${activeStation.guideQuote}
              </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:auto;flex-wrap:wrap">
              <button class="btn btn-gold" style="flex:1" onclick="enterStation('${activeStation.id}')">${activeStation.ctaLabel}</button>
              <button class="btn btn-outline btn-sm" onclick="toggleLightStation('${activeStation.id}')" title="切换点亮预览">
                ${activeProg.lit ? "已点亮 ✓" : "点亮此站 ✨"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Quick Station Stepper -->
      <div class="stage-stepper">
        ${MAP_STATIONS.map(st => {
          const prog = getStationProgress(st.id);
          const sel = activeStation.id === st.id;
          return `
            <button class="stepper-btn ${sel ? "selected" : ""} ${prog.lit ? "lit" : ""}" onclick="selectMapNode('${st.id}')">
              <span class="step-orb">${prog.lit ? "✓" : st.stageNum}</span>
              <div>
                <div style="font-weight:700;color:${sel ? "#fbbf24" : "inherit"}">${st.country}</div>
                <div style="font-size:11px;color:var(--text-dim)">${prog.lit ? "已点亮" : `进度 ${prog.pct}%`}</div>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </section>

    <div class="section-heading">
      <div>
        <h2>🎓 选择你的所属工程专业大类（共通必学 + 本专业特色定制）</h2>
        <p>所有大类共享海外求职、入职、商务核心内容，同时在简历生成器、改写题、专业面试追问与词汇包中融入本专业特色！</p>
      </div>
    </div>

    <div class="major-track-bar">
      ${Object.values(window.MAJOR_TRACKS || {}).map(m => `
        <button class="major-pill-card ${STATE.majorTrack === m.id ? "active" : ""}" onclick="setMajorTrack('${m.id}')">
          <div style="font-size:16px;font-weight:800;color:${STATE.majorTrack === m.id ? "#fde68a" : "#ffffff"}">${m.icon} ${m.name}</div>
          <div style="font-size:12px;color:var(--cyan);margin-top:3px">${m.enName}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:5px">涵盖：${m.classes}</div>
        </button>
      `).join("")}
    </div>

    <div class="section-heading">
      <div>
        <h2>🗺️ 八大核心章节快速入口（Ch 1–8 全周期 · 每章均衡 7 项任务）</h2>
        <p>完整覆盖从校园求职、入职出征、项目初访、招投标、合同谈判、动员执行、50°C 现场管控到最终验收移交 · 综合进度 ${s.overall}%</p>
      </div>
    </div>

    <div class="grid-3">
      <div class="chapter-card" onclick="navigateTo('ch1')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-beijing-hq.jpg" alt="Chapter 1" />
          <span class="chapter-card-badge">CHAPTER 01 · 求职与面试</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Engineering Job Search & Career Preparation</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 1 章 · 工程求职与海外面试闯关</div>
          <p>实时预览一页纸英文工程简历、锻造 STAR 量化佳句与求职信、沉浸式演练校招三对一面与王总监海外安全/文化终面。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 2 场英美双音面试剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>

      <div class="chapter-card" onclick="navigateTo('ch2')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-ch2-departure.jpg" alt="Chapter 2" />
          <span class="chapter-card-badge">CHAPTER 02 · 入职与出征</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Onboarding at SinoPower: Day 1 to Departure</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 2 章 · 总部入职到远赴沙特营地</div>
          <p>双轨入职路线图、精读《海外派遣确认函》薪酬与法律条款、改写正式英文邮件、掌握沙特生存法则与跨文化心理适应曲线。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 2 场入职/行前剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>

      <div class="chapter-card" onclick="navigateTo('ch3')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-riyadh-office.jpg" alt="Chapter 3" />
          <span class="chapter-card-badge">CHAPTER 03 · 商务初访</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Project Initial Contact & Diplomacy</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 3 章 · 国际项目初访与 LOI 合作意向</div>
          <p>利雅得 GHEDC 阿拉伯咖啡礼仪与 2030 愿景谈判剧场、五段式 LOI 意向函组装工坊（沙特光伏 + 印尼高铁）及印尼国家指南。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 利雅得高层拜访剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>
      <div class="chapter-card" onclick="navigateTo('ch4')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-ch4-bid-defense.jpg" alt="Chapter 4" />
          <span class="chapter-card-badge">CHAPTER 04 · 国际招投标</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Bid Participation in EPC Projects</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 4 章 · 45 天投标冲刺与利雅得评标答辩</div>
          <p>研读 2.6 GW 技术标书（83.2% PR / 42% 本地化）、演练带沙特口音评委的利雅得答辩会与偏离表风控。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 利雅得评标答辩剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>

      <div class="chapter-card" onclick="navigateTo('ch5')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-ch5-negotiation.jpg" alt="Chapter 5" />
          <span class="chapter-card-badge">CHAPTER 05 · 合同谈判</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Project Negotiation (FIDIC Silver Book)</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 5 章 · 尽调杠杆与违约金/不可抗力博弈</div>
          <p>用现场 53°C 尽调报告撬动条款，实战演练 15% vs 10% 违约金上限与极端天气不可抗力一揽子谈判。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 第三轮商务谈判剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>

      <div class="chapter-card" onclick="navigateTo('ch6')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-solar-park.jpg" alt="Chapter 6" />
          <span class="chapter-card-badge">CHAPTER 06 · 合同执行</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Contract Execution & Mobilization</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 6 章 · 项目动员、月报 S 曲线与延误纠偏</div>
          <p>精读第 8 个月进度报告（43.3% vs 45.0%），实战演练应对吉达港逆变器晚点与英籍监理质量质询。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 月度进度评审剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>

      <div class="chapter-card" onclick="navigateTo('ch7')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-ch7-site-safety.jpg" alt="Chapter 7" />
          <span class="chapter-card-badge">CHAPTER 07 · 现场管控</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Site Management & Construction Control</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 7 章 · 50°C 沙漠施工、HSE 周报与班前晨会</div>
          <p>管理 52 平方公里施工现场，精读 HSE 整改周报，演练 46°C 中沙双语班前安全晨会与无责停工权。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 46°C 安全晨会剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>

      <div class="chapter-card" onclick="navigateTo('ch8')">
        <div class="chapter-card-img">
          <img src="assets/images/scene-ch8-commissioning.jpg" alt="Chapter 8" />
          <span class="chapter-card-badge">CHAPTER 08 · 交付验收</span>
        </div>
        <div class="chapter-card-body">
          <div class="en-primary-gold" style="font-size:16px">Delivery, Commissioning & Acceptance</div>
          <div class="cn-ref" style="color:var(--cyan);font-weight:600;margin-bottom:8px">第 8 章 · 并网调试、PR 测试报告与最终验收移交</div>
          <p>精读 72 小时 PR 性能测试报告（83.4%），演练最终验收 (FAC) 签约移交会，撰写乌兹别克斯坦电站调试周报。</p>
          <div class="chapter-card-footer">
            <span style="color:var(--gold-bright)">🎧 FAC 最终验收移交剧场</span>
            <span style="color:var(--cyan);font-weight:700">进入挑战 →</span>
          </div>
        </div>
      </div>
    </div>

    <div class="section-heading">
      <div>
        <h2>👥 认识你的职场角色与海外导师</h2>
        <p>贯穿第 1–3 章的核心人物——每位角色均拥有专属形象与英美双音神经声线</p>
      </div>
    </div>

    <div class="char-grid">
      ${mainChars.map(id => {
        const c = COURSE_DATA.characters[id];
        return `
          <div class="char-card">
            <img class="char-avatar" src="${c.avatar}" alt="${c.name}" style="border-color:${c.accentColor}" />
            <h4>${c.name} · ${c.cnName}</h4>
            <div class="char-role">${c.cnRole}</div>
            <p class="char-bio">${c.bio}</p>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// ============================================================
// SHARED SINGLE-TASK PAGED CHAPTER SHELL (Mobile & Desktop)
// ============================================================
function isTaskCompleted(chKey, idx) {
  const ch = chKey.replace("Step", "");
  if (ch === "ch1") {
    if (idx === 0) return STATE.ch1OrderDone || STATE.ch1SavedBullets.length >= 2;
    if (idx === 1) return STATE.ch1RewriteDone || Object.keys(STATE.ch1CLMatches).length >= 3;
    if (idx === 2) return Array.from(STATE.playedLines).some(id => id.startsWith("ch1_s1"));
    if (idx === 3) return Array.from(STATE.playedLines).some(id => id.startsWith("ch1_s2"));
    if (idx === 4) return Object.keys(STATE.ch1Dilemmas).length >= 1;
    if (idx === 5) return Array.from(STATE.playedLines).some(id => id.startsWith("v1_"));
  }
  if (ch === "ch2") {
    if (idx === 1) return STATE.ch2EmailDone || Object.keys(STATE.ch2ClauseMatches).length >= 2;
    if (idx === 2) return Array.from(STATE.playedLines).some(id => id.startsWith("ch2_s1"));
    if (idx === 3) return Array.from(STATE.playedLines).some(id => id.startsWith("ch2_s2"));
    if (idx === 4) return Object.keys(STATE.ch2Quiz).length >= 2;
    if (idx === 5) return Array.from(STATE.playedLines).some(id => id.startsWith("v2_"));
  }
  if (ch === "ch3") {
    if (idx === 1) return Object.values(STATE.ch3LOIChoices).every(v => v === 0);
    if (idx === 2) return Array.from(STATE.playedLines).some(id => id.startsWith("ch3_s1"));
    if (idx === 3) return Object.keys(STATE.ch3Etiquette).length >= 2;
    if (idx === 5) return Array.from(STATE.playedLines).some(id => id.startsWith("v3_"));
  }
  if (["ch4", "ch5", "ch6", "ch7", "ch8"].includes(ch)) {
    const n = ch.replace("ch", "");
    if (idx === 2) return Array.from(STATE.playedLines).some(id => id.startsWith(`ch${n}_s1`));
    if (idx === 3) return !!(STATE.extraWriteDone && STATE.extraWriteDone[n]);
    if (idx === 4) return Object.keys(STATE[`ch${n}Quiz`] || {}).length >= 1;
    if (idx === 5) return Array.from(STATE.playedLines).some(id => id.startsWith(`v${n}_`));
  }
  return !!STATE.visitedTasks[`${ch}_${idx}`];
}

function setChapterStep(chKey, stepIdx) {
  stopAllAudio();
  const prevIdx = STATE[chKey] || 0;
  const ch = chKey.replace("Step", "");
  STATE.visitedTasks[`${ch}_${prevIdx}`] = true;
  STATE[chKey] = stepIdx;
  STATE.vocabQuiz.active = false;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPagedChapter({ chKey, bannerImg, eyebrow, chapterTitle, tasks, nextView, nextLabel }) {
  const curIdx = Math.max(0, Math.min(STATE[chKey] || 0, tasks.length - 1));
  const cur = tasks[curIdx];
  const ch = chKey.replace("Step", "");
  STATE.lastLocation = { view: ch, step: curIdx, label: `${chapterTitle.split("：")[0]} · 第 ${curIdx + 1} 关（${cur.shortTitle}）` };
  const doneCount = tasks.filter((_, i) => isTaskCompleted(chKey, i)).length;
  const pct = Math.round(((curIdx + 1) / tasks.length) * 100);

  return `
    <section class="chapter-compact-header">
      <img src="${bannerImg}" alt="${chapterTitle}" />
      <div class="hdr-inner">
        <div>
          <div class="eyebrow" style="margin-bottom:4px">${eyebrow}</div>
          <h1>${chapterTitle}</h1>
        </div>
        <button class="btn btn-outline btn-sm" onclick="navigateTo('home')">🗺️ 返回世界地图</button>
      </div>
    </section>

    <div class="task-progress-bar-wrap">
      <div class="task-jump-row" style="margin-bottom:10px">
        <span class="task-step-counter">📌 第 ${curIdx + 1} / ${tasks.length} 关 · <span style="color:var(--emerald)">✓ 已完成 ${doneCount}/${tasks.length}</span></span>
        <div style="display:flex;gap:8px;align-items:center;flex:1;justify-content:flex-end;flex-wrap:wrap">
          <select class="task-jump-select" aria-label="快速切换本章关卡" onchange="setChapterStep('${chKey}', parseInt(this.value, 10))">
            ${tasks.map((t, i) => `
              <option value="${i}" ${i === curIdx ? "selected" : ""}>${isTaskCompleted(chKey, i) ? "✓ " : ""}${i + 1}. ${t.shortTitle}</option>
            `).join("")}
          </select>
          <button class="btn btn-outline btn-sm" onclick="toggleSidebar(true)">☰ 全部章节</button>
        </div>
      </div>
      <div class="stage-progress-track" style="margin:0">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>
    </div>

    <div class="task-guide-box">
      <div class="task-guide-title">🎯 TASK GUIDE</div>
      <div class="en-primary" style="font-size:16px;font-weight:600;line-height:1.65">${cur.guideEn}</div>
      ${cur.guideCn ? `<div class="cn-ref" style="margin-top:6px;padding-left:10px;border-left:2px solid rgba(56,189,248,0.45)">${cur.guideCn}</div>` : ""}
      <div class="task-guide-meta">
        <span class="task-guide-chip">✅ Goal: ${cur.goal}</span>
        <span class="task-guide-chip">💡 Why: ${cur.why}</span>
        <button class="star-btn" style="margin-left:auto" onclick="flagCurrentTaskHard('${chKey.replace("Step", "").toUpperCase()}', '${cur.shortTitle}')">❓ 标记不会 / 加入错题本</button>
      </div>
    </div>

    <div class="single-task-card">
      ${cur.render()}
    </div>

    <div class="task-pager">
      ${curIdx > 0
        ? `<button class="btn btn-outline" onclick="setChapterStep('${chKey}', ${curIdx - 1})">← 上一关：${tasks[curIdx - 1].shortTitle}</button>`
        : `<button class="btn btn-outline" onclick="navigateTo('home')">← 返回世界地图</button>`}
      ${curIdx < tasks.length - 1
        ? `<button class="btn btn-gold" onclick="setChapterStep('${chKey}', ${curIdx + 1})">下一关：${tasks[curIdx + 1].shortTitle} →</button>`
        : `<button class="btn btn-gold" onclick="navigateTo('${nextView}')">${nextLabel} →</button>`}
    </div>
  `;
}

// ============================================================
// CHAPTER 1 VIEW (11 FOCUSED SINGLE-TASK PAGES)
// ============================================================
function getActiveBulletBuilder() {
  const m = getCurrentMajor();
  const base = COURSE_DATA.chapter1.bulletBuilder;
  if (!m || !m.starBuilder) return base;
  return Object.assign({}, m.starBuilder, { Conduct: base.Conduct, Collaborate: base.Collaborate });
}

function renderChapter1() {
  const c1 = COURSE_DATA.chapter1;
  const curMajor = getCurrentMajor();
  const activeBuilder = getActiveBulletBuilder();
  if (!activeBuilder[STATE.ch1Verb]) STATE.ch1Verb = "Design";
  const verbData = activeBuilder[STATE.ch1Verb];
  const slotKeys = Object.keys(verbData.slots);
  const defaultPreview = buildPreviewBullet();

  const tasks = [
    {
      shortTitle: "简历工坊：排序与STAR",
      guideEn: "Use the 3 tabs below to master international engineering CVs: ① Reverse-Pyramid Priority → ② STAR Quantified Bullet Generator → ③ Weak vs. Strong A/B Check.",
      guideCn: "通过下方 3 个标签页一站式掌握工程简历：倒金字塔排序、STAR 量化句生成与佳句规范鉴定。",
      goal: "Complete Reverse-Pyramid & build 1 STAR bullet",
      why: "Master the 15-second global engineering CV layout",
      render: () => `
        <div class="subtabs" style="margin-bottom:16px">
          <button class="subtab ${STATE.ch1ResumeTab === "order" ? "active" : ""}" onclick="STATE.ch1ResumeTab='order';renderApp()">① 倒金字塔排序</button>
          <button class="subtab ${STATE.ch1ResumeTab === "star" ? "active" : ""}" onclick="STATE.ch1ResumeTab='star';renderApp()">② STAR 量化句生成器</button>
          <button class="subtab ${STATE.ch1ResumeTab === "check" ? "active" : ""}" onclick="STATE.ch1ResumeTab='check';renderApp()">③ 佳句鉴定 & 规范要点</button>
        </div>
        ${STATE.ch1ResumeTab === "order" ? `
          <h2 style="margin-bottom:14px">① 倒金字塔简历排序挑战（已打乱顺序，请按 HR 15 秒扫读优先级依次点击）</h2>
          ${[3, 6, 1, 4, 0, 5, 2].map(si => c1.reversePyramid[si]).filter(Boolean).map(sec => {
            const pos = STATE.ch1Order.indexOf(sec.id);
            const selected = pos !== -1;
            return `
              <div class="order-item ${selected ? "selected" : ""}" onclick="toggleCh1Order('${sec.id}')">
                <div>
                  <span class="en-primary-gold">${sec.title.replace(/^\d+\.\s*/, "")}</span>
                  <span class="en-primary" style="font-size:14.5px;font-weight:500;color:#e2e8f0;margin-top:2px">${sec.detail}</span>
                  <span class="cn-ref">${sec.cn}</span>
                </div>
                <span class="order-num">${selected ? pos + 1 : "?"}</span>
              </div>
            `;
          }).join("")}
          <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap">
            <button class="btn btn-gold" onclick="checkCh1Order()">✅ 验证我的排序</button>
            <button class="btn btn-outline" onclick="STATE.ch1Order=[];STATE.ch1OrderDone=false;renderApp()">🔄 重新排序</button>
            <button class="btn btn-cyan" onclick="STATE.ch1ResumeTab='star';renderApp()">下一步：STAR 量化句生成 →</button>
          </div>
          ${STATE.ch1OrderDone ? `<div class="feedback-box">🎉 排序完全正确！联系方式与目标 → 教育背景 → 技能表置顶，紧接着用量化项目与实习证明实战力。</div>` : ""}
        ` : (STATE.ch1ResumeTab === "star" ? `
          <div class="grid-2">
            <div>
              <h2 style="margin-bottom:10px">② STAR 量化工程句生成器</h2>
              <div class="subtabs" style="margin-bottom:12px">
                ${Object.keys(activeBuilder).map(v => `
                  <button class="subtab ${STATE.ch1Verb === v ? "active" : ""}" onclick="STATE.ch1Verb='${v}';renderApp()">${v}</button>
                `).join("")}
              </div>
              <p style="font-size:13.5px;color:var(--cyan);margin-bottom:6px">${curMajor.icon} 当前已加载【${curMajor.name}】专属工程词库（可在顶部随时切换专业）</p>
              <p style="font-size:14px;color:var(--gold-bright);margin-bottom:10px">Formula: <code>${verbData.formula}</code></p>
              <div class="slot-grid">
                ${slotKeys.map(k => `
                  <div class="slot-box">
                    <label>${k.toUpperCase()}</label>
                    <select id="slot_${k}" onchange="updateBulletPreview()">
                      ${verbData.slots[k].map(opt => `<option value="${opt.replace(/"/g, "&quot;")}">${opt}</option>`).join("")}
                    </select>
                  </div>
                `).join("")}
              </div>
              <div class="preview-strip" id="bulletPreviewBox" style="font-size:15.5px">${defaultPreview}</div>
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                <button class="btn btn-cyan" onclick="saveCurrentBullet()">＋ 收入右侧英文简历</button>
                <button class="btn btn-outline" onclick="copyText(buildPreviewBullet(), '这条英文简历 Bullet')">📋 一键复制此句</button>
              </div>
            </div>
            <div>
              <div class="resume-paper">
                <h3>LI WEI</h3>
                <div class="r-sub">MSc Engineering Candidate · Renewable Energy & PV Systems · Beijing, China</div>
                <div class="r-sec">
                  <div class="r-sec-title">Career Objective (${curMajor.shortName})</div>
                  <p><strong>${curMajor.targetRole}</strong> at SinoPower — focusing on the <strong>Gulf Horizon Solar Park (2.6 GW)</strong> & global EPC projects.</p>
                </div>
                <div class="r-sec">
                  <div class="r-sec-title">Technical Skills (${curMajor.shortName})</div>
                  <p>${curMajor.cvSkills}</p>
                </div>
                <div class="r-sec">
                  <div class="r-sec-title">Project & R&D Bullets (已收入 ${STATE.ch1SavedBullets.length} 条)</div>
                  <ul>
                    ${STATE.ch1SavedBullets.map((b, i) => `<li>${b} <button style="border:none;background:none;color:#dc2626;cursor:pointer;font-weight:700" onclick="removeBullet(${i})" title="移除">✕</button></li>`).join("")}
                  </ul>
                </div>
                <div class="r-sec">
                  <div class="r-sec-title">Overseas Advantages</div>
                  <p>NABCEP PV Associate · IELTS 7.0 · Arabic (120+ hrs) · Half-Marathon 1:42:00</p>
                </div>
              </div>
            </div>
          </div>
        ` : `
          <h2 style="margin-bottom:14px">③ 简历佳句 A/B 鉴定（选出更专业的表达）</h2>
          ${c1.bulletAB.map((item, idx) => {
            const done = STATE.ch1ABDone[idx];
            const strongFirst = idx % 2 === 1;
            const weakBtn = `<button class="ab-choice ${done === false ? "wrong" : ""}" onclick="pickCh1AB(${idx}, false)">${item.weak}</button>`;
            const strongBtn = `<button class="ab-choice ${done === true ? "correct" : ""}" onclick="pickCh1AB(${idx}, true)">${item.strong}</button>`;
            return `
              <div class="ab-card">
                <strong style="font-size:16px">案例 ${idx + 1}：${item.topic}</strong>
                <div class="ab-options">
                  ${strongFirst ? strongBtn + weakBtn : weakBtn + strongBtn}
                </div>
                ${done !== undefined ? `<div class="feedback-box ${done ? "" : "warn"}">${done ? "✅ 眼光精准！" : "❌ 这句太笼统啦！"} ${item.why}</div>` : ""}
              </div>
            `;
          }).join("")}
        `)}
      `
    },
    {
      shortTitle: "✍️ 求职信高分改造",
      guideEn: "Rewrite the weak draft into 1–2 quantified English bullets using past-tense Action Verbs + metrics, or switch tabs to practice high-impact Cover Letter sentence patterns.",
      guideCn: "动手改写弱稿并实时检测（也可切换上方标签练习求职信高分句式配对）。",
      goal: "Pass the Verb + Metric auto-check / 完成书面改写",
      why: "Practice writing real engineering bullets & cover letters",
      render: () => {
        const isMajor = STATE.rewriteMode === "major" && curMajor && curMajor.rewriteExercise;
        const rx = isMajor ? curMajor.rewriteExercise : {
          title: "☀️ 通用光伏案例：拯救候选人王浩的简历描述",
          weakDraft: "I did some solar projects in university. I was on a team that built a solar system on the school roof. It worked okay. I also did an internship at a solar company where I tested some panels.",
          facts: "300 kW rooftop PV · team of 4 · electrical design lead · PVsyst · PR 81.2% · Trina Solar 3-month internship · flash testing & EL imaging of 180+ samples · IEC 61215 · saved RMB 500,000.",
          modelAnswer: "• Led electrical design for a 4-person team on a 300 kW campus rooftop PV system using PVsyst and AutoCAD, achieving a measured PR of 81.2% (June 2024).<br/>• Conducted IEC 61215 flash testing and EL imaging on 180+ PV module samples at Trina Solar, identifying a soldering defect that saved RMB 500,000."
        };
        return `
          <div class="subtabs" style="margin-bottom:14px">
            <button class="subtab ${STATE.ch1LetterTab === "rewrite" ? "active" : ""}" onclick="STATE.ch1LetterTab='rewrite';renderApp()">✍️ 动手改造弱稿</button>
            <button class="subtab ${STATE.ch1LetterTab === "patterns" ? "active" : ""}" onclick="STATE.ch1LetterTab='patterns';renderApp()">🧩 求职信高分句式配对</button>
          </div>
          ${STATE.ch1LetterTab === "patterns" ? `
            <h2 style="margin-bottom:14px">🧩 求职信高分句式配对</h2>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px">
              ${c1.coverLetterPatterns.map((p, i) => `
                <button class="btn ${STATE.ch1CLMatches[i] ? "btn-cyan" : (STATE.ch1CLSelectedFn === i ? "btn-gold" : "btn-outline")}" onclick="STATE.ch1CLSelectedFn=${i};renderApp()">
                  ${STATE.ch1CLMatches[i] ? "✓ " : ""}${p.fn}
                </button>
              `).join("")}
            </div>
            ${[2, 4, 0, 3, 1].filter(i => c1.coverLetterPatterns[i]).map(i => {
              const p = c1.coverLetterPatterns[i];
              return `
                <div class="order-item ${STATE.ch1CLMatches[i] ? "selected" : ""}" onclick="matchCLPattern(${i})">
                  <div class="en-primary" style="font-size:16.5px;font-weight:600">${p.pattern}</div>
                </div>
              `;
            }).join("")}
          ` : `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
              <h2>✍️ ${rx.title}</h2>
              <div style="display:flex;gap:8px">
                <button class="btn btn-sm ${isMajor ? "btn-gold" : "btn-outline"}" onclick="STATE.rewriteMode='major';renderApp()">${curMajor.icon} 本专业专属题</button>
                <button class="btn btn-sm ${!isMajor ? "btn-gold" : "btn-outline"}" onclick="STATE.rewriteMode='common';renderApp()">☀️ 通用光伏案例</button>
              </div>
            </div>
            <div class="ab-card">
              <div style="font-size:13.5px;color:var(--coral);font-weight:700;margin-bottom:4px">❌ Weak Draft:</div>
              <p style="font-style:italic;color:#e2e8f0;font-size:15.5px">"${rx.weakDraft}"</p>
              <div style="font-size:14px;color:var(--cyan);margin-top:10px">📌 <strong>Project Facts:</strong> ${rx.facts}</div>
            </div>
            <textarea class="rewrite-area" id="ch1RewriteInput" style="font-size:15.5px" placeholder="Rewrite using past-tense Action Verbs (Led / Designed / Modeled / Engineered) + quantified metrics..."></textarea>
            <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">
              <button class="btn btn-cyan" onclick="fillRewriteScaffold('ch1RewriteInput', '${(rx.scaffold || "Led a [填人数]-person team to design a [填装机容量与项目] system using [填软件], achieving a measured PR of [填实测PR].").replace(/'/g, "\\'")}')">🧩 填入大二新手句型骨架</button>
              <button class="btn btn-gold" onclick="checkCh1Rewrite()">🔍 实时检测动词与量化数字</button>
              <button class="btn btn-outline" onclick="document.getElementById('ch1ModelBox').classList.toggle('hidden')">👁️ 查看高分范文</button>
            </div>
            <div id="ch1RewriteFeedback"></div>
            <div id="ch1ModelBox" class="feedback-box hidden" style="margin-top:12px;font-size:15px">
              <strong>🏆 Model Answer:</strong><br/>${rx.modelAnswer}
            </div>
          `}
        `;
      }
    },
    {
      shortTitle: "剧场一：校招三对一面试",
      guideEn: "Step 1: Switch UK/US accent at the top and listen to the panel interview. Step 2: Click underlined terms for instant glosses. Step 3: Turn on Role-Play ('我来演 李伟') and practice speaking aloud!",
      guideCn: "先听英美双音面试对话（点黄色下划线术语即查释义），熟悉后务必开启【🎤 我来演 李伟】开口练！",
      goal: "Listen & practice speaking as Li Wei / 精听并完成角色扮演开口练",
      why: "Master technical Q&A & self-introduction / 攻克校招英文技术面试",
      render: () => `${renderDialogueTheater("ch1_s1")}${renderMajorFollowUp("ch1")}`
    },
    {
      shortTitle: "剧场二：海外派遣终面",
      guideEn: "Listen to Director Wang's high-pressure assessment on motivation, desert permit delays, and safety shortcuts. Star (☆) your favorite lines into the Pocket Phrasebook, then practice Role-Play!",
      guideCn: "精听海外终面压力问答，把高分表达收藏进右上角【🎒 口袋本】，再开启角色扮演练开口。",
      goal: "Master diplomatic & safety-first responses / 掌握跨文化与安全底线表达",
      why: "Handle tough behavioral & scenario questions / 应对高压终面追问",
      render: () => renderDialogueTheater("ch1_s2")
    },
    {
      shortTitle: "危机模拟 & 工程自信",
      guideEn: "Read the 2 overseas crisis scenarios from Director Wang and 2 cultural-framing questions below. Click the most professional and diplomatic response to get instant scoring.",
      guideCn: "",
      goal: "Complete all 4 decision scenarios",
      why: "Lead with data, humility, and non-negotiable safety",
      render: () => `
        <h2 style="margin-bottom:14px">⚡ 王总监高危情境模拟 & 中国工程自信</h2>
        <div class="grid-2">
          ${c1.dilemmas.map(d => {
            const picked = STATE.ch1Dilemmas[d.id];
            const char = COURSE_DATA.characters[d.speaker];
            return `
              <div class="ab-card">
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
                  <img src="${char.avatar}" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid var(--gold)" alt="${char.name}" />
                  <div>
                    <strong style="font-size:16px">${d.title}</strong>
                    <div style="font-size:13px;color:var(--gold-bright)">提问官：${char.name} (${char.cnName})</div>
                  </div>
                </div>
                <p style="font-size:15px;color:#e2e8f0;margin-bottom:12px">${d.scenario}</p>
                ${d.options.map((opt, oi) => `
                  <button class="ab-choice ${picked !== undefined && opt.score === 100 ? "correct" : ""}" style="width:100%;margin-bottom:8px" onclick="answerDilemma('${d.id}', ${opt.score}, ${oi})">${opt.label}</button>
                `).join("")}
                <div id="dilemma-fb-${d.id}"></div>
              </div>
            `;
          }).join("")}
        </div>

        <h3 style="margin:22px 0 12px">🌍 讲好中国工程故事：挑出“有数据、有格局”的回应</h3>
        <div class="grid-2">
          ${c1.cultureQuiz.map((q, idx) => {
            const done = STATE.ch1CultureDone[idx];
            return `
              <div class="ab-card">
                <strong style="display:block;margin-bottom:10px;font-size:15.5px">${idx + 1}. ${q.question}</strong>
                <button class="ab-choice ${done === false ? "wrong" : ""}" style="width:100%;margin-bottom:8px" onclick="STATE.ch1CultureDone[${idx}]=false;renderApp()">${q.weak}</button>
                <button class="ab-choice ${done === true ? "correct" : ""}" style="width:100%" onclick="STATE.ch1CultureDone[${idx}]=true;renderApp()">${q.strong}</button>
                ${done !== undefined ? `<div class="feedback-box ${done ? "" : "warn"}">${q.principle}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `
    },
    {
      shortTitle: "第 1 章词汇发音卡",
      guideEn: "Click '🔊 听发音' on each card and repeat aloud. Toggle UK / US accents in the top bar to compare natural British and American pronunciation.",
      guideCn: "",
      goal: "Practice all 8 Chapter 1 terms",
      why: "Sound accurate and confident with PV terms",
      render: () => renderVocabWithQuiz(1, c1.vocab)
    },
    {
      shortTitle: "🏆 本章能力雷达",
      guideEn: "Review your Chapter 1 Competency Radar and 3-step personalized improvement plan before advancing to Chapter 2!",
      guideCn: "查看第 1 章（求职与面试）专属能力雷达图与针对性改进建议。",
      goal: "Identify your strongest & weakest job-search skills",
      why: "Targeted review before moving to Onboarding",
      render: () => {
        const axes = [
          { label: "简历结构", val: STATE.ch1OrderDone ? 100 : Math.min(85, STATE.ch1Order.length * 12) },
          { label: "量化表达", val: Math.min(100, STATE.ch1SavedBullets.length * 35 + Object.values(STATE.ch1ABDone).filter(Boolean).length * 15) },
          { label: "求职信", val: Math.min(100, STATE.ch1CLOrder.length * 10 + Object.keys(STATE.ch1CLMatches).length * 10 + (STATE.ch1RewriteDone ? 30 : 0)) },
          { label: "面试口语", val: Math.min(100, Array.from(STATE.playedLines).filter(x => x.startsWith("ch1_")).length * 18) },
          { label: "危机底线", val: Math.round(Object.values(STATE.ch1Dilemmas).reduce((a, b) => a + b, 0) / 2) }
        ];
        return renderChapterEndRadar(1, "海外工程求职与面试准备", axes, [
          "把大二课程设计或竞赛用“过去时强动词 + 量化数字”改写为 2 条英文简历 Bullet 并一键复制保存。",
          "在 Ch 1 剧场一中开启【🎤 我来演 李伟】，用跟读模式把自我介绍和 500 kW 项目问答刷到 85+ 分。",
          "复盘王总监的两道危机题：牢记“私下沟通保面子 + 书面升级”和“安全底线不可谈判”。"
        ]);
      }
    }
  ];

  return renderPagedChapter({
    chKey: "ch1Step",
    bannerImg: "assets/images/scene-beijing-hq.jpg",
    eyebrow: "CHAPTER 01 · SINOPOWER BEIJING HQ",
    chapterTitle: "第 1 章：海外工程求职与面试准备",
    tasks,
    nextView: "ch2",
    nextLabel: "🎉 通关第 1 章，飞往第 2 章（沙特出征）"
  });
}

// Chapter 1 Interactive Handlers
function toggleCh1Order(id) {
  const i = STATE.ch1Order.indexOf(id);
  if (i !== -1) STATE.ch1Order.splice(i, 1);
  else STATE.ch1Order.push(id);
  renderApp();
}

function checkCh1Order() {
  const target = COURSE_DATA.chapter1.reversePyramid.map(x => x.id);
  if (JSON.stringify(STATE.ch1Order) === JSON.stringify(target)) {
    STATE.ch1OrderDone = true;
    showToast("🎉 倒金字塔排序完全正确！黄金前 1/3 区逻辑非常清晰！");
    renderApp();
  } else {
    showToast("💡 差一点点！顺序提示：联系方式 → 教育背景 → 技能表 → 项目经历 → 实习 → 证书语言 → 海外加分项");
  }
}

function buildPreviewBullet() {
  const v = STATE.ch1Verb;
  const builder = getActiveBulletBuilder();
  const slots = (builder[v] || builder.Design).slots;
  const getVal = k => {
    const el = document.getElementById(`slot_${k}`);
    return el ? el.value : slots[k][0];
  };
  if (v === "Design") return `Designed ${getVal("system")} for ${getVal("scale")} using ${getVal("tool")}, achieving ${getVal("result")}.`;
  if (v === "Lead") return `Led ${getVal("team")} to ${getVal("deliverable")}, completing ${getVal("scope")} ${getVal("timeline")}.`;
  if (v === "Develop") return `Developed ${getVal("model")} integrating ${getVal("data")}, validated against ${getVal("benchmark")}, demonstrating ${getVal("improvement")}.`;
  if (v === "Conduct") return `Conducted ${getVal("tests")} per ${getVal("standard")} on ${getVal("samples")}, ${getVal("outcome")}.`;
  return `Collaborated with ${getVal("partners")} to ${getVal("objective")}, contributing to ${getVal("outcome")}.`;
}

function updateBulletPreview() {
  const box = document.getElementById("bulletPreviewBox");
  if (box) box.textContent = buildPreviewBullet();
}

function saveCurrentBullet() {
  const txt = buildPreviewBullet();
  if (!STATE.ch1SavedBullets.includes(txt)) {
    STATE.ch1SavedBullets.push(txt);
    showToast("✅ 已收入右侧李伟的英文简历！");
    renderApp();
  }
}

function removeBullet(idx) {
  STATE.ch1SavedBullets.splice(idx, 1);
  renderApp();
}

function pickCh1AB(idx, isStrong) {
  STATE.ch1ABDone[idx] = isStrong;
  const item = COURSE_DATA.chapter1.bulletAB[idx];
  if (!isStrong && window.recordMistake) {
    recordMistake(`ch1_ab_${idx}`, `简历佳句鉴定：${item.topic}`, "CH1", item.why);
  } else if (isStrong && window.recordTrajectory) {
    recordTrajectory(`答对 Ch1 简历佳句鉴定：${item.topic}`, "CH1");
  }
  renderApp();
}

function answerJury(idx, userSaysCompliant) {
  const item = COURSE_DATA.chapter1.complianceJury[idx];
  const ok = (userSaysCompliant === item.isCompliant);
  STATE.ch1JuryDone[idx] = ok;
  if (!ok && window.recordMistake) {
    recordMistake(`ch1_jury_${idx}`, `简历规范陪审团第 ${idx + 1} 题`, "CH1", item.explain);
  } else if (ok && window.recordTrajectory) {
    recordTrajectory(`通过 Ch1 简历规范第 ${idx + 1} 题`, "CH1");
  }
  renderApp();
}

function toggleCLOrder(id) {
  const i = STATE.ch1CLOrder.indexOf(id);
  if (i !== -1) STATE.ch1CLOrder.splice(i, 1);
  else STATE.ch1CLOrder.push(id);
  renderApp();
}

function matchCLPattern(patternIdx) {
  if (STATE.ch1CLSelectedFn === null) {
    showToast("👆 请先点击上方的一个中文功能标签，再点对应的英文句式~");
    return;
  }
  if (STATE.ch1CLSelectedFn === patternIdx) {
    STATE.ch1CLMatches[patternIdx] = true;
    STATE.ch1CLSelectedFn = null;
    showToast("✅ 配对成功！可以顺手记下这个高分句式框架");
    renderApp();
  } else {
    showToast("💡 再看看英文句里的关键词（如 strong interest / addresses / proficient / distinguishes / welcome）");
  }
}

function fillRewriteScaffold(inputId, templateText) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.value = templateText;
  el.focus();
  if (window.showToast) showToast("🧩 已填入大二新手句型骨架！把 [方括号] 里的内容替换掉就能轻松通关~");
}

function checkCh1Rewrite() {
  const val = (document.getElementById("ch1RewriteInput")?.value || "").trim();
  const hasVerb = /\b(led|designed|developed|conducted|collaborated|achieved|identified|saved|modeled)\b/i.test(val);
  const hasNum = /\d+/.test(val);
  const fb = document.getElementById("ch1RewriteFeedback");
  if (hasVerb && hasNum && val.length > 40) {
    STATE.ch1RewriteDone = true;
    fb.innerHTML = `<div class="feedback-box">✅ 检测通过！包含过去时强动作动词 ✓、量化指标 ✓，专业度大幅跃升！</div>`;
    updateProgressChip();
    saveState();
  } else {
    fb.innerHTML = `<div class="feedback-box warn">还差一点：过去时强动词（${hasVerb ? "✓" : "✗ 建议用 Led/Conducted/Designed"}） · 量化数字（${hasNum ? "✓" : "✗ 建议加入 300 kW / 81.2% / 180+"}）</div>`;
  }
}

function answerDilemma(id, score, optIdx) {
  STATE.ch1Dilemmas[id] = score;
  const d = COURSE_DATA.chapter1.dilemmas.find(x => x.id === id);
  const opt = d.options[optIdx];
  if (score < 100 && window.recordMistake) {
    recordMistake(`ch1_dilemma_${id}`, d.title, "CH1", opt.feedback);
  } else if (window.recordTrajectory) {
    recordTrajectory(`满分通过 ${d.title}`, "CH1");
  }
  const el = document.getElementById(`dilemma-fb-${id}`);
  if (el) {
    el.innerHTML = `<div class="feedback-box ${score === 100 ? "" : "warn"}"><strong>得分 ${score}：</strong>${opt.feedback}</div>`;
  }
  updateProgressChip();
  saveState();
}

// ============================================================
// CHAPTER 2 VIEW (8 FOCUSED SINGLE-TASK PAGES)
// ============================================================
function renderChapter2() {
  const c2 = COURSE_DATA.chapter2;
  const activeSec = c2.letterSections.find(s => s.id === STATE.ch2LetterSec) || c2.letterSections[0];

  const tasks = [
    {
      shortTitle: "双轨入职与派遣函精读",
      guideEn: "Switch between the 6-step Dual-Track Onboarding Roadmap and the interactive Overseas Assignment Confirmation Letter (Ref. OV-2025-AES-047).",
      guideCn: "通过上方标签一站式学习双轨入职路线图与《海外派遣确认函》6 大核心条款。",
      goal: "Understand onboarding stages & contract clauses",
      why: "Prepare thoroughly before overseas departure",
      render: () => `
        <div class="subtabs" style="margin-bottom:14px">
          <button class="subtab ${STATE.ch2IntroTab === "proc" ? "active" : ""}" onclick="STATE.ch2IntroTab='proc';renderApp()">🛤️ 双轨入职 6 步路线</button>
          <button class="subtab ${STATE.ch2IntroTab === "letter" ? "active" : ""}" onclick="STATE.ch2IntroTab='letter';renderApp()">📜 精读海外派遣确认函</button>
        </div>
        ${STATE.ch2IntroTab === "proc" ? `
          <h2 style="margin-bottom:14px">🛤️ 双轨并行入职路线图（4–6 周）</h2>
          <div class="timeline-grid">
            ${c2.procedures.map(p => `
              <div class="timeline-card">
                <span class="track-badge ${p.track === "domestic" ? "track-domestic" : "track-overseas"}">
                  Step ${p.step} · ${p.track === "domestic" ? "国内入职轨" : "海外派遣轨"} · ${p.time}
                </span>
                <span class="en-primary-gold">${p.title}</span>
                <span class="cn-ref" style="color:#cbd5e1;font-weight:600">${p.cn}</span>
                <span class="cn-ref">${p.desc}</span>
                <div style="font-size:13px;color:var(--cyan);margin-top:8px">📎 Key Docs: ${p.docs}</div>
              </div>
            `).join("")}
          </div>
        ` : `
          <h2 style="margin-bottom:14px">📜 《海外派遣确认函》交互式精读（Ref. OV-2025-AES-047）</h2>
          <div class="grid-2">
            <div class="letter-tabs">
              ${c2.letterSections.map(s => `
                <button class="letter-sec-btn ${STATE.ch2LetterSec === s.id ? "active" : ""}" onclick="STATE.ch2LetterSec='${s.id}';renderApp()">
                  <div style="font-size:12px;color:var(--gold-bright);font-weight:800">${s.tag}</div>
                  <strong style="font-size:15.5px">${s.title}</strong>
                </button>
              `).join("")}
            </div>
            <div class="ab-card" style="margin:0">
              <div class="eyebrow">ANNOTATED CLAUSE · 条款精析</div>
              <h3 style="margin-bottom:10px;font-size:18px">${activeSec.title}</h3>
              <div class="preview-strip" style="font-size:15.5px;line-height:1.7">${activeSec.content}</div>
              <div class="feedback-box" style="font-size:14.5px"><strong>✍️ 工程公文写作要点：</strong> ${activeSec.insight}</div>
            </div>
          </div>
        `}
      `
    },
    {
      shortTitle: "✍️ 正式英文邮件改写",
      guideEn: "Rewrite Li Wei's casual HR email into a polite, formal English inquiry, or switch tabs to match formal assignment clauses.",
      guideCn: "将口语邮件改写为正式海外派遣问询函并检测规范度（也可切换标签练习派遣公文句式）。",
      goal: "Pass formal email checks / 完成正式英文邮件写作",
      why: "Write professional workplace emails to HR & managers",
      render: () => `
        <div class="subtabs" style="margin-bottom:14px">
          <button class="subtab ${STATE.ch2WriteTab === "email" ? "active" : ""}" onclick="STATE.ch2WriteTab='email';renderApp()">✉️ 改写正式问询邮件</button>
          <button class="subtab ${STATE.ch2WriteTab === "clauses" ? "active" : ""}" onclick="STATE.ch2WriteTab='clauses';renderApp()">🧩 正式派遣句式配对</button>
        </div>
        ${STATE.ch2WriteTab === "clauses" ? `
          <h2 style="margin-bottom:14px">✍️ 正式派遣通知与条款句式配对</h2>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px">
            ${c2.clauseMatches.map((m, i) => `
              <button class="btn ${STATE.ch2ClauseMatches[i] ? "btn-cyan" : (STATE.ch2ClauseSelectedFn === i ? "btn-gold" : "btn-outline")}" onclick="STATE.ch2ClauseSelectedFn=${i};renderApp()">
                ${STATE.ch2ClauseMatches[i] ? "✓ " : ""}${m.fn}
              </button>
            `).join("")}
          </div>
          ${[2, 0, 3, 1].filter(i => c2.clauseMatches[i]).map(i => {
            const m = c2.clauseMatches[i];
            return `
              <div class="order-item ${STATE.ch2ClauseMatches[i] ? "selected" : ""}" onclick="matchCh2Clause(${i})">
                <div class="en-primary" style="font-size:16.5px;font-weight:600">${m.pattern}</div>
              </div>
            `;
          }).join("")}
        ` : `
          <h2 style="margin-bottom:12px">✉️ 实战改写：把口语邮件变成正式海外派遣问询函</h2>
          <div class="ab-card">
            <div style="font-size:13.5px;color:var(--coral);font-weight:700;margin-bottom:4px">❌ 原始非正式邮件：</div>
            <p style="font-style:italic;color:#e2e8f0;font-size:15px">"Hi Ms. Chen, I heard I'm going to Saudi Arabia for the solar project. That's pretty cool! I have some questions about money and stuff. How much will I get paid there? And when do I leave? Also, my mom wants to know if it's safe. Do I get insurance? Can my parents visit me there? Please let me know soon. I'm excited! Li Wei"</p>
            <div style="font-size:14px;color:var(--cyan);margin-top:10px">📌 <strong>必备要素：</strong>Dear Ms. Chen · 工号 PC-2025-NE-089 · compensation / safety & insurance / family visit · 请求 pre-departure briefing · Sincerely。</div>
          </div>
          <textarea class="rewrite-area" id="ch2EmailInput" style="font-size:15.5px" placeholder="Dear Ms. Chen, I am writing to formally inquire about my upcoming assignment as Overseas PV Engineer (Employee ID: PC-2025-NE-089)..."></textarea>
          <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">
            <button class="btn btn-cyan" onclick="fillRewriteScaffold('ch2EmailInput', 'Dear Ms. Chen,\\n\\nI am writing to formally inquire about my upcoming assignment as [Position] (Employee ID: PC-2025-NE-089). Could you kindly clarify the [compensation / safety / insurance / family visit] details? I would also welcome the opportunity to attend the pre-departure briefing.\\n\\nSincerely,\\nLi Wei')">🧩 填入大二新手邮件骨架</button>
            <button class="btn btn-gold" onclick="checkCh2Email()">🔍 检测公文规范度</button>
            <button class="btn btn-outline" onclick="document.getElementById('ch2ModelEmail').classList.toggle('hidden')">👁️ 查看高分范文</button>
            <button class="btn btn-outline" onclick="copyText(document.getElementById('ch2ModelEmail').innerText, '正式英文问询邮件范文')">📋 复制范文模板</button>
          </div>
          <div id="ch2EmailFeedback"></div>
          <div id="ch2ModelEmail" class="feedback-box hidden" style="margin-top:12px;font-size:15px">
            <strong>🏆 高分正式问询函参考：</strong><br/>
            Dear Ms. Chen,<br/>
            I am writing with reference to my upcoming 24-month assignment as Overseas PV Engineer (Level P2, Employee ID: PC-2025-NE-089) for the Gulf Horizon Solar Park (2.6 GW), commencing September 1, 2025. Could you kindly clarify the compensation disbursement schedule, international medical insurance coverage, site safety protocols, and annual family visit policy? I would also welcome the opportunity to attend the formal pre-departure briefing.<br/>
            Sincerely, Li Wei
          </div>
        `}
      `
    },
    {
      shortTitle: "剧场一：入职第一天",
      guideEn: "Listen to Orientation Day at SinoPower HQ and meet Mentor Mr. Liu. Then enable Role-Play ('我来演 李伟') to practice introducing yourself and asking your mentor for overseas advice.",
      guideCn: "先听入职首日与导师刘文军的对话，再开启【🎤 我来演 李伟】练习新人自我介绍与向导师请教。",
      goal: "Practice orientation & mentorship Q&A / 练会入职破冰与请教口语",
      why: "Build rapport with senior mentors from Day 1 / 第一天就赢得导师好感",
      render: () => `${renderDialogueTheater("ch2_s1")}${renderMajorFollowUp("ch2")}`
    },
    {
      shortTitle: "剧场二：沙特行前简报会",
      guideEn: "Listen to the pre-departure briefing covering 50°C camp life, VPN/WeChat, Sunday–Thursday schedules, Ramadan, and 40 kg luggage. Try Role-Play to practice asking practical logistics questions!",
      guideCn: "精听赴沙特前的营地、网络、作息与安全简报，并用角色扮演练会实用行前提问句式。",
      goal: "Master practical pre-departure questions / 掌握行前衣食住行英文问法",
      why: "Clarify safety, pay & living essentials clearly / 出国前把关键事问清楚",
      render: () => renderDialogueTheater("ch2_s2")
    },
    {
      shortTitle: "沙特生存指南 & 心理曲线",
      guideEn: "Review the 3-phase Expat Psychological Curve (Honeymoon → Culture Shock → Adaptation), then answer the 4 Saudi Arabia survival quiz questions below.",
      guideCn: "",
      goal: "Pass all 4 Saudi survival questions",
      why: "Stay compliant and resilient in Saudi Arabia",
      render: () => `
        <h2 style="margin-bottom:14px">📈 驻外三阶段心理适应曲线 & 🇸🇦 沙特生存测验</h2>
        <div class="grid-3" style="margin-bottom:22px">
          ${c2.expatCurve.map(p => `
            <div class="curve-card" style="border-top-color:${p.color}">
              <div style="font-size:13px;font-weight:800;color:${p.color}">${p.duration}</div>
              <h4 style="font-size:16.5px;margin:4px 0">${p.phase}</h4>
              <div style="font-size:13.5px;color:var(--gold-bright);margin-bottom:8px">情绪：${p.mood}</div>
              <p style="font-size:14px;color:var(--text-muted);margin-bottom:10px">${p.desc}</p>
              <div style="font-size:13.5px;color:#e2e8f0;background:rgba(255,255,255,0.05);padding:9px 11px;border-radius:8px">💡 ${p.tip}</div>
            </div>
          `).join("")}
        </div>
        <div class="grid-2">
          ${c2.saudiQuiz.map((q, qi) => {
            const done = STATE.ch2Quiz[qi];
            return `
              <div class="ab-card">
                <strong style="display:block;margin-bottom:10px;font-size:15.5px">${qi + 1}. ${q.q}</strong>
                ${q.options.map((opt, oi) => `
                  <button class="ab-choice ${done !== undefined && oi === q.answer ? "correct" : ""}" style="width:100%;margin-bottom:8px" onclick="STATE.ch2Quiz[${qi}]=(${oi}===${q.answer});renderApp()">${opt}</button>
                `).join("")}
                ${done !== undefined ? `<div class="feedback-box ${done ? "" : "warn"}">${done ? "✅ 回答正确！" : "❌ 注意避坑："} ${q.explain}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `
    },
    {
      shortTitle: "第 2 章词汇发音卡",
      guideEn: "Click '🔊 听发音' on each card and shadow the pronunciation — pay special attention to Iqama, Wasta, Onboarding, and Emergency Evacuation.",
      guideCn: "",
      goal: "Shadow all 8 Chapter 2 terms",
      why: "Understand overseas HR & visa terminology",
      render: () => renderVocabWithQuiz(2, c2.vocab)
    },
    {
      shortTitle: "🏆 本章能力雷达",
      guideEn: "Review your Chapter 2 Onboarding & Saudi Readiness Radar and 3-step improvement plan!",
      guideCn: "查看第 2 章（入职与沙特出征）专属能力雷达图与改进方案。",
      goal: "Check your readiness for overseas deployment",
      why: "Consolidate formal email & Saudi survival skills",
      render: () => {
        const axes = [
          { label: "入职流程", val: STATE.visitedTasks.ch2_0 ? 90 : 40 },
          { label: "派遣函条款", val: Math.min(100, Object.keys(STATE.ch2ClauseMatches).length * 25) },
          { label: "正式邮件", val: STATE.ch2EmailDone ? 100 : 25 },
          { label: "对话精听", val: Math.min(100, Array.from(STATE.playedLines).filter(x => x.startsWith("ch2_")).length * 20) },
          { label: "沙特生存", val: Math.min(100, Object.values(STATE.ch2Quiz).filter(Boolean).length * 25) }
        ];
        return renderChapterEndRadar(2, "入职 SinoPower 与沙特出征", axes, [
          "熟记《海外派遣确认函》高频法律句型（is subject to / reserves the right to / shall be payable）。",
          "把正式英文问询邮件范文收藏进【🎒 口袋本】，以后给外方导师或 HR 发邮件直接套用。",
          "牢记沙特 4 条红线：周日至周四工作制、抵沙 90 天内办 Iqama、严禁酒类猪肉、高语境礼貌沟通。"
        ]);
      }
    }
  ];

  return renderPagedChapter({
    chKey: "ch2Step",
    bannerImg: "assets/images/scene-ch2-departure.jpg",
    eyebrow: "CHAPTER 02 · ONBOARDING TO SAUDI DEPARTURE",
    chapterTitle: "第 2 章：入职 SinoPower 与沙特出征",
    tasks,
    nextView: "ch3",
    nextLabel: "🎉 通关第 2 章，前往第 3 章（利雅得 & 印尼）"
  });
}

function matchCh2Clause(idx) {
  if (STATE.ch2ClauseSelectedFn === null) {
    showToast("👆 请先选一个上方的公文功能标签，再点下方英文条款~");
    return;
  }
  if (STATE.ch2ClauseSelectedFn === idx) {
    STATE.ch2ClauseMatches[idx] = true;
    STATE.ch2ClauseSelectedFn = null;
    showToast("✅ 条款配对准确！");
    renderApp();
  } else {
    showToast("💡 提示：confirm your assignment=通知，base salary shall be=薪酬，subject to=前提条件，sign and return=签字确认");
  }
}

function checkCh2Email() {
  const val = (document.getElementById("ch2EmailInput")?.value || "").trim();
  const hasSalutation = /dear\s+ms\.?\s*chen/i.test(val);
  const hasTopic = /(compensation|allowance|insurance|safety|family|briefing)/i.test(val);
  const hasClose = /(sincerely|regards|respectfully)/i.test(val);
  const fb = document.getElementById("ch2EmailFeedback");
  if (hasSalutation && hasTopic && hasClose) {
    STATE.ch2EmailDone = true;
    fb.innerHTML = `<div class="feedback-box">✅ 非常规范！包含正式称呼 ✓、清晰商务问询要点 ✓、礼貌落款 ✓！</div>`;
    updateProgressChip();
    saveState();
  } else {
    fb.innerHTML = `<div class="feedback-box warn">检查清单：正式称呼 Dear Ms. Chen (${hasSalutation ? "✓" : "✗"}) · 薪酬/安全/保险/简报关键词 (${hasTopic ? "✓" : "✗"}) · 正式落款 Sincerely/Regards (${hasClose ? "✓" : "✗"})</div>`;
  }
}

// ============================================================
// CHAPTER 3 VIEW (7 FOCUSED SINGLE-TASK PAGES)
// ============================================================
function renderChapter3() {
  const c3 = COURSE_DATA.chapter3;
  const b = c3.indoLOIBuilder;
  const assembled = [
    b.options.opening[STATE.ch3LOIChoices.opening],
    b.options.scope[STATE.ch3LOIChoices.scope],
    b.options.commitment[STATE.ch3LOIChoices.commitment],
    b.options.action[STATE.ch3LOIChoices.action]
  ];
  const allPro = Object.values(STATE.ch3LOIChoices).every(v => v === 0);

  const tasks = [
    {
      shortTitle: "启动五步法与 LOI 拆解",
      guideEn: "Switch between the 5-step BD Pipeline (Market Research → NDA → LOI) and the 5-part Letter of Intent golden framework.",
      guideCn: "一站式掌握国际项目初次接触五步法与五段式合作意向函 (LOI) 核心结构。",
      goal: "Master 5-step BD pipeline & LOI framework",
      why: "Distinguish binding NDA vs. non-binding LOI",
      render: () => `
        <div class="subtabs" style="margin-bottom:14px">
          <button class="subtab ${STATE.ch3IntroTab === "pipe" ? "active" : ""}" onclick="STATE.ch3IntroTab='pipe';renderApp()">🚀 项目启动五步法</button>
          <button class="subtab ${STATE.ch3IntroTab === "loi" ? "active" : ""}" onclick="STATE.ch3IntroTab='loi';renderApp()">📐 五段式 LOI 拆解</button>
        </div>
        ${STATE.ch3IntroTab === "pipe" ? `
          <h2 style="margin-bottom:14px">🚀 国际工程项目初次接触五步法（From Opportunity to LOI）</h2>
          <div class="timeline-grid">
            ${c3.pipeline.map(p => `
              <div class="timeline-card">
                <span class="track-badge track-overseas">Step ${p.step}</span>
                <span class="en-primary-gold">${p.title}</span>
                <span class="cn-ref" style="color:#cbd5e1;font-weight:600">${p.cn}</span>
                <span class="cn-ref">${p.desc}</span>
                <div style="font-size:13px;color:var(--cyan);margin-top:8px">📄 Output: ${p.doc}</div>
              </div>
            `).join("")}
          </div>
        ` : `
          <h2 style="margin-bottom:14px">📐 五段式合作意向函 (LOI) 黄金框架</h2>
          <div class="grid-2">
            ${c3.loiFramework.map(f => `
              <div class="ab-card" style="margin:0">
                <div class="eyebrow">${f.part}</div>
                <p class="en-primary" style="font-size:16.5px;font-weight:600;margin-bottom:8px">"${f.clause}"</p>
                <span class="cn-ref" style="color:var(--emerald)">💡 ${f.cn}：${f.tip}</span>
              </div>
            `).join("")}
          </div>
        `}
      `
    },
    {
      shortTitle: "印尼高铁 LOI 组装工坊",
      guideEn: "Act as BD Manager for Indonesia's Terra Arc High-Speed Corridor! Pick the formal, executive-grade English clause for each of the 4 sections on the left and watch the live LOI assemble on the right.",
      guideCn: "在左侧 4 个模块中挑出更正式的英文条款，实时组装右侧印尼高铁 LOI（全对将自动点亮印尼站点！）。",
      goal: "Assemble a 100% formal LOI & copy it / 组装满分 LOI 并点亮雅加达站",
      why: "Master formal executive business writing / 对比秒懂高管级公文分寸",
      render: () => `
        <h2 style="margin-bottom:8px">🚄 组装印尼 Terra Arc 高铁合作意向函（PT TARI）</h2>
        <p style="font-size:14px;color:var(--text-muted);margin-bottom:14px">收件人：${b.recipient} · 文号：${b.ref}</p>
        <div class="grid-2">
          <div>
            ${["opening", "scope", "commitment", "action"].map((k, ki) => {
              const titles = ["1. 开篇背景与意向 (Opening)", "2. 合作范围界定 (Scope)", "3. 保密、非约束与排他期 (Commitment)", "4. 下一步时间表 (Action)"];
              return `
                <div class="ab-card">
                  <strong style="font-size:15px;color:var(--gold-bright)">${titles[ki]}</strong>
                  <div style="margin-top:8px;display:flex;flex-direction:column;gap:8px">
                    ${((k === "scope" ? [0, 1] : [1, 0]).filter(oi => b.options[k][oi] !== undefined)).map(oi => {
                      const opt = b.options[k][oi];
                      return `<button class="ab-choice ${STATE.ch3LOIChoices[k] === oi ? (oi === 0 ? "correct" : "wrong") : ""}" onclick="STATE.ch3LOIChoices['${k}']=${oi};renderApp()">${opt}</button>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <div>
            <div class="resume-paper" style="font-size:13.5px">
              <h3>LETTER OF INTENT</h3>
              <div class="r-sub">${b.ref}<br/>To: ${b.recipient}<br/>Re: ${b.project}</div>
              ${assembled.map((p, i) => `<p style="margin-bottom:10px"><strong>${i + 1}.</strong> ${p}</p>`).join("")}
              <p style="margin-top:12px;border-top:1px solid #cbd5e1;padding-top:8px"><strong>For SinoPower Southeast Asia Regional Office</strong><br/>Liu Wei, BD Director</p>
            </div>
            <div class="feedback-box ${allPro ? "" : "warn"}" style="margin-top:12px;font-size:14.5px">
              ${allPro ? "🏆 满分高管级 LOI！精确引用 NDA 文号、350 km/h EMU + CBTC 技术范围、90 天排他期与 14/60 天行动节点。" : "⚠️ 右侧预览中仍有过于口语化或缺乏法律保护的条款，请点击左侧修正！"}
            </div>
            <button class="btn btn-outline" style="margin-top:10px;width:100%" onclick="copyText(document.querySelector('.resume-paper').innerText, '完整英文 LOI 模板')">📋 一键复制这份 LOI 模板</button>
          </div>
        </div>
      `
    },
    {
      shortTitle: "剧场：利雅得高层拜访",
      guideEn: "Listen to the Riyadh KAFD courtesy visit at GHEDC. Notice the Arabic coffee etiquette and strategic pitch, then switch on Role-Play ('我来演 张伟') to deliver the 'Three Core Strengths' yourself!",
      guideCn: "先听利雅得高层拜访剧场，再点击【🎤 我来演 张伟】亲口演练“三大核心优势”的英文陈述！",
      goal: "Practice pitching strengths & local content / 演练跨国高层商务推介口语",
      why: "Speak with confidence and cultural respect / 学会不卑不亢的商务谈判",
      render: () => `${renderDialogueTheater("ch3_s1")}${renderMajorFollowUp("ch3")}`
    },
    {
      shortTitle: "沙特商务礼仪快测",
      guideEn: "Test your Saudi executive etiquette from the Riyadh meeting! Click the right answer for each of the 3 scenarios below to view explanations.",
      guideCn: "",
      goal: "Pass all 3 etiquette questions",
      why: "Win trust through right-hand coffee & respect",
      render: () => `
        <h2 style="margin-bottom:14px">☕ 利雅得高层商务礼仪与谈判策略快测</h2>
        <div class="grid-3">
          ${c3.saudiEtiquetteQuiz.map((q, qi) => {
            const done = STATE.ch3Etiquette[qi];
            return `
              <div class="ab-card" style="margin:0">
                <strong style="display:block;margin-bottom:10px;font-size:15.5px">${qi + 1}. ${q.q}</strong>
                ${q.options.map((opt, oi) => `
                  <button class="ab-choice ${done !== undefined && oi === q.answer ? "correct" : ""}" style="width:100%;margin-bottom:8px" onclick="STATE.ch3Etiquette[${qi}]=(${oi}===${q.answer});renderApp()">${opt}</button>
                `).join("")}
                ${done !== undefined ? `<div class="feedback-box ${done ? "" : "warn"}">${q.explain}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `
    },
    {
      shortTitle: "印尼高铁国家指南",
      guideEn: "Explore the 6 Indonesia engineering & cultural cards below — from Ring of Fire volcanic terrain and Rukun harmony to Bapak/Ibu honorifics, Jam Karet, and KITAS visas.",
      guideCn: "",
      goal: "Learn all 6 Indonesia field essentials",
      why: "Adapt smoothly across Middle East & SE Asia",
      render: () => `
        <section class="hero-banner" style="min-height:190px;margin-bottom:18px">
          <img class="hero-bg" src="assets/images/scene-indonesia-rail.jpg" alt="Terra Arc High-Speed Corridor Indonesia" />
          <div class="hero-scrim"></div>
          <div class="hero-content" style="padding:20px">
            <div class="eyebrow">COUNTRY GUIDE · INDONESIA (PT TARI)</div>
            <h2 style="font-size:22px;margin-bottom:4px">印度尼西亚国家指南：Terra Arc 高铁走廊</h2>
            <p style="font-size:14px;color:#cbd5e1">连接雅加达与西爪哇、350 km/h 全产业链标杆高铁工程</p>
          </div>
        </section>
        <div class="grid-3">
          ${c3.indonesiaGuide.map(g => `
            <div class="ab-card" style="margin:0">
              <div style="font-size:28px;margin-bottom:6px">${g.icon}</div>
              <span class="en-primary-gold">${g.en}</span>
              <span class="cn-ref" style="color:#cbd5e1;font-weight:600">${g.title}</span>
              <span class="cn-ref">${g.desc}</span>
            </div>
          `).join("")}
        </div>
      `
    },
    {
      shortTitle: "第 3 章商务词汇发音卡",
      guideEn: "Click '🔊 听发音' on each card and repeat aloud. Note that in power engineering, 'Tariff' means electricity price — not customs duty!",
      guideCn: "",
      goal: "Practice all 8 Chapter 3 terms",
      why: "Decode EPC tenders & PPA negotiations",
      render: () => renderVocabWithQuiz(3, c3.vocab)
    },
    {
      shortTitle: "🏆 本章能力雷达",
      guideEn: "Review your Chapter 3 Initial Contact & Cross-Border Diplomacy Radar before entering Chapter 4 (Bidding)!",
      guideCn: "查看第 3 章（项目初访与商务破冰）专属能力雷达图与改进建议。",
      goal: "Consolidate LOI writing & Riyadh/Indonesia etiquette",
      why: "Prepare for formal EPC bidding in Chapter 4",
      render: () => {
        const axes = [
          { label: "五步流程", val: STATE.visitedTasks.ch3_0 ? 90 : 40 },
          { label: "LOI 组装", val: Object.values(STATE.ch3LOIChoices).filter(v => v === 0).length * 25 },
          { label: "高层拜访", val: Math.min(100, Array.from(STATE.playedLines).filter(x => x.startsWith("ch3_")).length * 20) },
          { label: "商务礼仪", val: Math.min(100, Object.values(STATE.ch3Etiquette).filter(Boolean).length * 34) },
          { label: "核心词汇", val: Math.min(100, Array.from(STATE.playedLines).filter(x => x.startsWith("v3_")).length * 25) }
        ];
        return renderChapterEndRadar(3, "国际项目初访与商务破冰", axes, [
          "确保印尼高铁 LOI 组装工坊达到 100% 满分，区分保密条款（有约束力）与主体意向（非约束力）。",
          "在利雅得拜访剧场重点听辨沙特业主的国际口音，并跟读张伟的“垂直整合 + 沙漠经验 + 本地化”陈述。",
          "对比沙特（高语境、右手咖啡、Wasta）与印尼（Rukun 和谐、Bapak/Ibu、Jam karet）的文化差异。"
        ]);
      }
    }
  ];

  return renderPagedChapter({
    chKey: "ch3Step",
    bannerImg: "assets/images/scene-riyadh-office.jpg",
    eyebrow: "CHAPTER 03 · RIYADH GHEDC & JAKARTA PT TARI",
    chapterTitle: "第 3 章：国际项目初访与商务破冰",
    tasks,
    nextView: "ch4",
    nextLabel: "🎉 通关第 3 章，进入第 4 章（国际招投标实战）"
  });
}

// ============================================================
// SHARED RENDERER FOR CHAPTERS 4, 5, 6 & 7
// ============================================================
function answerExtraQuiz(chNum, qi, oi, ans, qText, explain) {
  const ok = oi === ans;
  STATE[`ch${chNum}Quiz`][qi] = ok;
  if (!ok && window.recordMistake) {
    recordMistake(`ch${chNum}_q_${qi}`, `Ch${chNum} 实战测验第 ${qi + 1} 题`, `CH${chNum}`, explain);
  } else if (ok && window.recordTrajectory) {
    recordTrajectory(`答对 Ch${chNum} 测验第 ${qi + 1} 题`, `CH${chNum}`);
  }
  renderApp();
}

function checkExtraWriting(chNum) {
  const data = COURSE_DATA[`chapter${chNum}`];
  const wt = data && data.writingTask;
  const input = document.getElementById(`ch${chNum}WriteInput`);
  const fb = document.getElementById(`ch${chNum}WriteFb`);
  if (!wt || !input || !fb) return;
  const val = input.value.trim();
  if (val.length < 40) {
    fb.innerHTML = `<div class="feedback-box warn">💡 内容还太短啦！可先点【🧩 填入大二新手写作骨架】，再把括号里的提示替换成完整英文。</div>`;
    return;
  }
  const hasBrackets = /\[.*?\]/.test(val);
  const hits = wt.keywords.filter(k => val.toLowerCase().includes(k.toLowerCase()));
  STATE.extraWriteDone = STATE.extraWriteDone || {};
  if (!hasBrackets && hits.length >= Math.ceil(wt.keywords.length * 0.5)) {
    STATE.extraWriteDone[chNum] = true;
    if (window.recordTrajectory) recordTrajectory(`完成 Ch${chNum} 书面练习写作`, `CH${chNum}`);
    fb.innerHTML = `<div class="feedback-box">🎉 写得非常专业！已精准涵盖 ${hits.length}/${wt.keywords.length} 个核心工程要点（${hits.join(" / ")}），建议再对照高分范文润色句式。</div>`;
    saveState();
    renderSidebar();
  } else {
    fb.innerHTML = `<div class="feedback-box warn">${hasBrackets ? "⚠️ 还有中文括号 [提示槽位] 未替换完整哦！" : ""} 已覆盖要点：${hits.length}/${wt.keywords.length}（建议补充关键数字或术语：${wt.keywords.filter(k => !hits.includes(k)).slice(0, 3).join("、")}）。</div>`;
  }
}

function buildStandardChapterView(cfg) {
  const data = COURSE_DATA[`chapter${cfg.num}`];
  const docKey = `ch${cfg.num}Doc`;
  const activeDoc = cfg.docs.find(d => d.id === STATE[docKey]) || cfg.docs[0];
  const quizState = STATE[`ch${cfg.num}Quiz`] || {};
  const wt = data.writingTask;

  const tasks = [
    {
      shortTitle: cfg.procShort,
      guideEn: cfg.procGuide,
      guideCn: "",
      goal: `Master all ${data.procedures.length} work procedures`,
      why: cfg.procWhy,
      render: () => `
        <h2 style="margin-bottom:14px">${cfg.procTitle}</h2>
        <div class="timeline-grid">
          ${data.procedures.map(p => `
            <div class="timeline-card">
              <span class="track-badge track-overseas">Step ${p.step} · ${p.time}</span>
              <span class="en-primary-gold">${p.title}</span>
              <span class="cn-ref" style="color:#cbd5e1;font-weight:600">${p.cn}</span>
              <span class="cn-ref">${p.desc}</span>
              <div style="font-size:13px;color:var(--cyan);margin-top:8px">📄 Key Doc: ${p.doc}</div>
            </div>
          `).join("")}
        </div>
      `
    },
    {
      shortTitle: cfg.docShort,
      guideEn: cfg.docGuide,
      guideCn: "",
      goal: `Inspect all ${cfg.docs.length} core document sections`,
      why: cfg.docWhy,
      render: () => `
        <h2 style="margin-bottom:14px">${cfg.docTitle}</h2>
        <div class="grid-2">
          <div class="letter-tabs">
            ${cfg.docs.map(s => `
              <button class="letter-sec-btn ${STATE[docKey] === s.id ? "active" : ""}" onclick="STATE.${docKey}='${s.id}';renderApp()">
                <div style="font-size:12px;color:var(--gold-bright);font-weight:800">${s.tag}</div>
                <strong style="font-size:15.5px">${s.title}</strong>
              </button>
            `).join("")}
          </div>
          <div class="ab-card" style="margin:0">
            <div class="eyebrow">ANNOTATED ENGINEERING DOCUMENT</div>
            <h3 style="margin-bottom:10px;font-size:18px">${activeDoc.title}</h3>
            <div class="preview-strip" style="font-size:15.5px;line-height:1.7">${activeDoc.content}</div>
            <div class="feedback-box" style="font-size:14.5px"><strong>✍️ 工程写作要点：</strong> ${activeDoc.insight}</div>
          </div>
        </div>
      `
    },
    {
      shortTitle: cfg.sceneShort,
      guideEn: cfg.sceneGuide,
      guideCn: "注意听辨沙特/外方角色的清晰国际英语口音！先精听学词，再点【🎤 我来演主角】跟读或脱稿实战。",
      goal: "Listen to multi-accent dialogue & complete Role-Play speaking",
      why: cfg.sceneWhy,
      render: () => renderDialogueTheater(cfg.sceneId)
    },
    {
      shortTitle: cfg.writeShort || "✍️ 工程英文写作工坊",
      guideEn: wt.promptEn,
      guideCn: wt.promptCn,
      goal: "Draft formal engineering text & pass instant keyword check",
      why: "Build authentic overseas engineering writing fluency",
      render: () => `
        <h2 style="margin-bottom:12px">${wt.title}</h2>
        <div class="ab-card">
          <div style="font-size:13.5px;color:var(--gold-bright);font-weight:800;margin-bottom:6px">📌 核心实测素材 / Key Facts:</div>
          <ul style="padding-left:18px;font-size:14.5px;color:#e2e8f0;line-height:1.7">
            ${wt.facts.map(f => `<li>${f}</li>`).join("")}
          </ul>
        </div>
        <textarea class="rewrite-area" id="ch${cfg.num}WriteInput" style="font-size:15px;min-height:150px" placeholder="Write your formal English draft here, or click '填入大二新手写作骨架' below..."></textarea>
        <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">
          <button class="btn btn-cyan" onclick="document.getElementById('ch${cfg.num}WriteInput').value = COURSE_DATA.chapter${cfg.num}.writingTask.starter">🧩 填入大二新手写作骨架</button>
          <button class="btn btn-gold" onclick="checkExtraWriting(${cfg.num})">🔍 实时检测专业要点</button>
          <button class="btn btn-outline" onclick="document.getElementById('ch${cfg.num}ModelBox').classList.toggle('hidden')">👁️ 查看高分范文</button>
          <button class="btn btn-outline" onclick="copyText(COURSE_DATA.chapter${cfg.num}.writingTask.modelAnswer, '第 ${cfg.num} 章高分范文')">📋 复制范文</button>
        </div>
        <div id="ch${cfg.num}WriteFb"></div>
        <div id="ch${cfg.num}ModelBox" class="feedback-box hidden" style="margin-top:12px;font-size:15px;white-space:pre-line">
          <strong>🏆 Model Answer / 高分工程范文：</strong>\n${wt.modelAnswer}
        </div>
      `
    },
    {
      shortTitle: cfg.quizShort,
      guideEn: "Test your international EPC decision-making below. Click the best option for each scenario to view instant coaching feedback.",
      guideCn: "",
      goal: `Pass all ${data.quiz.length} practical scenarios`,
      why: cfg.quizWhy,
      render: () => `
        <h2 style="margin-bottom:14px">${cfg.quizTitle}</h2>
        <div class="grid-2">
          ${data.quiz.map((q, qi) => {
            const done = quizState[qi];
            return `
              <div class="ab-card" style="margin:0">
                <strong style="display:block;margin-bottom:10px;font-size:15.5px">${qi + 1}. ${q.q}</strong>
                ${(() => {
                  const n = q.options.length;
                  const shift = (cfg.num + qi * 2) % n;
                  const labels = ["A. ", "B. ", "C. ", "D. "];
                  return Array.from({ length: n }, (_, pos) => {
                    const oi = (pos + shift) % n;
                    const cleanOpt = q.options[oi].replace(/^[A-D]\.\s*/, "");
                    return `<button class="ab-choice ${done !== undefined && oi === q.answer ? "correct" : ""}" style="width:100%;margin-bottom:8px" onclick="answerExtraQuiz(${cfg.num}, ${qi}, ${oi}, ${q.answer}, '${q.q.replace(/'/g, "\\'")}', '${q.explain.replace(/'/g, "\\'")}')">${labels[pos]}${cleanOpt}</button>`;
                  }).join("");
                })()}
                ${done !== undefined ? `<div class="feedback-box ${done ? "" : "warn"}">${done ? "✅ 判断精准！" : "❌ 注意避坑："} ${q.explain}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
        ${data.countryGuide ? `
          <div style="margin-top:22px">
            <div class="eyebrow">COUNTRY GUIDE · 海外国别生存指南</div>
            <h3 style="margin-bottom:12px;font-size:18px">🌍 ${data.countryGuide.country} — ${data.countryGuide.project}</h3>
            <div class="grid-2">
              ${data.countryGuide.cards.map(c => `
                <div class="ab-card" style="margin:0">
                  <strong style="font-size:15.5px;color:var(--gold-bright)">${c.icon} ${c.title}</strong>
                  <p style="font-size:14px;color:#cbd5e1;margin-top:6px;line-height:1.65">${c.desc}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `
    },
    {
      shortTitle: `🔤 第 ${cfg.num} 章词汇快测`,
      guideEn: `Click '🔊 听发音' to shadow all ${data.vocab.length} core terms, or start the 30-Second Audio Flash-Quiz!`,
      guideCn: "",
      goal: `Master all ${data.vocab.length} Chapter ${cfg.num} terms`,
      why: "Build authentic EPC vocabulary",
      render: () => renderVocabWithQuiz(cfg.num, data.vocab)
    },
    {
      shortTitle: "🏆 本章能力雷达",
      guideEn: `Review your Chapter ${cfg.num} Competency Radar and personalized 3-step improvement plan!`,
      guideCn: `查看第 ${cfg.num} 章《${cfg.chShort}》专属能力雷达图与针对性改进方案。`,
      goal: "Review strengths & action plan",
      why: "Continuous growth across all 8 EPC phases",
      render: () => {
        const playedScene = Array.from(STATE.playedLines).filter(x => x.startsWith(cfg.sceneId)).length;
        const playedVocab = Array.from(STATE.playedLines).filter(x => x.startsWith(`v${cfg.num}_`)).length;
        const quizOk = Object.values(quizState).filter(Boolean).length;
        const writeOk = STATE.extraWriteDone && STATE.extraWriteDone[cfg.num] ? 95 : 45;
        const axes = [
          { label: "流程与精读", val: (STATE.visitedTasks[`ch${cfg.num}_0`] || STATE.visitedTasks[`ch${cfg.num}_1`]) ? 90 : 45 },
          { label: "书面写作", val: writeOk },
          { label: "口语剧场", val: Math.min(100, playedScene * 20) },
          { label: "实战决策", val: Math.min(100, Math.round((quizOk / data.quiz.length) * 100)) },
          { label: "专业词汇", val: Math.min(100, playedVocab * 25) }
        ];
        return renderChapterEndRadar(cfg.num, cfg.chShort, axes, cfg.radarTips);
      }
    }
  ];

  return renderPagedChapter({
    chKey: `ch${cfg.num}Step`,
    bannerImg: cfg.banner,
    eyebrow: cfg.eyebrow,
    chapterTitle: cfg.chapterTitle,
    tasks,
    nextView: cfg.nextView,
    nextLabel: cfg.nextLabel
  });
}

function renderChapter4() {
  return buildStandardChapterView({
    num: 4,
    chShort: "国际 EPC 招投标实战",
    banner: "assets/images/scene-ch4-bid-defense.jpg",
    eyebrow: "CHAPTER 04 · 45-DAY BIDDING SPRINT & RIYADH DEFENSE",
    chapterTitle: "第 4 章：国际 EPC 招投标与评标答辩",
    procShort: "45 天投标六步流程",
    procTitle: "📋 45 天国际 EPC 投标冲刺六步法",
    procGuide: "Walk through Steps 01–06 to see how an EPC bid team turns a massive RFP into a sealed, compliant technical & commercial bid within 45 days.",
    procWhy: "Understand RFP clarification, BoQ pricing, and deviation schedules",
    docShort: "技术标精华精读",
    docTitle: "📑 技术标执行摘要核心亮点（GHEDC-NREP-2024-SOL-026）",
    docGuide: "Click each of the 4 technical proposal sections on the left to see how SinoPower proves compliance (Exceeds vs. RFP Minimum) with quantified metrics.",
    docWhy: "Learn how winning technical proposals present data tables & LD guarantees",
    docs: COURSE_DATA.chapter4.proposalHighlights,
    sceneShort: "剧场：利雅得评标答辩",
    sceneId: "ch4_s1",
    sceneGuide: "Listen to SinoPower defend its 83.2% PR, 45 m/s tracker, LVRT grid compliance, and 24-month COD in front of the Saudi GHEDC committee!",
    sceneWhy: "Practice defending engineering assumptions with operating data",
    quizShort: "投标策略快测",
    quizTitle: "⚡ 国际招投标避坑与答辩策略快测",
    quizWhy: "Avoid fatal bid rejection & strengthen oral defense",
    radarTips: [
      "记住投标答辩黄金三步：致谢评委 → 抛出同类电站实测数据 → 给出保守冗余与违约金背书。",
      "牢记《技术偏离表》绝不能隐瞒差异；刷一遍第 4 章 30 秒词汇快测拿下 RFP / BoQ / LD。",
      "回听沙特评委的国际英语口音，适应真实中东评标现场的语音节奏。"
    ],
    nextView: "ch5",
    nextLabel: "🎉 通关第 4 章，进入第 5 章（合同谈判）"
  });
}

function renderChapter5() {
  return buildStandardChapterView({
    num: 5,
    chShort: "国际工程合同谈判",
    banner: "assets/images/scene-ch5-negotiation.jpg",
    eyebrow: "CHAPTER 05 · FIDIC SILVER BOOK NEGOTIATION",
    chapterTitle: "第 5 章：国际工程项目合同谈判",
    procShort: "合同谈判四大主线",
    procTitle: "⚖️ 收到中标函 (LoA) 后的 3 个月谈判四大主线",
    procGuide: "Review the 4 parallel negotiation streams after Letter of Award (LoA) — from due diligence drilling to commercial packaging and contract signing.",
    procWhy: "Understand why LoA is only the opening move of a 25-year EPC deal",
    docShort: "尽调报告杠杆精读",
    docTitle: "🔬 现场尽职调查报告（DD-GH-2026-001）谈判筹码拆解",
    docGuide: "Click the 3 field findings on the left to see how objective geotechnical & meteorological variances create real leverage under FIDIC Silver Book.",
    docWhy: "Shift negotiation power from bare assertion to hard field evidence",
    docs: COURSE_DATA.chapter5.ddFindings,
    sceneShort: "剧场：利雅得条款谈判",
    sceneId: "ch5_s1",
    sceneGuide: "Listen to Round 3 commercial talks on the 15% vs. 10% LD cap and >52°C extreme-heat force majeure package deal!",
    sceneWhy: "Master diplomatic softeners ('With respect...') and conditional package proposals",
    quizShort: "FIDIC 银皮书策略测验",
    quizTitle: "⚖️ FIDIC 银皮书与合同谈判策略快测",
    quizWhy: "Protect project margins and risk boundaries",
    radarTips: [
      "把外交软化词 'With respect...' 和条件打包句型 'If GHEDC agrees to..., then SinoPower would...' 收入口袋本。",
      "理清 FIDIC 银皮书交钥匙风险集中于承包商的特点，用尽调数据争取 EOT 与不可抗力。",
      "刷一遍第 5 章词汇快测，熟练掌握 LD Cap、Force Majeure、EOT、Performance Bond。"
    ],
    nextView: "ch6",
    nextLabel: "🎉 通关第 5 章，进入第 6 章（合同执行与动员）"
  });
}

function renderChapter6() {
  return buildStandardChapterView({
    num: 6,
    chShort: "合同执行与项目动员",
    banner: "assets/images/scene-solar-park.jpg",
    eyebrow: "CHAPTER 06 · CONTRACT EXECUTION & MOBILIZATION",
    chapterTitle: "第 6 章：合同执行、动员与月度进度管控",
    procShort: "动员与执行六步法",
    procTitle: "🚧 24 个月合同执行周期六大核心流程",
    procGuide: "Review how EPC execution spans 60%–70% of total contract duration across mobilization, DBD approval, FAT/SAT procurement, S-curve tracking, and IPC payments.",
    procWhy: "Connect engineering work packages with schedule & cashflow",
    docShort: "月度进度报告精读",
    docTitle: "📊 第 8 个月进度报告 (MPR-08) 关键数据拆解",
    docGuide: "Click the 3 sections on the left to inspect Month 8 S-curve variance (-1.7pp), Jeddah port inverter delay mitigation, and 245 LTI-free days.",
    docWhy: "Learn to write executive-ready Monthly Progress Reports tied to IPC payments",
    docs: COURSE_DATA.chapter6.mprHighlights,
    sceneShort: "剧场：第 8 月进度例会",
    sceneId: "ch6_s1",
    sceneGuide: "Listen to SinoPower align with GHEDC (Saudi) and Northstar Supervision (John Smith) on recovering a 2-week Jeddah port inverter delay!",
    sceneWhy: "Practice pairing every delay with a quantified mitigation plan",
    quizShort: "延误纠偏策略测验",
    quizTitle: "📈 进度偏差与月报沟通策略快测",
    quizWhy: "Build credibility with employers and supervision engineers",
    radarTips: [
      "永远牢记月报铁律：任何进度必须对比基准计划 (Baseline)，任何延误必须附带量化赶工方案。",
      "在剧场中对比听辨沙特业主与英籍监理总监的语音风格，练习闭会前锁定 Action Items 的表达。",
      "刷一遍第 6 章词汇快测，吃透 MPR、S-Curve、Schedule Variance、Change Order、IPC。"
    ],
    nextView: "ch7",
    nextLabel: "🎉 通关第 6 章，进入第 7 章（50°C 现场管理）"
  });
}

function renderChapter7() {
  return buildStandardChapterView({
    num: 7,
    chShort: "沙漠现场管理与施工控制",
    banner: "assets/images/scene-ch7-site-safety.jpg",
    eyebrow: "CHAPTER 07 · 50°C SITE MANAGEMENT & HSE CONTROL",
    chapterTitle: "第 7 章：50°C 沙漠现场管理与安全控制",
    procShort: "50°C 现场管控六步法",
    procTitle: "⛑️ 52 平方公里沙漠工地六大日控体系",
    procGuide: "Walk through how construction managers, HSE officers, and QC engineers run a safe, zero-LTI site across 2,400+ multinational workers in 50°C desert heat.",
    procWhy: "Master daily PTW permits, 3-tier QC, and desert environmental control",
    docShort: "HSE 周检报告精读",
    docTitle: "🛡️ HSE 周度安全检查报告 (HSE-WIR-2024-031) 拆解",
    docGuide: "Click the 3 findings on the left to inspect high-severity electrical NCR rectification, confined-space gas testing, and WBGT >32°C work suspension.",
    docWhy: "Write conclusion-first HSE reports and close out NCRs rapidly",
    docs: COURSE_DATA.chapter7.hseHighlights,
    sceneShort: "剧场：46°C 班前晨会",
    sceneId: "ch7_s1",
    sceneGuide: "Listen to the 15-minute bilingual Toolbox Talk at 46°C — PPE check, 100% harness tie-off, WBGT 45/15 cycles, and Stop-Work Authority!",
    sceneWhy: "Communicate life-saving safety rules clearly across languages",
    quizShort: "沙漠 HSE 红线测验",
    quizTitle: "⛑️ 沙漠施工安全与无责停工权快测",
    quizWhy: "Internalize zero-incident site safety instincts",
    radarTips: [
      "把 15 分钟班前安全晨会流程（查 PPE → 讲风险 → 定防护 → 明应急 → 签字）熟记于心。",
      "在剧场中跟读孙强与沙特工人艾哈迈德的互动，掌握 Stop-Work Authority 与 WBGT 防暑口语。",
      "刷完第 7 章词汇快测后，即可挺进收官之战——第 8 章《交付、调试与最终验收》！"
    ],
    nextView: "ch8",
    nextLabel: "🎉 通关第 7 章，进入收官第 8 章（交付、调试与验收）"
  });
}

function renderChapter8() {
  return buildStandardChapterView({
    num: 8,
    chShort: "项目交付、调试与最终验收",
    banner: "assets/images/scene-ch8-commissioning.jpg",
    eyebrow: "CHAPTER 08 · DELIVERY, COMMISSIONING & ACCEPTANCE",
    chapterTitle: "第 8 章：并网调试、性能测试与最终验收移交",
    procShort: "交付与验收七步流程",
    procTitle: "🏁 国际电站调试与验收七步收口全流程（MCC → FAC）",
    procGuide: "Walk through Steps 01–07 from Mechanical Completion (MCC) and 380 kV Grid Synchronization through 72-Hour PR Testing, 30-Day Reliability Run, PAC, and Final Acceptance (FAC).",
    procWhy: "Understand how a billion-dollar power plant proves performance & hands over custody",
    docShort: "PR 性能测试报告精读",
    docTitle: "📑 72 小时性能比测试报告 (PR-ALSH-B03-2025-001) 核心拆解",
    docGuide: "Inspect the 4 essential pillars of an IEC 61724-1 PR Test Report: Executive Summary (83.4% vs 82.0%), Independent Witness, Uncertainty Analysis (±1.2%), and 4-Party Sign-off.",
    docWhy: "Write ironclad, audit-ready commissioning & performance reports",
    docs: COURSE_DATA.chapter8.docHighlights,
    sceneShort: "🎙️ 剧场：最终验收移交会",
    sceneId: "ch8_s1",
    sceneGuide: "Listen to the Final Acceptance (FAC) & Handover Ceremony between CEEC and Saudi SPPC — balancing formal legal close-out with warm cross-cultural celebration!",
    sceneWhy: "Master high-stakes executive handover & warranty commitment English",
    writeShort: "✍️ 乌兹别克斯坦调试周报",
    quizShort: "验收测验 & 乌国指南",
    quizTitle: "⚡ 性能验收决策快测 & 乌兹别克斯坦国别指南",
    quizWhy: "Master PAC/FAC legal triggers & Central Asian engineering etiquette",
    radarTips: [
      "吃透性能测试报告核心逻辑：目的→标准→数据→不确定度下限分析→明确 PASSED 结论。",
      "在书面工坊中熟练运用被动语态完成乌兹别克斯坦 Syr Darya 1500MW 电站第 6 周调试周报摘要。",
      "恭喜完成全部 8 章海外工程师全周期实战！前往【📊 全局胜任力档案】查看你的完整能力图谱与打卡凭证！"
    ],
    nextView: "report",
    nextLabel: "🏆 通关全部 8 章！查看全局胜任力档案"
  });
}

// ============================================================
// COMPETENCY REPORT VIEW (6-AXIS SVG RADAR)
// ============================================================
function renderReport() {
  const s = computeScores();
  const axes = [
    { label: "简历与公文", val: s.docsTotal },
    { label: "LOI 意向函", val: s.c3LOI },
    { label: "词汇与表达", val: s.vocabAndFluency },
    { label: "剧场精听", val: s.listening },
    { label: "跨文化智商", val: s.crossCultural },
    { label: "危机与底线", val: s.crisis }
  ];

  const cx = 160, cy = 155, R = 105;
  const pts = axes.map((a, i) => {
    const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const r = (Math.max(12, a.val) / 100) * R;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");

  const gridPolys = [0.33, 0.66, 1.0].map(scale => {
    const gPts = axes.map((_, i) => {
      const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
      return `${(cx + R * scale * Math.cos(angle)).toFixed(1)},${(cy + R * scale * Math.sin(angle)).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${gPts}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1" />`;
  }).join("");

  const labelsSvg = axes.map((a, i) => {
    const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const lx = cx + (R + 28) * Math.cos(angle);
    const ly = cy + (R + 20) * Math.sin(angle);
    return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#cbd5e1" font-size="11.5" font-weight="700" text-anchor="middle">${a.label} ${a.val}%</text>`;
  }).join("");

  const curMajor = getCurrentMajor();
  const userObj = window.AUTH_STATE && AUTH_STATE.user;
  const stuRec = (userObj && userObj.role === "student" && typeof ensureStudentRecord === "function") ? ensureStudentRecord(userObj.id) : null;
  const litTotal = ["beijing", "jeddah", "riyadh", "jakarta"].filter(id => getStationProgress(id).lit).length;

  return `
    <div class="checkin-cert">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px">
        <div>
          <div class="eyebrow" style="margin-bottom:4px">🏅 SINOPOWER GLOBAL ENGINEER ACADEMY · 学习打卡凭证</div>
          <h1 style="font-size:24px">${userObj ? `${userObj.name}（${userObj.id}）` : "海外工程师学员"}</h1>
          <div style="font-size:13.5px;color:var(--cyan);margin-top:2px">${curMajor.icon} ${curMajor.name} · ${userObj && userObj.className ? userObj.className : "理工科大二"}</div>
        </div>
        <span class="meta-tag" style="border-color:var(--gold);color:#fde68a">📅 ${typeof formatNow === "function" ? formatNow() : ""}</span>
      </div>
      <div class="checkin-grid">
        <div class="checkin-stat"><b>${s.overall}%</b><span>综合胜任力</span></div>
        <div class="checkin-stat"><b>${litTotal}/4</b><span>点亮全球站点</span></div>
        <div class="checkin-stat"><b>${stuRec && typeof formatDuration === "function" ? formatDuration(stuRec.totalSec) : "--"}</b><span>累计有效练习</span></div>
        <div class="checkin-stat"><b>${STATE.playedLines.size} 句</b><span>英美语音精听/跟读</span></div>
      </div>
      <div style="font-size:12px;color:var(--text-muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
        <span>📸 手机端直接截取此金色卡片即可发群 / 学习通打卡交作业</span>
        <span>当前口音：${STATE.accent === "uk" ? "🇬🇧 英音 UK" : "🇺🇸 美音 US"}</span>
      </div>
    </div>

    <div class="grid-2">
      <div class="card radar-wrap">
        <svg viewBox="0 0 320 310" width="320" height="310" aria-label="六维能力雷达图">
          ${gridPolys}
          <polygon points="${pts}" fill="rgba(245,176,65,0.32)" stroke="#fbbf24" stroke-width="2.5" />
          ${labelsSvg}
        </svg>
      </div>

      <div class="card">
        <div class="eyebrow">SOPHOMORE STEM ROADMAP · 理工科大二 30 天跃升计划</div>
        <h3 style="margin-bottom:12px">个性化行动清单</h3>
        <div class="ab-card">
          <strong style="color:var(--emerald)">Week 1 · 英文简历与项目量化</strong>
          <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px">将大一/大二课程设计或竞赛项目用“过去时动作动词 + 量化指标”改写为 1 页英文简历，杜绝照片与模糊形容词。</p>
        </div>
        <div class="ab-card">
          <strong style="color:var(--cyan)">Week 2 · 英美双音跟读影子练习</strong>
          <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px">在 5 场剧场中切换 🇬🇧 英音与 🇺🇸 美音，以 1.0x 原速跟读李伟的 500 kW 项目问答与张伟的利雅得 3 大核心优势陈述。</p>
        </div>
        <div class="ab-card">
          <strong style="color:var(--gold-bright)">Week 3–4 · 公文规范与跨文化敏感度</strong>
          <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px">熟记《海外派遣确认函》和五段式 LOI 句式，牢记沙特周日至周四工作制、安全红线不可谈判原则及印尼 Rukun 和谐文化。</p>
        </div>
        <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">
          <button class="btn btn-gold btn-sm" onclick="window.print()">🖨️ 打印 / 存为 PDF 档案</button>
          ${(window.AUTH_STATE && AUTH_STATE.user && AUTH_STATE.user.role === "student") ? `<button class="btn btn-cyan btn-sm" onclick="exportMyStudyPacket()">📤 导出学习轨迹数据包发给老师</button>` : ""}
          <button class="btn btn-outline btn-sm" onclick="navigateTo('home')">← 返回总览大厅</button>
        </div>
      </div>
    </div>

    ${(window.AUTH_STATE && AUTH_STATE.user && AUTH_STATE.user.role === "student") ? (() => {
      const rec = ensureStudentRecord(AUTH_STATE.user.id);
      const mistakes = Object.values(rec.mistakes || {});
      return `
        <div class="grid-2" style="margin-top:20px">
          <div class="card">
            <div class="eyebrow">MY MISTAKES & WEAK POINTS · 个人错题与难点本</div>
            <h3 style="margin-bottom:10px">❌ 不会的题目记录 (${mistakes.length} 项)</h3>
            ${mistakes.length ? mistakes.map(m => `
              <div class="ab-card" style="padding:12px">
                <strong>[${m.chapter}] ${m.title}</strong> <span style="color:var(--coral)">（${m.count} 次）</span>
                <div style="font-size:13px;color:var(--text-muted);margin-top:4px">${m.hint}</div>
              </div>
            `).join("") : `<p style="color:var(--emerald)">太棒了，目前暂无错题！如遇难点可点击任务页的【❓ 标记不会】。</p>`}
          </div>
          <div class="card">
            <div class="eyebrow">LEARNING TRAJECTORY · 学习轨迹与练习时长</div>
            <h3 style="margin-bottom:10px">⏱️ 累计练习时长：${formatDuration(rec.totalSec)}</h3>
            ${(rec.trajectory || []).slice(0, 10).map(t => `
              <div style="font-size:13.5px;padding:6px 0;border-bottom:1px solid var(--border)">
                <span style="color:var(--text-dim)">${t.time}</span> · <span style="color:var(--gold-bright)">[${t.chapter}]</span> ${t.action}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    })() : ""}
  `;
}

// Initial boot
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  setAccent(STATE.accent);
  const sel = document.getElementById("topMajorSelect");
  if (sel) sel.value = STATE.majorTrack;
  if (document.body.classList.contains("app-mobile-mode") && sessionStorage.getItem("sinopower_splash_seen")) {
    const sp = document.getElementById("appSplashCover");
    if (sp) sp.classList.add("hidden");
  }
  toggleSidebar(STATE.sidebarOpen);
  renderApp();
  if (typeof renderAuthGate === "function") renderAuthGate();
  if (typeof updateTopUserBar === "function") updateTopUserBar();
  if (window.AUTH_STATE && AUTH_STATE.user && AUTH_STATE.user.role === "student") {
    startPracticeTimer();
  }
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
});
