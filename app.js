// Ícones SVG minimalistas (sem emojis)
const ICONS = {
  grid: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  tooth: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5C5 3.5 3.5 5.4 3.5 8c0 2.5 1 4.8 1.7 7.5.5 1.9 1.1 5 2.4 5 1 0 1.4-1.7 2-3.4.5-1.3 1.2-2.1 2.4-2.1s1.9.8 2.4 2.1c.6 1.7 1 3.4 2 3.4 1.3 0 1.9-3.1 2.4-5 .7-2.7 1.7-5 1.7-7.5 0-2.6-1.5-4.5-3.5-4.5-1.6 0-2.7.9-5 .9s-3.4-.9-5-.9Z"/></svg>`,
  maxila: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16c0-5.5 3.6-10 8-10s8 4.5 8 10"/><path d="M8 16v-3a4 4 0 0 1 8 0v3"/><line x1="3" y1="16" x2="21" y2="16"/></svg>`,
  mandibula: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8c0 5.5 3.6 10 8 10s8-4.5 8-10"/><path d="M8 8v3a4 4 0 0 0 8 0V8"/><line x1="3" y1="8" x2="21" y2="8"/></svg>`,
  oclusal: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V11a7 7 0 0 1 14 0v8"/><path d="M9 19v-7a3 3 0 0 1 6 0v7"/></svg>`,
  exam: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>`,
  profile: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4.5"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  cross: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  flame: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  layers: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  undo: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
  eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  retry: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`
};

// Estado e lógica do Quiz de Anatomia Radiográfica
const state = {
  selectedCategory: "todos",
  selectedMode: "choice", // 'choice' | 'type' | 'mixed'
  selectedCount: "20",
  deck: [],
  currentIndex: 0,
  currentMode: "choice",
  score: 0,
  streak: 0,
  bestStreak: 0,
  answered: false,
  showingRevealImg: false,
  history: [],
  imgFilter: { contrast: 100, brightness: 100, invert: false },
  atlasBlur: false,
  globalStats: { total: 0, correct: 0 }
};

// Carregar estatísticas globais
try {
  const saved = JSON.parse(localStorage.getItem("radio_quiz_stats_v1"));
  if (saved && typeof saved.total === "number") state.globalStats = saved;
} catch (_) {}

function saveGlobalStats() {
  try {
    localStorage.setItem("radio_quiz_stats_v1", JSON.stringify(state.globalStats));
  } catch (_) {}
  updateGlobalStatsUI();
}

function updateGlobalStatsUI() {
  document.getElementById("statTotal").textContent = state.globalStats.total;
  const acc = state.globalStats.total
    ? Math.round((state.globalStats.correct / state.globalStats.total) * 100)
    : 0;
  document.getElementById("statAcc").textContent = `${acc}%`;
}

// Normalização e comparação tolerante para o modo escrita
function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_/(),.]/g, " ")
    .replace(/\b(o|a|os|as|do|da|dos|das|de|e|ou)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function isTypedAnswerCorrect(userInput, question) {
  const normInput = normalizeText(userInput);
  if (!normInput || normInput.length < 2) return false;

  const candidates = [question.answer, ...(question.accepted || [])].map(normalizeText);
  for (const cand of candidates) {
    if (!cand) continue;
    if (normInput === cand) return true;
    const maxDist = cand.length >= 11 ? 2 : cand.length >= 6 ? 1 : 0;
    if (maxDist > 0 && levenshtein(normInput, cand) <= maxDist) return true;
  }
  return false;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getPoolByCategory(catId) {
  if (catId === "todos") return QUESTIONS;
  return QUESTIONS.filter((q) => q.category === catId);
}

function buildOptions(question) {
  const sameCat = QUESTIONS.filter(
    (q) => q.category === question.category && normalizeText(q.answer) !== normalizeText(question.answer)
  );
  const uniqueSame = [];
  const seen = new Set([normalizeText(question.answer)]);
  for (const q of shuffle(sameCat)) {
    const key = normalizeText(q.answer);
    if (!seen.has(key)) {
      seen.add(key);
      uniqueSame.push(q.answer);
    }
    if (uniqueSame.length === 3) break;
  }

  if (uniqueSame.length < 3) {
    for (const q of shuffle(QUESTIONS)) {
      const key = normalizeText(q.answer);
      if (!seen.has(key)) {
        seen.add(key);
        uniqueSame.push(q.answer);
      }
      if (uniqueSame.length === 3) break;
    }
  }

  return shuffle([question.answer, ...uniqueSame]);
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${viewId}`).classList.add("active");
  document.body.classList.toggle("in-quiz", viewId === "quiz");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === viewId);
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderHome() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = "";
  document.getElementById("totalBankBadge").textContent = `${QUESTIONS.length} questões`;

  CATEGORIES.forEach((cat) => {
    const count = getPoolByCategory(cat.id).length;
    const btn = document.createElement("button");
    btn.className = `cat-card ${state.selectedCategory === cat.id ? "selected" : ""}`;
    btn.innerHTML = `
      <span class="cat-icon-box">${ICONS[cat.icon] || ICONS.grid}</span>
      <div>
        <span class="cat-name">${cat.label}</span>
        <span class="cat-count">${count} questões</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.selectedCategory = cat.id;
      renderHome();
    });
    grid.appendChild(btn);
  });
}

