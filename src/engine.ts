import { defaultScreens, participants, questions, seededIdeas, stages } from './data';
import {
  Evidence,
  EvidenceType,
  Finding,
  Idea,
  Insight,
  PrototypeComponent,
  SessionState,
  Stage,
  Status,
  TestSession,
} from './types';

export const storageKey = 'designquest-session-v1';

const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

export function createInitialState(): SessionState {
  return {
    challenge: 'Finding the right campus study space',
    currentStage: 'empathize',
    completedStages: [],
    questionsAsked: {},
    evidence: [],
    clusters: [
      { id: 'cluster-confidence', name: 'Confidence before walking', evidenceIds: [] },
      { id: 'cluster-fit', name: 'Fit signals', evidenceIds: [] },
      { id: 'cluster-access', name: 'Access and effort', evidenceIds: [] },
    ],
    insights: [],
    pov: { user: '', need: '', because: '', evidenceIds: [] },
    hmw: { support: '', outcome: '' },
    ideas: seededIdeas.map((idea, index) => ({
      id: `idea-${index + 1}`,
      title: idea.title,
      description: idea.description,
      prompt: idea.prompt,
      linkedInsightIds: [],
      scores: { desirability: 3, feasibility: 3, viability: 3 },
    })),
    screens: defaultScreens,
    testSessions: [],
    iterations: [],
    coachEvents: ['Start by listening for behavior, not asking people to approve a solution.'],
    dependentNeedsReview: [],
  };
}

export function markStageComplete(state: SessionState, stage: Stage): SessionState {
  const completedStages = state.completedStages.includes(stage)
    ? state.completedStages
    : [...state.completedStages, stage];
  const nextStage = stages[Math.min(stages.indexOf(stage) + 1, stages.length - 1)];
  return { ...state, completedStages, currentStage: nextStage };
}

export function askQuestion(
  state: SessionState,
  participantId: string,
  questionId: string,
): SessionState {
  const asked = state.questionsAsked[participantId] ?? [];
  const question = questions.find((item) => item.id === questionId);
  const coaching =
    question?.kind === 'leading'
      ? 'That question invited agreement. Keep the answer, but treat later claims with care.'
      : question?.kind === 'solution'
        ? 'Solution-first questions can hide the real need. Look for what the participant values.'
        : 'Good research move: the participant supplied context you did not script.';
  return {
    ...state,
    questionsAsked: {
      ...state.questionsAsked,
      [participantId]: [...new Set([...asked, questionId])],
    },
    coachEvents: [coaching, ...state.coachEvents].slice(0, 8),
  };
}

export function saveEvidence(
  state: SessionState,
  participantId: string,
  questionId: string,
  type: EvidenceType,
  text?: string,
): SessionState {
  const question = questions.find((item) => item.id === questionId);
  if (!question) return state;
  const evidence: Evidence = {
    id: uid('ev'),
    participantId,
    sourceQuestionId: questionId,
    text: text || question.observation,
    type,
    contradictedBy:
      question.kind === 'leading' || question.kind === 'solution'
        ? 'Participant resisted a suggested solution'
        : undefined,
  };
  const coach =
    type === 'Fact' && question.kind !== 'open' && question.kind !== 'follow-up'
      ? 'Check the label: this may be an interpretation or assumption, not a direct fact.'
      : 'Evidence saved. Strong decisions stay traceable to these cards.';
  return {
    ...state,
    evidence: [...state.evidence, evidence],
    coachEvents: [coach, ...state.coachEvents].slice(0, 8),
  };
}

export function updateEvidenceType(
  state: SessionState,
  evidenceId: string,
  type: EvidenceType,
): SessionState {
  return {
    ...state,
    evidence: state.evidence.map((item) => (item.id === evidenceId ? { ...item, type } : item)),
  };
}

export function renameCluster(state: SessionState, clusterId: string, name: string): SessionState {
  return {
    ...state,
    clusters: state.clusters.map((cluster) =>
      cluster.id === clusterId ? { ...cluster, name } : cluster,
    ),
  };
}

