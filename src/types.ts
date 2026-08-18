export type Stage = 'empathize' | 'define' | 'ideate' | 'prototype' | 'test';
export type EvidenceType = 'Fact' | 'Interpretation' | 'Assumption';
export type Status =
  | 'supported'
  | 'partial'
  | 'unsupported'
  | 'contradicted'
  | 'validated'
  | 'invalidated'
  | 'needs-review';

export interface Question {
  id: string;
  text: string;
  kind: 'open' | 'closed' | 'leading' | 'solution' | 'follow-up';
  response: string;
  reaction: string;
  observation: string;
}

export interface Participant {
  id: string;
  name: string;
  role: string;
  context: string;
  constraint: string;
}

export interface Evidence {
  id: string;
  participantId: string;
  text: string;
  type: EvidenceType;
  sourceQuestionId: string;
  contradictedBy?: string;
  needsReview?: boolean;
}

export interface Cluster {
  id: string;
  name: string;
  evidenceIds: string[];
}

export interface Insight {
  id: string;
  text: string;
  evidenceIds: string[];
  risk: string;
  needsReview?: boolean;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  prompt: string;
  linkedInsightIds: string[];
  scores: Record<'desirability' | 'feasibility' | 'viability', number>;
  selected?: boolean;
}

export interface PrototypeComponent {
  id: string;
  type: string;
  label: string;
  linkedEvidenceIds: string[];
  assumption?: string;
}

export interface PrototypeScreen {
  id: string;
  title: string;
  components: PrototypeComponent[];
}

export interface TestSession {
  id: string;
  round: 1 | 2;
  participantId: string;
  completed: boolean;
  time: number;
  actions: string[];
  comments: string[];
  issues: Finding[];
}

export interface Finding {
  id: string;
  text: string;
  severity: 'low' | 'medium' | 'high';
  affectedIds: string[];
  classification: 'said' | 'did' | 'inferred';
  recorded?: boolean;
}

export interface SessionState {
  challenge: string;
  currentStage: Stage;
  completedStages: Stage[];
  questionsAsked: Record<string, string[]>;
  evidence: Evidence[];
  clusters: Cluster[];
  insights: Insight[];
  pov: { user: string; need: string; because: string; evidenceIds: string[] };
  hmw: { support: string; outcome: string };
  ideas: Idea[];
  selectedIdeaId?: string;
  screens: PrototypeScreen[];
  testSessions: TestSession[];
  iterations: string[];
  coachEvents: string[];
  dependentNeedsReview: string[];
}