function startQuiz(customDeck = null) {
  let pool = customDeck ? [...customDeck] : shuffle(getPoolByCategory(state.selectedCategory));
  if (!customDeck && state.selectedCount !== "all") {
    pool = pool.slice(0, Number(state.selectedCount));
  }

  state.deck = pool;
  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.history = [];

  showView("quiz");
  renderQuestion();
}

function resetImageFilters() {
  state.imgFilter = { contrast: 100, brightness: 100, invert: false };
  applyImageFilters();
}

function applyImageFilters() {
  const img = document.getElementById("questionImg");
  const { contrast, brightness, invert } = state.imgFilter;
  img.style.filter = `contrast(${contrast}%) brightness(${brightness}%) ${invert ? "invert(1)" : ""}`;
  document.getElementById("btnContrast").classList.toggle("active", contrast > 100);
  document.getElementById("btnBright").classList.toggle("active", brightness > 100);
  document.getElementById("btnInvert").classList.toggle("active", invert);
}

function setToggleRevealBtnLabel(q, showingReveal) {
  const btn = document.getElementById("btnToggleRevealImg");
  if (showingReveal) {
    btn.innerHTML = `${ICONS.undo}<span>Voltar à questão</span>`;
  } else if (q.category === "cefalometrica") {
    btn.innerHTML = `${ICONS.layers}<span>Ver telerradiografia real</span>`;
  } else {
    btn.innerHTML = `${ICONS.layers}<span>Ver destaque anatômico</span>`;
  }
}

function updateStreakBadge() {
  const streakBadge = document.getElementById("quizStreakBadge");
  if (state.streak >= 2) {
    streakBadge.innerHTML = `${ICONS.flame}<span>${state.streak} em sequência</span>`;
    streakBadge.classList.remove("hidden");
  } else {
    streakBadge.classList.add("hidden");
  }
}

