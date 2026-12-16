(function () {
  const EXAM_BANKS = [
    { key: "test1", label: "测试 1", questions: window.PRACTICE_EXAM_1 || [] },
    { key: "test2", label: "测试 2", questions: window.PRACTICE_EXAM_2 || [] },
    { key: "test3", label: "测试 3", questions: window.PRACTICE_EXAM_3 || [] },
    { key: "test4", label: "测试 4", questions: window.PRACTICE_EXAM_4 || [] },
    { key: "test5", label: "测试 5", questions: window.PRACTICE_EXAM_5 || [] }
  ];

  const MODEL_CATEGORIES = [
    { key: "linear_model", label: "Linear Model" },
    { key: "glm", label: "GLM" },
    { key: "time_series", label: "Time Series" },
    { key: "decision_tree", label: "Decision Tree" },
    { key: "pca", label: "PCA" },
    { key: "clustering", label: "Clustering" }
  ];

  const MODEL_LABEL_MAP = Object.fromEntries(MODEL_CATEGORIES.map((m) => [m.key, m.label]));

  function classifyQuestionModel(uid, topic) {
    if (uid === "test2_16") return "clustering";
    if (uid === "test5_18") return "decision_tree";
    if (topic.startsWith("1.") || topic.startsWith("2.")) return "linear_model";
    if (topic.startsWith("3.")) return "glm";
    if (topic.startsWith("4.")) return "time_series";
    if (topic.startsWith("5.")) return "decision_tree";
    if (topic === "6.1") return "pca";
    if (topic === "6.2") return "clustering";
    return "linear_model";
  }

  // Build unified pool with unique uid and model category per question
  const ALL_QUESTIONS = [];
  const QUESTION_MAP = {};
  EXAM_BANKS.forEach((bank) => {
    bank.questions.forEach((q) => {
      const uid = `${bank.key}_${q.id}`;
      const modelKey = classifyQuestionModel(uid, q.topic);
      const enriched = {
        ...q,
        uid,
        origId: q.id,
        sourceKey: bank.key,
        sourceLabel: bank.label,
        modelKey,
        modelLabel: MODEL_LABEL_MAP[modelKey]
      };
      ALL_QUESTIONS.push(enriched);
      QUESTION_MAP[enriched.uid] = enriched;
    });
  });

  const STORAGE_HISTORY_KEY = "srm_practice_attempt_history_v2";
  const STORAGE_DRAFT_KEY = "srm_practice_draft_attempt_v2";

  // State
  let attempt = null; // active attempt object
  let activeQuestions = []; // ordered array of enriched questions for current attempt
  let currentReport = null; // attempt being viewed in report
  let timerInterval = null;
  let lastTickTs = null;
  let currentFilter = "all";
  let selectedHistoryIds = new Set();
  let selectedModels = new Set(["linear_model"]);

  const $ = (id) => document.getElementById(id);

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function getDiffClass(diff) {
    if (diff < 2.0) return "diff-easy";
    if (diff < 4.0) return "diff-med";
    return "diff-hard";
  }

  function renderMath(el) {
    if (window.renderMathInElement && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Storage
  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list));
  }

  function loadDraft() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_DRAFT_KEY) || "null");
    } catch {
      return null;
    }
  }

  function saveDraft() {
    if (attempt) {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(attempt));
    }
  }

  function clearDraft() {
    localStorage.removeItem(STORAGE_DRAFT_KEY);
  }

  // Selected Source Helpers
  function getSelectedSource() {
    const el = document.querySelector('input[name="exam-source"]:checked');
    return el ? el.value : "test1";
  }

  function getRandomCount() {
    const val = parseInt($("random-count-input").value, 10);
    if (isNaN(val) || val < 1) return 1;
    return Math.min(val, ALL_QUESTIONS.length);
  }

  function getModelLimitCount(poolLen) {
    const raw = $("model-count-input").value.trim();
    if (!raw) return poolLen;
    const val = parseInt(raw, 10);
    if (isNaN(val) || val < 1) return 1;
    return Math.min(val, poolLen);
  }

  function renderModelSelectorGrid() {
    const grid = $("model-checkbox-grid");
    if (!grid) return;
    grid.innerHTML = "";
    MODEL_CATEGORIES.forEach((m) => {
      const qs = ALL_QUESTIONS.filter((q) => q.modelKey === m.key);
      const avg = qs.reduce((s, q) => s + q.difficulty, 0) / (qs.length || 1);
      const labelEl = document.createElement("label");
      labelEl.className = "model-check-option";
      labelEl.innerHTML = `
        <input type="checkbox" value="${m.key}" ${selectedModels.has(m.key) ? "checked" : ""} />
        <div class="model-check-card">
          <strong>${m.label}</strong>
          <span>${qs.length} 题 · 均难 ${avg.toFixed(1)}</span>
        </div>
      `;
      const cb = labelEl.querySelector("input");
      cb.addEventListener("change", () => {
        if (cb.checked) selectedModels.add(m.key);
        else selectedModels.delete(m.key);
        updateExamSelectionUI();
      });
      grid.appendChild(labelEl);
    });
  }

  function updateExamSelectionUI() {
    const src = getSelectedSource();
    const isRandom = src === "random";
    const isModel = src === "model";
    $("random-count-panel").classList.toggle("hidden", !isRandom);
    $("model-selector-panel").classList.toggle("hidden", !isModel);

    let pool = ALL_QUESTIONS;
    let count = 0;
    let label = "";

    if (isRandom) {
      count = getRandomCount();
      label = `随机抽题 (${count} 题)`;
    } else if (isModel) {
      pool = ALL_QUESTIONS.filter((q) => selectedModels.has(q.modelKey));
      count = getModelLimitCount(pool.length);
      const names = MODEL_CATEGORIES.filter((m) => selectedModels.has(m.key)).map((m) => m.label);
      label = names.length ? `模型专题: ${names.join("+")} (${count} 题)` : "请至少选择一个模型";
    } else {
      const bank = EXAM_BANKS.find((b) => b.key === src) || EXAM_BANKS[0];
      pool = bank.questions;
      count = pool.length;
      label = `${bank.label} (${count} 题)`;
    }

    if (pool.length === 0) {
      $("overview-qcount").textContent = "0 题";
      $("overview-avg-diff").textContent = "—";
      $("overview-diff-range").textContent = "—";
      $("btn-start-exam").textContent = "请至少选择一个模型";
      $("btn-start-exam").disabled = true;
      return;
    }

    $("btn-start-exam").disabled = false;
    const diffs = pool.map((q) => q.difficulty);
    const avgDiff = diffs.reduce((a, b) => a + b, 0) / (diffs.length || 1);
    const minDiff = Math.min(...diffs);
    const maxDiff = Math.max(...diffs);

    $("overview-qcount").textContent = `${count} 题`;
    $("overview-avg-diff").textContent = avgDiff.toFixed(2);
    $("overview-diff-range").textContent = `${minDiff.toFixed(1)} ~ ${maxDiff.toFixed(1)}`;
    $("btn-start-exam").textContent = `开始 ${label}`;
  }

  // View Switching
  function showView(viewId) {
    ["view-home", "view-quiz", "view-report"].forEach((id) => {
      $(id).classList.toggle("hidden", id !== viewId);
    });
    const inQuiz = viewId === "view-quiz";
    $("quiz-telemetry").classList.toggle("hidden", !inQuiz);
    $("home-actions").classList.toggle("hidden", inQuiz);

    if (!inQuiz) {
      stopTimer();
    }
  }

  // Timer Management
  function startTimer() {
    stopTimer();
    lastTickTs = Date.now();
    timerInterval = setInterval(() => {
      if (!attempt || activeQuestions.length === 0) return;
      const now = Date.now();
      const delta = (now - lastTickTs) / 1000;
      lastTickTs = now;
      const q = activeQuestions[attempt.currentIndex];
      attempt.totalTimeSec += delta;
      attempt.questionTimes[q.uid] = (attempt.questionTimes[q.uid] || 0) + delta;
      updateTelemetry();
      if (Math.floor(attempt.totalTimeSec) % 5 === 0) {
        saveDraft();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function flushCurrentTick() {
    if (!attempt || !lastTickTs || activeQuestions.length === 0) return;
    const now = Date.now();
    const delta = (now - lastTickTs) / 1000;
    lastTickTs = now;
    const q = activeQuestions[attempt.currentIndex];
    attempt.totalTimeSec += delta;
    attempt.questionTimes[q.uid] = (attempt.questionTimes[q.uid] || 0) + delta;
  }

  function updateTelemetry() {
    if (!attempt || activeQuestions.length === 0) return;
    const q = activeQuestions[attempt.currentIndex];
    $("tele-qnum").textContent = `${attempt.currentIndex + 1} / ${activeQuestions.length}`;
    const diffEl = $("tele-diff");
    diffEl.textContent = q.difficulty.toFixed(1);
    diffEl.className = `diff-badge ${getDiffClass(q.difficulty)}`;
    $("tele-qtime").textContent = formatDuration(attempt.questionTimes[q.uid] || 0);
    $("tele-totaltime").textContent = formatDuration(attempt.totalTimeSec);
  }

  // Home View Rendering
  function renderHome() {
    showView("view-home");
    $("topbar-title").textContent = "Practice Exams · 测试 1–5";
    $("topbar-pool-chip").textContent = `题库: ${EXAM_BANKS.length} 套试卷 · 共 ${ALL_QUESTIONS.length} 题`;

    EXAM_BANKS.forEach((b) => {
      const el = $(`meta-${b.key}`);
      if (el) {
        const avg = b.questions.reduce((s, q) => s + q.difficulty, 0) / (b.questions.length || 1);
        el.textContent = `${b.questions.length} 题 · 均难 ${avg.toFixed(1)}`;
      }
    });

    renderModelSelectorGrid();
    updateExamSelectionUI();

    const draft = loadDraft();
    $("btn-resume-exam").classList.toggle("hidden", !draft);

    const history = loadHistory();
    const validIds = new Set(history.map((h) => h.id));
    selectedHistoryIds = new Set([...selectedHistoryIds].filter((id) => validIds.has(id)));

    $("overview-attempt-count").textContent = `${history.length} 次`;
    $("history-empty").classList.toggle("hidden", history.length > 0);
    $("history-table-wrap").classList.toggle("hidden", history.length === 0);
    $("btn-clear-history").classList.toggle("hidden", history.length === 0);

    function updateHistorySelectionUI() {
      const checkedCount = selectedHistoryIds.size;
      $("selected-history-count").textContent = checkedCount;
      $("btn-delete-selected").classList.toggle("hidden", checkedCount === 0);
      const selectAllEl = $("history-select-all");
      if (selectAllEl) {
        selectAllEl.checked = history.length > 0 && checkedCount === history.length;
        selectAllEl.indeterminate = checkedCount > 0 && checkedCount < history.length;
      }
    }

    const tbody = $("history-tbody");
    tbody.innerHTML = "";
    history.forEach((item, idx) => {
      const tr = document.createElement("tr");
      const isChecked = selectedHistoryIds.has(item.id);
      tr.innerHTML = `
        <td><input type="checkbox" class="history-cb" data-select-id="${item.id}" ${isChecked ? "checked" : ""} /></td>
        <td>${new Date(item.finishedAt).toLocaleString("zh-CN")}</td>
        <td><strong>${item.examLabel || "测试 1"}</strong></td>
        <td><span class="topic-pill">${item.mode === "practice" ? "逐题练习" : "模拟考试"}</span></td>
        <td><strong>${item.summary.accuracy.toFixed(1)}%</strong></td>
        <td><span class="text-green">${item.summary.correctCount} 对</span> / <span class="text-red">${item.summary.wrongCount} 错</span></td>
        <td class="mono">${formatDuration(item.totalTimeSec)}</td>
        <td>${item.summary.avgDifficulty.toFixed(2)}</td>
        <td>
          <div class="row-actions">
            <button class="btn btn-secondary btn-sm" data-view-history="${idx}">查看报告</button>
            <button class="btn btn-danger-outline btn-sm" data-delete-history="${item.id}">删除</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    updateHistorySelectionUI();

    tbody.querySelectorAll(".history-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) selectedHistoryIds.add(cb.dataset.selectId);
        else selectedHistoryIds.delete(cb.dataset.selectId);
        updateHistorySelectionUI();
      });
    });

    tbody.querySelectorAll("[data-view-history]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hist = loadHistory();
        const rec = hist[Number(btn.dataset.viewHistory)];
        if (rec) {
          currentReport = rec;
          renderReport(rec);
        }
      });
    });

    tbody.querySelectorAll("[data-delete-history]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.deleteHistory;
        if (!confirm("确定要删除这条尝试记录吗？")) return;
        const next = loadHistory().filter((h) => h.id !== id);
        selectedHistoryIds.delete(id);
        saveHistory(next);
        renderHome();
      });
    });
  }

  // Start / Resume Attempt
  function startNewAttempt(overrideSource, overrideCount, overrideModels) {
    const modeInput = document.querySelector('input[name="quiz-mode"]:checked');
    const mode = modeInput ? modeInput.value : "exam";
    const sourceKey = overrideSource || getSelectedSource();

    let drawn = [];
    let examLabel = "";
    let count = 0;
    let modelKeysUsed = null;

    if (sourceKey === "random") {
      count = overrideCount || getRandomCount();
      drawn = shuffleArray(ALL_QUESTIONS).slice(0, count);
      examLabel = `随机抽题 (${count}题)`;
    } else if (sourceKey === "model") {
      modelKeysUsed = overrideModels ? overrideModels.slice() : [...selectedModels];
      const pool = ALL_QUESTIONS.filter((q) => modelKeysUsed.includes(q.modelKey));
      if (pool.length === 0) return;
      count = overrideCount ? Math.min(overrideCount, pool.length) : getModelLimitCount(pool.length);
      drawn = shuffleArray(pool).slice(0, count);
      const names = MODEL_CATEGORIES.filter((m) => modelKeysUsed.includes(m.key)).map((m) => m.label);
      examLabel = `${names.join(" + ")} (${count}题)`;
    } else {
      const bank = EXAM_BANKS.find((b) => b.key === sourceKey) || EXAM_BANKS[0];
      drawn = ALL_QUESTIONS.filter((q) => q.sourceKey === bank.key);
      count = drawn.length;
      examLabel = bank.label;
    }

    activeQuestions = drawn;
    attempt = {
      id: "att_" + Date.now(),
      examKey: sourceKey,
      examLabel,
      requestedCount: count,
      selectedModels: modelKeysUsed,
      questionUids: drawn.map((q) => q.uid),
      mode,
      startedAt: new Date().toISOString(),
      finishedAt: null,
      currentIndex: 0,
      answers: {},
      flagged: {},
      questionTimes: {},
      totalTimeSec: 0
    };

    $("topbar-title").textContent = examLabel;
    saveDraft();
    showView("view-quiz");
    renderQuestion();
    startTimer();
  }

  function resumeDraftAttempt() {
    const draft = loadDraft();
    if (!draft || !Array.isArray(draft.questionUids)) return;
    const restored = draft.questionUids.map((uid) => QUESTION_MAP[uid]).filter(Boolean);
    if (restored.length === 0) return;

    activeQuestions = restored;
    attempt = draft;
    $("topbar-title").textContent = attempt.examLabel || "继续测试";
    showView("view-quiz");
    renderQuestion();
    startTimer();
  }

  // Quiz View Rendering
  function renderNavGrid() {
    const grid = $("question-nav-grid");
    grid.innerHTML = "";
    let answeredCount = 0;

    activeQuestions.forEach((q, idx) => {
      const userAns = attempt.answers[q.uid];
      if (userAns) answeredCount++;

      const btn = document.createElement("button");
      btn.className = "nav-item";
      btn.textContent = idx + 1;
      if (idx === attempt.currentIndex) btn.classList.add("current");
      if (userAns) {
        if (attempt.mode === "practice") {
          btn.classList.add(userAns === q.answer ? "practice-correct" : "practice-wrong");
        } else {
          btn.classList.add("answered");
        }
      }
      if (attempt.flagged[q.uid]) btn.classList.add("flagged");

      btn.addEventListener("click", () => goToQuestion(idx));
      grid.appendChild(btn);
    });

    $("sidebar-answered").textContent = `${answeredCount}/${activeQuestions.length} 已答`;
  }

  function renderQuestion() {
    const q = activeQuestions[attempt.currentIndex];
    const seqNum = attempt.currentIndex + 1;
    $("q-title").textContent = `Question ${seqNum}`;
    $("q-source").textContent = `${q.sourceLabel} · #${q.origId}`;
    $("q-model").textContent = q.modelLabel;
    $("q-topic").textContent = `Topic ${q.topic}`;
    const diffPill = $("q-diff");
    diffPill.textContent = `难度 ${q.difficulty.toFixed(1)}`;
    diffPill.className = `diff-pill ${getDiffClass(q.difficulty)}`;

    const isFlagged = Boolean(attempt.flagged[q.uid]);
    $("flag-icon").textContent = isFlagged ? "★" : "☆";
    $("btn-flag").classList.toggle("text-red", isFlagged);

    const bodyEl = $("q-body");
    bodyEl.innerHTML = q.stem;
    renderMath(bodyEl);

    const optionsEl = $("q-options");
    optionsEl.innerHTML = "";
    const selected = attempt.answers[q.uid];

    Object.entries(q.options).forEach(([letter, text]) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (selected === letter) btn.classList.add("selected");

      if (attempt.mode === "practice" && selected) {
        if (letter === q.answer) btn.classList.add("correct");
        else if (letter === selected && selected !== q.answer) btn.classList.add("wrong");
      }

      btn.innerHTML = `
        <span class="option-letter">${letter}</span>
        <span class="option-content">${text}</span>
      `;
      btn.addEventListener("click", () => selectOption(letter));
      optionsEl.appendChild(btn);
    });
    renderMath(optionsEl);

    const fbEl = $("q-feedback");
    if (attempt.mode === "practice" && selected) {
      const isRight = selected === q.answer;
      fbEl.className = `q-feedback ${isRight ? "is-correct" : "is-wrong"}`;
      fbEl.innerHTML = `
        <strong>${isRight ? "✓ 回答正确！" : `✗ 回答错误，正确答案是 ${q.answer}`}</strong>
        <p style="margin: 6px 0 0;">${q.explanation}</p>
      `;
      fbEl.classList.remove("hidden");
      renderMath(fbEl);
    } else {
      fbEl.classList.add("hidden");
    }

    $("btn-prev").disabled = attempt.currentIndex === 0;
    $("btn-next").textContent =
      attempt.currentIndex === activeQuestions.length - 1 ? "完成并交卷 →" : "下一题 →";

    renderNavGrid();
    updateTelemetry();
  }

  function selectOption(letter) {
    const q = activeQuestions[attempt.currentIndex];
    attempt.answers[q.uid] = letter;
    saveDraft();
    renderQuestion();
  }

  function goToQuestion(idx) {
    if (idx < 0 || idx >= activeQuestions.length) return;
    flushCurrentTick();
    attempt.currentIndex = idx;
    saveDraft();
    renderQuestion();
  }

  function toggleFlag() {
    const q = activeQuestions[attempt.currentIndex];
    if (attempt.flagged[q.uid]) {
      delete attempt.flagged[q.uid];
    } else {
      attempt.flagged[q.uid] = true;
    }
    saveDraft();
    renderQuestion();
  }

  // Grading & Analytics Computation
  function computeSummary(att, questionsList) {
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    let totalDiff = 0;
    let correctDiffSum = 0;
    let wrongDiffSum = 0;

    const correctSeqs = [];
    const wrongSeqs = [];
    const tiers = {
      easy: { label: "简单 (< 2.0)", total: 0, correct: 0 },
      med: { label: "中等 (2.0 - 3.9)", total: 0, correct: 0 },
      hard: { label: "困难 (≥ 4.0)", total: 0, correct: 0 }
    };

    const details = questionsList.map((q, idx) => {
      const seq = idx + 1;
      const userAns = att.answers[q.uid] || null;
      const isCorrect = userAns === q.answer;
      const timeSec = att.questionTimes[q.uid] || 0;
      totalDiff += q.difficulty;

      const tierKey = q.difficulty < 2.0 ? "easy" : q.difficulty < 4.0 ? "med" : "hard";
      tiers[tierKey].total += 1;

      if (isCorrect) {
        correctCount += 1;
        correctDiffSum += q.difficulty;
        correctSeqs.push(seq);
        tiers[tierKey].correct += 1;
      } else {
        wrongCount += 1;
        wrongDiffSum += q.difficulty;
        wrongSeqs.push(seq);
        if (!userAns) unansweredCount += 1;
      }

      return {
        seq,
        uid: q.uid,
        origId: q.origId,
        sourceLabel: q.sourceLabel,
        modelKey: q.modelKey,
        modelLabel: q.modelLabel,
        topic: q.topic,
        difficulty: q.difficulty,
        userAnswer: userAns,
        correctAnswer: q.answer,
        isCorrect,
        flagged: Boolean(att.flagged[q.uid]),
        timeSec
      };
    });

    const total = questionsList.length;
    return {
      total,
      correctCount,
      wrongCount,
      unansweredCount,
      accuracy: total ? (correctCount / total) * 100 : 0,
      avgTimeSec: total ? att.totalTimeSec / total : 0,
      avgDifficulty: total ? totalDiff / total : 0,
      correctAvgDiff: correctCount ? correctDiffSum / correctCount : null,
      wrongAvgDiff: wrongCount ? wrongDiffSum / wrongCount : null,
      correctSeqs,
      wrongSeqs,
      tiers,
      details
    };
  }

  function finishAttempt() {
    if (!attempt) return;
    flushCurrentTick();
    stopTimer();

    const answeredCount = Object.keys(attempt.answers).length;
    if (answeredCount < activeQuestions.length) {
      const ok = confirm(
        `你已作答 ${answeredCount} / ${activeQuestions.length} 题，还有 ${activeQuestions.length - answeredCount} 题未答。确定现在交卷并生成报告吗？`
      );
      if (!ok) {
        startTimer();
        return;
      }
    }

    attempt.finishedAt = new Date().toISOString();
    attempt.summary = computeSummary(attempt, activeQuestions);

    const history = loadHistory();
    history.unshift(attempt);
    saveHistory(history);
    clearDraft();

    currentReport = attempt;
    attempt = null;
    renderReport(currentReport);
  }

  // Report View Rendering
  function renderReport(rec) {
    showView("view-report");
    const s = rec.summary;

    $("report-mode-tag").textContent =
      rec.mode === "practice" ? "单次尝试报告 · 逐题练习模式" : "单次尝试报告 · 模拟考试模式";
    $("report-title").textContent = `${rec.examLabel || "测试 1"} · 尝试结果与数据分析`;
    $("report-timestamp").textContent = `完成时间: ${new Date(rec.finishedAt).toLocaleString("zh-CN")}`;

    $("kpi-accuracy").textContent = `${s.accuracy.toFixed(1)}%`;
    $("kpi-score-sub").textContent = `${s.correctCount} / ${s.total} 题答对`;

    $("kpi-total-time").textContent = formatDuration(rec.totalTimeSec);
    $("kpi-avg-time").textContent = `平均每题 ${formatDuration(s.avgTimeSec)}`;

    $("kpi-correct-count").textContent = s.correctCount;
    $("kpi-wrong-count").textContent = s.wrongCount;
    $("kpi-unanswered-sub").textContent = `其中未作答: ${s.unansweredCount} 题`;

    $("kpi-avg-diff").textContent = s.avgDifficulty.toFixed(2);
    const cDiffStr = s.correctAvgDiff !== null ? s.correctAvgDiff.toFixed(2) : "—";
    const wDiffStr = s.wrongAvgDiff !== null ? s.wrongAvgDiff.toFixed(2) : "—";
    $("kpi-diff-split").textContent = `对题均值 ${cDiffStr} · 错题均值 ${wDiffStr}`;

    const breakdownEl = $("diff-breakdown");
    breakdownEl.innerHTML = "";
    Object.values(s.tiers).forEach((t) => {
      const pct = t.total > 0 ? (t.correct / t.total) * 100 : 0;
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `
        <div class="breakdown-top">
          <span>${t.label}</span>
          <span>${t.correct} / ${t.total} (${pct.toFixed(0)}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${pct}%"></div>
        </div>
      `;
      breakdownEl.appendChild(row);
    });

    const correctSeqs = s.correctSeqs || s.correctIds || [];
    const wrongSeqs = s.wrongSeqs || s.wrongIds || [];
    $("list-correct-cnt").textContent = correctSeqs.length;
    $("list-wrong-cnt").textContent = wrongSeqs.length;

    const correctChips = $("list-correct-chips");
    const wrongChips = $("list-wrong-chips");
    correctChips.innerHTML = "";
    wrongChips.innerHTML = "";

    correctSeqs.forEach((seq) => {
      const b = document.createElement("button");
      b.className = "qn-chip correct";
      b.textContent = seq;
      b.title = `查看第 ${seq} 题详情`;
      b.addEventListener("click", () => openQuestionModal(seq, rec));
      correctChips.appendChild(b);
    });

    wrongSeqs.forEach((seq) => {
      const b = document.createElement("button");
      b.className = "qn-chip wrong";
      b.textContent = seq;
      b.title = `查看第 ${seq} 题详情`;
      b.addEventListener("click", () => openQuestionModal(seq, rec));
      wrongChips.appendChild(b);
    });

    currentFilter = "all";
    document.querySelectorAll("#review-filters .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === "all");
    });
    renderReviewTable(rec);
  }

  function renderReviewTable(rec) {
    const tbody = $("review-tbody");
    tbody.innerHTML = "";
    const filtered = rec.summary.details.filter((d) => {
      if (currentFilter === "wrong") return !d.isCorrect;
      if (currentFilter === "correct") return d.isCorrect;
      if (currentFilter === "flagged") return d.flagged;
      return true;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; color:#64748b; padding:24px;">当前筛选条件下没有题目</td></tr>`;
      return;
    }

    filtered.forEach((d) => {
      const seq = d.seq || d.id;
      const tr = document.createElement("tr");
      const statusBadge = d.isCorrect
        ? `<span class="status-pill status-correct">✓ 答对</span>`
        : d.userAnswer
          ? `<span class="status-pill status-wrong">✗ 答错</span>`
          : `<span class="status-pill status-unanswered">未答</span>`;

      const qObj = QUESTION_MAP[d.uid];
      const modelName = d.modelLabel || (qObj ? qObj.modelLabel : "—");

      tr.innerHTML = `
        <td><strong>#${seq}</strong> ${d.flagged ? "★" : ""}</td>
        <td><span class="topic-pill">${d.sourceLabel || "测试 1"} · #${d.origId || seq}</span></td>
        <td><span class="model-pill">${modelName}</span></td>
        <td><span class="topic-pill">Topic ${d.topic}</span></td>
        <td><span class="diff-pill ${getDiffClass(d.difficulty)}">${d.difficulty.toFixed(1)}</span></td>
        <td class="mono">${formatDuration(d.timeSec)}</td>
        <td><strong>${d.userAnswer || "—"}</strong></td>
        <td><strong>${d.correctAnswer}</strong></td>
        <td>${statusBadge}</td>
        <td><button class="btn btn-secondary btn-sm" data-inspect="${seq}">解析</button></td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll("[data-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => openQuestionModal(Number(btn.dataset.inspect), rec));
    });
  }

  function openQuestionModal(seqNum, rec) {
    const detail = rec.summary.details.find((x) => (x.seq || x.id) === seqNum);
    if (!detail) return;
    const q = QUESTION_MAP[detail.uid] || ALL_QUESTIONS.find((x) => x.id === detail.id);
    if (!q) return;

    $("modal-q-title").textContent = `Question ${seqNum}`;
    $("modal-q-source").textContent = `${q.sourceLabel} · #${q.origId}`;
    $("modal-q-model").textContent = q.modelLabel;
    $("modal-q-topic").textContent = `Topic ${q.topic}`;
    const diffEl = $("modal-q-diff");
    diffEl.textContent = `难度 ${q.difficulty.toFixed(1)}`;
    diffEl.className = `diff-pill ${getDiffClass(q.difficulty)}`;
    $("modal-q-time").textContent = `耗时 ${formatDuration(detail.timeSec)}`;

    const bodyEl = $("modal-q-body");
    bodyEl.innerHTML = q.stem;
    renderMath(bodyEl);

    const optEl = $("modal-q-options");
    optEl.innerHTML = "";
    Object.entries(q.options).forEach(([letter, text]) => {
      const div = document.createElement("div");
      div.className = "option-btn";
      if (letter === q.answer) div.classList.add("correct");
      else if (letter === detail.userAnswer && detail.userAnswer !== q.answer) {
        div.classList.add("wrong");
      }
      div.innerHTML = `
        <span class="option-letter">${letter}</span>
        <span class="option-content">${text}</span>
      `;
      optEl.appendChild(div);
    });
    renderMath(optEl);

    const expEl = $("modal-q-explanation");
    expEl.className = `q-feedback ${detail.isCorrect ? "is-correct" : "is-wrong"}`;
    expEl.innerHTML = `
      <strong>${
        detail.isCorrect
          ? `✓ 你的答案 (${detail.userAnswer}) 正确`
          : `✗ 你的答案: ${detail.userAnswer || "未作答"} · 正确答案: ${q.answer}`
      }</strong>
      <p style="margin:6px 0 0;">${q.explanation}</p>
    `;
    renderMath(expEl);

    $("review-modal").classList.remove("hidden");
  }

  function exportReportJSON() {
    if (!currentReport) return;
    const blob = new Blob([JSON.stringify(currentReport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SRM_${currentReport.examKey || "exam"}_Attempt_${new Date(currentReport.finishedAt).toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Event Bindings
  document.querySelectorAll('input[name="exam-source"]').forEach((radio) => {
    radio.addEventListener("change", updateExamSelectionUI);
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("random-count-input").value = btn.dataset.count;
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderModelSelectorGrid();
    updateExamSelectionUI();
    });
  });

  $("random-count-input").addEventListener("input", () => {
    const val = $("random-count-input").value;
    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.count === val);
    });
    renderModelSelectorGrid();
    updateExamSelectionUI();
  });

  $("model-count-input").addEventListener("input", updateExamSelectionUI);

  $("btn-start-exam").addEventListener("click", () => startNewAttempt());
  $("btn-resume-exam").addEventListener("click", resumeDraftAttempt);
  $("btn-home").addEventListener("click", () => {
    if (attempt) {
      flushCurrentTick();
      saveDraft();
    }
    renderHome();
  });
  $("btn-back-home").addEventListener("click", renderHome);
  $("btn-retake").addEventListener("click", () => {
    if (currentReport) {
      startNewAttempt(currentReport.examKey, currentReport.requestedCount, currentReport.selectedModels);
    } else {
      renderHome();
    }
  });
  $("btn-prev").addEventListener("click", () => {
    if (attempt) goToQuestion(attempt.currentIndex - 1);
  });
  $("btn-next").addEventListener("click", () => {
    if (!attempt) return;
    if (attempt.currentIndex === activeQuestions.length - 1) {
      finishAttempt();
    } else {
      goToQuestion(attempt.currentIndex + 1);
    }
  });
  $("btn-flag").addEventListener("click", toggleFlag);
  $("btn-finish-exam").addEventListener("click", finishAttempt);
  $("btn-export-json").addEventListener("click", exportReportJSON);
  $("history-select-all").addEventListener("change", (e) => {
    const history = loadHistory();
    if (e.target.checked) {
      selectedHistoryIds = new Set(history.map((h) => h.id));
    } else {
      selectedHistoryIds.clear();
    }
    renderHome();
  });

  $("btn-delete-selected").addEventListener("click", () => {
    if (selectedHistoryIds.size === 0) return;
    if (!confirm(`确定要删除选中的 ${selectedHistoryIds.size} 条尝试记录吗？`)) return;
    const next = loadHistory().filter((h) => !selectedHistoryIds.has(h.id));
    selectedHistoryIds.clear();
    saveHistory(next);
    renderHome();
  });

  $("btn-clear-history").addEventListener("click", () => {
    if (confirm("确定要全部删除所有历史尝试记录吗？")) {
      selectedHistoryIds.clear();
      localStorage.removeItem(STORAGE_HISTORY_KEY);
      renderHome();
    }
  });

  document.querySelectorAll("#review-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll("#review-filters .filter-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      if (currentReport) renderReviewTable(currentReport);
    });
  });

  $("btn-close-modal").addEventListener("click", () => $("review-modal").classList.add("hidden"));
  document.querySelector("#review-modal .modal-backdrop").addEventListener("click", () => {
    $("review-modal").classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if ($("view-quiz").classList.contains("hidden") || !attempt) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    const key = e.key.toUpperCase();
    const map = { "1": "A", "2": "B", "3": "C", "4": "D", "5": "E", A: "A", B: "B", C: "C", D: "D", E: "E" };
    if (map[key]) {
      const q = activeQuestions[attempt.currentIndex];
      if (q && q.options[map[key]]) {
        selectOption(map[key]);
      }
    } else if (e.key === "ArrowLeft") {
      goToQuestion(attempt.currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      if (attempt.currentIndex < activeQuestions.length - 1) {
        goToQuestion(attempt.currentIndex + 1);
      }
    }
  });

  renderHome();
})();
