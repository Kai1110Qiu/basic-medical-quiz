// ═══════════════════════════════════════════
// 基础医学概论刷题 — 主逻辑
// 多学科题库合并 + 学科筛选 + 单选/判断/多选
// ═══════════════════════════════════════════

// 本页题库来自 js/data-quiz2.js 的 QUIZ_DATA；没有数据时页面显示空状态
const QUIZ_PAGE = (typeof QUIZ_DATA === "object" && QUIZ_DATA) ? QUIZ_DATA : {};
const QUIZ_BANKS = Array.isArray(QUIZ_PAGE.banks) ? QUIZ_PAGE.banks : [];
const SUBJECTS = QUIZ_BANKS.map(function (b) { return b.subject; })
  .filter(function (s, i, arr) { return s && arr.indexOf(s) === i; });

// 旧版题库顺序（仅在删除解剖/生理/组织题库前使用），用于把按序号存储的答题记录迁移到新顺序
const LEGACY_BANK_IDS = ["motion","visceral","vascular","cns","pns","ch1","ch2","ch3","ch4","ch5","ch6","ch8","ch10","ch11","hist_g1","hist_g2","hist_g3","hist_g4","microbio_all","patho_all","immuno_all","patho_circ","patho_inflam","pp_shock","pp_water","pp_heart","pp_lung","pp_liver","pp_kidney"];
const BANK_ORDER_VERSION = 3;

// 按题库 id 重映射 {bankIdx_qIdx: value} 形式的记录
function remapRecordKeys(obj) {
  const newIds = QUIZ_BANKS.map(function(b) { return b.id; });
  const out = {};
  Object.keys(obj || {}).forEach(function(k) {
    const parts = String(k).split("_");
    const bi = parseInt(parts[0]);
    if (isNaN(bi) || parts.length < 2) return;
    const oldId = LEGACY_BANK_IDS[bi];
    const ni = newIds.indexOf(oldId);
    if (ni >= 0) out[ni + "_" + parts.slice(1).join("_")] = obj[k];
  });
  return out;
}

function remapStateByBankId(saved) {
  const newIds = QUIZ_BANKS.map(function(b) { return b.id; });
  saved.records = remapRecordKeys(saved.records);
  saved.wrongBook = remapRecordKeys(saved.wrongBook);
  const pos = {};
  Object.keys(saved.positions || {}).forEach(function(k) {
    if (k.indexOf("single_") === 0) {
      const bi = parseInt(k.slice(7));
      const ni = isNaN(bi) ? -1 : newIds.indexOf(LEGACY_BANK_IDS[bi]);
      if (ni >= 0) pos["single_" + ni] = saved.positions[k];
    } else {
      pos[k] = saved.positions[k];
    }
  });
  saved.positions = pos;
  const bi = parseInt(saved.bankIndex);
  const nbi = isNaN(bi) ? 0 : newIds.indexOf(LEGACY_BANK_IDS[bi]);
  saved.bankIndex = nbi >= 0 ? nbi : 0;
  saved.allOrder = null;
}

// 全局状态
// ═══════════════════════════════════════════
const LS_KEY = "quiz3_state_v1";
let state = {
  view: "quiz",
  mode: "single",
  subject: "病原微生物",
  bankIndex: 0,
  bankOrderVersion: BANK_ORDER_VERSION,
  scoring: "instant",
  positions: {},
  allOrder: null,
  records: {},
  wrongBook: {},
  currentAnswers: {},
  currentSubmitted: {},
  currentBatchSubmitted: false,
  currentQuestionList: [],
  _batchResult: null
};

