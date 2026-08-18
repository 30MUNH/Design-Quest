# DesignQuest

DesignQuest is an active-learning Design Thinking simulation where learners play a product designer for a campus study-space challenge.

---

## Problem

Design thinking is taught through lectures, not practice. Students read about the process but never experience the consequence of their decisions.

---

## Active Learning Approach

DesignQuest makes the learner produce artifacts and observe consequences. Every major decision connects to evidence or is marked as an assumption. A leading question, an unsupported assumption, or a missing prototype component will cause a credible test failure. Correct iteration produces an improved result.

---

## Five Stages

1. **Empathize** — Interview 3 simulated participants (Maya Tran, Jordan Ellis, Samira Okafor). Each question type (open, closed, leading, solution, follow-up) produces different coaching feedback. Save observations as Fact, Interpretation, or Assumption.
2. **Define** — Group evidence into clusters, create insights, build POV and HMW statements. Framing warnings detect solution-first language, missing evidence links, and contradictory evidence.
3. **Ideate** — 5 seeded ideas plus manual creation and combination. Evaluated by desirability, feasibility, viability. Select one idea to prototype.
4. **Prototype** — 3-screen builder (Find a space, Compare options, Confirm fit). Add/remove/reorder components. Link evidence, mark assumptions. Quality checks detect missing accessibility, group-size, empty states.
5. **Test** — Deterministic usability simulation. First test fails when prototype has high-severity issues. Record findings as said/did/inferred. Apply iteration. Second test succeeds when issues are resolved.

---

## Evidence Chain

Traces decisions across 7 layers:
**Observation → Insight → Problem Statement → Selected Idea → Prototype Decision → Test Finding → Iteration**

Status tags: `supported`, `partial`, `unsupported`, `contradicted`, `validated`, `invalidated`, `needs-review`.

---

## Deterministic Simulation Disclosure

All interview responses, participant behaviors, and test outcomes are scripted educational simulations, not AI-generated or real research data. Outcomes are deterministic functions of prototype configuration and evidence state.

---

## Technology Stack

React 18, TypeScript, Vite 8, React Router 7, Lucide React icons, Vitest, Testing Library, Playwright, plain CSS, localStorage persistence. No API keys, accounts, or paid services required.

---

## Installation & Setup

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Test Commands

```bash
npm test          # 21 unit/integration tests (Vitest)
npm run test:e2e  # 6 E2E tests across 3 viewports (Playwright)
```

### Production Build

```bash
npm run build     # TypeScript check + Vite production build
npm run preview   # Serve production build locally
```

### Other Commands

```bash
npm run lint       # ESLint
npm run format     # Prettier check
npm run screenshots # Capture walkthrough screenshots
```

---

## Project Structure

```
src/
  App.tsx          # All routes and UI components (1068 lines)
  engine.ts        # Simulation engine, scoring, consequence rules (519 lines)
  state.tsx        # React Context state management with localStorage persistence
  types.ts         # TypeScript interfaces and type definitions
  data.ts          # Participants, questions, seeded ideas, default screens
  styles.css       # Responsive CSS with print styles and reduced-motion support
  main.tsx         # Application entry point
  engine.test.ts   # 17 engine unit tests
  App.test.tsx     # 4 integration tests
e2e/
  golden-path.spec.ts  # Full golden-path E2E test (3 viewports)
docs/
  reviewer-walkthrough.md
  requirements-traceability.md
  verification-results.md
  final-audit-report.md
  submission-checklist.md
  deployment.md
  screenshots/     # 11 walkthrough screenshots
```

---

## Reviewer Entry Point

Start at `/` → click "Start challenge" → "Enter workspace" → follow the 5-stage Design Thinking process. Or read `docs/reviewer-walkthrough.md` for a guided 5-7 minute demo path.

---

## Known Limitations

- Single challenge scenario (campus study space)
- No multi-user or instructor analytics
- No AI-powered critique (all feedback is rule-based)
- Interview participants are scripted simulations
- Scoring is deterministic, not adaptive
- No cloud persistence (localStorage only)