export function assignEvidenceToCluster(
  state: SessionState,
  clusterId: string,
  evidenceId: string,
): SessionState {
  return {
    ...state,
    clusters: state.clusters.map((cluster) =>
      cluster.id === clusterId
        ? { ...cluster, evidenceIds: [...new Set([...cluster.evidenceIds, evidenceId])] }
        : { ...cluster, evidenceIds: cluster.evidenceIds.filter((id) => id !== evidenceId) },
    ),
  };
}

export function buildInsight(
  state: SessionState,
  text: string,
  evidenceIds: string[],
): SessionState {
  const risk = detectUnsupportedInsight(state.evidence, evidenceIds);
  const insight: Insight = { id: uid('insight'), text, evidenceIds, risk };
  return {
    ...state,
    insights: [...state.insights, insight],
    coachEvents: [risk, ...state.coachEvents].slice(0, 8),
  };
}

export function detectUnsupportedInsight(evidence: Evidence[], evidenceIds: string[]): string {
  const linked = evidence.filter((item) => evidenceIds.includes(item.id));
  const participantCount = new Set(linked.map((item) => item.participantId)).size;
  const assumptions = linked.filter((item) => item.type === 'Assumption').length;
  if (linked.length === 0)
    return 'This insight is unsupported because it has no linked observations.';
  if (participantCount < 2)
    return 'Only one participant supports this insight. Carry it forward as a risk.';
  if (assumptions > 0)
    return 'This insight includes assumptions. Test them explicitly in the prototype.';
  return 'This insight is supported by multiple participant observations.';
}

export function validateProblemStatement(state: SessionState): string[] {
  const text =
    `${state.pov.user} ${state.pov.need} ${state.pov.because} ${state.hmw.support} ${state.hmw.outcome}`.toLowerCase();
  const warnings: string[] = [];
  if (text.length < 45) warnings.push('Problem framing is too thin to guide design decisions.');
  if (/(app|map|booking|filter|notification|dashboard)/.test(text))
    warnings.push('Problem framing includes a solution too early.');
  if (state.pov.evidenceIds.length === 0)
    warnings.push('Problem framing is not linked to evidence.');
  if (
    new Set(
      state.evidence
        .filter((item) => state.pov.evidenceIds.includes(item.id))
        .map((item) => item.participantId),
    ).size < 2
  ) {
    warnings.push('The point of view is supported by fewer than two participant groups.');
  }
  if (
    state.evidence.some((item) => item.contradictedBy && state.pov.evidenceIds.includes(item.id))
  ) {
    warnings.push('Contradictory evidence is present. Name the uncertainty before moving on.');
  }
  if (state.hmw.support.split(' ').length < 4 || state.hmw.outcome.split(' ').length < 4) {
    warnings.push('HMW statement may be too vague or narrow.');
  }
  return warnings;
}

export function addIdea(
  state: SessionState,
  title: string,
  description: string,
  prompt = 'manual',
): SessionState {
  const idea: Idea = {
    id: uid('idea'),
    title,
    description,
    prompt,
    linkedInsightIds: state.insights.slice(0, 1).map((item) => item.id),
    scores: { desirability: 3, feasibility: 2, viability: 3 },
  };
  return { ...state, ideas: [...state.ideas, idea] };
}

export function combineIdeas(state: SessionState, firstId: string, secondId: string): SessionState {
  const first = state.ideas.find((item) => item.id === firstId);
  const second = state.ideas.find((item) => item.id === secondId);
  if (!first || !second) return state;
  return addIdea(
    state,
    `${first.title} + ${second.title}`,
    `${first.description} Combined with: ${second.description}`,
    'combine two ideas',
  );
}

export function selectIdea(state: SessionState, ideaId: string): SessionState {
  return {
    ...state,
    selectedIdeaId: ideaId,
    ideas: state.ideas.map((item) => ({ ...item, selected: item.id === ideaId })),
  };
}

export function calculateIdeationDiversity(ideas: Idea[]): number {
  const prompts = new Set(ideas.map((item) => item.prompt)).size;
  const evidenceLinked = ideas.filter((item) => item.linkedInsightIds.length > 0).length;
  return Math.min(100, Math.round((ideas.length / 5) * 45 + prompts * 10 + evidenceLinked * 5));
}

