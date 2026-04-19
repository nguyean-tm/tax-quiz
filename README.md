# 🧾 Tax Quiz

A 30-question interactive quiz covering U.S. federal tax fundamentals — no build step, no dependencies, just open `index.html`.

## Topics covered

| # | Topic |
|---|-------|
| 1–5 | Basics — standard deduction, Form 1040, FICA, corporate rate, retirement accounts |
| 6–10 | Filing deadlines, capital gains, W-2, IRA limits, AMT |
| 11–15 | Tax-exempt income, progressive system, AGI, self-employment tax, refundable credits |
| 16–20 | IRS penalties, Section 179, marriage penalty, 1099-NEC, deductions vs. credits |
| 21–25 | Record retention, filing status, basis, above-the-line deductions, Social Security wage base |
| 26–30 | HSAs, tax evasion, kiddie tax, offer in compromise, Roth IRA rules |

## How to run

```bash
# Any static server works, e.g.:
npx serve .
# or
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

> Uses ES modules (`type="module"`), so a local server is required (opening `file://` directly won't work in most browsers).

## File layout

```
index.html   — markup & shell
style.css    — all styling (no framework)
questions.js — 30 Q&A objects with explanations (ES module)
quiz.js      — state machine, DOM rendering, scoring (ES module)
```

## Quiz features

- **Progress bar** — tracks position through all 30 questions
- **Instant feedback** — correct answer highlighted in green, wrong in red
- **Explanations** — shown after every answer
- **Results screen** — final score, percentage, grade message, full review of every question
- **Restart** — play again without reloading the page
- **Accessible** — `aria-live`, `role="progressbar"`, disabled state on answered buttons
