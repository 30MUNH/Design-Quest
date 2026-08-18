import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import {
  addIdea,
  addPrototypeComponent,
  applyIteration,
  askQuestion,
  assignEvidenceToCluster,
  buildInsight,
  combineIdeas,
  markStageComplete,
  removePrototypeComponent,
  reorderPrototypeComponent,
  resetSession,
  safeLoadSession,
  recordFinding,
  renameCluster,
  runUsabilityTest,
  saveEvidence,
  selectIdea,
  storageKey,
  updatePrototypeComponent,
  updateEvidenceType,
} from './engine';
import { EvidenceType, SessionState, Stage } from './types';

type Action =
  | { type: 'set-stage'; stage: Stage }
  | { type: 'complete'; stage: Stage }
  | { type: 'ask'; participantId: string; questionId: string }
  | { type: 'save-evidence'; participantId: string; questionId: string; evidenceType: EvidenceType }
  | { type: 'classify'; evidenceId: string; evidenceType: EvidenceType }
  | { type: 'rename-cluster'; clusterId: string; name: string }
  | { type: 'cluster'; clusterId: string; evidenceId: string }
  | { type: 'insight'; text: string; evidenceIds: string[] }
  | { type: 'pov'; field: 'user' | 'need' | 'because'; value: string }
  | { type: 'hmw'; field: 'support' | 'outcome'; value: string }
  | { type: 'link-pov'; evidenceId: string }
  | { type: 'add-idea'; title: string; description: string }
  | { type: 'combine'; firstId: string; secondId: string }
  | { type: 'select-idea'; ideaId: string }
  | { type: 'add-component'; screenId: string; componentType: string; label: string }
  | { type: 'update-component'; componentId: string; assumption?: string; evidenceIds?: string[] }
  | { type: 'remove-component'; componentId: string }
  | { type: 'reorder-component'; screenId: string; componentId: string; direction: -1 | 1 }
  | { type: 'run-test' }
  | { type: 'record-finding'; findingId: string; classification: 'said' | 'did' | 'inferred' }
  | { type: 'iterate'; change: string }
  | { type: 'reset' };

function reducer(state: SessionState, action: Action): SessionState {
  switch (action.type) {
    case 'set-stage':
      return { ...state, currentStage: action.stage };
    case 'complete':
      return markStageComplete(state, action.stage);
    case 'ask':
      return askQuestion(state, action.participantId, action.questionId);
    case 'save-evidence':
      return saveEvidence(state, action.participantId, action.questionId, action.evidenceType);
    case 'classify':
      return updateEvidenceType(state, action.evidenceId, action.evidenceType);
    case 'rename-cluster':
      return renameCluster(state, action.clusterId, action.name);
    case 'cluster':
      return assignEvidenceToCluster(state, action.clusterId, action.evidenceId);
    case 'insight':
      return buildInsight(state, action.text, action.evidenceIds);
    case 'pov':
      return { ...state, pov: { ...state.pov, [action.field]: action.value } };
    case 'hmw':
      return { ...state, hmw: { ...state.hmw, [action.field]: action.value } };
    case 'link-pov':
      return {
        ...state,
        pov: {
          ...state.pov,
          evidenceIds: [...new Set([...state.pov.evidenceIds, action.evidenceId])],
        },
      };
    case 'add-idea':
      return addIdea(state, action.title, action.description);
    case 'combine':
      return combineIdeas(state, action.firstId, action.secondId);
    case 'select-idea':
      return selectIdea(state, action.ideaId);
    case 'add-component':
      return addPrototypeComponent(state, action.screenId, action.componentType, action.label);
    case 'update-component':
      return updatePrototypeComponent(state, action.componentId, {
        assumption: action.assumption,
        linkedEvidenceIds: action.evidenceIds,
      });
    case 'remove-component':
      return removePrototypeComponent(state, action.componentId);
    case 'reorder-component':
      return reorderPrototypeComponent(
        state,
        action.screenId,
        action.componentId,
        action.direction,
      );
    case 'run-test':
      return runUsabilityTest(state);
    case 'record-finding':
      return recordFinding(state, action.findingId, action.classification);
    case 'iterate':
      return applyIteration(state, action.change);
    case 'reset':
      return resetSession();
    default:
      return state;
  }
}

interface SessionContextValue {
  state: SessionState;
  dispatch: (action: Action) => void;
  saved: boolean;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    return safeLoadSession(localStorage.getItem(storageKey));
  });
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);
    const timer = window.setTimeout(() => {
      localStorage.setItem(storageKey, JSON.stringify(state));
      setSaved(true);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [state]);

  const value = useMemo(() => ({ state, dispatch, saved }), [state, saved]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used within SessionProvider');
  return context;
}