function saveState() {
  const toSave = {
    view: state.view,
    mode: state.mode,
    subject: state.subject,
    bankIndex: state.bankIndex,
    scoring: state.scoring,
    positions: state.positions,
    allOrder: state.allOrder,
    records: state.records,
    wrongBook: state.wrongBook,
    bankOrderVersion: state.bankOrderVersion
  };
  try { localStorage.setItem(LS_KEY, JSON.stringify(toSave)); } catch(e) {
    console.warn("saveState failed:", e);
    try { showToast("⚠️ 存储空间不足，进度可能无法保存"); } catch(e2) {}
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      // 题库顺序变更过（删除旧学科题库），按题库 id 迁移已存记录
      if (saved.bankOrderVersion !== BANK_ORDER_VERSION) {
        remapStateByBankId(saved);
        saved.bankOrderVersion = BANK_ORDER_VERSION;
      }
      state.bankOrderVersion = BANK_ORDER_VERSION;
      // 校验枚举值,防止篡改导致异常
      state.view = "quiz";
      state.mode = (["single","all","wrong","cram"].indexOf(saved.mode) >= 0) ? saved.mode : "single";
      state.subject = (SUBJECTS.indexOf(saved.subject) >= 0) ? saved.subject : SUBJECTS[0];
      state.scoring = (saved.scoring === "batch") ? "batch" : "instant";
      // 校验 bankIndex 范围
      const bi = parseInt(saved.bankIndex);
      state.bankIndex = (bi >= 0 && bi < QUIZ_BANKS.length) ? bi : 0;
      // 校验 positions 为对象
      state.positions = (saved.positions && typeof saved.positions === "object" && !Array.isArray(saved.positions)) ? saved.positions : {};
      // 校验 allOrder 为 null 或数组
      state.allOrder = (Array.isArray(saved.allOrder)) ? saved.allOrder : null;
      // 校验 records 为对象
      state.records = (saved.records && typeof saved.records === "object" && !Array.isArray(saved.records)) ? saved.records : {};
      // 校验 wrongBook 为对象
      state.wrongBook = (saved.wrongBook && typeof saved.wrongBook === "object" && !Array.isArray(saved.wrongBook)) ? saved.wrongBook : {};
    }
  } catch(e) {
    console.warn("loadState failed, using defaults:", e);
  }
}

// ═══════════════════════════════════════════
// 工具函数
// ═══════════════════════════════════════════
function getPosKey() {
  if (state.mode === "single") return "single_" + state.bankIndex;
  return state.mode;
}

function getCurrentPosition() {
  const key = getPosKey();
  return state.positions[key] || 0;
}

function setCurrentPosition(pos) {
  const key = getPosKey();
  state.positions[key] = pos;
  saveState();
}

function getRecordKey(bankIdx, qIdx) {
  return bankIdx + "_" + qIdx;
}

function getQuestion(bankIdx, qIdx) {
  return QUIZ_BANKS[bankIdx].questions[qIdx];
}

