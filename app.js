(function () {
  "use strict";

  const STORAGE_KEY = "skhcn_kh_cntt3_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const LEVEL_LABELS = {
    "nhan-biet": "Nhận biết",
    "thong-hieu": "Thông hiểu",
    "van-dung": "Vận dụng"
  };
  const TRAP_LABELS = {
    "tieu-tiet": "Bẫy tiểu tiết pháp lý",
    "to-hop": "Tổ hợp nhận định (I)–(IV)",
    "tinh-huong": "Tình huống đa điều luật",
    "luat-cu-moi": "Bẫy Luật cũ vs mới",
    "phu-dinh": "Câu phủ định ngược"
  };
  const DIFF_LABELS = {
    "co-ban": "Cơ bản",
    "trong-tam": "Trọng tâm",
    "nang-cao": "Nâng cao",
    "tinh-huong": "Tình huống"
  };
  const RATE_LABELS = {
    "chua-thuoc": "Chưa thuộc",
    "nho-mang-mang": "Nhớ mang máng",
    "troi-chay": "Trả lời trôi chảy"
  };

  const MODULES = window.EXAM_MODULES || [];
  const DOCS = window.DOCS_META || [];
  const STUDY_PLANS = window.STUDY_PLANS || {};
  const MEMORY_GUIDE = window.MEMORY_GUIDE || {};

  // Normalize all exam sets (legacy 600 -> "nen-tang", new 800 -> "danh-do")
  const EXAM_SETS = (window.EXAM_SETS || [])
    .map((set) => {
      const tier = set.tier || "nen-tang";
      const round = set.round || (set.moduleIds && set.moduleIds.length === 1 && set.moduleIds[0] === "HP1" ? 1 : 2);
      return Object.assign({}, set, { tier, round });
    })
    .sort((a, b) => {
      if (a.tier !== b.tier) return a.tier === "danh-do" ? -1 : 1;
      return (a.number || 0) - (b.number || 0);
    });

  const INTERVIEW_CARDS = (window.INTERVIEW_CARDS || []).map((c) =>
    Object.assign({}, c, { round: c.round || (c.moduleId === "HP1" ? 1 : 2) })
  );

  const DOC_MAP = Object.fromEntries(DOCS.map((d) => [d.id, d]));
  const MOD_MAP = Object.fromEntries(MODULES.map((m) => [m.id, m]));
  const ALL_QUESTIONS = [];
  const QUESTION_MAP = {};

  EXAM_SETS.forEach((set) => {
    (set.questions || []).forEach((q) => {
      const enriched = Object.assign({}, q, {
        setId: set.id,
        setNumber: set.number,
        tier: q.tier || set.tier || "nen-tang",
        round: q.round || (q.moduleId === "HP1" ? 1 : 2),
        relatedDocIds: Array.isArray(q.relatedDocIds) ? q.relatedDocIds : []
      });
      ALL_QUESTIONS.push(enriched);
      QUESTION_MAP[q.id] = enriched;
    });
  });

  function createDefaultState() {
    return {
      questionStats: {},
      wrongIds: [],
      flaggedIds: [],
      interviewRatings: {},
      planSelection: "14-ngay",
      targetExamDate: "",
      completedTasks: {},
      history: [],
      activeSession: null,
      fontSize: "normal"
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
    } catch (e) {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast("Không thể lưu vào trình duyệt (hết dung lượng bộ nhớ).");
    }
    updateTopCounters();
  }

  // Runtime UI state
  let currentView = "dashboard";
  let dashTier = "danh-do";
  let dashRound = "ALL";
  let docsMatrixModFilter = "ALL";
  let navFilter = "all";
  let reviewFilter = "wrong";
  let lastResultReport = null;
  let examTimerHandle = null;

  // Interview runtime state
  let pvFiltered = INTERVIEW_CARDS.slice();
  let pvIndex = 0;
  let pvRevealed = false;
  let pvTimerSeconds = 90;
  let pvTimerRunning = false;
  let pvTimerHandle = null;

  // Memory runtime state
  let memoryTab = "compare";
  let memoryQuery = "";

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");
    return h > 0 ? `${String(h).padStart(2, "0")}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function formatDateTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return iso || "";
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function updateTopCounters() {
    $("topWrongCount").textContent = state.wrongIds.length;
    if ($("dashWrongCount")) $("dashWrongCount").textContent = state.wrongIds.length;
    if ($("dashFlagCount")) $("dashFlagCount").textContent = state.flaggedIds.length;
  }

  function applyFontSize(size) {
    const html = document.documentElement;
    html.classList.remove("font-large", "font-xlarge");
    if (size === "large") html.classList.add("font-large");
    else if (size === "xlarge") html.classList.add("font-xlarge");
    const btn = $("fontSizeBtn");
    if (btn) {
      btn.classList.toggle("active-size", size !== "normal");
      btn.textContent = size === "normal" ? "Aa" : size === "large" ? "Aa+" : "Aa++";
    }
  }

  function setExamDrawerOpen(open) {
    const pane = $("navigatorPane");
    const backdrop = $("navDrawerBackdrop");
    if (!pane || !backdrop) return;
    pane.classList.toggle("drawer-open", open);
    backdrop.classList.toggle("hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  function syncBodyExamClass() {
    const inExam = currentView === "exam" && !!state.activeSession && !lastResultReport;
    document.body.classList.toggle("in-active-exam", inExam);
    if (!inExam) setExamDrawerOpen(false);
  }

  function renderPdfLinksHtml(docIds) {
    const unique = [...new Set((docIds || []).filter(Boolean))];
    return unique
      .map((id) => {
        const doc = DOC_MAP[id];
        if (!doc) return "";
        if (doc.pdfPath) {
          return `<a class="pdf-link-btn" href="${escapeHtml(doc.pdfPath)}" target="_blank" rel="noopener">Mở PDF gốc: ${escapeHtml(doc.code)}</a>`;
        }
        if (doc.officialUrl) {
          return `<a class="pdf-link-btn pdf-link-ext" href="${escapeHtml(doc.officialUrl)}" target="_blank" rel="noopener">Xem bản gốc online: ${escapeHtml(doc.code)}</a>`;
        }
        return "";
      })
      .filter(Boolean)
      .join("");
  }

  function renderDistractorNotesHtml(q, optionOrder, correctIndex) {
    if (!q.distractorMap || typeof q.distractorMap !== "object") return "";
    const rows = [];
    for (let displayIdx = 0; displayIdx < optionOrder.length; displayIdx++) {
      if (displayIdx === correctIndex) continue;
      const origIdx = optionOrder[displayIdx];
      const note = q.distractorMap[origIdx] || q.distractorMap[String(origIdx)];
      if (note) {
        rows.push(`<li><strong>Phương án ${LETTERS[displayIdx]}:</strong> ${escapeHtml(note)}</li>`);
      }
    }
    return rows.join("");
  }

  // NAVIGATION
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-btn, .m-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });
    syncBodyExamClass();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewName === "dashboard") renderDashboard();
    else if (viewName === "exam") renderExamView();
    else if (viewName === "interview") renderInterviewView();
    else if (viewName === "plan") renderPlanView();
    else if (viewName === "memory") renderMemoryView();
    else if (viewName === "history") renderHistoryView();
  }

  // =========================================================
  // 1. DASHBOARD
  // =========================================================
  function getQuestionsByTier(tier) {
    if (tier === "ALL") return ALL_QUESTIONS;
    return ALL_QUESTIONS.filter((q) => q.tier === tier);
  }

  function computeOverallStats() {
    const hardQs = getQuestionsByTier("danh-do");
    const allQs = ALL_QUESTIONS;

    let hardDone = 0;
    let hardRight = 0;
    hardQs.forEach((q) => {
      const st = state.questionStats[q.id];
      if (st && st.attempts > 0) {
        hardDone++;
        if (st.lastCorrect) hardRight++;
      }
    });

    let allDone = 0;
    let allRight = 0;
    allQs.forEach((q) => {
      const st = state.questionStats[q.id];
      if (st && st.attempts > 0) {
        allDone++;
        if (st.lastCorrect) allRight++;
      }
    });

    const accuracy = allDone > 0 ? Math.round((allRight / allDone) * 100) : 0;
    const hardAcc = hardDone > 0 ? Math.round((hardRight / hardDone) * 100) : 0;

    const pvMastered = INTERVIEW_CARDS.filter((c) => state.interviewRatings[c.id] === "troi-chay").length;
    const plan = STUDY_PLANS[state.planSelection] || STUDY_PLANS["14-ngay"];
    let totalTasks = 0;
    let doneTasks = 0;
    if (plan) {
      plan.days.forEach((d) => {
        d.tasks.forEach((t) => {
          totalTasks++;
          if (state.completedTasks[t.id]) doneTasks++;
        });
      });
    }
    const planPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    return {
      totalQ: allQs.length,
      allDone,
      accuracy,
      hardTotal: hardQs.length,
      hardDone,
      hardAcc,
      pvTotal: INTERVIEW_CARDS.length,
      pvMastered,
      totalTasks,
      doneTasks,
      planPct
    };
  }

  function renderDashboard() {
    updateTopCounters();
    const stats = computeOverallStats();

    // Resume banner
    const banner = $("resumeBanner");
    if (state.activeSession && !state.activeSession.submitted) {
      const s = state.activeSession;
      const answered = Object.keys(s.answers || {}).length;
      $("resumeText").textContent = `${s.title} (${s.mode === "exam" ? "Thi thử" : "Luyện tập"}) — đã trả lời ${answered}/${s.items.length} câu.`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }

    // KPI Cards
    $("dashboardKpis").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Tầng Nâng cao (Vòng 1 & 2)</div>
        <div class="kpi-value">${stats.hardDone} / ${stats.hardTotal}</div>
        <div class="kpi-sub">Đúng: <strong>${stats.hardDone ? stats.hardAcc + "%" : "—"}</strong> · Tổng hệ thống: ${stats.allDone}/${stats.totalQ}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Ngân hàng câu hay sai</div>
        <div class="kpi-value" style="color:${state.wrongIds.length > 0 ? "var(--err)" : "var(--ok)"}">${state.wrongIds.length}</div>
        <div class="kpi-sub">${state.wrongIds.length > 0 ? "Tự động xóa khi bạn làm đúng lại" : "Chưa có câu sai tồn đọng"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Thẻ phỏng vấn C-N-L</div>
        <div class="kpi-value">${stats.pvMastered} / ${stats.pvTotal}</div>
        <div class="kpi-sub">Vòng 1 (20) · Vòng 2 (40) · Đạt trôi chảy</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Tiến độ Kế hoạch ôn</div>
        <div class="kpi-value">${stats.planPct}%</div>
        <div class="kpi-sub">Hoàn thành ${stats.doneTasks}/${stats.totalTasks} đầu việc</div>
      </div>
    `;

    // Sync Tier & Round switches
    document.querySelectorAll("#dashTierSwitch .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.dashTier === dashTier);
    });
    document.querySelectorAll("#dashRoundSwitch .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.dashRound === dashRound);
    });

    const filteredSets = EXAM_SETS.filter((set) => {
      if (dashTier !== "ALL" && set.tier !== dashTier) return false;
      if (dashRound !== "ALL" && String(set.round) !== String(dashRound)) return false;
      return true;
    });

    $("examSetsGrid").innerHTML = filteredSets.length
      ? filteredSets
          .map((set) => {
            const total = set.questions.length;
            let done = 0;
            let right = 0;
            set.questions.forEach((q) => {
              const st = state.questionStats[q.id];
              if (st && st.attempts > 0) {
                done++;
                if (st.lastCorrect) right++;
              }
            });
            const pct = done > 0 ? Math.round((right / done) * 100) : 0;
            const roundLabel = set.round === 1 ? "VÒNG 1" : "VÒNG 2";
            const tierBadge =
              set.tier === "danh-do"
                ? `<span class="badge badge-err">Nâng cao · Ẩn gợi ý</span>`
                : `<span class="badge badge-neutral">Nền tảng</span>`;

            return `
              <article class="set-card">
                <div>
                  <div class="set-card-top">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span class="set-num">${roundLabel}</span>
                      ${tierBadge}
                    </div>
                    <span class="badge badge-neutral">${total} câu · ${set.recommendedMinutes}p</span>
                  </div>
                  <h3>${escapeHtml(set.title)}</h3>
                  <p class="set-desc">${escapeHtml(set.description)}</p>
                </div>
                <div>
                  <div class="set-stats">
                    <span>Đã luyện: <strong>${done}/${total}</strong></span>
                    <span>Độ chính xác: <strong>${done > 0 ? pct + "%" : "—"}</strong></span>
                  </div>
                  <div class="bar-track" style="margin: 8px 0 12px;">
                    <div class="bar-fill" style="width:${Math.round((done / Math.max(1, total)) * 100)}%"></div>
                  </div>
                  <div class="set-actions">
                    <button class="btn btn-primary btn-sm" data-launch-set="${set.id}" data-launch-mode="practice" type="button">Tự kiểm tra</button>
                    <button class="btn btn-secondary btn-sm" data-launch-set="${set.id}" data-launch-mode="exam" type="button">Thi thử bấm giờ</button>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")
      : `<div class="panel muted" style="grid-column:1/-1;">Không có bộ đề nào thuộc bộ lọc Tầng/Vòng này.</div>`;

    // Module Progress (respecting selected tier)
    const activeTierQs = getQuestionsByTier(dashTier);
    $("moduleProgressList").innerHTML = MODULES.map((m) => {
      const qs = activeTierQs.filter((q) => q.moduleId === m.id);
      const done = qs.filter((q) => state.questionStats[q.id]?.attempts > 0);
      const right = done.filter((q) => state.questionStats[q.id]?.lastCorrect);
      const acc = done.length > 0 ? Math.round((right.length / done.length) * 100) : 0;
      const barColor = done.length === 0 ? "#cbd5e1" : acc >= 80 ? "var(--ok)" : acc >= 60 ? "var(--accent)" : "var(--err)";
      const roundTag = m.id === "HP1" ? "V1" : "V2";
      return `
        <div class="mod-prog-item">
          <div class="mod-prog-top">
            <span class="mod-prog-name">[${roundTag}] ${escapeHtml(m.shortName)}: ${escapeHtml(m.name)}</span>
            <span class="mod-prog-val">${done.length}/${qs.length} câu · Đúng ${done.length ? acc + "%" : "—"}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${done.length ? acc : 0}%; background:${barColor}"></div>
          </div>
        </div>
      `;
    }).join("");

    // 21 Docs Matrix (with module filter & tier stats)
    document.querySelectorAll("#docsMatrixFilter .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.docMod === docsMatrixModFilter);
    });

    const filteredDocs = DOCS.filter((d) => docsMatrixModFilter === "ALL" || d.moduleId === docsMatrixModFilter);
    $("docsMatrix").innerHTML = filteredDocs
      .map((doc) => {
        const qs = activeTierQs.filter((q) => q.docId === doc.id);
        const done = qs.filter((q) => state.questionStats[q.id]?.attempts > 0);
        const right = done.filter((q) => state.questionStats[q.id]?.lastCorrect);
        const acc = done.length > 0 ? Math.round((right.length / done.length) * 100) : null;

        let statusBadge = `<span class="badge badge-neutral">Chưa ôn</span>`;
        if (acc !== null) {
          if (acc >= 80) statusBadge = `<span class="badge badge-ok">Đúng ${acc}%</span>`;
          else if (acc >= 60) statusBadge = `<span class="badge badge-warn">Đúng ${acc}%</span>`;
          else statusBadge = `<span class="badge badge-err">Cần ôn · ${acc}%</span>`;
        }

        const pdfDot = doc.pdfPath ? " · PDF sẵn" : "";
        return `
          <button class="doc-tile" type="button" data-practice-doc="${doc.id}">
            <div class="doc-tile-top">
              <span class="doc-code">${escapeHtml(doc.code)}</span>
              ${statusBadge}
            </div>
            <div class="doc-tile-title">${escapeHtml(doc.shortTitle)}</div>
            <div class="doc-tile-meta">
              <span>Vòng ${doc.round || (doc.moduleId === "HP1" ? 1 : 2)} · ${escapeHtml(MOD_MAP[doc.moduleId]?.shortName || doc.moduleId)}${pdfDot}</span>
              <span>${done.length}/${qs.length} câu</span>
            </div>
          </button>
        `;
      })
      .join("");

    updateCustomFormAvailable();
  }

  function populateCustomFilters() {
    const modSelect = $("cfgModule");
    const pvModSelect = $("pvFilterModule");
    MODULES.forEach((m) => {
      const opt1 = document.createElement("option");
      opt1.value = m.id;
      opt1.textContent = `${m.shortName}: ${m.name}`;
      modSelect.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = m.id;
      opt2.textContent = `${m.shortName}: ${m.name}`;
      pvModSelect.appendChild(opt2);
    });
    syncCfgDocOptions();
  }

  function syncCfgDocOptions() {
    const roundVal = $("cfgRound").value;
    const modSelect = $("cfgModule");
    const prevMod = modSelect.value;

    modSelect.innerHTML = `<option value="ALL">Tất cả học phần phù hợp</option>`;
    MODULES.filter((m) => {
      if (roundVal === "1") return m.id === "HP1";
      if (roundVal === "2") return m.id !== "HP1";
      return true;
    }).forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `${m.shortName}: ${m.name}`;
      modSelect.appendChild(opt);
    });
    if ([...modSelect.options].some((o) => o.value === prevMod)) {
      modSelect.value = prevMod;
    }

    const modId = modSelect.value;
    const docSelect = $("cfgDoc");
    const prevDoc = docSelect.value;
    docSelect.innerHTML = `<option value="ALL">Tất cả văn bản phù hợp</option>`;
    DOCS.filter((d) => {
      const dRound = d.round || (d.moduleId === "HP1" ? 1 : 2);
      if (roundVal !== "ALL" && String(dRound) !== roundVal) return false;
      if (modId !== "ALL" && d.moduleId !== modId) return false;
      return true;
    }).forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${d.code} — ${d.shortTitle}`;
      docSelect.appendChild(opt);
    });
    if ([...docSelect.options].some((o) => o.value === prevDoc)) {
      docSelect.value = prevDoc;
    }
    updateCustomFormAvailable();
  }

  function getFilteredCustomQuestions() {
    const tier = $("cfgTier").value;
    const round = $("cfgRound").value;
    const modId = $("cfgModule").value;
    const docId = $("cfgDoc").value;
    const trapType = $("cfgTrapType").value;
    const level = $("cfgLevel").value;
    return ALL_QUESTIONS.filter((q) => {
      if (tier !== "ALL" && q.tier !== tier) return false;
      if (round !== "ALL" && String(q.round) !== round) return false;
      if (modId !== "ALL" && q.moduleId !== modId) return false;
      if (docId !== "ALL" && q.docId !== docId) return false;
      if (trapType !== "ALL" && q.trapType !== trapType) return false;
      if (level !== "ALL" && q.level !== level) return false;
      return true;
    });
  }

  function updateCustomFormAvailable() {
    const pool = getFilteredCustomQuestions();
    $("cfgAvailableInfo").textContent = `Phù hợp: ${pool.length} câu hỏi`;
  }

  // =========================================================
  // 2. EXAM ENGINE
  // =========================================================
  function sampleProportional(pool, quotas, targetCount) {
    const picked = [];
    const usedIds = new Set();
    Object.entries(quotas).forEach(([key, count]) => {
      const sub = shuffleArray(pool.filter((q) => (q.docId === key || q.moduleId === key) && !usedIds.has(q.id)));
      sub.slice(0, count).forEach((q) => {
        picked.push(q);
        usedIds.add(q.id);
      });
    });
    if (picked.length < targetCount) {
      const rest = shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
      rest.slice(0, targetCount - picked.length).forEach((q) => picked.push(q));
    }
    return shuffleArray(picked).slice(0, targetCount);
  }

  function startMockRoundExam(roundNum) {
    const hardPool = ALL_QUESTIONS.filter((q) => q.tier === "danh-do" && q.round === roundNum);
    const pool = hardPool.length >= 60 ? hardPool : ALL_QUESTIONS.filter((q) => q.round === roundNum);
    if (pool.length === 0) {
      showToast("Chưa có câu hỏi cho vòng thi này.");
      return;
    }

    const quotas =
      roundNum === 1
        ? { DOC01: 15, DOC02: 10, DOC03: 5, DOC04: 8, DOC05: 8, DOC06: 7, DOC07: 7 }
        : { HP2: 17, HP3: 23, HP4: 20 };

    const questions = sampleProportional(pool, quotas, Math.min(60, pool.length));
    startExamSession({
      title:
        roundNum === 1
          ? "Thi thử chuẩn Vòng 1 – NĐ 259/2026 (60 câu · 60 phút)"
          : "Thi thử chuẩn Vòng 2 – CNTT Hạng III (60 câu · 60 phút)",
      mode: "exam",
      examTag: roundNum === 1 ? "mock-v1" : "mock-v2",
      questions,
      shuffleQuestions: true,
      shuffleOptions: true,
      timeLimitMinutes: 60
    });
  }

  function startExamSession({ title, mode, questions, shuffleQuestions, shuffleOptions, timeLimitMinutes, examTag }) {
    if (!questions || questions.length === 0) {
      showToast("Không có câu hỏi nào phù hợp với lựa chọn hiện tại.");
      return;
    }

    const list = shuffleQuestions ? shuffleArray(questions) : questions.slice();
    const items = list.map((q) => {
      const shouldShuffleOpts = shuffleOptions || q.tier === "danh-do";
      const indices = shouldShuffleOpts ? shuffleArray([0, 1, 2, 3]) : [0, 1, 2, 3];
      const newAnswer = indices.indexOf(q.answer);
      return {
        qId: q.id,
        optionOrder: indices,
        correctIndex: newAnswer
      };
    });

    const computedMinutes = timeLimitMinutes || Math.max(10, Math.round(items.length * 0.6));
    state.activeSession = {
      id: "S-" + Date.now(),
      title,
      mode,
      examTag: examTag || "",
      items,
      answers: {},
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSec: 0,
      timeLimitSec: mode === "exam" ? computedMinutes * 60 : 0,
      submitted: false
    };
    lastResultReport = null;
    navFilter = "all";
    saveState();
    switchView("exam");
  }

  function startSetById(setId, mode) {
    const set = EXAM_SETS.find((s) => s.id === setId);
    if (!set) return;
    startExamSession({
      title: set.title,
      mode,
      questions: set.questions,
      shuffleQuestions: mode === "exam",
      shuffleOptions: mode === "exam" || set.tier === "danh-do",
      timeLimitMinutes: set.recommendedMinutes
    });
  }

  function startPracticeByDocIds(docIds, title, preferredTier) {
    const tierToUse = preferredTier || dashTier || "danh-do";
    let pool = ALL_QUESTIONS.filter((q) => docIds.includes(q.docId) && (tierToUse === "ALL" || q.tier === tierToUse));
    if (pool.length === 0) {
      pool = ALL_QUESTIONS.filter((q) => docIds.includes(q.docId));
    }
    startExamSession({
      title: title || `Luyện tập (${docIds.length} văn bản)`,
      mode: "practice",
      questions: pool,
      shuffleQuestions: tierToUse === "danh-do",
      shuffleOptions: tierToUse === "danh-do"
    });
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    const session = state.activeSession;
    if (!session || session.submitted) return;

    updateExamTimerDisplay();
    examTimerHandle = setInterval(() => {
      if (!state.activeSession || state.activeSession.submitted || currentView !== "exam") {
        return;
      }
      state.activeSession.elapsedSec = (state.activeSession.elapsedSec || 0) + 1;
      updateExamTimerDisplay();

      if (state.activeSession.mode === "exam" && state.activeSession.timeLimitSec > 0) {
        const remaining = state.activeSession.timeLimitSec - state.activeSession.elapsedSec;
        if (remaining <= 0) {
          stopExamTimer();
          showToast("Hết thời gian làm bài! Hệ thống tự động nộp và chấm điểm.");
          submitActiveSession();
        }
      }
    }, 1000);
  }

  function updateExamTimerDisplay() {
    const session = state.activeSession;
    if (!session) return;
    const pill = $("examTimerPill");
    const valEl = $("examTimerValue");
    if (session.mode === "exam" && session.timeLimitSec > 0) {
      const rem = Math.max(0, session.timeLimitSec - (session.elapsedSec || 0));
      valEl.textContent = formatTime(rem);
      pill.classList.toggle("urgent", rem <= 300);
    } else {
      valEl.textContent = formatTime(session.elapsedSec || 0);
      pill.classList.remove("urgent");
    }
  }

  function renderExamView() {
    stopExamTimer();
    const empty = $("examEmptyState");
    const workspace = $("examWorkspace");
    const resultView = $("examResultView");

    if (lastResultReport) {
      empty.classList.add("hidden");
      workspace.classList.add("hidden");
      resultView.classList.remove("hidden");
      syncBodyExamClass();
      renderResultReport(lastResultReport);
      return;
    }

    const session = state.activeSession;
    if (!session || !session.items || session.items.length === 0) {
      empty.classList.remove("hidden");
      workspace.classList.add("hidden");
      resultView.classList.add("hidden");
      syncBodyExamClass();
      return;
    }

    empty.classList.add("hidden");
    resultView.classList.add("hidden");
    workspace.classList.remove("hidden");
    syncBodyExamClass();

    $("examTitle").textContent = session.title;
    const modeBadge = $("examModeBadge");
    if (session.mode === "exam") {
      modeBadge.textContent = "Thi thử bấm giờ";
      modeBadge.className = "badge badge-warn";
    } else {
      modeBadge.textContent = "Tự kiểm tra tức thì";
      modeBadge.className = "badge badge-info";
    }

    renderCurrentQuestion();
    renderQuestionNavigator();
    startExamTimer();
  }

  function renderCurrentQuestion() {
    const session = state.activeSession;
    if (!session) return;

    const idx = session.currentIndex;
    const item = session.items[idx];
    const q = QUESTION_MAP[item.qId];
    if (!q) return;

    const total = session.items.length;
    const answeredCount = Object.keys(session.answers).length;
    $("examProgressText").textContent = `Đã làm ${answeredCount}/${total}`;
    $("navAnsweredCount").textContent = `${answeredCount}/${total}`;
    $("examProgressBar").style.width = `${Math.round((answeredCount / total) * 100)}%`;

    if (session.mode === "practice") {
      let correctSoFar = 0;
      Object.entries(session.answers).forEach(([k, sel]) => {
        if (session.items[Number(k)]?.correctIndex === sel) correctSoFar++;
      });
      $("examLiveScore").textContent =
        answeredCount > 0 ? `· Đúng ${correctSoFar}/${answeredCount} (${Math.round((correctSoFar / answeredCount) * 100)}%)` : "";
    } else {
      $("examLiveScore").textContent = "";
    }

    const selectedIdx = session.answers[idx];
    const hasAnswered = selectedIdx !== undefined;
    const showImmediateFeedback = session.mode === "practice" && hasAnswered;

    // Anti-Hint Shield: hide specific document name on Nâng cao questions UNTIL answered
    const doc = DOC_MAP[q.docId];
    $("qNumberLabel").textContent = `Câu ${idx + 1} / ${total}`;
    if (q.tier === "danh-do" && !showImmediateFeedback) {
      $("qDocTag").textContent = `Vòng ${q.round} · Nâng cao (Ẩn văn bản)`;
      $("qDocTag").className = "badge badge-err";
    } else {
      const allDocCodes = [q.docId, ...(q.relatedDocIds || [])]
        .filter((v, i, a) => a.indexOf(v) === i)
        .map((id) => DOC_MAP[id]?.code || id)
        .join(" + ");
      $("qDocTag").textContent = doc && !(q.relatedDocIds && q.relatedDocIds.length)
        ? `${doc.code} · ${doc.shortTitle}`
        : `Liên VB: ${allDocCodes}`;
      $("qDocTag").className = "badge badge-neutral";
    }
    $("qLevelTag").textContent = LEVEL_LABELS[q.level] || q.level;

    const isFlagged = state.flaggedIds.includes(q.id);
    const flagBtn = $("flagQuestionBtn");
    flagBtn.classList.toggle("active", isFlagged);
    $("flagQuestionLabel").textContent = isFlagged ? "Đã đánh dấu" : "Đánh dấu";

    $("questionText").textContent = q.question;

    const optionsEl = $("optionsList");
    optionsEl.innerHTML = item.optionOrder
      .map((origOptIdx, displayIdx) => {
        let cls = "option-btn";
        if (showImmediateFeedback) {
          if (displayIdx === item.correctIndex) cls += " correct";
          else if (displayIdx === selectedIdx) cls += " wrong";
        } else if (selectedIdx === displayIdx) {
          cls += " selected";
        }
        return `
          <button class="${cls}" type="button" data-option-idx="${displayIdx}" ${showImmediateFeedback ? "disabled" : ""}>
            <span class="option-letter">${LETTERS[displayIdx]}</span>
            <span>${escapeHtml(q.options[origOptIdx])}</span>
          </button>
        `;
      })
      .join("");

    const expBox = $("explanationBox");
    if (showImmediateFeedback) {
      const isRight = selectedIdx === item.correctIndex;
      expBox.classList.remove("hidden", "is-correct", "is-wrong");
      expBox.classList.add(isRight ? "is-correct" : "is-wrong");
      $("expStatusTitle").textContent = isRight
        ? `Chính xác! Đáp án đúng là ${LETTERS[item.correctIndex]}.`
        : `Chưa chính xác. Đáp án đúng là ${LETTERS[item.correctIndex]}.`;

      // Trap badge (revealed ONLY after answering)
      const trapBadge = $("expTrapBadge");
      if (q.trapType && TRAP_LABELS[q.trapType]) {
        trapBadge.textContent = TRAP_LABELS[q.trapType];
        trapBadge.classList.remove("hidden");
      } else {
        trapBadge.classList.add("hidden");
      }

      // Citation + PDF links
      const citationBox = $("expCitationBox");
      const citText = q.citation || (doc ? doc.fullTitle : "");
      const pdfHtml = renderPdfLinksHtml([q.docId, ...(q.relatedDocIds || [])]);
      if (citText || pdfHtml) {
        citationBox.classList.remove("hidden");
        $("expCitationText").textContent = citText;
        $("expPdfLinks").innerHTML = pdfHtml;
      } else {
        citationBox.classList.add("hidden");
      }

      $("expBody").textContent = q.explanation || "";

      // Dynamic distractor breakdown matching shuffled A/B/C/D
      const distHtml = renderDistractorNotesHtml(q, item.optionOrder, item.correctIndex);
      if (distHtml) {
        $("expDistractorsWrap").classList.remove("hidden");
        $("expDistractorsList").innerHTML = distHtml;
      } else {
        $("expDistractorsWrap").classList.add("hidden");
      }

      if (q.memoryTip) {
        $("expTipBox").classList.remove("hidden");
        $("expTipText").textContent = q.memoryTip;
      } else {
        $("expTipBox").classList.add("hidden");
      }
    } else {
      expBox.classList.add("hidden");
    }

    $("prevQuestionBtn").disabled = idx === 0;
    $("nextQuestionBtn").textContent = idx === total - 1 ? "Hoàn tất & Nộp bài" : "Câu tiếp →";

    if ($("mPrevBtn")) $("mPrevBtn").disabled = idx === 0;
    if ($("mFlagBtn")) $("mFlagBtn").classList.toggle("flagged-active", isFlagged);
    if ($("mDrawerCount")) $("mDrawerCount").textContent = `${idx + 1}/${total}`;
    if ($("mNextLabel")) $("mNextLabel").textContent = idx === total - 1 ? "Nộp bài" : "Tiếp";
  }

  function recordQuestionStat(qId, isCorrect, origAnswerIdx) {
    const prev = state.questionStats[qId] || { attempts: 0, correct: 0 };
    prev.attempts += 1;
    if (isCorrect) prev.correct += 1;
    prev.lastAnswer = origAnswerIdx;
    prev.lastCorrect = isCorrect;
    prev.updatedAt = new Date().toISOString();
    state.questionStats[qId] = prev;

    const wrongPos = state.wrongIds.indexOf(qId);
    if (!isCorrect && wrongPos === -1) {
      state.wrongIds.push(qId);
    } else if (isCorrect && wrongPos !== -1) {
      state.wrongIds.splice(wrongPos, 1);
    }
  }

  function selectOption(displayIdx) {
    const session = state.activeSession;
    if (!session || session.submitted) return;
    const idx = session.currentIndex;
    const item = session.items[idx];

    if (session.mode === "practice" && session.answers[idx] !== undefined) {
      return;
    }

    session.answers[idx] = displayIdx;
    if (session.mode === "practice") {
      const isCorrect = displayIdx === item.correctIndex;
      recordQuestionStat(item.qId, isCorrect, item.optionOrder[displayIdx]);
    }
    saveState();
    renderCurrentQuestion();
    renderQuestionNavigator();
  }

  function renderQuestionNavigator() {
    const session = state.activeSession;
    if (!session) return;

    const grid = $("questionNavGrid");
    const cells = [];

    session.items.forEach((item, idx) => {
      const sel = session.answers[idx];
      const answered = sel !== undefined;
      const isFlagged = state.flaggedIds.includes(item.qId);
      const isRight = answered && sel === item.correctIndex;
      const isWrong = answered && sel !== item.correctIndex;

      if (navFilter === "unanswered" && answered) return;
      if (navFilter === "flagged" && !isFlagged) return;
      if (navFilter === "wrong" && !(session.mode === "practice" && isWrong)) return;

      let cls = "nav-cell";
      if (idx === session.currentIndex) cls += " current";
      if (session.mode === "practice" && answered) {
        cls += isRight ? " correct" : " wrong";
      } else if (answered) {
        cls += " answered";
      }
      if (isFlagged) cls += " flagged";

      cells.push(`<button class="${cls}" type="button" data-jump-idx="${idx}">${idx + 1}</button>`);
    });

    grid.innerHTML = cells.length
      ? cells.join("")
      : `<div class="muted" style="grid-column:1/-1; padding:8px 0;">Không có câu nào khớp bộ lọc này.</div>`;
  }

  function toggleCurrentFlag() {
    const session = state.activeSession;
    if (!session) return;
    const qId = session.items[session.currentIndex].qId;
    const pos = state.flaggedIds.indexOf(qId);
    if (pos === -1) {
      state.flaggedIds.push(qId);
      showToast("Đã đánh dấu câu hỏi này để ôn lại.");
    } else {
      state.flaggedIds.splice(pos, 1);
      showToast("Đã bỏ đánh dấu câu hỏi.");
    }
    saveState();
    renderCurrentQuestion();
    renderQuestionNavigator();
  }

  function submitActiveSession() {
    const session = state.activeSession;
    if (!session) return;

    const unanswered = session.items.length - Object.keys(session.answers).length;
    if (unanswered > 0 && session.mode === "exam" && session.timeLimitSec > 0 && session.elapsedSec < session.timeLimitSec) {
      const ok = window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài và chấm điểm ngay?`);
      if (!ok) return;
    } else if (unanswered > 0 && session.mode === "practice") {
      const ok = window.confirm(`Bạn đã làm ${Object.keys(session.answers).length}/${session.items.length} câu. Kết thúc phiên để xem báo cáo đánh giá?`);
      if (!ok) return;
    }

    stopExamTimer();

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const byModule = {};
    const byDoc = {};
    const wrongQIds = [];
    const details = [];

    session.items.forEach((item, idx) => {
      const q = QUESTION_MAP[item.qId];
      const sel = session.answers[idx];
      const isSkipped = sel === undefined;
      const isRight = !isSkipped && sel === item.correctIndex;

      if (isSkipped) {
        skipped++;
        wrongQIds.push(q.id);
      } else if (isRight) {
        correct++;
      } else {
        wrong++;
        wrongQIds.push(q.id);
      }

      if (session.mode === "exam" && !isSkipped) {
        recordQuestionStat(q.id, isRight, item.optionOrder[sel]);
      }

      if (!byModule[q.moduleId]) byModule[q.moduleId] = { total: 0, correct: 0 };
      byModule[q.moduleId].total++;
      if (isRight) byModule[q.moduleId].correct++;

      if (!byDoc[q.docId]) byDoc[q.docId] = { total: 0, correct: 0 };
      byDoc[q.docId].total++;
      if (isRight) byDoc[q.docId].correct++;

      details.push({
        index: idx + 1,
        q,
        optionOrder: item.optionOrder,
        correctIndex: item.correctIndex,
        selectedIndex: sel,
        isRight,
        isSkipped
      });
    });

    const total = session.items.length;
    const percent = Math.round((correct / Math.max(1, total)) * 100);
    const score10 = Number(((correct / Math.max(1, total)) * 10).toFixed(2));

    const historyEntry = {
      id: "H-" + Date.now(),
      title: session.title,
      mode: session.mode,
      examTag: session.examTag || "",
      date: new Date().toISOString(),
      total,
      correct,
      wrong,
      skipped,
      percent,
      score10,
      durationSec: session.elapsedSec || 0,
      wrongQIds
    };

    state.history.unshift(historyEntry);
    if (state.history.length > 60) state.history.length = 60;
    state.activeSession = null;
    saveState();

    lastResultReport = Object.assign({}, historyEntry, { byModule, byDoc, details });
    reviewFilter = wrong + skipped > 0 ? "wrong" : "all";
    renderExamView();
  }

  function renderResultReport(report) {
    const rankBadge = $("resRankBadge");
    if (report.examTag === "mock-v1") {
      if (report.percent >= 80) {
        rankBadge.textContent = "ĐẠT VÒNG 1 XUẤT SẮC (≥50% NĐ 259/2026)";
        rankBadge.className = "badge badge-ok";
      } else if (report.percent >= 50) {
        rankBadge.textContent = "ĐẠT ĐIỀU KIỆN QUA VÒNG 1 (≥50% NĐ 259/2026)";
        rankBadge.className = "badge badge-info";
      } else {
        rankBadge.textContent = "CHƯA ĐẠT VÒNG 1 (<50% theo NĐ 259/2026)";
        rankBadge.className = "badge badge-err";
      }
    } else if (report.percent >= 85) {
      rankBadge.textContent = "Xuất sắc · Sẵn sàng vượt bẫy";
      rankBadge.className = "badge badge-ok";
    } else if (report.percent >= 70) {
      rankBadge.textContent = "Khá · Đạt ngưỡng an toàn";
      rankBadge.className = "badge badge-info";
    } else if (report.percent >= 50) {
      rankBadge.textContent = "Đạt cơ bản · Cần rèn kỹ bẫy";
      rankBadge.className = "badge badge-warn";
    } else {
      rankBadge.textContent = "Chưa đạt · Cần ôn tập lại ngay";
      rankBadge.className = "badge badge-err";
    }

    $("resScore10").textContent = report.score10.toFixed(1);
    $("resSubtitle").textContent = `${report.title} (${report.mode === "exam" ? "Thi thử bấm giờ" : "Tự kiểm tra"})`;

    $("resMetricsGrid").innerHTML = `
      <div class="res-metric"><span>Tỷ lệ chính xác</span><strong>${report.percent}%</strong></div>
      <div class="res-metric"><span>Số câu đúng</span><strong style="color:var(--ok)">${report.correct} / ${report.total}</strong></div>
      <div class="res-metric"><span>Sai / Bỏ trống</span><strong style="color:var(--err)">${report.wrong} sai · ${report.skipped} trống</strong></div>
      <div class="res-metric"><span>Thời gian làm</span><strong>${formatTime(report.durationSec)}</strong></div>
    `;

    $("retryWrongBtn").disabled = report.wrongQIds.length === 0;
    $("retryWrongBtn").textContent =
      report.wrongQIds.length > 0 ? `Làm lại ${report.wrongQIds.length} câu sai/trống` : "Tuyệt đối! Không có câu sai";

    const modHtml = Object.entries(report.byModule)
      .map(([mId, st]) => {
        const pct = Math.round((st.correct / Math.max(1, st.total)) * 100);
        const color = pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--accent)" : "var(--err)";
        const mod = MOD_MAP[mId];
        return `
          <div class="mod-prog-item">
            <div class="mod-prog-top">
              <span class="mod-prog-name">${escapeHtml(mod ? `${mod.shortName}: ${mod.name}` : mId)}</span>
              <span class="mod-prog-val">${st.correct}/${st.total} (${pct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${color}"></div></div>
          </div>
        `;
      })
      .join("");
    $("resModuleBreakdown").innerHTML = modHtml;

    const docEntries = Object.entries(report.byDoc)
      .map(([dId, st]) => ({ dId, st, pct: Math.round((st.correct / Math.max(1, st.total)) * 100) }))
      .sort((a, b) => a.pct - b.pct);

    $("resDocBreakdown").innerHTML = docEntries
      .map(({ dId, st, pct }) => {
        const doc = DOC_MAP[dId];
        const color = pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--accent)" : "var(--err)";
        return `
          <div class="mod-prog-item">
            <div class="mod-prog-top">
              <span class="mod-prog-name">${escapeHtml(doc ? `${doc.code} · ${doc.shortTitle}` : dId)}</span>
              <span class="mod-prog-val">${st.correct}/${st.total} (${pct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${color}"></div></div>
          </div>
        `;
      })
      .join("");

    renderReviewItems(report);
  }

  function renderReviewItems(report) {
    document.querySelectorAll("#reviewFilterPills .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.revFilter === reviewFilter);
    });

    const filtered = report.details.filter((d) => {
      if (reviewFilter === "wrong") return !d.isRight;
      if (reviewFilter === "correct") return d.isRight;
      return true;
    });

    if (filtered.length === 0) {
      $("reviewList").innerHTML = `<p class="muted">Không có câu hỏi nào thuộc nhóm lọc này.</p>`;
      return;
    }

    $("reviewList").innerHTML = filtered
      .map((d) => {
        const doc = DOC_MAP[d.q.docId];
        const userAnsText = d.isSkipped
          ? "Chưa chọn đáp án"
          : `${LETTERS[d.selectedIndex]}. ${d.q.options[d.optionOrder[d.selectedIndex]]}`;
        const rightAnsText = `${LETTERS[d.correctIndex]}. ${d.q.options[d.optionOrder[d.correctIndex]]}`;
        const trapHtml =
          d.q.trapType && TRAP_LABELS[d.q.trapType]
            ? `<span class="badge badge-warn">${escapeHtml(TRAP_LABELS[d.q.trapType])}</span>`
            : "";
        const citHtml = d.q.citation
          ? `<div class="citation-box" style="margin-top:8px;"><div class="citation-line"><strong>Trích dẫn căn cứ:</strong> ${escapeHtml(d.q.citation)}</div><div class="pdf-links-row">${renderPdfLinksHtml([d.q.docId, ...(d.q.relatedDocIds || [])])}</div></div>`
          : `<div class="pdf-links-row">${renderPdfLinksHtml([d.q.docId, ...(d.q.relatedDocIds || [])])}</div>`;
        const distHtml = renderDistractorNotesHtml(d.q, d.optionOrder, d.correctIndex);

        return `
          <div class="review-item ${d.isRight ? "rev-correct" : "rev-wrong"}">
            <div class="question-tags">
              <span class="q-num">Câu ${d.index}</span>
              <span class="badge ${d.isRight ? "badge-ok" : "badge-err"}">${d.isRight ? "Đúng" : d.isSkipped ? "Bỏ trống" : "Sai"}</span>
              <span class="badge badge-neutral">${escapeHtml(doc ? doc.code : d.q.docId)}</span>
              ${trapHtml}
            </div>
            <div class="review-q">${escapeHtml(d.q.question)}</div>
            ${!d.isRight ? `<div class="review-ans-line" style="color:var(--err)"><strong>Bạn chọn:</strong> ${escapeHtml(userAnsText)}</div>` : ""}
            <div class="review-ans-line" style="color:var(--ok)"><strong>Đáp án đúng:</strong> ${escapeHtml(rightAnsText)}</div>
            ${citHtml}
            <div class="review-exp">
              <strong>Giải thích:</strong> ${escapeHtml(d.q.explanation || "")}
              ${distHtml ? `<div class="distractors-wrap"><div class="distractors-title">Điểm sai của 3 phương án nhiễu:</div><ul class="distractors-list">${distHtml}</ul></div>` : ""}
              ${d.q.memoryTip ? `<div style="margin-top:8px;"><strong>Mẹo nhớ:</strong> ${escapeHtml(d.q.memoryTip)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  // =========================================================
  // 3. INTERVIEW FLASHCARDS (60 C-N-L)
  // =========================================================
  function stopPvTimer() {
    if (pvTimerHandle) {
      clearInterval(pvTimerHandle);
      pvTimerHandle = null;
    }
    pvTimerRunning = false;
    if ($("pvTimerToggleBtn")) $("pvTimerToggleBtn").textContent = "Bấm giờ";
  }

  function resetPvTimer() {
    stopPvTimer();
    pvTimerSeconds = Number($("pvTimerDuration").value) || 90;
    updatePvClockUI();
  }

  function updatePvClockUI() {
    const el = $("pvClock");
    el.textContent = formatTime(pvTimerSeconds);
    el.classList.toggle("urgent", pvTimerSeconds <= 15);
  }

  function togglePvTimer() {
    if (pvTimerRunning) {
      stopPvTimer();
      return;
    }
    if (pvTimerSeconds <= 0) {
      pvTimerSeconds = Number($("pvTimerDuration").value) || 90;
    }
    pvTimerRunning = true;
    $("pvTimerToggleBtn").textContent = "Tạm dừng";
    pvTimerHandle = setInterval(() => {
      pvTimerSeconds--;
      updatePvClockUI();
      if (pvTimerSeconds <= 0) {
        stopPvTimer();
        showToast("Hết thời gian trả lời! Hãy mở dàn ý chuẩn C-N-L để tự đối chiếu.");
      }
    }, 1000);
  }

  function filterInterviewCards() {
    const round = $("pvFilterRound").value;
    const mod = $("pvFilterModule").value;
    const diff = $("pvFilterDifficulty").value;
    const status = $("pvFilterStatus").value;
    const q = ($("pvSearchInput").value || "").trim().toLowerCase();

    pvFiltered = INTERVIEW_CARDS.filter((c) => {
      if (round !== "ALL" && String(c.round) !== round) return false;
      if (mod !== "ALL" && c.moduleId !== mod) return false;
      if (diff !== "ALL" && c.difficulty !== diff) return false;
      const rating = state.interviewRatings[c.id] || "unrated";
      if (status !== "ALL" && rating !== status) return false;
      if (q) {
        const hay = `${c.question} ${c.legalBasis} ${(c.keyPoints || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (pvIndex >= pvFiltered.length) pvIndex = 0;
    pvRevealed = false;
    renderInterviewView();
  }

  function renderInterviewView() {
    const counts = { "troi-chay": 0, "nho-mang-mang": 0, "chua-thuoc": 0 };
    INTERVIEW_CARDS.forEach((c) => {
      const r = state.interviewRatings[c.id];
      if (counts[r] !== undefined) counts[r]++;
    });
    $("interviewStatsStrip").innerHTML = `
      <span class="badge badge-ok">Trôi chảy: ${counts["troi-chay"]}</span>
      <span class="badge badge-warn">Mang máng: ${counts["nho-mang-mang"]}</span>
      <span class="badge badge-err">Chưa thuộc: ${counts["chua-thuoc"]}</span>
      <span class="badge badge-neutral">Tổng: ${INTERVIEW_CARDS.length} thẻ</span>
    `;

    $("pvListCount").textContent = `${pvFiltered.length} thẻ`;

    if (pvFiltered.length === 0) {
      $("pvQuestionText").textContent = "Không có thẻ phỏng vấn nào khớp bộ lọc hiện tại.";
      $("pvAnswerPanel").classList.add("hidden");
      $("pvCardList").innerHTML = "";
      return;
    }

    const card = pvFiltered[pvIndex];
    const rating = state.interviewRatings[card.id];
    $("pvCounter").textContent = `${card.id} · Thẻ ${pvIndex + 1} / ${pvFiltered.length}`;
    $("pvRoundBadge").textContent = card.round === 1 ? "Vòng 1" : "Vòng 2";
    $("pvModuleBadge").textContent = MOD_MAP[card.moduleId]?.shortName || card.moduleId;
    $("pvDiffBadge").textContent = DIFF_LABELS[card.difficulty] || card.difficulty;

    const rBadge = $("pvRatingBadge");
    if (rating === "troi-chay") {
      rBadge.textContent = RATE_LABELS[rating];
      rBadge.className = "badge badge-ok";
    } else if (rating === "nho-mang-mang") {
      rBadge.textContent = RATE_LABELS[rating];
      rBadge.className = "badge badge-warn";
    } else if (rating === "chua-thuoc") {
      rBadge.textContent = RATE_LABELS[rating];
      rBadge.className = "badge badge-err";
    } else {
      rBadge.textContent = "Chưa ôn";
      rBadge.className = "badge badge-neutral";
    }

    $("pvQuestionText").textContent = card.question;
    $("pvLegalBasis").textContent = card.legalBasis || "";
    $("pvPdfLinks").innerHTML = renderPdfLinksHtml(card.docIds || []);
    $("pvKeyPoints").innerHTML = (card.keyPoints || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("");
    $("pvPitfall").textContent = card.pitfall || "";

    $("pvAnswerPanel").classList.toggle("hidden", !pvRevealed);
    $("pvRevealBtn").textContent = pvRevealed ? "Ẩn dàn ý chuẩn" : "Xem dàn ý chuẩn C-N-L";

    document.querySelectorAll("[data-pv-rate]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pvRate === rating);
    });

    $("pvPrevBtn").disabled = pvIndex === 0;
    $("pvNextBtn").disabled = pvIndex === pvFiltered.length - 1;

    $("pvCardList").innerHTML = pvFiltered
      .map((c, idx) => {
        const r = state.interviewRatings[c.id];
        const statusDot = r === "troi-chay" ? "✓" : r === "chua-thuoc" ? "!" : r === "nho-mang-mang" ? "~" : "";
        return `
          <button class="pv-mini-item ${idx === pvIndex ? "active" : ""}" type="button" data-pv-jump="${idx}">
            <div class="pv-mini-head">
              <span>${c.id} · V${c.round} · ${c.moduleId}</span>
              <span>${statusDot}</span>
            </div>
            <div class="pv-mini-title">${escapeHtml(c.question)}</div>
          </button>
        `;
      })
      .join("");
  }

  // =========================================================
  // 4. STUDY PLANNER
  // =========================================================
  function renderPlanView() {
    $("targetExamDate").value = state.targetExamDate || "";

    const planIds = ["7-ngay", "14-ngay", "21-ngay"];
    $("planSelectorBar").innerHTML = planIds
      .map((id) => {
        const p = STUDY_PLANS[id];
        if (!p) return "";
        return `
          <button class="plan-tab-card ${state.planSelection === id ? "active" : ""}" type="button" data-select-plan="${id}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
              <strong>${escapeHtml(p.name)}</strong>
              <span class="badge badge-info">${escapeHtml(p.badge)}</span>
            </div>
            <p class="muted" style="font-size:0.84rem">${escapeHtml(p.summary)}</p>
          </button>
        `;
      })
      .join("");

    const plan = STUDY_PLANS[state.planSelection] || STUDY_PLANS["14-ngay"];
    if (!plan) return;

    let totalTasks = 0;
    let doneTasks = 0;
    plan.days.forEach((d) => {
      d.tasks.forEach((t) => {
        totalTasks++;
        if (state.completedTasks[t.id]) doneTasks++;
      });
    });
    const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    $("planOverviewCard").innerHTML = `
      <div style="flex:1; min-width:260px;">
        <h3>${escapeHtml(plan.name)}</h3>
        <p class="muted" style="margin-top:4px;">Đã hoàn thành <strong>${doneTasks}/${totalTasks}</strong> nhiệm vụ (${pct}%).</p>
        <div class="bar-track" style="margin-top:10px; max-width:460px;">
          <div class="bar-fill" style="width:${pct}%; background:${pct === 100 ? "var(--ok)" : "var(--accent)"}"></div>
        </div>
      </div>
      <div class="muted" style="font-size:0.86rem;">
        ${state.targetExamDate ? `Ngày thi mục tiêu: <strong>${new Date(state.targetExamDate).toLocaleDateString("vi-VN")}</strong>` : "Chọn ngày dự kiến thi ở góc trên phải để tự tính lịch từng ngày."}
      </div>
    `;

    let startDateObj = null;
    if (state.targetExamDate) {
      const target = new Date(state.targetExamDate + "T00:00:00");
      if (!isNaN(target.getTime())) {
        startDateObj = new Date(target);
        startDateObj.setDate(target.getDate() - plan.days.length);
      }
    }

    $("planTimeline").innerHTML = plan.days
      .map((d) => {
        const allDone = d.tasks.every((t) => state.completedTasks[t.id]);
        let dateTag = "";
        if (startDateObj) {
          const cur = new Date(startDateObj);
          cur.setDate(startDateObj.getDate() + (d.day - 1));
          dateTag = `<span class="badge badge-neutral">${cur.toLocaleDateString("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit" })}</span>`;
        }

        const tasksHtml = d.tasks
          .map((t) => {
            const checked = !!state.completedTasks[t.id];
            return `
              <label class="day-task-label ${checked ? "checked" : ""}">
                <input type="checkbox" data-task-id="${t.id}" ${checked ? "checked" : ""} />
                <span>${escapeHtml(t.text)}</span>
              </label>
            `;
          })
          .join("");

        const docButtons = (d.docIds || [])
          .map((docId) => {
            const doc = DOC_MAP[docId];
            return `<button class="doc-chip-btn" type="button" data-practice-doc="${docId}">${escapeHtml(doc ? doc.code : docId)}</button>`;
          })
          .join("");

        const examBtn = d.examSetId
          ? `<button class="btn btn-primary btn-xs" type="button" data-launch-set="${d.examSetId}" data-launch-mode="practice">Mở bộ đề ngày này</button>`
          : `<button class="btn btn-secondary btn-xs" type="button" data-practice-day-docs="${(d.docIds || []).join(",")}" data-day-title="Ôn Ngày ${d.day}: ${escapeHtml(d.title)}">Luyện câu hỏi Ngày ${d.day}</button>`;

        return `
          <article class="day-card ${allDone ? "day-done" : ""}">
            <div class="day-head">
              <div>
                <div class="day-title-row">
                  <span class="badge badge-info">Ngày ${d.day}</span>
                  <span class="badge badge-neutral">${escapeHtml(d.phase)}</span>
                  ${dateTag}
                  ${allDone ? `<span class="badge badge-ok">Đã xong</span>` : ""}
                </div>
                <h3 style="margin-top:8px;">${escapeHtml(d.title)}</h3>
              </div>
              <span class="muted">Thời lượng: <strong>${escapeHtml(d.duration)}</strong></span>
            </div>

            <div class="day-tasks">${tasksHtml}</div>

            <div class="day-foot">
              <div style="display:flex; flex-direction:column; gap:6px;">
                <div class="muted" style="font-size:0.84rem;"><strong>Mục tiêu phỏng vấn:</strong> ${escapeHtml(d.interviewGoal)}</div>
                <div class="doc-chips">${docButtons}</div>
              </div>
              <div>${examBtn}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================
  // 5. MEMORY & CHEAT SHEET HUB
  // =========================================================
  function renderMemoryView() {
    document.querySelectorAll("#memorySubtabs .subtab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.memTab === memoryTab);
    });

    const q = memoryQuery.trim().toLowerCase();
    const container = $("memoryContent");

    if (memoryTab === "compare") {
      const items = (MEMORY_GUIDE.oldVsNew || []).filter(
        (item) => !q || `${item.topic} ${item.oldRule} ${item.newRule} ${item.trapNote}`.toLowerCase().includes(q)
      );
      container.innerHTML = items.length
        ? `<div class="compare-grid">${items
            .map(
              (item) => `
                <article class="compare-card">
                  <h3>${escapeHtml(item.topic)}</h3>
                  <div class="compare-row compare-old"><strong>Quy định cũ (KHÔNG dùng):</strong> ${escapeHtml(item.oldRule)}</div>
                  <div class="compare-row compare-new"><strong>Quy định mới 2025–2026:</strong> ${escapeHtml(item.newRule)}</div>
                  <div class="compare-trap">Lưu ý bẫy: ${escapeHtml(item.trapNote)}</div>
                </article>
              `
            )
            .join("")}</div>`
        : `<div class="panel muted">Không tìm thấy mục nào khớp từ khóa.</div>`;
    } else if (memoryTab === "numbers") {
      const items = (MEMORY_GUIDE.goldenNumbers || []).filter(
        (item) => !q || `${item.value} ${item.label} ${item.detail}`.toLowerCase().includes(q)
      );
      container.innerHTML = items.length
        ? `<div class="numbers-grid">${items
            .map(
              (item) => `
                <article class="number-card">
                  <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; margin-bottom:8px;">
                    <span class="number-val">${escapeHtml(item.value)}</span>
                    <span class="badge badge-info">${escapeHtml(item.label)}</span>
                  </div>
                  <p style="font-size:0.92rem; color:var(--text-secondary)">${escapeHtml(item.detail)}</p>
                </article>
              `
            )
            .join("")}</div>`
        : `<div class="panel muted">Không tìm thấy con số nào khớp từ khóa.</div>`;
    } else if (memoryTab === "mnemonics") {
      const items = (MEMORY_GUIDE.mnemonics || []).filter(
        (item) => !q || `${item.title} ${item.code} ${item.explanation}`.toLowerCase().includes(q)
      );
      container.innerHTML = items.length
        ? `<div class="compare-grid">${items
            .map(
              (item) => `
                <article class="compare-card">
                  <h3>${escapeHtml(item.title)}</h3>
                  <div class="mnemonic-code">${escapeHtml(item.code)}</div>
                  <p style="font-size:0.92rem; color:var(--text-secondary)">${escapeHtml(item.explanation)}</p>
                </article>
              `
            )
            .join("")}</div>`
        : `<div class="panel muted">Không tìm thấy mẹo nào khớp từ khóa.</div>`;
    } else if (memoryTab === "cnl") {
      const fw = MEMORY_GUIDE.interviewFramework || {};
      const stepsHtml = (fw.steps || [])
        .map(
          (s) => `
            <article class="panel">
              <span class="cnl-letter">${escapeHtml(s.letter)}</span>
              <h3>${escapeHtml(s.name)}</h3>
              <p style="margin-top:6px; font-size:0.92rem; color:var(--text-secondary)">${escapeHtml(s.guide)}</p>
              <div class="cnl-example">${escapeHtml(s.example)}</div>
            </article>
          `
        )
        .join("");
      const pitfallsHtml = (fw.pitfalls || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("");
      container.innerHTML = `
        <h2 style="margin-bottom:14px;">${escapeHtml(fw.formulaName || "")}</h2>
        <div class="cnl-grid">${stepsHtml}</div>
        <div class="panel" style="border-color:var(--err-border); background:var(--err-bg);">
          <h3 style="color:var(--err); margin-bottom:8px;">4 lỗi cần tránh tuyệt đối trong phòng phỏng vấn</h3>
          <ul style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:6px; color:var(--text);">${pitfallsHtml}</ul>
        </div>
      `;
    } else if (memoryTab === "tree") {
      const html = MODULES.map((m) => {
        const docs = DOCS.filter((d) => d.moduleId === m.id).filter(
          (d) => !q || `${d.code} ${d.fullTitle} ${d.keyFocus}`.toLowerCase().includes(q)
        );
        if (docs.length === 0) return "";
        const roundBadge = m.id === "HP1" ? "Vòng 1" : "Vòng 2";
        return `
          <div class="panel" style="margin-bottom:16px;">
            <div class="panel-head">
              <h3>[${roundBadge}] ${escapeHtml(m.shortName)}: ${escapeHtml(m.name)}</h3>
              <span class="badge badge-info">${docs.length} văn bản</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${docs
                .map((d) => {
                  const hardQs = ALL_QUESTIONS.filter((item) => item.docId === d.id && item.tier === "danh-do");
                  const allDocQs = ALL_QUESTIONS.filter((item) => item.docId === d.id);
                  const pdfHtml = renderPdfLinksHtml([d.id]);
                  return `
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; padding:12px; border:1px solid var(--border); border-radius:var(--radius-ctrl); background:var(--surface-subtle); flex-wrap:wrap;">
                      <div style="flex:1; min-width:260px;">
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                          <span class="doc-code">${escapeHtml(d.code)}</span>
                          <span class="badge badge-neutral">${escapeHtml(d.date)}</span>
                        </div>
                        <div style="font-weight:700; margin-top:4px;">${escapeHtml(d.fullTitle)}</div>
                        <p class="muted" style="margin-top:4px; font-size:0.86rem;">${escapeHtml(d.keyFocus)}</p>
                        ${pdfHtml ? `<div class="pdf-links-row">${pdfHtml}</div>` : ""}
                      </div>
                      <div style="display:flex; flex-direction:column; gap:6px;">
                        <button class="btn btn-primary btn-xs" type="button" data-practice-doc="${d.id}" data-practice-tier="danh-do">Nâng cao (${hardQs.length} câu)</button>
                        <button class="btn btn-secondary btn-xs" type="button" data-practice-doc="${d.id}" data-practice-tier="ALL">Tất cả (${allDocQs.length} câu)</button>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      }).join("");
      container.innerHTML = html || `<div class="panel muted">Không tìm thấy văn bản nào khớp từ khóa.</div>`;
    }
  }

  // =========================================================
  // 6. HISTORY & BACKUP
  // =========================================================
  function renderHistoryView() {
    const wrap = $("historyTableWrap");
    if (!state.history || state.history.length === 0) {
      wrap.innerHTML = `<p class="muted" style="margin-top:12px;">Chưa có bài làm nào được nộp. Hãy làm thử một bộ đề hoặc đề thi thử Vòng 1 / Vòng 2 để xem thống kê tại đây.</p>`;
      return;
    }

    wrap.innerHTML = `
      <div class="history-table-desktop" style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Bài kiểm tra</th>
              <th>Chế độ</th>
              <th>Kết quả</th>
              <th>Điểm (10)</th>
              <th>Thời lượng</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${state.history
              .map(
                (h) => `
                  <tr>
                    <td>${escapeHtml(formatDateTime(h.date))}</td>
                    <td><strong>${escapeHtml(h.title)}</strong></td>
                    <td><span class="badge ${h.mode === "exam" ? "badge-warn" : "badge-info"}">${h.mode === "exam" ? "Thi thử" : "Luyện tập"}</span></td>
                    <td>${h.correct}/${h.total} (${h.percent}%)</td>
                    <td><strong>${Number(h.score10).toFixed(1)}</strong></td>
                    <td>${formatTime(h.durationSec)}</td>
                    <td>
                      ${
                        h.wrongQIds && h.wrongQIds.length > 0
                          ? `<button class="btn btn-secondary btn-xs" type="button" data-retry-history="${h.id}">Ôn lại ${h.wrongQIds.length} câu sai</button>`
                          : `<span class="badge badge-ok">100% đúng</span>`
                      }
                    </td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="history-mobile-list">
        ${state.history
          .map(
            (h) => `
              <article class="hist-card">
                <div class="hist-card-top">
                  <span>${escapeHtml(formatDateTime(h.date))}</span>
                  <span class="badge ${h.mode === "exam" ? "badge-warn" : "badge-info"}">${h.mode === "exam" ? "Thi thử" : "Luyện tập"}</span>
                </div>
                <div class="hist-card-title">${escapeHtml(h.title)}</div>
                <div class="hist-card-foot">
                  <div>
                    <strong>${Number(h.score10).toFixed(1)} điểm</strong>
                    <span class="muted"> · ${h.correct}/${h.total} (${h.percent}%) · ${formatTime(h.durationSec)}</span>
                  </div>
                  ${
                    h.wrongQIds && h.wrongQIds.length > 0
                      ? `<button class="btn btn-secondary btn-xs" type="button" data-retry-history="${h.id}">Ôn ${h.wrongQIds.length} câu sai</button>`
                      : `<span class="badge badge-ok">100% đúng</span>`
                  }
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    `;
  }

  function exportProgress() {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `on-thi-cntt-hang3-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file sao lưu tiến độ ôn tập.");
  }

  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object") throw new Error("Invalid");
        state = Object.assign(createDefaultState(), parsed);
        applyFontSize(state.fontSize || "normal");
        saveState();
        switchView(currentView);
        showToast("Đã khôi phục tiến độ ôn tập thành công!");
      } catch (e) {
        showToast("File sao lưu không hợp lệ.");
      }
    };
    reader.readAsText(file);
  }

  // =========================================================
  // EVENT BINDING
  // =========================================================
  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => switchView(el.dataset.nav));
    });

    $("quickWrongBtn").addEventListener("click", () => {
      const qs = state.wrongIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
      if (qs.length === 0) {
        showToast("Tuyệt vời! Hiện chưa có câu sai nào cần ôn lại.");
        return;
      }
      startExamSession({
        title: `Ôn lại Ngân hàng câu hay sai (${qs.length} câu)`,
        mode: "practice",
        questions: qs,
        shuffleQuestions: true,
        shuffleOptions: true
      });
    });

    $("heroMockV1Btn").addEventListener("click", () => startMockRoundExam(1));
    $("heroMockV2Btn").addEventListener("click", () => startMockRoundExam(2));
    $("heroInterviewBtn").addEventListener("click", () => switchView("interview"));

    $("resumeSessionBtn").addEventListener("click", () => {
      lastResultReport = null;
      switchView("exam");
    });

    $("discardSessionBtn").addEventListener("click", () => {
      if (window.confirm("Hủy phiên làm bài đang dở? (Các câu đã chấm trong chế độ luyện tập vẫn giữ nguyên trong thống kê.)")) {
        state.activeSession = null;
        saveState();
        renderDashboard();
      }
    });

    $("cfgTier").addEventListener("change", updateCustomFormAvailable);
    $("cfgRound").addEventListener("change", syncCfgDocOptions);
    $("cfgModule").addEventListener("change", syncCfgDocOptions);
    $("cfgDoc").addEventListener("change", updateCustomFormAvailable);
    $("cfgTrapType").addEventListener("change", updateCustomFormAvailable);
    $("cfgLevel").addEventListener("change", updateCustomFormAvailable);

    $("customExamForm").addEventListener("submit", (e) => {
      e.preventDefault();
      let pool = getFilteredCustomQuestions();
      if (pool.length === 0) {
        showToast("Không có câu hỏi nào phù hợp với bộ lọc.");
        return;
      }
      const shuffleQ = $("cfgShuffleQ").checked;
      const shuffleOpt = $("cfgShuffleOpt").checked;
      const countVal = $("cfgCount").value;
      const mode = $("cfgMode").value;
      const tier = $("cfgTier").value;
      const round = $("cfgRound").value;

      if (shuffleQ) pool = shuffleArray(pool);
      if (countVal !== "ALL") {
        pool = pool.slice(0, Math.min(Number(countVal), pool.length));
      }

      const modId = $("cfgModule").value;
      const docId = $("cfgDoc").value;
      const tierLabel = tier === "danh-do" ? "Nâng cao" : tier === "nen-tang" ? "Nền tảng" : "Tổng hợp";
      const scopeName =
        docId !== "ALL"
          ? DOC_MAP[docId]?.shortTitle
          : modId !== "ALL"
            ? MOD_MAP[modId]?.name
            : round === "1"
              ? "Vòng 1 (7 VB)"
              : round === "2"
                ? "Vòng 2 (14 VB)"
                : "Cả 2 Vòng";

      startExamSession({
        title: `Đề ${tierLabel}: ${scopeName} (${pool.length} câu)`,
        mode,
        examTag: round === "1" && pool.length === 60 && mode === "exam" ? "mock-v1" : "",
        questions: pool,
        shuffleQuestions: false,
        shuffleOptions: shuffleOpt
      });
    });

    $("launchWrongBankBtn").addEventListener("click", () => $("quickWrongBtn").click());
    $("launchFlagBankBtn").addEventListener("click", () => {
      const qs = state.flaggedIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
      if (qs.length === 0) {
        showToast("Bạn chưa đánh dấu câu hỏi nào.");
        return;
      }
      startExamSession({
        title: `Ôn lại Câu đã đánh dấu (${qs.length} câu)`,
        mode: "practice",
        questions: qs,
        shuffleQuestions: false,
        shuffleOptions: true
      });
    });

    document.body.addEventListener("click", (e) => {
      const tierBtn = e.target.closest("[data-dash-tier]");
      if (tierBtn) {
        dashTier = tierBtn.dataset.dashTier;
        renderDashboard();
        return;
      }

      const roundBtn = e.target.closest("[data-dash-round]");
      if (roundBtn) {
        dashRound = roundBtn.dataset.dashRound;
        renderDashboard();
        return;
      }

      const setBtn = e.target.closest("[data-launch-set]");
      if (setBtn) {
        startSetById(setBtn.dataset.launchSet, setBtn.dataset.launchMode || "practice");
        return;
      }

      const quickSetBtn = e.target.closest("[data-quick-set]");
      if (quickSetBtn) {
        startSetById(quickSetBtn.dataset.quickSet, quickSetBtn.dataset.quickMode || "practice");
        return;
      }

      const docBtn = e.target.closest("[data-practice-doc]");
      if (docBtn) {
        const docId = docBtn.dataset.practiceDoc;
        const doc = DOC_MAP[docId];
        const tierPref = docBtn.dataset.practiceTier || dashTier;
        startPracticeByDocIds([docId], doc ? `Luyện tập: ${doc.code} – ${doc.shortTitle}` : docId, tierPref);
        return;
      }

      const dayDocsBtn = e.target.closest("[data-practice-day-docs]");
      if (dayDocsBtn) {
        const ids = dayDocsBtn.dataset.practiceDayDocs.split(",").filter(Boolean);
        startPracticeByDocIds(ids, dayDocsBtn.dataset.dayTitle, "ALL");
        return;
      }

      const optBtn = e.target.closest("[data-option-idx]");
      if (optBtn && !optBtn.disabled) {
        selectOption(Number(optBtn.dataset.optionIdx));
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-idx]");
      if (jumpBtn && state.activeSession) {
        state.activeSession.currentIndex = Number(jumpBtn.dataset.jumpIdx);
        saveState();
        renderCurrentQuestion();
        renderQuestionNavigator();
        setExamDrawerOpen(false);
        return;
      }

      const docModBtn = e.target.closest("[data-doc-mod]");
      if (docModBtn) {
        docsMatrixModFilter = docModBtn.dataset.docMod;
        renderDashboard();
        return;
      }

      const navFBtn = e.target.closest("[data-nav-filter]");
      if (navFBtn) {
        navFilter = navFBtn.dataset.navFilter;
        document.querySelectorAll("#navFilters .pill").forEach((p) => p.classList.toggle("active", p === navFBtn));
        renderQuestionNavigator();
        return;
      }

      const revFBtn = e.target.closest("[data-rev-filter]");
      if (revFBtn && lastResultReport) {
        reviewFilter = revFBtn.dataset.revFilter;
        renderReviewItems(lastResultReport);
        return;
      }

      const pvJumpBtn = e.target.closest("[data-pv-jump]");
      if (pvJumpBtn) {
        pvIndex = Number(pvJumpBtn.dataset.pvJump);
        pvRevealed = false;
        $("pvScratchpad").value = "";
        resetPvTimer();
        renderInterviewView();
        return;
      }

      const pvRateBtn = e.target.closest("[data-pv-rate]");
      if (pvRateBtn && pvFiltered[pvIndex]) {
        const card = pvFiltered[pvIndex];
        state.interviewRatings[card.id] = pvRateBtn.dataset.pvRate;
        saveState();
        renderInterviewView();
        showToast(`Đã lưu mức đánh giá: ${RATE_LABELS[pvRateBtn.dataset.pvRate]}`);
        return;
      }

      const planBtn = e.target.closest("[data-select-plan]");
      if (planBtn) {
        state.planSelection = planBtn.dataset.selectPlan;
        saveState();
        renderPlanView();
        return;
      }

      const memBtn = e.target.closest("[data-mem-tab]");
      if (memBtn) {
        memoryTab = memBtn.dataset.memTab;
        renderMemoryView();
        return;
      }

      const retryHistBtn = e.target.closest("[data-retry-history]");
      if (retryHistBtn) {
        const entry = state.history.find((h) => h.id === retryHistBtn.dataset.retryHistory);
        if (entry && entry.wrongQIds) {
          const qs = entry.wrongQIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
          startExamSession({
            title: `Ôn câu sai từ: ${entry.title}`,
            mode: "practice",
            questions: qs,
            shuffleQuestions: true,
            shuffleOptions: true
          });
        }
      }
    });

    document.body.addEventListener("change", (e) => {
      if (e.target.matches("[data-task-id]")) {
        const id = e.target.dataset.taskId;
        if (e.target.checked) state.completedTasks[id] = true;
        else delete state.completedTasks[id];
        saveState();
        renderPlanView();
      }
    });

    $("examBackBtn").addEventListener("click", () => {
      stopExamTimer();
      switchView("dashboard");
    });

    $("flagQuestionBtn").addEventListener("click", toggleCurrentFlag);

    $("prevQuestionBtn").addEventListener("click", () => {
      if (!state.activeSession || state.activeSession.currentIndex <= 0) return;
      state.activeSession.currentIndex--;
      saveState();
      renderCurrentQuestion();
      renderQuestionNavigator();
    });

    $("nextQuestionBtn").addEventListener("click", () => {
      if (!state.activeSession) return;
      if (state.activeSession.currentIndex < state.activeSession.items.length - 1) {
        state.activeSession.currentIndex++;
        saveState();
        renderCurrentQuestion();
        renderQuestionNavigator();
      } else {
        submitActiveSession();
      }
    });

    $("submitExamBtn").addEventListener("click", submitActiveSession);

    $("fontSizeBtn").addEventListener("click", () => {
      const order = ["normal", "large", "xlarge"];
      const labels = { normal: "Cỡ chữ: Vừa", large: "Cỡ chữ: Lớn (thoải mái)", xlarge: "Cỡ chữ: Rất lớn" };
      const next = order[(order.indexOf(state.fontSize || "normal") + 1) % order.length];
      state.fontSize = next;
      applyFontSize(next);
      saveState();
      showToast(labels[next]);
    });

    $("mPrevBtn").addEventListener("click", () => $("prevQuestionBtn").click());
    $("mNextBtn").addEventListener("click", () => $("nextQuestionBtn").click());
    $("mFlagBtn").addEventListener("click", toggleCurrentFlag);
    $("mDrawerBtn").addEventListener("click", () => setExamDrawerOpen(true));
    $("closeNavDrawerBtn").addEventListener("click", () => setExamDrawerOpen(false));
    $("navDrawerBackdrop").addEventListener("click", () => setExamDrawerOpen(false));

    $("pvToggleFiltersBtn").addEventListener("click", () => {
      const box = $("pvToolbarFilters");
      const open = box.classList.toggle("mobile-open");
      $("pvToggleFiltersBtn").setAttribute("aria-expanded", String(open));
      $("pvToggleFiltersBtn").textContent = open ? "Ẩn bộ lọc" : "Bộ lọc & Tìm kiếm";
    });

    function bindHorizontalSwipe(el, onLeft, onRight) {
      if (!el) return;
      let startX = 0;
      let startY = 0;
      let tracking = false;
      el.addEventListener(
        "touchstart",
        (ev) => {
          if (ev.touches.length !== 1) return;
          if (["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;
          startX = ev.touches[0].clientX;
          startY = ev.touches[0].clientY;
          tracking = true;
        },
        { passive: true }
      );
      el.addEventListener(
        "touchend",
        (ev) => {
          if (!tracking) return;
          tracking = false;
          const dx = ev.changedTouches[0].clientX - startX;
          const dy = ev.changedTouches[0].clientY - startY;
          if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
            if (dx < 0) onLeft();
            else onRight();
          }
        },
        { passive: true }
      );
    }

    bindHorizontalSwipe(
      $("questionCard"),
      () => {
        if (state.activeSession && state.activeSession.currentIndex < state.activeSession.items.length - 1) $("nextQuestionBtn").click();
      },
      () => {
        if (state.activeSession && state.activeSession.currentIndex > 0) $("prevQuestionBtn").click();
      }
    );
    bindHorizontalSwipe(
      $("pvCard"),
      () => {
        if (pvIndex < pvFiltered.length - 1) $("pvNextBtn").click();
      },
      () => {
        if (pvIndex > 0) $("pvPrevBtn").click();
      }
    );

    $("retryWrongBtn").addEventListener("click", () => {
      if (!lastResultReport || !lastResultReport.wrongQIds.length) return;
      const qs = lastResultReport.wrongQIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
      startExamSession({
        title: `Làm lại câu sai (${qs.length} câu)`,
        mode: "practice",
        questions: qs,
        shuffleQuestions: true,
        shuffleOptions: true
      });
    });

    $("reviewAllAnswersBtn").addEventListener("click", () => {
      if (!lastResultReport) return;
      reviewFilter = "all";
      renderReviewItems(lastResultReport);
      $("resReviewSection").scrollIntoView({ behavior: "smooth" });
    });

    $("resultBackDashBtn").addEventListener("click", () => {
      lastResultReport = null;
      switchView("dashboard");
    });

    $("pvFilterRound").addEventListener("change", filterInterviewCards);
    $("pvFilterModule").addEventListener("change", filterInterviewCards);
    $("pvFilterDifficulty").addEventListener("change", filterInterviewCards);
    $("pvFilterStatus").addEventListener("change", filterInterviewCards);
    $("pvSearchInput").addEventListener("input", filterInterviewCards);

    $("pvRandomBtn").addEventListener("click", () => {
      if (pvFiltered.length === 0) return;
      pvIndex = Math.floor(Math.random() * pvFiltered.length);
      pvRevealed = false;
      $("pvScratchpad").value = "";
      resetPvTimer();
      renderInterviewView();
      showToast(`Đã bốc ngẫu nhiên thẻ ${pvFiltered[pvIndex].id}`);
    });

    $("pvRevealBtn").addEventListener("click", () => {
      pvRevealed = !pvRevealed;
      if (pvRevealed) stopPvTimer();
      renderInterviewView();
    });

    $("pvPrevBtn").addEventListener("click", () => {
      if (pvIndex <= 0) return;
      pvIndex--;
      pvRevealed = false;
      $("pvScratchpad").value = "";
      resetPvTimer();
      renderInterviewView();
    });

    $("pvNextBtn").addEventListener("click", () => {
      if (pvIndex >= pvFiltered.length - 1) return;
      pvIndex++;
      pvRevealed = false;
      $("pvScratchpad").value = "";
      resetPvTimer();
      renderInterviewView();
    });

    $("pvTimerDuration").addEventListener("change", resetPvTimer);
    $("pvTimerToggleBtn").addEventListener("click", togglePvTimer);
    $("pvTimerResetBtn").addEventListener("click", resetPvTimer);

    $("targetExamDate").addEventListener("change", (e) => {
      state.targetExamDate = e.target.value;
      saveState();
      renderPlanView();
    });

    $("memorySearchInput").addEventListener("input", (e) => {
      memoryQuery = e.target.value || "";
      renderMemoryView();
    });

    $("exportDataBtn").addEventListener("click", exportProgress);
    $("importDataInput").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        importProgress(e.target.files[0]);
        e.target.value = "";
      }
    });
    $("resetDataBtn").addEventListener("click", () => {
      if (window.confirm("Xóa toàn bộ tiến độ, lịch sử điểm, câu sai và đánh dấu để bắt đầu lại từ đầu?")) {
        state = createDefaultState();
        lastResultReport = null;
        applyFontSize("normal");
        saveState();
        renderDashboard();
        renderHistoryView();
        showToast("Đã đặt lại toàn bộ dữ liệu ôn tập.");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (currentView !== "exam" || !state.activeSession || lastResultReport) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

      const key = e.key.toLowerCase();
      if (key === "1" || key === "a") selectOption(0);
      else if (key === "2" || key === "b") selectOption(1);
      else if (key === "3" || key === "c") selectOption(2);
      else if (key === "4" || key === "d") selectOption(3);
      else if (key === "arrowleft") $("prevQuestionBtn").click();
      else if (key === "arrowright") $("nextQuestionBtn").click();
      else if (key === "f") toggleCurrentFlag();
    });
  }

  function init() {
    applyFontSize(state.fontSize || "normal");
    populateCustomFilters();
    bindEvents();
    resetPvTimer();
    renderDashboard();
  }

  init();
})();
