# DesignQuest

DesignQuest is a working active-learning Design Thinking simulation for the scenario “Finding the right campus study space.” Learners act as a product designer: they interview simulated participants, save and classify evidence, synthesize a problem frame, compare ideas, build a block-based prototype, run deterministic usability tests, iterate, and review a learning report.

## Problem

Students often waste time walking between buildings and floors before finding a study space that matches their task, group size, noise tolerance, accessibility needs, and confidence in availability.

## Active-Learning Approach

The product is not a video course, article, or quiz. Each stage asks the learner to make a decision and then observe a consequence. The central rule is: every design decision should be traceable to evidence or explicitly marked as an assumption.

## Five Stages

- Empathize: ask simulated interview questions, including open, closed, leading, solution-first, and follow-up prompts.
- Define: cluster evidence, create insights, write a POV statement, write a HMW question, and inspect framing warnings.
- Ideate: use seeded and custom ideas, combine concepts, compare desirability, feasibility, viability, and evidence coverage.
- Prototype: add, remove, reorder, configure, link, and preview prototype blocks.
- Test: run deterministic usability tests, classify findings, iterate, and compare first and second test outcomes.

## Evidence Chain

The Evidence Chain drawer connects observations, insights, problem framing, selected idea, prototype decisions, test findings, and iterations. Status labels distinguish supported decisions, unsupported assumptions, contradictions, validation, invalidation, and items needing review.

## Simulation Disclosure

Participants and usability outcomes are simulated for learning. They do not replace real research and do not validate a real campus product or market.

## Stack

React, TypeScript, Vite, React Router, LocalStorage, Vitest, Testing Library, Playwright, Lucide icons, and plain CSS.

## Install And Run

```bash
npm install
npm run dev -- --port 5173
```

Reviewer entry point: `http://localhost:5173/`

## Verification

```bash
npm run format
npm run lint
npm run test
npm run build
npm run test:e2e
npm audit --omit=dev
```

Screenshot capture:

```bash
npm run build
npm run preview -- --port 4173
npm run screenshots
```

Screenshots are saved in `docs/screenshots/`.

## Production Build

Build command: `npm run build`

Output directory: `dist`

Vercel SPA rewrites are configured in `vercel.json`.

## Project Structure

- `src/App.tsx`: routed UI and workspace screens
- `src/state.tsx`: reducer, persistence, autosave
- `src/engine.ts`: deterministic learning mechanics
- `src/data.ts`: participants, questions, seeded ideas, prototype defaults
- `src/*.test.tsx`, `src/*.test.ts`: unit and integration coverage
- `e2e/golden-path.spec.ts`: Playwright browser golden path and nested-route checks
- `docs/`: reviewer package and screenshot evidence

## Known Limitations

- Simulated research is educational, not real user research.
- The prototype builder is intentionally constrained to blocks rather than a freeform design canvas.
- External deployment was not performed from this environment.