function getOptionLabel(idx, isTF) {
  if (isTF) return idx === 0 ? "对" : "错";
  return String.fromCharCode(65 + idx);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ═══════════════════════════════════════════
// 构建当前题目列表
// ═══════════════════════════════════════════
function buildQuestionList() {
  if (QUIZ_BANKS.length === 0) { state.currentQuestionList = []; return; }
  if (state.mode === "single" || state.mode === "cram") {
    const bank = QUIZ_BANKS[state.bankIndex];
    state.currentQuestionList = bank.questions.map((q, i) => ({
      bankIdx: state.bankIndex, qIdx: i, globalIdx: i
    }));
  } else if (state.mode === "all") {
    const totalAll = QUIZ_BANKS.reduce(function(s, b) { return s + b.questions.length; }, 0);
    // 校验 allOrder 是否过期（题库扩展后旧 allOrder 题数不对，需重建）
    if (!state.allOrder || state.allOrder.length !== totalAll) {
      const all = [];
      QUIZ_BANKS.forEach((bank, bi) => {
        bank.questions.forEach((q, qi) => { all.push({ bankIdx: bi, qIdx: qi }); });
      });
      state.allOrder = shuffle(all);
      saveState();
    }
    state.currentQuestionList = state.allOrder.map((item, i) => ({
      bankIdx: item.bankIdx, qIdx: item.qIdx, globalIdx: i
    }));
  } else if (state.mode === "wrong") {
    const wrongItems = [];
    for (const [key, val] of Object.entries(state.wrongBook)) {
      if (!val.mastered) {
        const [bi, qi] = key.split("_").map(Number);
        wrongItems.push({ bankIdx: bi, qIdx: qi });
      }
    }
    state.currentQuestionList = wrongItems.map((item, i) => ({
      bankIdx: item.bankIdx, qIdx: item.qIdx, globalIdx: i
    }));
  }
}

// ═══════════════════════════════════════════
// 统计
// ═══════════════════════════════════════════
function getStats() {
  let totalAnswered = 0, totalCorrect = 0;
  const bankStats = QUIZ_BANKS.map(() => ({ answered: 0, correct: 0 }));
  for (const [key, rec] of Object.entries(state.records)) {
    if (!rec.answered) continue;
    totalAnswered++;
    if (rec.correct) totalCorrect++;
    const [bi] = key.split("_").map(Number);
    if (bankStats[bi]) { bankStats[bi].answered++; if (rec.correct) bankStats[bi].correct++; }
  }
  const totalQuestions = QUIZ_BANKS.reduce((s, b) => s + b.questions.length, 0);
  const wrongCount = Object.values(state.wrongBook).filter(w => !w.mastered).length;
  return { totalAnswered, totalCorrect, totalQuestions, wrongCount, bankStats };
}

// ═══════════════════════════════════════════
// 渲染
// ═══════════════════════════════════════════
function renderAll() {
  renderSubjectFilter();
  renderModeBar();
  renderScoringToggle();
  renderQuestion();
  renderSidebar();
  updateNavButtons();
}

// 学科按钮由题库数据生成，题库变化时自动更新
function renderSubjectFilter() {
  const box = document.getElementById("subjectFilter");
  if (!box) return;
  const sig = SUBJECTS.join("\u0001");
  if (box.dataset.sig === sig) return;
  box.dataset.sig = sig;
  box.innerHTML = "";
  SUBJECTS.forEach(function (subject) {
    const btn = document.createElement("button");
    btn.className = "subj-btn";
    btn.textContent = subject;
    btn.onclick = function () { setSubject(subject); };
    box.appendChild(btn);
  });
}

function renderModeBar() {
  const bankTabs = document.getElementById("bankTabs");
  if (!bankTabs) return;   // 兼容浏览器缓存了旧版页面的情况，避免整页渲染中断
  const btnSubmitAll = document.getElementById("btnSubmitAll");
  const subjectFilter = document.getElementById("subjectFilter");
  // 学科筛选器在单一题库和速背模式下显示
  subjectFilter.style.display = (state.mode === "single" || state.mode === "cram") ? "flex" : "none";
  // 更新学科按钮高亮
  document.querySelectorAll(".subj-btn").forEach(function(btn) {
    btn.className = btn.className.replace(" active", "") + (btn.textContent === state.subject ? " active" : "");
  });
  // 学科按钮滚动到当前项（移动端横向滑动）
  const activeBtn = document.querySelector(".subj-btn.active");
  if (activeBtn && subjectFilter.scrollWidth > subjectFilter.clientWidth) {
    const left = activeBtn.offsetLeft - subjectFilter.clientWidth / 2 + activeBtn.offsetWidth / 2;
    subjectFilter.scrollLeft = Math.max(0, left);
  }
  if (state.mode === "single" || state.mode === "cram") {
    bankTabs.style.display = "flex";
    bankTabs.innerHTML = QUIZ_BANKS.map(function(b, i) {
      if (b.subject !== state.subject) return "";
      return '<button class="bank-tab' + (i === state.bankIndex ? " active" : "") + '" onclick="setBank(' + i + ')">' +
        escapeHtml(b.name) + '<span class="bank-count">' + b.questions.length + '题</span></button>';
    }).filter(function(s){return s;}).join("");
    const activeTab = bankTabs.querySelector(".bank-tab.active");
    if (activeTab && bankTabs.scrollWidth > bankTabs.clientWidth) {
      const left = activeTab.offsetLeft - bankTabs.clientWidth / 2 + activeTab.offsetWidth / 2;
      bankTabs.scrollLeft = Math.max(0, left);
    }
    btnSubmitAll.style.display = (state.mode === "single" && state.scoring === "batch") ? "inline-block" : "none";
  } else if (state.mode === "all") {
    bankTabs.style.display = "none";
    btnSubmitAll.style.display = state.scoring === "batch" ? "inline-block" : "none";
  } else {
    bankTabs.style.display = "none";
    btnSubmitAll.style.display = "none";
  }
}

// 直接点选题库标签
function setBank(idx) {
  if (idx === state.bankIndex) return;
  state.bankIndex = idx;
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  buildQuestionList();
  const pos = getCurrentPosition();
  if (pos >= state.currentQuestionList.length) setCurrentPosition(0);
  saveState();
  renderAll();
}

function setSubject(subj) {
  if (state.subject === subj) return;
  state.subject = subj;
  // 切换学科后定位到该学科第一个题库
  const firstIdx = QUIZ_BANKS.findIndex(function(b){return b.subject === subj;});
  if (firstIdx >= 0) state.bankIndex = firstIdx;
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  buildQuestionList();
  const pos = getCurrentPosition();
  if (pos >= state.currentQuestionList.length) setCurrentPosition(0);
  saveState();
  renderAll();
}

function renderScoringToggle() {
  const card = document.getElementById("scoringToggle");
  if (card) card.style.display = state.mode === "cram" ? "none" : "flex";
  document.getElementById("scInstant").className = state.scoring === "instant" ? "active" : "";
  document.getElementById("scBatch").className = state.scoring === "batch" ? "active" : "";
}

// 速背：只显示题目 + 正确选项 + 解析，整章连续排下来
function renderCramList() {
  const area = document.getElementById("questionArea");
  const bank = QUIZ_BANKS[state.bankIndex];
  if (!bank || !bank.questions.length) {
    area.innerHTML = '<div class="empty-state"><div class="empty-icon">📖</div><p>这个题库还没有题目</p></div>';
    return;
  }
  const items = bank.questions.map(function (q, i) {
    const isTF = q.type === "tf";
    const ansIdx = Array.isArray(q.answer) ? q.answer : [q.answer];
    const ansText = ansIdx.map(function (a) {
      return getOptionLabel(a, isTF) + ". " + escapeHtml(q.options[a]);
    }).join("　");
    const expHtml = escapeHtml(q.exp || "（暂无解析）").replace(/\n/g, "<br>");
    return '<div class="cram-item">' +
      '<div class="cram-head"><span class="cram-num">' + (i + 1) + '</span>' +
      '<span class="cram-stem">' + escapeHtml(q.stem) + '</span></div>' +
      '<div class="cram-answer">✅ ' + ansText + '</div>' +
      '<div class="cram-exp">' + expHtml + '</div>' +
      '</div>';
  }).join("");
  area.innerHTML = '<div class="cram-bar">共 ' + bank.questions.length + ' 题 · ' +
    escapeHtml(bank.subject) + ' · ' + escapeHtml(bank.name) + '（速背模式：只显示题目、正确选项和解析）</div>' +
    '<div class="cram-list">' + items + '</div>';
}

function renderQuestion() {
  const area = document.getElementById("questionArea");
  const batchResult = document.getElementById("batchResult");

  if (state.mode === "cram") {
    renderCramList();
    batchResult.classList.remove("show");
    return;
  }

  if (state.currentQuestionList.length === 0) {
    area.innerHTML = '<div class="empty-state"><div class="empty-icon">' +
      (state.mode === "wrong" ? "🎉" : "📝") + '</div><p>' +
      (state.mode === "wrong" ? "错题本为空，全部已掌握！" : (QUIZ_BANKS.length === 0 ? "这个页面的题库还是空的，等我导入题目" : "请选择题库开始刷题")) + '</p></div>';
    batchResult.classList.remove("show");
    return;
  }

  const pos = getCurrentPosition();
  if (pos >= state.currentQuestionList.length) {
    const total = state.currentQuestionList.length;
    const done = countDoneInCurrentList();
    area.innerHTML = '<div class="empty-state"><div class="empty-icon">🎉</div>' +
      '<p style="font-size:18px;font-weight:600;color:var(--text);">本组题目已全部完成！</p>' +
      '<p style="color:var(--text-sub);margin-top:4px;">已完成 ' + done + '/' + total + ' 题</p>' +
      '<button class="btn-primary" style="margin-top:16px;padding:10px 24px;" onclick="restartCurrent()">重新开始</button></div>';
    batchResult.classList.remove("show");
    return;
  }

  const item = state.currentQuestionList[pos];
  const q = getQuestion(item.bankIdx, item.qIdx);
  const isTF = q.type === "tf";
  const isMulti = q.type === "multi";
  const recKey = getRecordKey(item.bankIdx, item.qIdx);
  const rec = state.records[recKey];
  const selectedAnswer = state.currentAnswers[item.globalIdx];
  // 错题练习：多选题要显式提交后才算作答（否则选第一个选项就立刻显示答案）
  // 其余模式：沿用历史作答记录
  const isAnswered = (state.mode === "wrong")
    ? (isMulti ? (state.currentSubmitted[item.globalIdx] === true) : (selectedAnswer !== undefined))
    : (rec && rec.answered);
  const correctSet = isMulti ? (q.answer || []) : [q.answer];
  const selectedSet = isMulti
    ? (Array.isArray(selectedAnswer) ? selectedAnswer : [])
    : (selectedAnswer === undefined ? [] : [selectedAnswer]);
  const bankName = QUIZ_BANKS[item.bankIdx].name;
  const showCorrect = (state.scoring === "instant" && isAnswered) || (state.scoring === "batch" && state.currentBatchSubmitted);
  const typeText = isTF ? "判断题" : (isMulti ? "多选题" : "单选题");

  let html = '<div class="q-header">' +
    '<span class="q-num">第 ' + (pos + 1) + '/' + state.currentQuestionList.length + ' 题 · ' + QUIZ_BANKS[item.bankIdx].subject + ' · ' + bankName + '</span>' +
    '<span class="q-type-tag' + (isTF ? ' tf' : '') + '">' + typeText + '</span></div>';
  html += '<div class="q-stem">' + escapeHtml(q.stem) + '</div>';
  html += '<div class="options">';

  for (let i = 0; i < q.options.length; i++) {
    let cls = "opt";
    if (showCorrect) {
      if (correctSet.indexOf(i) >= 0) cls += " correct-reveal";
      if (selectedSet.indexOf(i) >= 0 && correctSet.indexOf(i) < 0) cls += " wrong";
    } else if (selectedSet.indexOf(i) >= 0) {
      cls += " selected";
    }
    const clickable = (!showCorrect && state.scoring === "instant") || (state.scoring === "batch" && !state.currentBatchSubmitted);
    html += '<div class="' + cls + '"' + (clickable ? ' onclick="selectOption(' + item.globalIdx + ',' + i + ')"' : '') + '>' +
      '<span class="opt-letter">' + getOptionLabel(i, isTF) + '.</span>' +
      '<span>' + escapeHtml(q.options[i]) + '</span></div>';
  }
  html += '</div>';

  // 多选题：即时判分模式下需手动提交（可多选，无法点一下就判分）
  if (isMulti && !showCorrect && state.scoring === "instant") {
    html += '<div class="multi-submit"><button class="btn-primary" onclick="submitOne(' + item.globalIdx + ')">提交答案</button>' +
      '<span class="multi-hint">多选题，选好后点提交</span></div>';
  }

  if (showCorrect) {
    const ansLabel = correctSet.map(function (i) {
      return isTF ? getOptionLabel(i, isTF) : getOptionLabel(i, isTF) + '. ' + escapeHtml(q.options[i]);
    }).join('　');
    html += '<div class="explanation show">' +
      '<div class="exp-label">✅ 正确答案：' + ansLabel + '</div>' +
      (q.exp ? '<div style="margin-top:6px;line-height:1.8;">' + escapeHtml(q.exp) + '</div>' +
      '<div class="exp-ai">⚠️ 以上解析为AI生成，仅供参考学习，如有疑问请核对教材。</div>' : '') + '</div>';
  }

  area.innerHTML = html;

  if (state.scoring === "batch" && state.currentBatchSubmitted) {
    showBatchResult();
  } else {
    batchResult.classList.remove("show");
  }
}

function isCorrectAnswer(q, sel) {
  if (q.type === "multi") {
    const a = (q.answer || []).slice().sort().join(",");
    const b = (sel || []).slice().sort().join(",");
    return a !== "" && a === b;
  }
  return sel === q.answer;
}

function recordAnswer(recKey, isCorrect) {
  state.records[recKey] = {
    answered: true,
    correct: isCorrect,
    count: (state.records[recKey] ? state.records[recKey].count || 0 : 0) + 1
  };
  if (!isCorrect) {
    const wb = state.wrongBook[recKey];
    state.wrongBook[recKey] = {
      errorCount: (wb ? wb.errorCount || 0 : 0) + 1,
      mastered: false,
      lastError: Date.now()
    };
  } else if (state.wrongBook[recKey]) {
    state.wrongBook[recKey].mastered = true;
  }
}

// 多选题提交（即时判分）
function submitOne(globalIdx) {
  const item = state.currentQuestionList[globalIdx];
  if (!item) return;
  const q = getQuestion(item.bankIdx, item.qIdx);
  const sel = state.currentAnswers[globalIdx];
  if (q.type === "multi" && (!Array.isArray(sel) || sel.length === 0)) {
    showToast("请先选择选项");
    return;
  }
  const recKey = getRecordKey(item.bankIdx, item.qIdx);
  const rec = state.records[recKey];
  // 错题练习要允许重新作答并覆盖记录，其余模式一题只能作答一次
  if (state.mode === "wrong") {
    if (state.currentSubmitted[globalIdx]) return;
  } else if (rec && rec.answered) return;
  recordAnswer(recKey, isCorrectAnswer(q, sel));
  if (state.mode === "wrong") state.currentSubmitted[globalIdx] = true;
  saveState();
  renderQuestion();
  renderSidebar();
}

function selectOption(globalIdx, optIdx) {
  const item0 = state.currentQuestionList[globalIdx];
  if (!item0) return;
  const q0 = getQuestion(item0.bankIdx, item0.qIdx);

  if (q0.type === "multi") {
    if (state.scoring === "instant") {
      if (state.mode === "wrong") {
        // 错题练习：多选题允许反复勾选，提交后本次才算作答
        if (state.currentSubmitted[globalIdx]) return;
      } else {
        const rec0 = state.records[getRecordKey(item0.bankIdx, item0.qIdx)];
        if (rec0 && rec0.answered) return;
      }
    } else if (state.currentBatchSubmitted) {
      return;
    }
    let arr = state.currentAnswers[globalIdx];
    arr = Array.isArray(arr) ? arr.slice() : [];
    const k = arr.indexOf(optIdx);
    if (k >= 0) arr.splice(k, 1); else arr.push(optIdx);
    arr.sort(function (a, b) { return a - b; });
    state.currentAnswers[globalIdx] = arr;
    renderQuestion();
    return;
  }

  if (state.scoring === "instant") {
    state.currentAnswers[globalIdx] = optIdx;
    const item = state.currentQuestionList[globalIdx];
    const q = getQuestion(item.bankIdx, item.qIdx);
    const recKey = getRecordKey(item.bankIdx, item.qIdx);
    recordAnswer(recKey, isCorrectAnswer(q, optIdx));
    saveState();
    renderQuestion();
    renderSidebar();
  } else if (state.scoring === "batch" && !state.currentBatchSubmitted) {
    state.currentAnswers[globalIdx] = optIdx;
    renderQuestion();
  }
}

function submitAll() {
  if (state.scoring !== "batch") return;
  const list = state.currentQuestionList;
  let answeredCount = 0, correctCount = 0;

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const sel = state.currentAnswers[i];
    if (sel === undefined || (Array.isArray(sel) && sel.length === 0)) continue;
    answeredCount++;
    const q = getQuestion(item.bankIdx, item.qIdx);
    const isCorrect = isCorrectAnswer(q, sel);
    if (isCorrect) correctCount++;
    const recKey = getRecordKey(item.bankIdx, item.qIdx);
    recordAnswer(recKey, isCorrect);
  }

  state.currentBatchSubmitted = true;
  state._batchResult = { answeredCount: answeredCount, correctCount: correctCount, total: list.length };
  saveState();
  renderQuestion();
  renderSidebar();
  showToast("判分完成：" + correctCount + "/" + answeredCount + " 正确（" + (list.length - answeredCount) + " 题未答）");
}

