# Civil Service Reviewer Hub

A modern, interactive, client-side web application designed to help Philippine Civil Service Examination (CSE) examinees prepare for both **Career Service Professional** and **Sub-Professional** levels.

Built with **React 19 (Vite)**, **Tailwind CSS v4**, and **shadcn/ui**, featuring an animated owl mascot, timed mock exam simulations, rationalized answer keys, and local-first privacy.

## Key Features

- **912 Verified, Subject-Pure Questions** — Covers Verbal, Numerical, Analytical, Clerical, and General Information (1987 Constitution & RA 6713) across 3 reviewer editions (2026–2027 syllabi), all normalized to 4 choices (A–D) with detailed explanations.
- **Timed Mock Exams** — Realistic CSE pacing, 80% passing benchmark, automatic submission, and exit protection.
- **Practice & All Questions Mode** — Untimed review with instant rationales, Search by keyword, Choice Elimination (eye icon), Study Scratchpad, Bookmarks, and a **Mistakes Review Bank**.
- **Formula & Grammar Cheat Sheet** — Quick-reference modal for Math formulas, Grammar rules, 1987 Constitution, and RA 6713.
- **Weakest Subject Analytics & Daily Study Streak** — Tracks per-subject accuracy in Past Exams and daily study streaks in `localStorage`.
- **100% Local-First Privacy** — No account required; all history, bookmarks, notes, and streaks stay in your browser.

## Tech Stack

- **Frontend:** React 19, Vite, React Router v7, Tailwind CSS v4, shadcn/ui, Lucide React
- **Deployment:** Vercel (Static / Client-Side)

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

To build for production:

```bash
cd frontend
npm run build
```

## Project Structure

```text
cse-reviewer/
├── frontend/
│   ├── public/assets/         # Backgrounds & animated owl mascot layers
│   └── src/
│       ├── components/        # Navbar, Footer, CheatSheetModal, shadcn/ui
│       ├── data/              # seedData.json (912 verified questions)
│       ├── pages/             # Home, Reviewers, Levels, Subjects, Exam, Practice, Results, History, About
│       ├── services/          # store.js, streak.js, mistakes.js
│       └── styles/            # global.css (Tailwind v4 + custom polish)
├── package.json
├── vercel.json
└── README.md
```