export function addPrototypeComponent(
  state: SessionState,
  screenId: string,
  type: string,
  label: string,
): SessionState {
  const component: PrototypeComponent = {
    id: uid('cmp'),
    type,
    label,
    linkedEvidenceIds: state.pov.evidenceIds.slice(0, 2),
  };
  return {
    ...state,
    screens: state.screens.map((screen) =>
      screen.id === screenId
        ? { ...screen, components: [...screen.components, component] }
        : screen,
    ),
  };
}

export function updatePrototypeComponent(
  state: SessionState,
  componentId: string,
  updates: Partial<Pick<PrototypeComponent, 'assumption' | 'label' | 'linkedEvidenceIds'>>,
): SessionState {
  return {
    ...state,
    screens: state.screens.map((screen) => ({
      ...screen,
      components: screen.components.map((component) =>
        component.id === componentId ? { ...component, ...updates } : component,
      ),
    })),
  };
}

export function removePrototypeComponent(state: SessionState, componentId: string): SessionState {
  return {
    ...state,
    screens: state.screens.map((screen) => ({
      ...screen,
      components: screen.components.filter((component) => component.id !== componentId),
    })),
  };
}

export function reorderPrototypeComponent(
  state: SessionState,
  screenId: string,
  componentId: string,
  direction: -1 | 1,
): SessionState {
  return {
    ...state,
    screens: state.screens.map((screen) => {
      if (screen.id !== screenId) return screen;
      const index = screen.components.findIndex((component) => component.id === componentId);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= screen.components.length) return screen;
      const components = [...screen.components];
      [components[index], components[next]] = [components[next], components[index]];
      return { ...screen, components };
    }),
  };
}

export function detectPrototypeIssues(state: SessionState): Finding[] {
  const components = state.screens.flatMap((screen) => screen.components);
  const hasType = (type: string) => components.some((item) => item.type === type);
  const issues: Finding[] = [];
  if (!components.some((item) => /start|book|confirm|directions|choose/i.test(item.label))) {
    issues.push(makeIssue('Missing a clear primary action to complete the task.', 'high'));
  }
  if (!hasType('Space availability list'))
    issues.push(makeIssue('Availability status is not represented.', 'high'));
  if (!hasType('Empty state') && !hasType('Error state'))
    issues.push(makeIssue('No empty or unavailable state is testable.', 'medium'));
  if (!hasType('Accessibility information'))
    issues.push(makeIssue('Accessibility-related information is missing.', 'high'));
  if (!hasType('Group-size selector'))
    issues.push(makeIssue('Group-study users cannot filter by group size.', 'medium'));
  if (components.some((item) => item.label.length < 4))
    issues.push(makeIssue('One or more labels are unclear.', 'low'));
  return issues;
}

function makeIssue(text: string, severity: Finding['severity']): Finding {
  return { id: uid('finding'), text, severity, affectedIds: [], classification: 'did' };
}

export function runUsabilityTest(state: SessionState): SessionState {
  const round = state.testSessions.length === 0 ? 1 : 2;
  const components = state.screens.flatMap((screen) => screen.components);
  const componentText = components
    .map((item) => `${item.type} ${item.label}`)
    .join(' ')
    .toLowerCase();
  const issues = detectPrototypeIssues(state);
  const buildingNameRisk = state.evidence.some(
    (item) => item.text.toLowerCase().includes('building names') && item.type !== 'Fact',
  );
  const unsupportedPrototypeAssumption = components.some(
    (item) => item.assumption && item.linkedEvidenceIds.length === 0,
  );
  if (buildingNameRisk || !componentText.includes('need')) {
    issues.push(
      makeIssue('The design assumes students understand campus building names.', 'medium'),
    );
  }
  if (componentText.includes('color') && !componentText.includes('label')) {
    issues.push(makeIssue('Availability is communicated only by color.', 'high'));
  }
  if (unsupportedPrototypeAssumption) {
    issues.push(
      makeIssue('An untested prototype assumption became a participant hesitation.', 'medium'),
    );
  }
  const completed = issues.filter((item) => item.severity === 'high').length === 0;
  const session: TestSession = {
    id: uid('test'),
    round,
    participantId: participants[(round + 1) % participants.length].id,
    completed,
    time: completed ? 4 : 9 + issues.length,
    actions: completed
      ? [
          'Scans need-based filters',
          'Compares availability and fit',
          'Confirms details',
          'Starts directions',
        ]
      : [
          'Searches by familiar building name',
          'Hesitates on status cues',
          'Opens a room that does not fit',
          'Backtracks',
        ],
    comments: completed
      ? [
          'I can tell why this space fits before I leave.',
          'The backup state makes the result feel trustworthy.',
        ]
      : [
          'I am not sure if this icon means open.',
          'I need to know group size and access before walking.',
        ],
    issues,
  };
  return { ...state, testSessions: [...state.testSessions, session] };
}