function showBatchResult() {
  const batchResult = document.getElementById("batchResult");
  const br = state._batchResult;
  if (!br) return;
  const pct = br.answeredCount > 0 ? Math.round(br.correctCount / br.answeredCount * 100) : 0;
  document.getElementById("batchScore").innerHTML =
    '<span style="color:' + (pct >= 60 ? 'var(--correct)' : 'var(--wrong)') + '">' + br.correctCount + '</span> / ' + br.answeredCount;
  document.getElementById("batchDetail").textContent =
    '正确率 ' + pct + '% · 共 ' + br.total + ' 题，' + (br.total - br.answeredCount) + ' 题未答（未答不计分）';
  batchResult.classList.add("show");
}

function countDoneInCurrentList() {
  let count = 0;
  for (const item of state.currentQuestionList) {
    const recKey = getRecordKey(item.bankIdx, item.qIdx);
    if (state.records[recKey] && state.records[recKey].answered) count++;
  }
  return count;
}

function renderSidebar() {
  const stats = getStats();
  const overallPct = stats.totalAnswered > 0 ? Math.round(stats.totalCorrect / stats.totalAnswered * 100) : 0;
  const completionPct = Math.round(stats.totalAnswered / stats.totalQuestions * 100);

  document.getElementById("statOverall").textContent = stats.totalAnswered > 0 ? overallPct + "%" : "-";
  document.getElementById("statOverall").className = "val " + (overallPct >= 60 ? "good" : "bad");
  document.getElementById("statTotal").textContent = stats.totalAnswered;
  document.getElementById("statWrongCount").textContent = stats.wrongCount;
  document.getElementById("progressBar").style.width = completionPct + "%";
  document.getElementById("progressLabel").textContent = "完成度 " + completionPct + "%（" + stats.totalAnswered + "/" + stats.totalQuestions + "）";

  let bsHtml = "";
  QUIZ_BANKS.forEach((b, i) => {
    const bs = stats.bankStats[i];
    const pct = bs.answered > 0 ? Math.round(bs.correct / bs.answered * 100) : 0;
    bsHtml += '<div class="stat-row">' +
      '<span style="font-size:12px;">' + escapeHtml(b.name.substring(0, 8)) + '...</span>' +
      '<span class="val" style="font-size:13px;">' + (bs.answered > 0 ? pct + "% (" + bs.correct + "/" + bs.answered + ")" : "-") + '</span></div>';
  });
  document.getElementById("bankStats").innerHTML = bsHtml || '<p style="font-size:13px;color:var(--text-sub);">暂无数据</p>';

  let wlHtml = "";
  const wbEntries = Object.entries(state.wrongBook).filter(function(e) { return !e[1].mastered; });
  if (wbEntries.length === 0) {
    wlHtml = '<p style="font-size:13px;color:var(--text-sub);">暂无错题 🎉</p>';
  } else {
    wbEntries.slice(0, 20).forEach(function(entry) {
      const key = entry[0], val = entry[1];
      const parts = key.split("_");
      const bi = parseInt(parts[0]), qi = parseInt(parts[1]);
      const q = getQuestion(bi, qi);
      const stemShort = q.stem.length > 18 ? q.stem.substring(0, 18) + "..." : q.stem;
      const safeKey = escapeHtml(key);
      const safeCount = parseInt(val.errorCount) || 0;
      wlHtml += '<div class="wrong-item" onclick="jumpToWrong(\'' + safeKey + '\')" title="点击跳转">' +
        escapeHtml(stemShort) + '<span class="w-tag unmastered">错' + safeCount + '次</span></div>';
    });
    if (wbEntries.length > 20) {
      wlHtml += '<p style="font-size:12px;color:var(--text-sub);margin-top:4px;">...还有 ' + (wbEntries.length - 20) + ' 道错题</p>';
    }
  }
  document.getElementById("wrongList").innerHTML = wlHtml;
}

