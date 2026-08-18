import { describe, expect, it, beforeEach } from 'vitest';
import {
  addIdea,
  addPrototypeComponent,
  applyIteration,
  askQuestion,
  assignEvidenceToCluster,
  buildInsight,
  calculateIdeationDiversity,
  createInitialState,
  detectPrototypeIssues,
  detectUnsupportedInsight,
  recordFinding,
  markStageComplete,
  safeLoadSession,
  resetSession,
  runUsabilityTest,
  saveEvidence,
  scoreSession,
  selectIdea,
  storageKey,
  updatePrototypeComponent,
  validateProblemStatement,
} from './engine';

beforeEach(() => {
  localStorage.clear();
});

function researchedState() {
  let state = createInitialState();
  state = askQuestion(state, 'maya', 'q-leading-map');
  state = saveEvidence(state, 'maya', 'q-leading-map', 'Assumption');
  state = askQuestion(state, 'jordan', 'q-open-journey');
  state = saveEvidence(state, 'jordan', 'q-open-journey', 'Fact');
  state = askQuestion(state, 'samira', 'q-follow-up');
  state = saveEvidence(state, 'samira', 'q-follow-up', 'Fact');
  return state;
}

describe('DesignQuest mechanics', () => {
  it('tracks stage progress without skipping the process', () => {
    const state = markStageComplete(createInitialState(), 'empathize');
    expect(state.completedStages).toContain('empathize');
    expect(state.currentStage).toBe('define');
  });

  it('uses a stable localStorage key for state persistence', () => {
    const state = createInitialState();
    localStorage.setItem(storageKey, JSON.stringify(state));
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '{}').challenge).toContain('campus');
  });

  it('saves and reclassifies evidence from interview questions', () => {
    const state = researchedState();
    expect(state.evidence.map((item) => item.type)).toContain('Assumption');
    expect(state.evidence).toHaveLength(3);
  });

  it('links evidence to synthesis clusters and insights', () => {
    let state = researchedState();
    const evidenceId = state.evidence[0].id;
    state = assignEvidenceToCluster(state, 'cluster-confidence', evidenceId);
    state = buildInsight(state, 'Students need confidence before walking.', [evidenceId]);
    expect(state.clusters[0].evidenceIds).toContain(evidenceId);
    expect(state.insights[0].evidenceIds).toContain(evidenceId);
  });

  it('detects unsupported and thin insights', () => {
    const state = researchedState();
    expect(detectUnsupportedInsight(state.evidence, [])).toContain('unsupported');
    expect(detectUnsupportedInsight(state.evidence, [state.evidence[0].id])).toContain(
      'Only one participant',
    );
  });

  it('validates problem-statement risks without blocking progress', () => {
    const state = researchedState();
    const warnings = validateProblemStatement({
      ...state,
      pov: { user: 'students', need: 'an app map', because: 'it is nice', evidenceIds: [] },
      hmw: { support: 'make app', outcome: 'find rooms' },
    });
    expect(warnings.join(' ')).toContain('solution');
    expect(warnings.join(' ')).toContain('not linked');
  });

  it('calculates ideation diversity from volume, prompts, and evidence links', () => {
    let state = researchedState();
    state = buildInsight(
      state,
      'Students compare fit signals.',
      state.evidence.slice(0, 2).map((item) => item.id),
    );
    state = addIdea(
      state,
      'Accessible route first',
      'Prioritize route confidence and elevator access.',
    );
    expect(calculateIdeationDiversity(state.ideas)).toBeGreaterThan(60);
  });

  it('detects meaningful prototype issues', () => {
    const state = createInitialState();
    const issues = detectPrototypeIssues(state).map((item) => item.text);
    expect(issues.join(' ')).toContain('Accessibility');
    expect(issues.join(' ')).toContain('Group-study');
  });

  it('makes deterministic test results depend on prototype configuration', () => {
    let state = runUsabilityTest(createInitialState());
    expect(state.testSessions[0].completed).toBe(false);
    state = applyIteration(state, 'Add missing fit and access blocks.');
    state = runUsabilityTest(state);
    expect(state.testSessions[1].time).toBeLessThan(state.testSessions[0].time);
  });

  it('does not make every second test succeed unconditionally', () => {
    let state = runUsabilityTest(createInitialState());
    state = runUsabilityTest(state);
    expect(state.testSessions[1].completed).toBe(false);
  });

  it('calculates score categories and overall score', () => {
    const state = researchedState();
    const score = scoreSession(state);
    expect(score.overall).toBeGreaterThan(0);
    expect(score.interviewQuality).toBeGreaterThan(40);
  });

  it('records iteration improvement and marks dependent artifacts for review', () => {
    let state = researchedState();
    state = buildInsight(
      state,
      'Students need visible fit signals.',
      state.evidence.map((item) => item.id),
    );
    state = applyIteration(state, 'Add access and backup states.');
    expect(state.iterations).toHaveLength(1);
    expect(state.insights[0].needsReview).toBe(true);
  });

  it('resets state and clears persistence', () => {
    localStorage.setItem(storageKey, 'saved');
    const state = resetSession();
    expect(localStorage.getItem(storageKey)).toBeNull();
    expect(state.evidence).toHaveLength(0);
  });

  it('selects an idea and can add a testable component', () => {
    let state = createInitialState();
    state = selectIdea(state, 'idea-1');
    state = addPrototypeComponent(
      state,
      'screen-details',
      'Booking or confirmation',
      'Confirm study plan',
    );
    expect(state.selectedIdeaId).toBe('idea-1');
    expect(
      state.screens[2].components.some((item) => item.type === 'Booking or confirmation'),
    ).toBe(true);
  });

  it('records prototype assumptions and lets them affect simulated testing', () => {
    let state = createInitialState();
    state = updatePrototypeComponent(state, 'cmp-noise', {
      assumption: 'Students understand status colors without labels.',
      linkedEvidenceIds: [],
    });
    state = runUsabilityTest(state);
    expect(state.testSessions[0].issues.map((item) => item.text).join(' ')).toContain(
      'untested prototype assumption',
    );
  });

  it('records usability findings as said, did, or inferred', () => {
    let state = runUsabilityTest(createInitialState());
    const findingId = state.testSessions[0].issues[0].id;
    state = recordFinding(state, findingId, 'said');
    expect(state.testSessions[0].issues[0]).toMatchObject({
      classification: 'said',
      recorded: true,
    });
  });

  it('safely repairs corrupted or incomplete saved state', () => {
    expect(safeLoadSession('{not-json').challenge).toContain('campus');
    expect(safeLoadSession(JSON.stringify({ evidence: [] })).ideas.length).toBeGreaterThan(0);
  });
});
