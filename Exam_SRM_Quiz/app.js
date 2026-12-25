(function () {
  const EXAM_BANKS = [
    { key: "test1", label: "测试 1", questions: window.PRACTICE_EXAM_1 || [] },
    { key: "test2", label: "测试 2", questions: window.PRACTICE_EXAM_2 || [] },
    { key: "test3", label: "测试 3", questions: window.PRACTICE_EXAM_3 || [] },
    { key: "test4", label: "测试 4", questions: window.PRACTICE_EXAM_4 || [] },
    { key: "test5", label: "测试 5", questions: window.PRACTICE_EXAM_5 || [] },
    { key: "asm1", label: "ASM 1", questions: window.PRACTICE_EXAM_ASM1 || [] },
    { key: "asm2", label: "ASM 2", questions: window.PRACTICE_EXAM_ASM2 || [] },
    { key: "asm3", label: "ASM 3", questions: window.PRACTICE_EXAM_ASM3 || [] },
    { key: "asm4", label: "ASM 4", questions: window.PRACTICE_EXAM_ASM4 || [] },
    { key: "asm5", label: "ASM 5", questions: window.PRACTICE_EXAM_ASM5 || [] },
    { key: "asm6", label: "ASM 6", questions: window.PRACTICE_EXAM_ASM6 || [] },
    { key: "newbank", label: "随机题库", questions: window.PRACTICE_EXAM_NEW || [] },
    { key: "soa_sample", label: "SOA Sample", questions: window.PRACTICE_EXAM_SOA || [] }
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

  // SOA Exam SRM official 5-topic weights (run as EXAM: 35 questions)
  const EXAM_TOPICS = [
    { key: "basics", label: "Basics of Statistical Learning", shortLabel: "统计学习基础", weightText: "5%–10%", minWeight: 0.05, maxWeight: 0.10 },
    { key: "linear_models", label: "Linear Models (含 GLM)", shortLabel: "线性模型", weightText: "40%–50%", minWeight: 0.40, maxWeight: 0.50 },
    { key: "time_series", label: "Time Series Models", shortLabel: "时间序列", weightText: "10%–15%", minWeight: 0.10, maxWeight: 0.15 },
    { key: "decision_tree", label: "Decision Trees (含 Bagging/Boosting/RF)", shortLabel: "决策树", weightText: "20%–25%", minWeight: 0.20, maxWeight: 0.25 },
    { key: "unsupervised", label: "Unsupervised Learning Techniques (PCA/Clustering)", shortLabel: "无监督学习", weightText: "10%–15%", minWeight: 0.10, maxWeight: 0.15 }
  ];
  const EXAM_TOPIC_MAP = Object.fromEntries(EXAM_TOPICS.map((t) => [t.key, t]));
  const EXAM_TOTAL_QUESTIONS = 35;

  function classifyExamTopic(question) {
    // optional explicit override on a question object
    if (question && question.examTopic && EXAM_TOPIC_MAP[question.examTopic]) {
      return question.examTopic;
    }
    const t = String(question && question.topic ? question.topic : "");
    if (t.startsWith("1.")) return "basics";
    if (t.startsWith("2.") || t.startsWith("3.")) return "linear_models";
    if (t.startsWith("4.")) return "time_series";
    if (t.startsWith("5.")) return "decision_tree";
    if (t.startsWith("6.")) return "unsupervised";
    return "linear_models";
  }

  function classifyQuestionModel(uid, topic, explicitCategory) {
    if (explicitCategory && MODEL_LABEL_MAP[explicitCategory]) return explicitCategory;
    if (uid === "test2_16") return "clustering";
    if (uid === "test5_18") return "decision_tree";
    const t = String(topic || "");
    if (t.startsWith("1.") || t.startsWith("2.")) return "linear_model";
    if (t.startsWith("3.")) return "glm";
    if (t.startsWith("4.")) return "time_series";
    if (t.startsWith("5.")) return "decision_tree";
    if (t === "6.1") return "pca";
    if (t === "6.2") return "clustering";
    return "linear_model";
  }

  // Build unified pool with unique uid and model category per question
  const ALL_QUESTIONS = [];
  const QUESTION_MAP = {};
  EXAM_BANKS.forEach((bank) => {
    bank.questions.forEach((q) => {
      const uid = `${bank.key}_${q.id}`;
      const modelKey = classifyQuestionModel(uid, q.topic, q.modelCategory);
      const examTopic = classifyExamTopic(q);
      const enriched = {
        ...q,
        uid,
        orderIndex: ALL_QUESTIONS.length,
        origId: q.id,
        sourceKey: bank.key,
        sourceLabel: bank.label,
        modelKey,
        modelLabel: MODEL_LABEL_MAP[modelKey],
        examTopic,
        examTopicLabel: EXAM_TOPIC_MAP[examTopic].label
      };
      ALL_QUESTIONS.push(enriched);
      QUESTION_MAP[enriched.uid] = enriched;
    });
  });

  const MIN_DIFFICULTY = 0;
  const MAX_DIFFICULTY = Math.ceil(
    Math.max(1, ...ALL_QUESTIONS.map((q) => (Number.isFinite(Number(q.difficulty)) ? Number(q.difficulty) : 0)))
  );

  const STORAGE_HISTORY_KEY = "srm_practice_attempt_history_v2";
  const STORAGE_DRAFT_KEY = "srm_practice_draft_attempt_v2";
  const STORAGE_THEME_KEY = "srm_quiz_theme";

  // SOA Exam SRM 实际考试时长：3.5 小时（12,600 秒）。
  // 开发测试时可在 URL 上附加 ?timeLimitSec=10 临时缩短以验证时间到期提示。
  const EXAM_TIME_LIMIT_SEC = (() => {
    try {
      const raw = new URLSearchParams(window.location.search).get("timeLimitSec");
      const val = parseFloat(raw);
      if (Number.isFinite(val) && val > 0) return val;
    } catch {
      // ignore invalid URL environments
    }
    return 12600;
  })();

  // State
  let attempt = null; // active attempt object
  let activeQuestions = []; // ordered array of enriched questions for current attempt
  let currentReport = null; // attempt being viewed in report
  let timerInterval = null;
  let lastTickTs = null;
  let currentFilter = "all";
  let selectedHistoryIds = new Set();
  let selectedModels = new Set(["linear_model"]);
  let flaggedOnlyNav = false;
  let pendingHighlight = null; // 划选文字后待高光/取消高光的位置信息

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

  // Error Pool & Mastery Score
  // 遍历历史作答记录，以 uid 累计 correctCount / wrongCount。
  // masteryScore = 0.5 * correctCount - wrongCount；
  // 有过作答且 wrongCount > 0 且 masteryScore <= 0 的题目属于「未掌握错题」。
  function getMasteryStats() {
    const stats = {};
    const history = loadHistory();
    history.forEach((rec) => {
      const details =
        rec && rec.summary && Array.isArray(rec.summary.details) ? rec.summary.details : [];
      details.forEach((d) => {
        const uid = d && d.uid;
        if (!uid || !QUESTION_MAP[uid]) return;
        if (!stats[uid]) stats[uid] = { correctCount: 0, wrongCount: 0 };
        if (d.isCorrect) stats[uid].correctCount += 1;
        else stats[uid].wrongCount += 1;
      });
    });
    const result = {};
    Object.keys(stats).forEach((uid) => {
      const s = stats[uid];
      const masteryScore = 0.5 * s.correctCount - s.wrongCount;
      result[uid] = {
        uid,
        correctCount: s.correctCount,
        wrongCount: s.wrongCount,
        masteryScore
      };
    });
    return result;
  }

  function getWrongPoolQuestions() {
    const mastery = getMasteryStats();
    return ALL_QUESTIONS.filter((q) => {
      const m = mastery[q.uid];
      return Boolean(m) && m.wrongCount > 0 && m.masteryScore <= 0;
    });
  }

  function getWrongPoolCount(poolLen) {
    const input = $("wrong-pool-count-input");
    if (!input) return poolLen;
    const raw = input.value.trim();
    if (!raw) return poolLen;
    const val = parseInt(raw, 10);
    if (isNaN(val) || val < 1) return 1;
    return Math.min(val, poolLen);
  }

  // Theme (light / dark)
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const btn = $("btn-theme-toggle");
    if (btn) {
      btn.textContent = isDark ? "☀️" : "🌙";
      btn.title = isDark ? "切换到白天风格" : "切换到黑夜风格";
      btn.setAttribute("aria-label", isDark ? "切换到白天风格" : "切换到黑夜风格");
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY);
    } catch {
      saved = null;
    }
    applyTheme(saved === "dark" ? "dark" : "light");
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

  function getBankCount(poolLen) {
    const input = $("bank-count-input");
    if (!input) return poolLen;
    const raw = input.value.trim();
    if (!raw) return poolLen;
    const val = parseInt(raw, 10);
    if (isNaN(val) || val < 1) return 1;
    return Math.min(val, poolLen);
  }

  function sortByOriginalOrder(list) {
    return list.slice().sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
  }

  function isRandomOrderEnabled() {
    const el = $("order-random-toggle");
    return el ? el.checked : true;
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

  function clampDifficulty(value, fallback) {
    if (isNaN(value)) return fallback;
    return Math.min(MAX_DIFFICULTY, Math.max(MIN_DIFFICULTY, value));
  }

  function getExamDifficultySettings() {
    const minEl = $("exam-min-diff");
    const maxEl = $("exam-max-diff");
    const targetEl = $("exam-target-avg");
    const minVal = minEl ? parseFloat(minEl.value) : NaN;
    const maxVal = maxEl ? parseFloat(maxEl.value) : NaN;
    const min = clampDifficulty(minVal, MIN_DIFFICULTY);
    const max = clampDifficulty(maxVal, MAX_DIFFICULTY);
    const rawTarget = targetEl ? targetEl.value.trim() : "";
    const targetVal = rawTarget === "" ? NaN : parseFloat(rawTarget);
    const target = rawTarget === "" || isNaN(targetVal) ? null : clampDifficulty(targetVal, null);
    return {
      min,
      max,
      target,
      invalidRange: min > max + 1e-9,
      invalidTarget: target !== null && (target < min - 1e-9 || target > max + 1e-9)
    };
  }

  function getExamQuotaRanges(total, minDiff, maxDiff) {
    const lo = typeof minDiff === "number" ? minDiff : MIN_DIFFICULTY;
    const hi = typeof maxDiff === "number" ? maxDiff : MAX_DIFFICULTY;
    return EXAM_TOPICS.map((t) => {
      const poolLen = ALL_QUESTIONS.filter(
        (q) => q.examTopic === t.key && q.difficulty >= lo - 1e-9 && q.difficulty <= hi + 1e-9
      ).length;
      const rawMin = Math.ceil(total * t.minWeight);
      const rawMax = Math.floor(total * t.maxWeight);
      const max = Math.min(rawMax, poolLen);
      const min = Math.min(rawMin, max);
      return { ...t, min, max, poolLen, rawMin, rawMax };
    });
  }

  function computeExamQuotas(total, minDiff, maxDiff) {
    const ranges = getExamQuotaRanges(total, minDiff, maxDiff);
    const counts = ranges.map((r) => r.min);
    let remaining = total - counts.reduce((a, b) => a + b, 0);
    while (remaining > 0) {
      const candidates = [];
      ranges.forEach((r, i) => {
        if (counts[i] < r.max) candidates.push(i);
      });
      if (candidates.length === 0) break;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      counts[pick] += 1;
      remaining -= 1;
    }
    return { ranges, counts };
  }

  function getExamConstraintState(settingsOverride) {
    const settings = settingsOverride || getExamDifficultySettings();
    const ranges = getExamQuotaRanges(EXAM_TOTAL_QUESTIONS, settings.min, settings.max);
    const deficit = ranges.filter((r) => r.poolLen < r.rawMin);
    const sumMax = ranges.reduce((a, r) => a + r.max, 0);
    let reason = "";
    if (settings.invalidRange) {
      reason = "难度范围无效：最低难度不能高于最高难度";
    } else if (settings.invalidTarget) {
      reason = "目标平均难度需位于所选难度范围内";
    } else if (deficit.length > 0) {
      reason = `难度范围过窄，以下主题题量不足：${deficit
        .map((r) => `${r.shortLabel}（需至少 ${r.rawMin} 题，可用 ${r.poolLen} 题）`)
        .join("、")}`;
    } else if (sumMax < EXAM_TOTAL_QUESTIONS) {
      reason = "所选难度范围内可用题目不足以组满 35 题，请放宽难度范围";
    }
    return { settings, ranges, feasible: reason === "", reason };
  }

  function optimizeExamTargetAverage(selectedByTopic, pools, targetSum) {
    let diff = selectedByTopic.reduce((sum, arr) => sum + arr.reduce((s, q) => s + q.difficulty, 0), 0) - targetSum;
    for (let iter = 0; iter < 600 && Math.abs(diff) > 0.001; iter++) {
      let bestGain = 1e-9;
      let bestSwap = null;
      selectedByTopic.forEach((selArr, t) => {
        const selectedUids = new Set(selArr.map((q) => q.uid));
        const unsel = pools[t].filter((q) => !selectedUids.has(q.uid));
        for (let si = 0; si < selArr.length; si++) {
          for (let ui = 0; ui < unsel.length; ui++) {
            const delta = unsel[ui].difficulty - selArr[si].difficulty;
            if (Math.abs(delta) < 1e-9) continue;
            const newDiff = diff + delta;
            const gain = Math.abs(diff) - Math.abs(newDiff);
            if (gain > bestGain) {
              bestGain = gain;
              bestSwap = { t, si, cand: unsel[ui], newDiff };
            }
          }
        }
      });
      if (!bestSwap) break;
      selectedByTopic[bestSwap.t][bestSwap.si] = bestSwap.cand;
      diff = bestSwap.newDiff;
    }
    return diff;
  }

  function drawExamQuestions(total, settings) {
    const minD = settings ? settings.min : MIN_DIFFICULTY;
    const maxD = settings ? settings.max : MAX_DIFFICULTY;
    const target = settings && typeof settings.target === "number" ? settings.target : null;
    const { ranges, counts } = computeExamQuotas(total, minD, maxD);
    const pools = ranges.map((r) =>
      ALL_QUESTIONS.filter(
        (q) => q.examTopic === r.key && q.difficulty >= minD - 1e-9 && q.difficulty <= maxD + 1e-9
      )
    );
    const targetSum = target === null ? null : target * total;
    const attempts = target === null ? 1 : 10;
    let bestSelected = null;
    let bestErr = Infinity;
    for (let attempt = 0; attempt < attempts; attempt++) {
      const selected = pools.map((pool, i) => shuffleArray(pool).slice(0, counts[i]));
      const err = target === null ? 0 : Math.abs(optimizeExamTargetAverage(selected, pools, targetSum));
      if (err < bestErr) {
        bestErr = err;
        bestSelected = selected;
      }
      if (target === null || err <= 0.01) break;
    }
    const questions = (bestSelected || []).flat();
    const distribution = ranges.map((r, i) => ({ key: r.key, label: r.label, count: counts[i] }));
    return { questions, distribution, targetErrorSum: bestErr };
  }

  function renderExamQuotaPanel() {
    const grid = $("exam-quota-grid");
    if (!grid) return;
    const minInput = $("exam-min-diff");
    const maxInput = $("exam-max-diff");
    const targetInput = $("exam-target-avg");
    if (minInput) {
      minInput.min = String(MIN_DIFFICULTY);
      minInput.max = String(MAX_DIFFICULTY);
    }
    if (maxInput) {
      maxInput.min = String(MIN_DIFFICULTY);
      maxInput.max = String(MAX_DIFFICULTY);
    }
    if (targetInput) {
      targetInput.min = String(MIN_DIFFICULTY);
      targetInput.max = String(MAX_DIFFICULTY);
    }
    grid.innerHTML = "";
    const state = getExamConstraintState();
    state.ranges.forEach((r) => {
      const insufficient = r.poolLen < r.rawMin;
      const card = document.createElement("div");
      card.className = `exam-quota-card${insufficient ? " insufficient" : ""}`;
      card.innerHTML = `
        <strong>${r.label}</strong>
        <span class="quota-range">${r.rawMin === r.rawMax ? r.rawMin : `${r.rawMin}–${r.rawMax}`} 题 · 权重 ${r.weightText}</span>
        <span>${r.shortLabel} · ${r.poolLen} 题可用${insufficient ? "（不足）" : ""}</span>
      `;
      grid.appendChild(card);
    });
    const hint = $("exam-diff-hint");
    if (hint) {
      const s = state.settings;
      const rangeText = s.invalidRange
        ? `难度范围 ${s.min.toFixed(1)}–${s.max.toFixed(1)}`
        : `难度范围 ${s.min.toFixed(1)}–${s.max.toFixed(1)}`;
      const targetText = s.target === null ? "不限定目标平均难度" : `目标平均难度 ${s.target.toFixed(1)}（尽量贴近）`;
      const available = ALL_QUESTIONS.filter(
        (q) => q.examTopic && q.difficulty >= s.min - 1e-9 && q.difficulty <= s.max + 1e-9
      ).length;
      hint.textContent = state.feasible
        ? `${rangeText} · ${targetText} · 范围内共 ${available} 题可用`
        : state.reason;
      hint.classList.toggle("is-warning", !state.feasible);
    }
  }

  function updateExamSelectionUI() {
    const src = getSelectedSource();
    const isRandom = src === "random";
    const isModel = src === "model";
    const isExam = src === "exam";
    const isWrongPool = src === "wrong_pool";
    const selectedBank = EXAM_BANKS.find((b) => b.key === src) || null;
    const isFixedBank = Boolean(selectedBank);
    $("random-count-panel").classList.toggle("hidden", !isRandom);
    $("model-selector-panel").classList.toggle("hidden", !isModel);
    $("exam-panel").classList.toggle("hidden", !isExam);
    $("bank-count-panel").classList.toggle("hidden", !isFixedBank);
    const wrongPoolPanel = $("wrong-pool-panel");
    if (wrongPoolPanel) wrongPoolPanel.classList.toggle("hidden", !isWrongPool);

    // 错题池题目数量实时显示在选项卡片上
    const wrongPool = getWrongPoolQuestions();
    const wrongPoolMeta = $("meta-wrong_pool");
    if (wrongPoolMeta) {
      wrongPoolMeta.textContent =
        wrongPool.length > 0 ? `目前 ${wrongPool.length} 题待掌握` : "暂无待复习错题";
    }
    const wrongPoolCard = wrongPoolMeta ? wrongPoolMeta.closest(".wrong-pool-card") : null;
    if (wrongPoolCard) wrongPoolCard.classList.toggle("is-empty", wrongPool.length === 0);

    let pool = ALL_QUESTIONS;
    let count = 0;
    let label = "";
    let examConstraint = null;

    if (isRandom) {
      count = getRandomCount();
      label = `随机抽题 (${count} 题)`;
    } else if (isModel) {
      pool = ALL_QUESTIONS.filter((q) => selectedModels.has(q.modelKey));
      count = getModelLimitCount(pool.length);
      const names = MODEL_CATEGORIES.filter((m) => selectedModels.has(m.key)).map((m) => m.label);
      label = names.length ? `模型专题: ${names.join("+")} (${count} 题)` : "请至少选择一个模型";
    } else if (isWrongPool) {
      pool = wrongPool;
      const wrongInput = $("wrong-pool-count-input");
      if (wrongInput) wrongInput.max = String(Math.max(1, pool.length));
      const hint = $("wrong-pool-panel-hint");
      if (hint) {
        hint.textContent =
          pool.length > 0
            ? `错题池目前共 ${pool.length} 题待掌握；留空表示抽取全部。掌握度分数 = 0.5 × 答对次数 − 答错次数，连续答对使分数 > 0 后自动移出错题池`
            : "错题池目前为空：完成测验后，答错且掌握度分数 ≤ 0 的题目会自动进入错题池";
      }
      count = getWrongPoolCount(pool.length);
      label = `错题本练习 (${count} 题)`;
    } else if (isExam) {
      examConstraint = getExamConstraintState();
      count = EXAM_TOTAL_QUESTIONS;
      label = `EXAM 组卷 (${count} 题)`;
      pool = ALL_QUESTIONS.filter(
        (q) =>
          q.examTopic &&
          q.difficulty >= examConstraint.settings.min - 1e-9 &&
          q.difficulty <= examConstraint.settings.max + 1e-9
      );
      if (!examConstraint.feasible) {
        $("overview-qcount").textContent = `${count} 题`;
        $("overview-avg-diff").textContent = "—";
        $("overview-diff-range").textContent = "—";
        $("btn-start-exam").textContent = "请调整 EXAM 难度设置";
        $("btn-start-exam").disabled = true;
        return;
      }
    } else {
      const bank = selectedBank || EXAM_BANKS[0];
      pool = bank.questions;
      const bankInput = $("bank-count-input");
      if (bankInput) bankInput.max = String(pool.length);
      const hint = $("bank-panel-hint");
      if (hint) {
        hint.textContent = `从 ${bank.label} 共 ${pool.length} 道题中不重复随机抽取（留空表示抽取全部）`;
      }
      count = getBankCount(pool.length);
      label = `${bank.label} (${count} 题)`;
    }

    if (pool.length === 0) {
      $("overview-qcount").textContent = "0 题";
      $("overview-avg-diff").textContent = "—";
      $("overview-diff-range").textContent = "—";
      $("btn-start-exam").textContent = isModel
        ? "请至少选择一个模型"
        : isWrongPool
          ? "尚无待复习错题"
          : "当前题库暂无题目";
      $("btn-start-exam").disabled = true;
      return;
    }

    $("btn-start-exam").disabled = false;
    const diffs = pool.map((q) => q.difficulty);
    const avgDiff = diffs.reduce((a, b) => a + b, 0) / (diffs.length || 1);
    const minDiff = Math.min(...diffs);
    const maxDiff = Math.max(...diffs);

    $("overview-qcount").textContent = `${count} 题`;
    if (isExam && examConstraint && examConstraint.settings.target !== null) {
      $("overview-avg-diff").textContent = `目标 ${examConstraint.settings.target.toFixed(1)}`;
    } else {
      $("overview-avg-diff").textContent = avgDiff.toFixed(2);
    }
    if (isExam && examConstraint) {
      $("overview-diff-range").textContent = `${examConstraint.settings.min.toFixed(1)} ~ ${examConstraint.settings.max.toFixed(1)}`;
    } else {
      $("overview-diff-range").textContent = `${minDiff.toFixed(1)} ~ ${maxDiff.toFixed(1)}`;
    }
    $("btn-start-exam").textContent = `开始 ${label}`;
  }

  // View Switching
  function showView(viewId) {
    hideHighlightPopover();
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

    // 超过实际考试时长后，在顶栏总耗时旁持续显示“已超时”标记
    const isOvertime = attempt.totalTimeSec >= EXAM_TIME_LIMIT_SEC;
    const totalTimePill = $("tele-totaltime").closest(".tele-pill");
    if (totalTimePill) totalTimePill.classList.toggle("is-overtime", isOvertime);
    const overtimeBadge = $("tele-overtime-badge");
    if (overtimeBadge) {
      overtimeBadge.classList.toggle("hidden", !isOvertime);
      if (isOvertime) {
        const limitLabel = getExamLimitLabel();
        overtimeBadge.textContent = `已超过 ${limitLabel}`;
        overtimeBadge.title = `已超过实际考试时间（${limitLabel}）`;
      }
    }

    checkExamTimeUp();
  }

  // Exam Time-Up Alert（达到 SOA SRM 实际考试时长 3.5 小时时提示一次，不阻断计时与作答）
  function getExamLimitLabel() {
    if (Math.abs(EXAM_TIME_LIMIT_SEC - 12600) < 1e-6) return "3.5 小时";
    return `${Math.round(EXAM_TIME_LIMIT_SEC)} 秒`;
  }

  function checkExamTimeUp() {
    if (!attempt || attempt.hasShownTimeUpAlert) return;
    if (attempt.totalTimeSec < EXAM_TIME_LIMIT_SEC) return;
    attempt.hasShownTimeUpAlert = true;
    saveDraft();
    showTimeUpAlert();
  }

  function showTimeUpAlert() {
    const msgEl = $("time-up-message");
    if (msgEl) {
      msgEl.textContent = `实际考试时间（${getExamLimitLabel()}）已结束，你可以选择立即交卷查看分析，或继续完成剩余题目。`;
    }
    const modal = $("time-up-modal");
    if (modal) modal.classList.remove("hidden");
  }

  function hideTimeUpAlert() {
    const modal = $("time-up-modal");
    if (modal) modal.classList.add("hidden");
  }

  // Home View Rendering
  function renderHome() {
    showView("view-home");
    $("topbar-title").textContent = "Practice Exams";
    $("topbar-pool-chip").textContent = `题库: ${EXAM_BANKS.length} 个 · 共 ${ALL_QUESTIONS.length} 题`;

    const totalCount = ALL_QUESTIONS.length;
    const randomDesc = $("random-card-desc");
    if (randomDesc) randomDesc.textContent = `全题库 ${totalCount} 题随机抽取`;
    const modelDesc = $("model-card-desc");
    if (modelDesc) modelDesc.textContent = `6 大模型分类筛选练习（含全部题库）`;
    const randomHint = $("random-panel-hint");
    if (randomHint) randomHint.textContent = `从全部题库共 ${totalCount} 道题中不重复随机抽取`;
    const randomInput = $("random-count-input");
    if (randomInput) randomInput.max = String(totalCount);
    const modelInput = $("model-count-input");
    if (modelInput) modelInput.max = String(totalCount);

    EXAM_BANKS.forEach((b) => {
      const el = $(`meta-${b.key}`);
      if (el) {
        if (b.questions.length === 0) {
          el.textContent = "0 题 · 待添加";
        } else {
          const avg = b.questions.reduce((s, q) => s + q.difficulty, 0) / b.questions.length;
          el.textContent = `${b.questions.length} 题 · 均难 ${avg.toFixed(1)}`;
        }
      }
    });

    renderModelSelectorGrid();
    renderExamQuotaPanel();
    updateExamSelectionUI();

    const draft = loadDraft();
    const hasValidDraft = Boolean(
      draft && Array.isArray(draft.questionUids) && draft.questionUids.length > 0
    );
    const resumeBtn = $("btn-resume-exam");
    resumeBtn.classList.toggle("hidden", !hasValidDraft);
    if (hasValidDraft) {
      const answeredCount = Object.keys(draft.answers || {}).length;
      resumeBtn.textContent = `继续上次未完成的尝试 · ${draft.examLabel || "未命名测验"} (${answeredCount}/${draft.questionUids.length} 已答)`;
    } else {
      resumeBtn.textContent = "继续上次未完成的尝试";
    }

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
  function startNewAttempt(overrideSource, overrideCount, overrideModels, overrideExamSettings) {
    const modeInput = document.querySelector('input[name="quiz-mode"]:checked');
    const mode = modeInput ? modeInput.value : "exam";
    const sourceKey = overrideSource || getSelectedSource();

    let drawn = [];
    let examLabel = "";
    let count = 0;
    let modelKeysUsed = null;
    let examDistribution = null;
    let examSettingsUsed = null;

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
    } else if (sourceKey === "wrong_pool") {
      const wrongPool = getWrongPoolQuestions();
      if (wrongPool.length === 0) return;
      count = overrideCount ? Math.min(overrideCount, wrongPool.length) : getWrongPoolCount(wrongPool.length);
      drawn = shuffleArray(wrongPool).slice(0, count);
      examLabel = `错题本练习 (${count}题)`;
    } else if (sourceKey === "exam") {
      const constraint = getExamConstraintState(overrideExamSettings);
      if (!constraint.feasible) return;
      count = overrideCount ? Math.min(overrideCount, ALL_QUESTIONS.length) : EXAM_TOTAL_QUESTIONS;
      const draw = drawExamQuestions(count, constraint.settings);
      if (draw.questions.length === 0) return;
      drawn = draw.questions;
      count = drawn.length;
      examDistribution = draw.distribution;
      examSettingsUsed = {
        min: constraint.settings.min,
        max: constraint.settings.max,
        target: constraint.settings.target
      };
      examLabel = `EXAM 组卷 (${count}题 · SOA 官方权重)`;
    } else {
      const bank = EXAM_BANKS.find((b) => b.key === sourceKey) || EXAM_BANKS[0];
      const pool = ALL_QUESTIONS.filter((q) => q.sourceKey === bank.key);
      count = overrideCount ? Math.min(overrideCount, pool.length) : getBankCount(pool.length);
      drawn = count >= pool.length ? pool.slice() : shuffleArray(pool).slice(0, count);
      examLabel = `${bank.label} (${count}题)`;
    }

    // 题目出现顺序：开启 = 完全随机打乱；关闭 = 按题库原始顺序排列
    drawn = isRandomOrderEnabled() ? shuffleArray(drawn) : sortByOriginalOrder(drawn);

    activeQuestions = drawn;
    attempt = {
      id: "att_" + Date.now(),
      examKey: sourceKey,
      examLabel,
      requestedCount: count,
      selectedModels: modelKeysUsed,
      examDistribution,
      examSettings: examSettingsUsed,
      questionUids: drawn.map((q) => q.uid),
      mode,
      startedAt: new Date().toISOString(),
      finishedAt: null,
      currentIndex: 0,
      answers: {},
      flagged: {},
      eliminated: {},
      highlights: {},
      questionTimes: {},
      totalTimeSec: 0,
      hasShownTimeUpAlert: false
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
    // 兼容旧版本草稿：补齐可能缺失的字段
    attempt.answers = attempt.answers || {};
    attempt.questionTimes = attempt.questionTimes || {};
    attempt.flagged = attempt.flagged || {};
    attempt.eliminated = attempt.eliminated || {};
    attempt.highlights = attempt.highlights || {};
    attempt.totalTimeSec = Number.isFinite(attempt.totalTimeSec) ? attempt.totalTimeSec : 0;
    attempt.hasShownTimeUpAlert = Boolean(attempt.hasShownTimeUpAlert);
    attempt.currentIndex = Math.min(
      Math.max(0, Number.isInteger(attempt.currentIndex) ? attempt.currentIndex : 0),
      restored.length - 1
    );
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
    let flaggedCount = 0;

    activeQuestions.forEach((q, idx) => {
      const userAns = attempt.answers[q.uid];
      if (userAns) answeredCount++;
      const isFlagged = Boolean(attempt.flagged && attempt.flagged[q.uid]);
      if (isFlagged) flaggedCount++;

      if (flaggedOnlyNav && !isFlagged) return;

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
      if (isFlagged) {
        btn.classList.add("flagged");
        btn.title = `第 ${idx + 1} 题（已标记待检查）`;
      }

      btn.addEventListener("click", () => goToQuestion(idx));
      grid.appendChild(btn);
    });

    if (grid.children.length === 0) {
      const empty = document.createElement("div");
      empty.className = "nav-empty";
      empty.textContent = "暂无已标记题目";
      grid.appendChild(empty);
    }

    const nextFlaggedBtn = $("btn-next-flagged");
    if (nextFlaggedBtn) {
      nextFlaggedBtn.disabled = flaggedCount === 0;
      nextFlaggedBtn.textContent = flaggedCount > 0 ? `⚑ 下一标记题 (${flaggedCount})` : "⚑ 下一标记题";
    }

    $("sidebar-answered").textContent = `${answeredCount}/${activeQuestions.length} 已答`;
  }

  function goToNextFlagged() {
    if (!attempt) return;
    const total = activeQuestions.length;
    for (let step = 1; step <= total; step++) {
      const idx = (attempt.currentIndex + step) % total;
      const q = activeQuestions[idx];
      if (attempt.flagged && attempt.flagged[q.uid]) {
        goToQuestion(idx);
        return;
      }
    }
  }

  function renderQuestion() {
    hideHighlightPopover();
    const q = activeQuestions[attempt.currentIndex];
    const seqNum = attempt.currentIndex + 1;
    $("q-title").textContent = `Question ${seqNum}`;
    $("q-source").textContent = `${q.sourceLabel} · #${q.origId}`;
    $("q-model").textContent = q.modelLabel;
    $("q-topic").textContent = `Topic ${q.topic}`;
    const diffPill = $("q-diff");
    diffPill.textContent = `难度 ${q.difficulty.toFixed(1)}`;
    diffPill.className = `diff-pill ${getDiffClass(q.difficulty)}`;

    const isFlagged = Boolean(attempt.flagged && attempt.flagged[q.uid]);
    $("flag-icon").textContent = isFlagged ? "⚑" : "⚐";
    const flagLabel = $("flag-label");
    if (flagLabel) flagLabel.textContent = isFlagged ? "已标记 · 点击取消" : "标记待检查";
    const flagBtn = $("btn-flag");
    flagBtn.classList.toggle("text-red", isFlagged);
    flagBtn.classList.toggle("flag-toggle-active", isFlagged);
    flagBtn.setAttribute("aria-pressed", isFlagged ? "true" : "false");
    flagBtn.title = isFlagged ? "取消本题的待检查标记" : "标记本题以便复查";

    const bodyEl = $("q-body");
    bodyEl.dataset.scope = "body";
    bodyEl.innerHTML = q.stem;
    renderMath(bodyEl);
    restoreHighlights(bodyEl, q.uid, "body");

    const optionsEl = $("q-options");
    optionsEl.innerHTML = "";
    const selected = attempt.answers[q.uid];
    const eliminatedForQ = attempt.eliminated && attempt.eliminated[q.uid] ? attempt.eliminated[q.uid] : {};

    Object.entries(q.options).forEach(([letter, text]) => {
      const isEliminated = Boolean(eliminatedForQ[letter]);
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (selected === letter) btn.classList.add("selected");
      if (isEliminated) btn.classList.add("eliminated");

      if (attempt.mode === "practice" && selected) {
        if (letter === q.answer) btn.classList.add("correct");
        else if (letter === selected && selected !== q.answer) btn.classList.add("wrong");
      }

      btn.title = isEliminated
        ? "已排除 · 右键可恢复此选项"
        : selected === letter
          ? "已选中 · 再次点击可取消选择"
          : "右键可排除此选项";
      btn.innerHTML = `
        <span class="option-letter">${letter}</span>
        <span class="option-content" data-scope="opt:${letter}">${text}</span>
      `;
      btn.addEventListener("click", () => selectOption(letter));
      btn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        toggleEliminate(q.uid, letter);
      });
      optionsEl.appendChild(btn);
    });
    renderMath(optionsEl);
    optionsEl.querySelectorAll("[data-scope]").forEach((el) => {
      restoreHighlights(el, q.uid, el.dataset.scope);
    });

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
    // 再次点击/按下已选中的选项时，取消选择，回到未作答状态
    if (attempt.answers[q.uid] === letter) {
      delete attempt.answers[q.uid];
    } else {
      attempt.answers[q.uid] = letter;
      // 选中某选项时自动清除其排除线，避免「已排除却已选中」的矛盾状态
      if (attempt.eliminated && attempt.eliminated[q.uid]) {
        delete attempt.eliminated[q.uid][letter];
        if (Object.keys(attempt.eliminated[q.uid]).length === 0) delete attempt.eliminated[q.uid];
      }
    }
    saveDraft();
    renderQuestion();
  }

  // 右键选项：切换「排除线」标记（按题目 uid + 选项字母保存，随草稿持久化）
  function toggleEliminate(uid, letter) {
    if (!attempt) return;
    if (!attempt.eliminated) attempt.eliminated = {};
    const eliminatedForQ = attempt.eliminated[uid] || (attempt.eliminated[uid] = {});
    if (eliminatedForQ[letter]) delete eliminatedForQ[letter];
    else eliminatedForQ[letter] = true;
    if (Object.keys(eliminatedForQ).length === 0) delete attempt.eliminated[uid];
    saveDraft();
    renderQuestion();
  }

  // ===== 划选文字高光：拖拽选中 -> 浮动图标 -> 点击高光 / 再次操作取消高光 =====
  function isHighlightExcludedNode(node) {
    const parent = node.parentElement;
    return !parent || Boolean(parent.closest("script, style, .katex-mathml"));
  }

  function getHighlightTextNodes(container) {
    const nodes = [];
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
        return isHighlightExcludedNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function getVisibleTextLength(container) {
    return getHighlightTextNodes(container).reduce((sum, node) => sum + node.nodeValue.length, 0);
  }

  // 计算边界点在容器可见文本中的字符偏移（忽略 KaTeX 隐藏的 MathML 文本）
  function computeVisibleOffset(scopeEl, boundaryContainer, boundaryOffset) {
    const pre = document.createRange();
    pre.selectNodeContents(scopeEl);
    pre.setEnd(boundaryContainer, boundaryOffset);
    const holder = document.createElement("div");
    holder.appendChild(pre.cloneContents());
    return getVisibleTextLength(holder);
  }

  function unwrapHighlights(container) {
    container.querySelectorAll("mark.user-highlight").forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
    });
    container.normalize();
  }

  function wrapVisibleTextRange(container, start, end) {
    const nodes = getHighlightTextNodes(container);
    let pos = 0;
    for (const node of nodes) {
      const len = node.nodeValue.length;
      const nodeStart = pos;
      const nodeEnd = pos + len;
      pos = nodeEnd;
      if (nodeEnd <= start || nodeStart >= end) continue;
      const from = Math.max(0, start - nodeStart);
      const to = Math.min(len, end - nodeStart);
      let target = node;
      if (from > 0) target = target.splitText(from);
      if (to - from < target.nodeValue.length) target.splitText(to - from);
      const mark = document.createElement("mark");
      mark.className = "user-highlight";
      target.parentNode.insertBefore(mark, target);
      mark.appendChild(target);
    }
  }

  function restoreHighlights(container, uid, scopeKey) {
    unwrapHighlights(container);
    const perQ = attempt.highlights && attempt.highlights[uid];
    const ranges = perQ && perQ[scopeKey];
    if (!Array.isArray(ranges) || ranges.length === 0) return;
    const total = getVisibleTextLength(container);
    let cursor = 0;
    [...ranges]
      .sort((a, b) => a.start - b.start)
      .forEach((r) => {
        const start = Math.max(cursor, r.start);
        const end = Math.min(total, r.end);
        if (end <= start) return;
        cursor = end;
        wrapVisibleTextRange(container, start, end);
      });
  }

  function findHighlightScope(node) {
    const el = node && node.nodeType === Node.ELEMENT_NODE ? node : node && node.parentElement;
    if (!el) return null;
    const scope = el.closest("[data-scope]");
    if (!scope || !$("view-quiz").contains(scope)) return null;
    return scope;
  }

  function hasHighlightOverlap(uid, scopeKey, start, end) {
    const perQ = attempt.highlights && attempt.highlights[uid];
    const ranges = perQ && perQ[scopeKey];
    return Array.isArray(ranges) && ranges.some((r) => r.start < end && r.end > start);
  }

  function hideHighlightPopover() {
    pendingHighlight = null;
    const btn = $("btn-highlight-selection");
    if (btn) btn.classList.add("hidden");
  }

  function showHighlightPopover(rect, uid, scopeKey, start, end, text) {
    pendingHighlight = { uid, scopeKey, start, end, text };
    const btn = $("btn-highlight-selection");
    const size = 36;
    let left = rect.left + rect.width / 2 - size / 2;
    let top = rect.top - size - 8;
    if (top < 8) top = rect.bottom + 8;
    left = Math.max(8, Math.min(window.innerWidth - size - 8, left));
    top = Math.max(8, Math.min(window.innerHeight - size - 8, top));
    btn.style.left = `${left}px`;
    btn.style.top = `${top}px`;
    const active = hasHighlightOverlap(uid, scopeKey, start, end);
    btn.classList.toggle("is-active", active);
    btn.title = active ? "取消高光" : "高光选中文字";
    btn.setAttribute("aria-label", btn.title);
    btn.classList.remove("hidden");
  }

  function handleSelectionMouseUp() {
    if (!attempt || $("view-quiz").classList.contains("hidden")) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      hideHighlightPopover();
      return;
    }
    const range = sel.getRangeAt(0);
    const startScope = findHighlightScope(range.startContainer);
    const endScope = findHighlightScope(range.endContainer);
    if (!startScope || startScope !== endScope) {
      hideHighlightPopover();
      return;
    }
    const text = sel.toString().trim();
    if (!text) {
      hideHighlightPopover();
      return;
    }
    const start = computeVisibleOffset(startScope, range.startContainer, range.startOffset);
    const end = computeVisibleOffset(startScope, range.endContainer, range.endOffset);
    if (end <= start) {
      hideHighlightPopover();
      return;
    }
    const q = activeQuestions[attempt.currentIndex];
    if (!q) return;
    showHighlightPopover(range.getBoundingClientRect(), q.uid, startScope.dataset.scope, start, end, text);
  }

  function subtractHighlightRanges(ranges, start, end) {
    const out = [];
    ranges.forEach((r) => {
      if (r.end <= start || r.start >= end) {
        out.push(r);
        return;
      }
      if (r.start < start) out.push({ ...r, end: start, text: r.text.slice(0, start - r.start) });
      if (r.end > end) out.push({ ...r, start: end, text: r.text.slice(end - r.start) });
    });
    return out;
  }

  function toggleSelectionHighlight() {
    if (!pendingHighlight || !attempt) return;
    const { uid, scopeKey, start, end, text } = pendingHighlight;
    if (!attempt.highlights) attempt.highlights = {};
    const perQ = attempt.highlights[uid] || (attempt.highlights[uid] = {});
    const list = perQ[scopeKey] || [];
    if (hasHighlightOverlap(uid, scopeKey, start, end)) {
      const next = subtractHighlightRanges(list, start, end);
      if (next.length) perQ[scopeKey] = next;
      else delete perQ[scopeKey];
      if (Object.keys(perQ).length === 0) delete attempt.highlights[uid];
    } else {
      list.push({ start, end, text });
      perQ[scopeKey] = list;
    }
    hideHighlightPopover();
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

  $("bank-count-input").addEventListener("input", () => {
    const val = $("bank-count-input").value;
    document.querySelectorAll(".bank-preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.count === val);
    });
    updateExamSelectionUI();
  });

  document.querySelectorAll(".bank-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("bank-count-input").value = btn.dataset.count;
      document.querySelectorAll(".bank-preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updateExamSelectionUI();
    });
  });

  $("order-random-toggle").addEventListener("change", updateExamSelectionUI);

  const wrongPoolCountInput = $("wrong-pool-count-input");
  if (wrongPoolCountInput) {
    wrongPoolCountInput.addEventListener("input", () => {
      const val = wrongPoolCountInput.value;
      document.querySelectorAll(".wrong-pool-preset-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.count === val);
      });
      updateExamSelectionUI();
    });
  }

  document.querySelectorAll(".wrong-pool-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (wrongPoolCountInput) wrongPoolCountInput.value = btn.dataset.count;
      document.querySelectorAll(".wrong-pool-preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updateExamSelectionUI();
    });
  });

  ["exam-min-diff", "exam-max-diff", "exam-target-avg"].forEach((id) => {
    const el = $(id);
    if (el) {
      el.addEventListener("input", () => {
        renderExamQuotaPanel();
        updateExamSelectionUI();
      });
    }
  });

  $("btn-exam-reset-diff").addEventListener("click", () => {
    $("exam-min-diff").value = MIN_DIFFICULTY.toFixed(1);
    $("exam-max-diff").value = MAX_DIFFICULTY.toFixed(1);
    $("exam-target-avg").value = "";
    renderExamQuotaPanel();
    updateExamSelectionUI();
  });

  $("btn-theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch {
      // ignore storage failures
    }
  });

  $("btn-start-exam").addEventListener("click", () => {
    const draft = loadDraft();
    const hasValidDraft = Boolean(
      draft && Array.isArray(draft.questionUids) && draft.questionUids.length > 0
    );
    if (hasValidDraft) {
      const answeredCount = Object.keys(draft.answers || {}).length;
      const ok = confirm(
        `你有一份未完成的测验「${draft.examLabel || "未命名测验"}」（已答 ${answeredCount}/${draft.questionUids.length} 题）。\n\n` +
          "点击「确定」将放弃该草稿并开始新测验；点击「取消」返回，可改点「继续上次未完成的尝试」。"
      );
      if (!ok) return;
    }
    startNewAttempt();
  });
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
      startNewAttempt(currentReport.examKey, currentReport.requestedCount, currentReport.selectedModels, currentReport.examSettings);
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
  const nextFlaggedBtn = $("btn-next-flagged");
  if (nextFlaggedBtn) nextFlaggedBtn.addEventListener("click", goToNextFlagged);
  const flaggedOnlyToggle = $("flagged-only-toggle");
  if (flaggedOnlyToggle) {
    flaggedOnlyToggle.checked = flaggedOnlyNav;
    flaggedOnlyToggle.addEventListener("change", () => {
      flaggedOnlyNav = flaggedOnlyToggle.checked;
      if (attempt) renderNavGrid();
    });
  }
  $("btn-finish-exam").addEventListener("click", finishAttempt);

  // Exam time-up modal actions
  const timeUpContinueBtn = $("btn-timeup-continue");
  if (timeUpContinueBtn) timeUpContinueBtn.addEventListener("click", hideTimeUpAlert);
  const timeUpFinishBtn = $("btn-timeup-finish");
  if (timeUpFinishBtn) {
    timeUpFinishBtn.addEventListener("click", () => {
      hideTimeUpAlert();
      finishAttempt();
    });
  }
  const timeUpModal = $("time-up-modal");
  if (timeUpModal) {
    const backdrop = timeUpModal.querySelector(".modal-backdrop");
    if (backdrop) backdrop.addEventListener("click", hideTimeUpAlert);
  }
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

  // 划选文字高光交互
  const highlightBtn = $("btn-highlight-selection");
  highlightBtn.addEventListener("mousedown", (e) => e.preventDefault()); // 点击图标时保留划选状态
  highlightBtn.addEventListener("click", toggleSelectionHighlight);
  document.addEventListener("mouseup", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest && e.target.closest("#btn-highlight-selection")) return;
    handleSelectionMouseUp();
  });
  document.addEventListener("mousedown", (e) => {
    if (!e.target.closest || !e.target.closest("#btn-highlight-selection")) hideHighlightPopover();
  });
  window.addEventListener("scroll", hideHighlightPopover, true);
  window.addEventListener("resize", hideHighlightPopover);

  document.addEventListener("keydown", (e) => {
    if ($("view-quiz").classList.contains("hidden") || !attempt) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const timeUpModalEl = $("time-up-modal");
    if (timeUpModalEl && !timeUpModalEl.classList.contains("hidden")) return;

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

  initTheme();
  renderHome();
})();