function jumpToWrong(key) {
  const parts = key.split("_");
  const bi = parseInt(parts[0]), qi = parseInt(parts[1]);
  switchMode("wrong");
  const pos = state.currentQuestionList.findIndex(function(item) { return item.bankIdx === bi && item.qIdx === qi; });
  if (pos >= 0) {
    setCurrentPosition(pos);
    state.currentBatchSubmitted = false;
    state.currentAnswers = {};
  state.currentSubmitted = {};
    renderAll();
  }
}

// ═══════════════════════════════════════════
// 模式切换
// ═══════════════════════════════════════════
function switchMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  buildQuestionList();
  const pos = getCurrentPosition();
  if (pos >= state.currentQuestionList.length) { setCurrentPosition(0); }

  document.getElementById("navSingle").className = mode === "single" ? "active" : "";
  document.getElementById("navAll").className = mode === "all" ? "active" : "";
  document.getElementById("navWrong").className = mode === "wrong" ? "active" : "";
  const navCram = document.getElementById("navCram");
  if (navCram) navCram.className = mode === "cram" ? "active" : "";

  saveState();
  renderAll();
}

function setScoring(type) {
  state.scoring = type;
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  saveState();
  renderAll();
}

function restartCurrent() {
  if (state.mode === "all") { state.allOrder = null; }
  setCurrentPosition(0);
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  buildQuestionList();
  saveState();
  renderAll();
  showToast("已重新开始");
}