export function recordFinding(
  state: SessionState,
  findingId: string,
  classification: Finding['classification'],
): SessionState {
  return {
    ...state,
    testSessions: state.testSessions.map((session, index) =>
      index === state.testSessions.length - 1
        ? {
            ...session,
            issues: session.issues.map((issue) =>
              issue.id === findingId ? { ...issue, classification, recorded: true } : issue,
            ),
          }
        : session,
    ),
  };
}

export function safeLoadSession(raw: string | null): SessionState {
  if (!raw) return createInitialState();
  try {
    const parsed = JSON.parse(raw) as Partial<SessionState>;
    const initial = createInitialState();
    return {
      ...initial,
      ...parsed,
      clusters: parsed.clusters ?? initial.clusters,
      ideas: parsed.ideas ?? initial.ideas,
      screens: parsed.screens ?? initial.screens,
      coachEvents: parsed.coachEvents ?? initial.coachEvents,
      completedStages: parsed.completedStages ?? initial.completedStages,
    };
  } catch {
    return createInitialState();
  }
}

export function applyIteration(state: SessionState, change: string): SessionState {
  let next = addPrototypeComponent(
    state,
    'screen-results',
    'Group-size selector',
    'Group size: 1, 2-4, 5+',
  );
  next = addPrototypeComponent(
    next,
    'screen-details',
    'Accessibility information',
    'Elevator, entrance, step-free route',
  );
  next = addPrototypeComponent(
    next,
    'screen-results',
    'Empty state',
    'No exact fit. Show closest backup spaces.',
  );
  return {
    ...next,
    iterations: [...next.iterations, change],
    dependentNeedsReview: [
      ...new Set([...next.dependentNeedsReview, ...next.insights.map((item) => item.id)]),
    ],
    insights: next.insights.map((item) => ({ ...item, needsReview: true })),
  };
}

export function evidenceStatus(state: SessionState, evidenceId: string): Status {
  const evidence = state.evidence.find((item) => item.id === evidenceId);
  if (!evidence) return 'unsupported';
  if (evidence.needsReview) return 'needs-review';
  if (evidence.contradictedBy) return 'contradicted';
  if (
    state.testSessions.some((session) =>
      session.issues.some((issue) => issue.affectedIds.includes(evidenceId)),
    )
  )
    return 'invalidated';
  if (state.pov.evidenceIds.includes(evidenceId))
    return evidence.type === 'Assumption' ? 'partial' : 'supported';
  return evidence.type === 'Assumption' ? 'unsupported' : 'partial';
}

export function scoreSession(state: SessionState) {
  const interviewQuality = Math.min(
    100,
    Math.round(
      (state.evidence.length / 5) * 60 + new Set(Object.keys(state.questionsAsked)).size * 13,
    ),
  );
  const alignmentWarnings = validateProblemStatement(state).length;
  const alignment = Math.max(
    20,
    100 -
      alignmentWarnings * 18 -
      state.evidence.filter((item) => item.type === 'Assumption').length * 4,
  );
  const ideation = calculateIdeationDiversity(state.ideas);
  const prototype = Math.max(20, 100 - detectPrototypeIssues(state).length * 16);
  const first = state.testSessions[0];
  const latest = state.testSessions[state.testSessions.length - 1];
  const response = latest
    ? Math.min(
        100,
        state.iterations.length * 35 +
          (first && latest.time < first.time ? 35 : 0) +
          (latest.completed ? 30 : 0),
      )
    : 15;
  const overall = Math.round(
    interviewQuality * 0.2 + alignment * 0.25 + ideation * 0.15 + prototype * 0.2 + response * 0.2,
  );
  return { interviewQuality, alignment, ideation, prototype, response, overall };
}

export function resetSession(): SessionState {
  localStorage.removeItem(storageKey);
  return createInitialState();
}
