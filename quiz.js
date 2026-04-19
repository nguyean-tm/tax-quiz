import questions from "./questions.js";

// ── State ──────────────────────────────────────────────────────────────────
const state = {
  current: 0,
  score: 0,
  answered: false,
  results: [],       // { questionId, correct, chosen, correct_index }
};

// ── DOM refs ───────────────────────────────────────────────────────────────
const progressBar   = document.getElementById("progress-bar");
const progressText  = document.getElementById("progress-text");
const questionNum   = document.getElementById("question-number");
const questionText  = document.getElementById("question-text");
const optionsList   = document.getElementById("options-list");
const explanationEl = document.getElementById("explanation");
const explanationText = document.getElementById("explanation-text");
const nextBtn       = document.getElementById("next-btn");
const quizSection   = document.getElementById("quiz-section");
const resultsSection = document.getElementById("results-section");
const finalScore    = document.getElementById("final-score");
const finalMsg      = document.getElementById("final-message");
const reviewList    = document.getElementById("review-list");
const restartBtn    = document.getElementById("restart-btn");

// ── Render ─────────────────────────────────────────────────────────────────
function render() {
  const q = questions[state.current];
  const total = questions.length;

  // progress
  const pct = Math.round((state.current / total) * 100);
  progressBar.style.width = `${pct}%`;
  progressBar.setAttribute("aria-valuenow", pct);
  progressText.textContent = `Question ${state.current + 1} of ${total}`;
  questionNum.textContent  = `Q${state.current + 1}`;

  // question
  questionText.textContent = q.question;

  // options
  optionsList.innerHTML = "";
  q.options.forEach((opt, i) => {
    const li  = document.createElement("li");
    const btn = document.createElement("button");
    btn.className  = "option-btn";
    btn.textContent = opt;
    btn.dataset.index = i;
    btn.addEventListener("click", () => handleAnswer(i));
    li.appendChild(btn);
    optionsList.appendChild(li);
  });

  // hide explanation + next until answered
  explanationEl.hidden = true;
  nextBtn.hidden = true;
  state.answered = false;
}

// ── Answer handling ────────────────────────────────────────────────────────
function handleAnswer(chosenIndex) {
  if (state.answered) return;
  state.answered = true;

  const q       = questions[state.current];
  const correct = chosenIndex === q.answer;
  if (correct) state.score++;

  state.results.push({
    questionId:    q.id,
    question:      q.question,
    correct,
    chosen:        chosenIndex,
    correct_index: q.answer,
    explanation:   q.explanation,
  });

  // colour options
  optionsList.querySelectorAll(".option-btn").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer)    btn.classList.add("correct");
    if (i === chosenIndex && !correct) btn.classList.add("wrong");
  });

  // show explanation
  explanationText.textContent = q.explanation;
  explanationEl.hidden = false;

  // show next / finish
  nextBtn.textContent = state.current + 1 < questions.length ? "Next →" : "See Results";
  nextBtn.hidden = false;
}

// ── Navigation ─────────────────────────────────────────────────────────────
nextBtn.addEventListener("click", () => {
  state.current++;
  if (state.current < questions.length) {
    render();
  } else {
    showResults();
  }
});

// ── Results ────────────────────────────────────────────────────────────────
function showResults() {
  quizSection.hidden   = true;
  resultsSection.hidden = false;

  const pct = Math.round((state.score / questions.length) * 100);
  finalScore.textContent = `${state.score} / ${questions.length}  (${pct}%)`;

  let msg, emoji;
  if (pct === 100)       { emoji = "🏆"; msg = "Perfect score! You're a tax wizard."; }
  else if (pct >= 80)    { emoji = "🎉"; msg = "Great work — solid tax knowledge!"; }
  else if (pct >= 60)    { emoji = "📚"; msg = "Good effort. A little more study and you'll ace it."; }
  else if (pct >= 40)    { emoji = "💡"; msg = "Fair start — review the explanations below."; }
  else                   { emoji = "🔁"; msg = "Keep at it! Tax rules take time to learn."; }
  finalMsg.textContent = `${emoji}  ${msg}`;

  // review list
  reviewList.innerHTML = "";
  state.results.forEach((r, idx) => {
    const li = document.createElement("li");
    li.className = `review-item ${r.correct ? "review-correct" : "review-wrong"}`;
    li.innerHTML = `
      <strong>Q${idx + 1}. ${escHtml(r.question)}</strong><br>
      <span class="review-your-answer">Your answer: ${escHtml(questions[idx].options[r.chosen])}
        ${r.correct ? "✅" : "❌"}
      </span><br>
      ${!r.correct ? `<span class="review-correct-answer">Correct: ${escHtml(questions[idx].options[r.correct_index])}</span><br>` : ""}
      <span class="review-explanation">${escHtml(r.explanation)}</span>
    `;
    reviewList.appendChild(li);
  });
}

// ── Restart ────────────────────────────────────────────────────────────────
restartBtn.addEventListener("click", () => {
  state.current  = 0;
  state.score    = 0;
  state.answered = false;
  state.results  = [];
  resultsSection.hidden = true;
  quizSection.hidden    = false;
  render();
});

// ── Helpers ────────────────────────────────────────────────────────────────
function escHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── Boot ───────────────────────────────────────────────────────────────────
render();