// ═══════════════════════════════════════════
// 导航
// ═══════════════════════════════════════════
function goPrev() {
  const pos = getCurrentPosition();
  if (pos > 0) {
    setCurrentPosition(pos - 1);
    state.currentBatchSubmitted = false;
    state._batchResult = null;
    renderAll();
  }
}

function goNext() {
  const pos = getCurrentPosition();
  if (pos < state.currentQuestionList.length - 1) {
    setCurrentPosition(pos + 1);
    state.currentBatchSubmitted = false;
    state._batchResult = null;
    renderAll();
  }
}

// ═══════════════════════════════════════════
// 重置
// ═══════════════════════════════════════════
function confirmReset(action) {
  const overlay = document.getElementById("modalOverlay");
  const title = document.getElementById("modalTitle");
  const msg = document.getElementById("modalMsg");
  const btn = document.getElementById("modalConfirmBtn");

  if (action === "progress") {
    title.textContent = "重置全部进度";
    msg.textContent = "这将清除所有答题记录、正确率统计和断点续做位置。错题本不会被清除。此操作不可撤销，确认继续？";
    btn.textContent = "确认重置";
    btn.onclick = doResetProgress;
  } else if (action === "wrong") {
    title.textContent = "清空错题本";
    msg.textContent = "这将清除所有错题记录（包括已掌握和未掌握的）。答题统计不受影响。此操作不可撤销，确认继续？";
    btn.textContent = "确认清空";
    btn.onclick = doResetWrongBook;
  }
  overlay.classList.add("show");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("show");
}