function renderQuestion() {
  const q = state.deck[state.currentIndex];
  state.answered = false;
  state.showingRevealImg = false;
  resetImageFilters();

  if (state.selectedMode === "mixed") {
    state.currentMode = state.currentIndex % 2 === 0 ? "choice" : "type";
  } else {
    state.currentMode = state.selectedMode;
  }

  const total = state.deck.length;
  document.getElementById("quizProgressText").textContent = `Questão ${state.currentIndex + 1} / ${total}`;
  document.getElementById("quizScoreText").textContent = `Acertos: ${state.score}`;
  document.getElementById("progressFill").style.width = `${(state.currentIndex / total) * 100}%`;
  document.getElementById("quizModeBadge").textContent =
    state.currentMode === "choice" ? "Múltipla Escolha" : "Modo Escrita";

  updateStreakBadge();

  document.getElementById("examTag").textContent = q.exam;
  const stage = document.getElementById("viewerStage");
  stage.classList.toggle("light-bg", q.category === "cefalometrica");
  document.getElementById("questionImg").src = q.image;

  const toggleRevealBtn = document.getElementById("btnToggleRevealImg");
  toggleRevealBtn.classList.add("hidden");
  document.getElementById("viewerHintBar").classList.remove("has-reveal");
  setToggleRevealBtnLabel(q, false);

  // Recolher barra de filtros no mobile ao trocar de questão
  document.getElementById("viewerControls").classList.remove("open");
  document.getElementById("btnToggleFilters").classList.remove("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  document.getElementById("questionPrompt").textContent = q.prompt;

  const fb = document.getElementById("feedbackBox");
  fb.classList.add("hidden");
  fb.classList.remove("correct", "wrong");

  const choicesEl = document.getElementById("choicesContainer");
  const typeForm = document.getElementById("typeForm");
  const hintBox = document.getElementById("hintBox");
  hintBox.classList.add("hidden");

  if (state.currentMode === "choice") {
    choicesEl.classList.remove("hidden");
    typeForm.classList.add("hidden");
    choicesEl.innerHTML = "";

    const options = buildOptions(q);
    options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.dataset.option = opt;
      btn.innerHTML = `<span class="choice-key">${idx + 1}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => handleChoiceAnswer(opt, btn));
      choicesEl.appendChild(btn);
    });
  } else {
    choicesEl.classList.add("hidden");
    typeForm.classList.remove("hidden");
    const input = document.getElementById("typeInput");
    input.value = "";
    input.disabled = false;
    document.getElementById("submitTypeBtn").disabled = false;
    document.getElementById("hintBtn").disabled = false;
    document.getElementById("skipBtn").disabled = false;
    if (window.innerWidth > 768) {
      setTimeout(() => input.focus(), 50);
    }
  }
}

function handleChoiceAnswer(selectedOption, clickedBtn) {
  if (state.answered) return;
  const q = state.deck[state.currentIndex];
  const isCorrect = normalizeText(selectedOption) === normalizeText(q.answer);

  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.disabled = true;
    if (normalizeText(btn.dataset.option) === normalizeText(q.answer)) {
      btn.classList.add("correct");
    } else if (btn === clickedBtn && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  finishQuestion(isCorrect, selectedOption);
}

function handleTypeSubmit(e) {
  e.preventDefault();
  if (state.answered) return;
  const input = document.getElementById("typeInput");
  const val = input.value.trim();
  if (!val) return;

  const q = state.deck[state.currentIndex];
  const isCorrect = isTypedAnswerCorrect(val, q);
  input.disabled = true;
  document.getElementById("submitTypeBtn").disabled = true;
  document.getElementById("hintBtn").disabled = true;
  document.getElementById("skipBtn").disabled = true;

  finishQuestion(isCorrect, val);
}

function handleSkipType() {
  if (state.answered) return;
  const input = document.getElementById("typeInput");
  input.disabled = true;
  document.getElementById("submitTypeBtn").disabled = true;
  document.getElementById("hintBtn").disabled = true;
  document.getElementById("skipBtn").disabled = true;
  finishQuestion(false, "Não respondida");
}

function showHint() {
  const q = state.deck[state.currentIndex];
  const words = q.answer.split(" ");
  const masked = words
    .map((w) => (w.length <= 2 ? w : w[0] + "•".repeat(w.length - 1)))
    .join("  ");
  const hintBox = document.getElementById("hintBox");
  hintBox.textContent = `Dica (${words.length} ${words.length > 1 ? "palavras" : "palavra"}): ${masked}`;
  hintBox.classList.remove("hidden");
}

function finishQuestion(isCorrect, userAnswer) {
  state.answered = true;
  const q = state.deck[state.currentIndex];

  if (isCorrect) {
    state.score++;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
  } else {
    state.streak = 0;
  }

  state.globalStats.total++;
  if (isCorrect) state.globalStats.correct++;
  saveGlobalStats();

  state.history.push({ question: q, userAnswer, isCorrect });

  document.getElementById("quizScoreText").textContent = `Acertos: ${state.score}`;
  updateStreakBadge();

  const fb = document.getElementById("feedbackBox");
  fb.classList.remove("hidden", "correct", "wrong");
  fb.classList.add(isCorrect ? "correct" : "wrong");

  document.getElementById("feedbackStatus").innerHTML = isCorrect
    ? `${ICONS.check}<span>Resposta Correta</span>`
    : `${ICONS.cross}<span>Gabarito</span>`;
  document.getElementById("feedbackAnswer").textContent = q.answer;
  document.getElementById("feedbackExp").textContent = q.explanation;

  const nextBtn = document.getElementById("nextQuestionBtn");
  nextBtn.textContent =
    state.currentIndex + 1 < state.deck.length
      ? "Próxima Questão (Enter)"
      : "Ver Resultado Final (Enter)";

  if (q.revealImage) {
    document.getElementById("btnToggleRevealImg").classList.remove("hidden");
    document.getElementById("viewerHintBar").classList.add("has-reveal");
  }

  // No celular, garantir que o feedback e o botão de avançar fiquem visíveis
  if (window.innerWidth <= 768) {
    setTimeout(() => {
      fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  }
}

function nextQuestion() {
  if (!state.answered) return;
  if (state.currentIndex + 1 < state.deck.length) {
    state.currentIndex++;
    renderQuestion();
  } else {
    renderResults();
  }
}

function renderResults() {
  showView("results");
  const total = state.deck.length;
  const wrongCount = total - state.score;
  const pct = Math.round((state.score / total) * 100);

  document.getElementById("resPercent").textContent = `${pct}%`;
  document.getElementById("resCorrect").textContent = state.score;
  document.getElementById("resWrong").textContent = wrongCount;
  document.getElementById("resStreak").textContent = state.bestStreak;

  let msg = "Continue praticando e revise os pontos abaixo.";
  if (pct >= 90) msg = "Excelente desempenho. Domínio sólido das estruturas.";
  else if (pct >= 75) msg = "Ótimo resultado. Vale revisar os poucos erros abaixo.";
  else if (pct >= 50) msg = "Bom progresso. Refaça as questões erradas para consolidar.";
  document.getElementById("resMessage").textContent = msg;

  const wrongQuestions = state.history.filter((h) => !h.isCorrect).map((h) => h.question);
  const retryBtn = document.getElementById("retryWrongBtn");
  if (wrongQuestions.length > 0) {
    retryBtn.classList.remove("hidden");
    retryBtn.innerHTML = `${ICONS.retry}<span>Refazer as ${wrongQuestions.length} que errei</span>`;
    retryBtn.onclick = () => startQuiz(shuffle(wrongQuestions));
  } else {
    retryBtn.classList.add("hidden");
  }

  const list = document.getElementById("reviewList");
  list.innerHTML = "";
  state.history.forEach((item) => {
    const div = document.createElement("div");
    div.className = `review-item ${item.isCorrect ? "ok" : "err"}`;
    div.innerHTML = `
      <img class="review-thumb" src="${item.question.image}" alt="${item.question.answer}" />
      <div class="review-info">
        <h4><span class="status-dot ${item.isCorrect ? "ok" : "err"}"></span>${item.question.answer}</h4>
        <p>${item.question.exam}</p>
        ${!item.isCorrect ? `<p style="color:#fda4af;">Sua resposta: ${item.userAnswer}</p>` : ""}
      </div>
    `;
    div.querySelector("img").addEventListener("click", () => openZoom(item.question.image));
    list.appendChild(div);
  });
}

// ==================== ATLAS / REVISÃO ====================
function updateAtlasBlurBtn() {
  const btn = document.getElementById("toggleBlurBtn");
  btn.innerHTML = state.atlasBlur
    ? `${ICONS.eye}<span>Mostrar todos os nomes</span>`
    : `${ICONS.eyeOff}<span>Ocultar nomes</span>`;
}

function initAtlas() {
  const select = document.getElementById("atlasCategory");
  select.innerHTML = "";
  CATEGORIES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.label;
    select.appendChild(opt);
  });
  updateAtlasBlurBtn();
  renderAtlas();
}

function renderAtlas() {
  const cat = document.getElementById("atlasCategory").value;
  const query = normalizeText(document.getElementById("atlasSearch").value);
  const grid = document.getElementById("atlasGrid");
  grid.innerHTML = "";

  const filtered = getPoolByCategory(cat).filter((q) => {
    if (!query) return true;
    return (
      normalizeText(q.answer).includes(query) ||
      normalizeText(q.exam).includes(query) ||
      normalizeText(q.explanation).includes(query)
    );
  });

  filtered.forEach((q) => {
    const card = document.createElement("div");
    card.className = "atlas-card";
    card.innerHTML = `
      <div class="atlas-img-wrap ${q.category === "cefalometrica" ? "light-bg" : ""}">
        <img src="${q.image}" alt="${q.answer}" loading="lazy" />
      </div>
      <div class="atlas-body">
        <span class="atlas-cat">${q.exam}</span>
        <div class="atlas-answer ${state.atlasBlur ? "blurred" : ""}" title="Clique para revelar ou ocultar">${q.answer}</div>
        <p class="atlas-desc">${q.explanation}</p>
      </div>
    `;
    card.querySelector(".atlas-img-wrap").addEventListener("click", () => openZoom(q.image));
    card.querySelector(".atlas-answer").addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("blurred");
    });
    grid.appendChild(card);
  });
}

// Zoom modal
function openZoom(src) {
  const modal = document.getElementById("zoomModal");
  document.getElementById("zoomImg").src = src;
  modal.classList.add("open");
}

function closeZoom() {
  document.getElementById("zoomModal").classList.remove("open");
}

// ==================== EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", () => {
  updateGlobalStatsUI();
  renderHome();
  initAtlas();

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => showView(btn.dataset.tab));
  });
  document.getElementById("brandHome").addEventListener("click", () => showView("home"));

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  document.querySelectorAll(".count-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCount = btn.dataset.count;
      document.querySelectorAll(".count-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  document.getElementById("startQuizBtn").addEventListener("click", () => startQuiz());
  document.getElementById("exitQuizBtn").addEventListener("click", () => showView("home"));
  document.getElementById("nextQuestionBtn").addEventListener("click", nextQuestion);
  document.getElementById("restartSameBtn").addEventListener("click", () => startQuiz());
  document.getElementById("backHomeBtn").addEventListener("click", () => showView("home"));

  document.getElementById("typeForm").addEventListener("submit", handleTypeSubmit);
  document.getElementById("hintBtn").addEventListener("click", showHint);
  document.getElementById("skipBtn").addEventListener("click", handleSkipType);

  document.getElementById("btnContrast").addEventListener("click", () => {
    state.imgFilter.contrast = state.imgFilter.contrast >= 160 ? 100 : state.imgFilter.contrast + 20;
    applyImageFilters();
  });
  document.getElementById("btnBright").addEventListener("click", () => {
    state.imgFilter.brightness = state.imgFilter.brightness >= 150 ? 100 : state.imgFilter.brightness + 15;
    applyImageFilters();
  });
  document.getElementById("btnInvert").addEventListener("click", () => {
    state.imgFilter.invert = !state.imgFilter.invert;
    applyImageFilters();
  });
  document.getElementById("btnResetImg").addEventListener("click", resetImageFilters);

  document.getElementById("btnToggleFilters").addEventListener("click", () => {
    const controls = document.getElementById("viewerControls");
    const btn = document.getElementById("btnToggleFilters");
    const isOpen = controls.classList.toggle("open");
    btn.classList.toggle("active", isOpen);
  });

  document.getElementById("viewerStage").addEventListener("click", () => {
    openZoom(document.getElementById("questionImg").src);
  });

  document.getElementById("btnToggleRevealImg").addEventListener("click", () => {
    const q = state.deck[state.currentIndex];
    if (!q.revealImage) return;
    state.showingRevealImg = !state.showingRevealImg;
    const imgEl = document.getElementById("questionImg");
    const stage = document.getElementById("viewerStage");
    imgEl.src = state.showingRevealImg ? q.revealImage : q.image;
    if (q.category === "cefalometrica") {
      stage.classList.toggle("light-bg", !state.showingRevealImg);
    }
    setToggleRevealBtnLabel(q, state.showingRevealImg);
  });

  document.getElementById("atlasSearch").addEventListener("input", renderAtlas);
  document.getElementById("atlasCategory").addEventListener("change", renderAtlas);
  document.getElementById("toggleBlurBtn").addEventListener("click", () => {
    state.atlasBlur = !state.atlasBlur;
    updateAtlasBlurBtn();
    renderAtlas();
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeZoom);
  document.getElementById("zoomModal").addEventListener("click", (e) => {
    if (e.target.id === "zoomModal") closeZoom();
  });

  document.addEventListener("keydown", (e) => {
    if (document.getElementById("zoomModal").classList.contains("open")) {
      if (e.key === "Escape") closeZoom();
      return;
    }
    if (!document.getElementById("view-quiz").classList.contains("active")) return;

    if (state.answered && e.key === "Enter") {
      e.preventDefault();
      nextQuestion();
      return;
    }

    if (!state.answered && state.currentMode === "choice" && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btns = document.querySelectorAll(".choice-btn");
      if (btns[idx]) btns[idx].click();
    }
  });
});