function doResetProgress() {
  state.records = {};
  state.positions = {};
  state.allOrder = null;
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  buildQuestionList();
  saveState();
  closeModal();
  renderAll();
  showToast("进度已重置");
}

function doResetWrongBook() {
  state.wrongBook = {};
  state.currentBatchSubmitted = false;
  state.currentAnswers = {};
  state.currentSubmitted = {};
  state._batchResult = null;
  buildQuestionList();
  saveState();
  closeModal();
  renderAll();
  showToast("错题本已清空");
}

// ═══════════════════════════════════════════
// Toast
// ═══════════════════════════════════════════
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() { el.classList.remove("show"); }, 2000);
}

// ═══════════════════════════════════════════
// 键盘导航
// ═══════════════════════════════════════════
document.addEventListener("keydown", function(e) {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
  if (e.key === "ArrowLeft" || e.key === "a") { e.preventDefault(); goPrev(); }
  if (e.key === "ArrowRight" || e.key === "d") { e.preventDefault(); goNext(); }
  if (state.scoring === "instant" && !state.currentBatchSubmitted && state.currentQuestionList.length > 0) {
    const pos = getCurrentPosition();
    if (pos < state.currentQuestionList.length) {
      const item = state.currentQuestionList[pos];
      const q = getQuestion(item.bankIdx, item.qIdx);
      const recKey = getRecordKey(item.bankIdx, item.qIdx);
      const isAnswered = state.records[recKey] && state.records[recKey].answered;
      if (!isAnswered) {
        const numMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4 };
        if (e.key in numMap && numMap[e.key] < q.options.length) {
          e.preventDefault();
          selectOption(item.globalIdx, numMap[e.key]);
        }
      }
    }
  }
});

// ═══════════════════════════════════════════
// 更新导航按钮
// ═══════════════════════════════════════════
function updateNavButtons() {
  const nav = document.getElementById("navButtons");
  if (nav) nav.style.display = state.mode === "cram" ? "none" : "flex";
  const pos = getCurrentPosition();
  const total = state.currentQuestionList.length;
  document.getElementById("navProgress").textContent = total > 0 ? (pos + 1) + " / " + total : "";
  // 禁用首尾按钮
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  if (btnPrev) btnPrev.disabled = pos <= 0;
  if (btnNext) btnNext.disabled = pos >= total - 1;
}


// ═══════════════════════════════════════════
// 视图切换（刷题 / 知识点）
// ═══════════════════════════════════════════
function switchView(view) {
  state.view = "quiz";
  saveState();
  document.getElementById("quizView").style.display = "flex";
  document.getElementById("navButtons").style.display = "flex";
  document.getElementById("navSingle").className = state.mode === "single" ? "active" : "";
  document.getElementById("navAll").className = state.mode === "all" ? "active" : "";
  document.getElementById("navWrong").className = state.mode === "wrong" ? "active" : "";
}

function escapeHtml(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}

// ═══════════════════════════════════════════
// 初始化
// ═══════════════════════════════════════════
function init() {
  loadState();
  // 标题与副标题可由数据文件里的 title 指定
  if (QUIZ_PAGE.title) {
    document.title = QUIZ_PAGE.title;
    const logo = document.querySelector(".topbar .logo");
    if (logo) logo.textContent = QUIZ_PAGE.title;
  }
  buildQuestionList();
  // 校验当前学科下是否有题库，若无则切到第一个学科
  if (!QUIZ_BANKS.some(function(b){return b.subject === state.subject;})) state.subject = SUBJECTS[0];
  const pos = getCurrentPosition();
  if (pos >= state.currentQuestionList.length && state.currentQuestionList.length > 0) {
    setCurrentPosition(0);
  }
  document.getElementById("navSingle").className = state.mode === "single" ? "active" : "";
  document.getElementById("navAll").className = state.mode === "all" ? "active" : "";
  document.getElementById("navWrong").className = state.mode === "wrong" ? "active" : "";
  renderAll();
}

init();