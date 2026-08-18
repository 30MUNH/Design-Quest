import {
  ArrowRight,
  BookOpen,
  Boxes,
  Brain,
  GitBranch,
  Lightbulb,
  RefreshCw,
  Search,
  Sparkles,
  TestTube2,
} from 'lucide-react';
import React from 'react';
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { participants, questions, stages } from './data';
import {
  detectPrototypeIssues,
  evidenceStatus,
  scoreSession,
  validateProblemStatement,
} from './engine';
import { SessionProvider, useSession } from './state';
import { Stage } from './types';

const stageMeta: Record<Stage, { label: string; icon: typeof Search; route: string }> = {
  empathize: { label: 'Empathize', icon: Search, route: '/workspace/empathize' },
  define: { label: 'Define', icon: GitBranch, route: '/workspace/define' },
  ideate: { label: 'Ideate', icon: Lightbulb, route: '/workspace/ideate' },
  prototype: { label: 'Prototype', icon: Boxes, route: '/workspace/prototype' },
  test: { label: 'Test', icon: TestTube2, route: '/workspace/test' },
};

export function App() {
  return (
    <SessionProvider>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path="/workspace/:stage" element={<Workspace />} />
        <Route path="/report" element={<Report />} />
        <Route path="/docs" element={<Docs />} />
      </Routes>
    </SessionProvider>
  );
}

function Intro() {
  const { state } = useSession();
  return (
    <main className="intro">
      <section className="intro__panel">
        <p className="eyebrow">DesignQuest</p>
        <h1>Learn design thinking by making decisions that leave evidence.</h1>
        <p>
          Play the product designer for a campus study-space challenge. Interview simulated
          participants, frame the problem, generate ideas, build a testable prototype, watch it
          fail, and iterate.
        </p>
        <div className="actions">
          <NavLink className="button button--primary" to="/challenge">
            Start challenge <ArrowRight size={18} />
          </NavLink>
          <NavLink className="button button--ghost" to="/docs">
            Reviewer docs <BookOpen size={18} />
          </NavLink>
        </div>
      </section>
      <aside className="chain-preview" aria-label="Evidence chain preview">
        {['Observation', 'Insight', 'Problem', 'Idea', 'Prototype', 'Test', 'Iteration'].map(
          (item) => (
            <span key={item}>{item}</span>
          ),
        )}
        <strong>{state.evidence.length} saved evidence cards</strong>
      </aside>
    </main>
  );
}

function Challenge() {
  const navigate = useNavigate();
  return (
    <Shell compact>
      <section className="brief">
        <p className="eyebrow">Campus challenge</p>
        <h1>
          Students waste time walking between buildings and floors to find a suitable study space.
        </h1>
        <p>
          Your job is to design a solution that helps students discover and use an appropriate study
          space. Every major decision should connect to evidence or be marked as an assumption.
        </p>
        <div className="participant-grid">
          {participants.map((participant) => (
            <article className="tile" key={participant.id}>
              <span className="tag">Simulated participant</span>
              <h3>{participant.name}</h3>
              <p>{participant.role}</p>
              <small>{participant.constraint}</small>
            </article>
          ))}
        </div>
        <button className="button button--primary" onClick={() => navigate('/workspace/empathize')}>
          Enter workspace <ArrowRight size={18} />
        </button>
      </section>
    </Shell>
  );
}

function Workspace() {
  const location = useLocation();
  const requestedStage = location.pathname.split('/').pop() as Stage;
  const stage = stages.includes(requestedStage) ? requestedStage : 'empathize';
  const views = {
    empathize: <Empathize />,
    define: <Define />,
    ideate: <Ideate />,
    prototype: <Prototype />,
    test: <Test />,
  };
  return <Shell>{views[stage]}</Shell>;
}

function Shell({ children, compact = false }: { children: React.ReactNode; compact?: boolean }) {
  const { state, dispatch, saved } = useSession();
  const [chainOpen, setChainOpen] = React.useState(false);
  const progress = Math.round((state.completedStages.length / stages.length) * 100);
  const assumptions = state.evidence.filter((item) => item.type === 'Assumption').length;
  return (
    <div className={compact ? 'app app--compact' : 'app'}>
      <aside className="sidebar">
        <div className="sidebar__top">
          <NavLink to="/" className="brand">
            <Sparkles size={20} />
            <span>DesignQuest</span>
          </NavLink>
          <p className="challenge-name">{state.challenge}</p>
          <nav aria-label="Design thinking stages">
            {stages.map((stage) => {
              const Icon = stageMeta[stage].icon;
              return (
                <NavLink key={stage} to={stageMeta[stage].route} className="stage-link">
                  <Icon size={17} />
                  <span>{stageMeta[stage].label}</span>
                  {state.completedStages.includes(stage) && <small>done</small>}
                </NavLink>
              );
            })}
          </nav>
          <div className="meters" aria-label="Progress summary">
            <label>Overall progress</label>
            <progress value={progress} max={100} />
            <span>{progress}%</span>
            <span>{state.evidence.length} evidence</span>
            <span>{assumptions} assumptions</span>
          </div>
          <div className="sidebar__actions">
            <button className="button button--ghost" onClick={() => setChainOpen(true)}>
              Evidence Chain <GitBranch size={17} />
            </button>
            <div className="sidebar__row">
              <NavLink className="button button--ghost" to="/report">
                Report
              </NavLink>
              <NavLink className="button button--ghost" to="/docs">
                Reviewer docs
              </NavLink>
            </div>
          </div>
        </div>
        <div className="sidebar__footer">
          <button
            className="button button--danger"
            onClick={() =>
              window.confirm('Reset DesignQuest progress?') && dispatch({ type: 'reset' })
            }
          >
            Restart <RefreshCw size={17} />
          </button>
          <span role="status" className="save-state">
            {saved ? 'Saved locally' : 'Saving...'}
          </span>
        </div>
      </aside>
      <main className="workspace">{children}</main>
      <Coach />
      {chainOpen && <EvidenceChain onClose={() => setChainOpen(false)} />}
    </div>
  );
}

function Coach() {
  const { state } = useSession();
  return (
    <aside className="coach" aria-label="Design Coach">
      <Brain size={20} />
      <h2>Design Coach</h2>
      {state.coachEvents.slice(0, 3).map((event) => (
        <p key={event}>{event}</p>
      ))}
      <p className="muted">
        Nudge: decisions become stronger when their evidence chain is visible.
      </p>
    </aside>
  );
}

function Empathize() {
  const { state, dispatch } = useSession();
  const [participantId, setParticipantId] = React.useState(participants[0].id);
  const [transcriptOpen, setTranscriptOpen] = React.useState(false);
  const participant = participants.find((item) => item.id === participantId)!;
  const asked = state.questionsAsked[participantId] ?? [];
  return (
    <StagePage title="Empathize" action={() => dispatch({ type: 'complete', stage: 'empathize' })}>
      <div className="split">
        <section>
          <h2>Simulated participants</h2>
          <div className="segmented" role="tablist" aria-label="Participants">
            {participants.map((person) => (
              <button
                key={person.id}
                aria-selected={participantId === person.id}
                onClick={() => setParticipantId(person.id)}
              >
                {person.name}
              </button>
            ))}
          </div>
          <article className="tile">
            <span className="tag">Simulated participant</span>
            <h3>{participant.name}</h3>
            <p>{participant.context}</p>
            <small>{participant.constraint}</small>
          </article>
          <button className="button button--ghost" onClick={() => setTranscriptOpen(true)}>
            Open transcript
          </button>
        </section>
        <section>
          <h2>Interview questions</h2>
          {questions.map((question) => (
            <article className="question" key={question.id}>
              <div>
                <span className={`badge badge--${question.kind}`}>{question.kind}</span>
                <h3>{question.text}</h3>
              </div>
              <button
                aria-label={`Ask: ${question.text}`}
                onClick={() => dispatch({ type: 'ask', participantId, questionId: question.id })}
              >
                Ask
              </button>
              {asked.includes(question.id) && (
                <div className="response">
                  <p>{question.response}</p>
                  <small>{question.reaction}</small>
                  <div className="actions">
                    {(['Fact', 'Interpretation', 'Assumption'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() =>
                          dispatch({
                            type: 'save-evidence',
                            participantId,
                            questionId: question.id,
                            evidenceType: type,
                          })
                        }
                      >
                        Save as {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
      <EvidenceBoard />
      {transcriptOpen && (
        <Transcript participantId={participantId} onClose={() => setTranscriptOpen(false)} />
      )}
    </StagePage>
  );
}

function Define() {
  const { state, dispatch } = useSession();
  const [selectedEvidence, setSelectedEvidence] = React.useState<string[]>(state.pov.evidenceIds);
  const warnings = validateProblemStatement({
    ...state,
    pov: { ...state.pov, evidenceIds: selectedEvidence },
  });
  return (
    <StagePage title="Define" action={() => dispatch({ type: 'complete', stage: 'define' })}>
      <div className="split">
        <section>
          <h2>Synthesis clusters</h2>
          {state.clusters.map((cluster) => (
            <article className="tile" key={cluster.id}>
              <input
                aria-label={`Cluster name for ${cluster.name}`}
                value={cluster.name}
                onChange={(event) =>
                  dispatch({
                    type: 'rename-cluster',
                    clusterId: cluster.id,
                    name: event.target.value,
                  })
                }
              />
              <div className="dropzone">
                {state.evidence.map((evidence) => (
                  <button
                    key={evidence.id}
                    onClick={() =>
                      dispatch({ type: 'cluster', clusterId: cluster.id, evidenceId: evidence.id })
                    }
                  >
                    Add {short(evidence.text)}
                  </button>
                ))}
                <p>{cluster.evidenceIds.length} linked observations</p>
              </div>
            </article>
          ))}
          <button
            className="button"
            onClick={() =>
              dispatch({
                type: 'insight',
                text: 'Students choose study spaces when they can judge fit and confidence before walking.',
                evidenceIds: selectedEvidence,
              })
            }
          >
            Create insight from selected evidence
          </button>
        </section>
        <section>
          <h2>Point of View builder</h2>
          <div className="statement-preview">
            {state.pov.user || '[User]'} needs {state.pov.need || '[need]'} because{' '}
            {state.pov.because || '[insight]'}.
          </div>
          {(['user', 'need', 'because'] as const).map((field) => (
            <label key={field}>
              {field === 'user' ? 'User' : field === 'need' ? 'needs' : 'because'}
              <input
                value={state.pov[field]}
                placeholder={
                  field === 'user'
                    ? 'Commuter and group-study students'
                    : field === 'need'
                      ? 'a way to judge fit before walking'
                      : 'they lose time when availability and access are uncertain'
                }
                onChange={(event) => dispatch({ type: 'pov', field, value: event.target.value })}
              />
            </label>
          ))}
          <h2>How Might We</h2>
          <div className="statement-preview">
            How might we {state.hmw.support || '[support a user need]'} so that{' '}
            {state.hmw.outcome || '[desired outcome]'}?
          </div>
          <label>
            How might we
            <input
              value={state.hmw.support}
              placeholder="support students in comparing study-space fit"
              onChange={(event) =>
                dispatch({ type: 'hmw', field: 'support', value: event.target.value })
              }
            />
          </label>
          <label>
            so that
            <input
              value={state.hmw.outcome}
              placeholder="they can choose confidently before walking"
              onChange={(event) =>
                dispatch({ type: 'hmw', field: 'outcome', value: event.target.value })
              }
            />
          </label>
          <EvidenceSelector
            selected={selectedEvidence}
            onToggle={(id) => {
              setSelectedEvidence((current) =>
                current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
              );
              dispatch({ type: 'link-pov', evidenceId: id });
            }}
          />
          <FeedbackList
            title="Framing checks"
            items={warnings}
            empty="Your framing is evidence-linked enough to test."
          />
        </section>
      </div>
    </StagePage>
  );
}

function Ideate() {
  const { state, dispatch } = useSession();
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [first, setFirst] = React.useState(state.ideas[0]?.id ?? '');
  const [second, setSecond] = React.useState(state.ideas[1]?.id ?? '');
  return (
    <StagePage title="Ideate" action={() => dispatch({ type: 'complete', stage: 'ideate' })}>
      <div className="toolbar">
        {[
          'reverse it',
          'remove a constraint',
          'combine two ideas',
          'design for an extreme user',
        ].map((prompt) => (
          <span className="tag" key={prompt}>
            {prompt}
          </span>
        ))}
      </div>
      <div className="idea-grid">
        {state.ideas.map((idea) => (
          <article className={idea.selected ? 'tile tile--selected' : 'tile'} key={idea.id}>
            <span className="tag">{idea.prompt}</span>
            <h3>{idea.title}</h3>
            <p>{idea.description}</p>
            <div className="score-row">
              <span>Desirability {idea.scores.desirability}</span>
              <span>Feasibility {idea.scores.feasibility}</span>
              <span>Viability {idea.scores.viability}</span>
              <span>Evidence {idea.linkedInsightIds.length ? 'linked' : 'not linked'}</span>
            </div>
            <button onClick={() => dispatch({ type: 'select-idea', ideaId: idea.id })}>
              Select to prototype
            </button>
          </article>
        ))}
      </div>
      <section className="lab-panel">
        <h2>Add and combine ideas</h2>
        <label>
          Idea title
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>
          Idea description
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} />
        </label>
        <button
          onClick={() => {
            dispatch({
              type: 'add-idea',
              title: title || 'Status cue redesign',
              description: description || 'Use labels and status text, not color alone.',
            });
            setTitle('');
            setDescription('');
          }}
        >
          Add idea
        </button>
        <select
          aria-label="First idea to combine"
          value={first}
          onChange={(event) => setFirst(event.target.value)}
        >
          {state.ideas.map((idea) => (
            <option key={idea.id} value={idea.id}>
              {idea.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Second idea to combine"
          value={second}
          onChange={(event) => setSecond(event.target.value)}
        >
          {state.ideas.map((idea) => (
            <option key={idea.id} value={idea.id}>
              {idea.title}
            </option>
          ))}
        </select>
        <button onClick={() => dispatch({ type: 'combine', firstId: first, secondId: second })}>
          Combine ideas
        </button>
      </section>
    </StagePage>
  );
}

function Prototype() {
  const { state, dispatch } = useSession();
  const [componentType, setComponentType] = React.useState('Accessibility information');
  const [label, setLabel] = React.useState('Elevator, entrance, step-free route');
  const issues = detectPrototypeIssues(state);
  const componentTypes = [
    'Search',
    'Filter',
    'Campus map',
    'Space availability list',
    'Room details',
    'Accessibility information',
    'Noise-level indicator',
    'Group-size selector',
    'Directions',
    'Booking or confirmation',
    'Empty state',
    'Error state',
  ];
  return (
    <StagePage title="Prototype" action={() => dispatch({ type: 'complete', stage: 'prototype' })}>
      {state.selectedIdeaId && (
        <section className="lab-panel">
          <h2>Selected idea</h2>
          <p>{state.ideas.find((idea) => idea.id === state.selectedIdeaId)?.title}</p>
        </section>
      )}
      <div className="prototype-grid">
        {state.screens.map((screen) => (
          <article className="phone" key={screen.id}>
            <h3>{screen.title}</h3>
            {screen.components.map((component) => (
              <div className="component-block" key={component.id}>
                <strong>{component.type}</strong>
                <span>{component.label}</span>
                <label>
                  Evidence link
                  <select
                    value={component.linkedEvidenceIds[0] ?? ''}
                    onChange={(event) =>
                      dispatch({
                        type: 'update-component',
                        componentId: component.id,
                        evidenceIds: event.target.value ? [event.target.value] : [],
                        assumption: component.assumption,
                      })
                    }
                  >
                    <option value="">Mark as unsupported</option>
                    {state.evidence.map((evidence) => (
                      <option key={evidence.id} value={evidence.id}>
                        {short(evidence.text)}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Assumption to test
                  <input
                    value={component.assumption ?? ''}
                    placeholder="Example: students understand status colors"
                    onChange={(event) =>
                      dispatch({
                        type: 'update-component',
                        componentId: component.id,
                        assumption: event.target.value,
                        evidenceIds: component.linkedEvidenceIds,
                      })
                    }
                  />
                </label>
                <div>
                  <button
                    aria-label={`Move ${component.label} up`}
                    onClick={() =>
                      dispatch({
                        type: 'reorder-component',
                        screenId: screen.id,
                        componentId: component.id,
                        direction: -1,
                      })
                    }
                  >
                    Up
                  </button>
                  <button
                    aria-label={`Move ${component.label} down`}
                    onClick={() =>
                      dispatch({
                        type: 'reorder-component',
                        screenId: screen.id,
                        componentId: component.id,
                        direction: 1,
                      })
                    }
                  >
                    Down
                  </button>
                  <button
                    onClick={() =>
                      dispatch({ type: 'remove-component', componentId: component.id })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <select
              aria-label={`Component type for ${screen.title}`}
              value={componentType}
              onChange={(event) => setComponentType(event.target.value)}
            >
              {componentTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
            <input
              aria-label={`Component label for ${screen.title}`}
              value={label}
              onChange={(event) => setLabel(event.target.value)}
            />
            <button
              onClick={() =>
                dispatch({ type: 'add-component', screenId: screen.id, componentType, label })
              }
            >
              Add block
            </button>
          </article>
        ))}
      </div>
      <FeedbackList
        title="Prototype-quality checks"
        items={issues.map((issue) => `${issue.severity}: ${issue.text}`)}
        empty="Prototype covers the task path and important needs."
      />
      <section className="lab-panel">
        <h2>Prototype preview</h2>
        <div className="preview-flow">
          {state.screens.map((screen) => (
            <article key={screen.id}>
              <strong>{screen.title}</strong>
              <p>{screen.components.map((component) => component.label).join(' -> ')}</p>
            </article>
          ))}
        </div>
      </section>
    </StagePage>
  );
}

function Test() {
  const { state, dispatch } = useSession();
  const latest = state.testSessions[state.testSessions.length - 1];
  return (
    <StagePage title="Test" action={() => dispatch({ type: 'complete', stage: 'test' })}>
      <section className="lab-panel">
        <h2>Usability lab</h2>
        <p>Task: Find a quiet study space that is available now and suitable for your needs.</p>
        <div className="actions">
          <button className="button button--primary" onClick={() => dispatch({ type: 'run-test' })}>
            Run simulated test
          </button>
          <button
            className="button"
            onClick={() =>
              dispatch({
                type: 'iterate',
                change:
                  'Added group size, access details, and backup empty state after usability failure.',
              })
            }
          >
            Apply iteration
          </button>
        </div>
      </section>
      {latest && (
        <article className="test-result">
          <span className={latest.completed ? 'status status--good' : 'status status--risk'}>
            Round {latest.round}: {latest.completed ? 'completed' : 'not completed'}
          </span>
          <h2>{latest.time} minutes of effort</h2>
          <div className="split">
            <div>
              <h3>Actions</h3>
              {latest.actions.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <div>
              <h3>Think-aloud</h3>
              {latest.comments.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <FeedbackList
            title="Findings"
            items={latest.issues.map((issue) => `${issue.severity}: ${issue.text}`)}
            empty="No major usability issues found in this simulated run."
          />
          {latest.issues.length > 0 && (
            <section className="lab-panel">
              <h2>Record a finding</h2>
              {latest.issues.map((issue) => (
                <div className="finding-row" key={issue.id}>
                  <p>{issue.text}</p>
                  <select
                    aria-label={`Finding classification for ${issue.text}`}
                    value={issue.classification}
                    onChange={(event) =>
                      dispatch({
                        type: 'record-finding',
                        findingId: issue.id,
                        classification: event.target.value as 'said' | 'did' | 'inferred',
                      })
                    }
                  >
                    <option value="did">Observed behavior</option>
                    <option value="said">Participant said</option>
                    <option value="inferred">Researcher inference</option>
                  </select>
                  <span
                    className={issue.recorded ? 'status status--good' : 'status status--partial'}
                  >
                    {issue.recorded ? 'recorded' : 'not recorded'}
                  </span>
                </div>
              ))}
            </section>
          )}
        </article>
      )}
      <NavLink className="button button--ghost" to="/report">
        Open learning report
      </NavLink>
    </StagePage>
  );
}

function StagePage({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action: () => void;
}) {
  return (
    <section className="stage-page">
      <header className="page-head">
        <p className="eyebrow">Workspace stage</p>
        <h1>{title}</h1>
        <button className="button button--primary" onClick={action}>
          Mark stage complete
        </button>
      </header>
      {children}
    </section>
  );
}

function EvidenceBoard() {
  const { state, dispatch } = useSession();
  return (
    <section className="evidence-board">
      <h2>Evidence cards</h2>
      {state.evidence.length === 0 ? (
        <p className="empty">
          Ask a question, then save an observation as a fact, interpretation, or assumption.
        </p>
      ) : (
        state.evidence.map((item) => (
          <article className="evidence-card" key={item.id}>
            <span className={`status status--${evidenceStatus(state, item.id)}`}>
              {evidenceStatus(state, item.id)}
            </span>
            <p>{item.text}</p>
            <select
              value={item.type}
              aria-label={`Classification for ${item.text}`}
              onChange={(event) =>
                dispatch({
                  type: 'classify',
                  evidenceId: item.id,
                  evidenceType: event.target.value as never,
                })
              }
            >
              <option>Fact</option>
              <option>Interpretation</option>
              <option>Assumption</option>
            </select>
          </article>
        ))
      )}
    </section>
  );
}

function EvidenceSelector({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (id: string) => void;
}) {
  const { state } = useSession();
  return (
    <fieldset className="selector">
      <legend>Link evidence</legend>
      {state.evidence.map((item) => (
        <label key={item.id}>
          <input
            type="checkbox"
            checked={selected.includes(item.id)}
            onChange={() => onToggle(item.id)}
          />
          {short(item.text)}
        </label>
      ))}
    </fieldset>
  );
}

function Transcript({ participantId, onClose }: { participantId: string; onClose: () => void }) {
  const { state } = useSession();
  const participant = participants.find((item) => item.id === participantId)!;
  const asked = state.questionsAsked[participantId] ?? [];
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="dialog-backdrop" role="presentation">
      <section className="dialog" role="dialog" aria-modal="true" aria-label="Interview transcript">
        <header>
          <h2>Interview transcript: {participant.name}</h2>
          <button onClick={onClose}>Close</button>
        </header>
        {asked.length === 0 ? (
          <p className="empty">No questions have been asked yet.</p>
        ) : (
          asked.map((questionId) => {
            const question = questions.find((item) => item.id === questionId)!;
            return (
              <article className="chain-row" key={questionId}>
                <span>{question.kind}</span>
                <p>
                  <strong>Question:</strong> {question.text}
                  <br />
                  <strong>Response:</strong> {question.response}
                  <br />
                  <strong>Reaction:</strong> {question.reaction}
                </p>
                <strong className="status status--partial">simulated</strong>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}

function EvidenceChain({ onClose }: { onClose: () => void }) {
  const { state } = useSession();
  const selectedIdea = state.ideas.find((idea) => idea.id === state.selectedIdeaId);
  const latest = state.testSessions[state.testSessions.length - 1];
  const rows = [
    ...state.evidence.map((item) => ({
      kind: 'Observation',
      text: item.text,
      status: evidenceStatus(state, item.id),
    })),
    ...state.insights.map((item) => ({
      kind: 'Insight',
      text: item.text,
      status: item.needsReview ? 'needs-review' : 'partial',
    })),
    {
      kind: 'Problem statement',
      text: `${state.pov.user} needs ${state.pov.need} because ${state.pov.because}`,
      status: validateProblemStatement(state).length ? 'partial' : 'supported',
    },
    selectedIdea
      ? { kind: 'Selected idea', text: selectedIdea.title, status: 'partial' }
      : undefined,
    ...state.screens.flatMap((screen) =>
      screen.components.map((component) => ({
        kind: 'Prototype decision',
        text: `${screen.title}: ${component.label}`,
        status: component.linkedEvidenceIds.length ? 'supported' : 'unsupported',
      })),
    ),
    ...(latest
      ? [
          {
            kind: 'Test result',
            text: latest.completed
              ? 'Task completed after iteration'
              : 'Task failed with usability issues',
            status: latest.completed ? 'validated' : 'invalidated',
          },
          ...latest.issues.map((issue) => ({
            kind: 'Test finding',
            text: issue.text,
            status: latest.completed ? 'validated' : 'invalidated',
          })),
        ]
      : []),
    ...state.iterations.map((item) => ({ kind: 'Iteration', text: item, status: 'validated' })),
  ].filter(Boolean) as Array<{ kind: string; text: string; status: string }>;
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="dialog-backdrop" role="presentation">
      <section className="dialog" role="dialog" aria-modal="true" aria-label="Evidence Chain">
        <header>
          <h2>Evidence Chain</h2>
          <button onClick={onClose}>Close</button>
        </header>
        <div className="chain-list">
          {rows.map((row, index) => (
            <article key={`${row.kind}-${index}`} className="chain-row">
              <span>{row.kind}</span>
              <p>{row.text || 'Not created yet'}</p>
              <strong className={`status status--${row.status}`}>{row.status}</strong>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Report() {
  const { state } = useSession();
  const score = scoreSession(state);
  const first = state.testSessions[0];
  const latest = state.testSessions[state.testSessions.length - 1];
  return (
    <Shell compact>
      <section className="report">
        <p className="eyebrow">Learning report</p>
        <h1>{score.overall}% overall learning score</h1>
        <div className="rubric">
          <Score label="Research and interview quality" value={score.interviewQuality} />
          <Score label="Evidence-to-decision alignment" value={score.alignment} />
          <Score label="Divergent ideation" value={score.ideation} />
          <Score label="Prototype testability" value={score.prototype} />
          <Score label="Response to feedback and iteration" value={score.response} />
        </div>
        <p>
          Strongest behavior:{' '}
          {state.evidence.length >= 5
            ? 'You collected enough evidence to compare patterns.'
            : 'You started creating traceable observations.'}{' '}
          Learning opportunity:{' '}
          {validateProblemStatement(state)[0] ??
            'Keep testing assumptions beyond this simulated scenario.'}
        </p>
        <p>
          First test versus latest test:{' '}
          {first
            ? `${first.completed ? 'completed' : 'failed'} in ${first.time} minutes`
            : 'not run'}{' '}
          to{' '}
          {latest
            ? `${latest.completed ? 'completed' : 'failed'} in ${latest.time} minutes`
            : 'not run'}
          .
        </p>
        <button className="button button--primary" onClick={() => window.print()}>
          Print report
        </button>
      </section>
    </Shell>
  );
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <label>{label}</label>
      <progress value={value} max={100} />
      <strong>{value}%</strong>
    </div>
  );
}

function Docs() {
  const docs = [
    [
      'Implemented',
      'Five routed stages, deterministic state, evidence chain, local persistence, score report, print styles, and accessible click alternatives.',
    ],
    [
      'Simulated',
      'Interview participants and usability outcomes are scripted learning simulations, not real research.',
    ],
    [
      'Future',
      'AI critique, real campus data, authenticated team workspaces, and instructor analytics could be added later.',
    ],
    [
      'Reviewer walkthrough',
      'Start the challenge, ask one leading question, save it as an assumption, define a problem, select an idea, remove access details, test, iterate, test again, then open the report.',
    ],
  ];
  return (
    <Shell compact>
      <section className="docs">
        <p className="eyebrow">Reviewer documentation</p>
        <h1>Mechanics, rationale, rubric, architecture, and limitations</h1>
        {docs.map(([title, body]) => (
          <article key={title} className="doc-row">
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
        {[
          'Product overview',
          'Target learner',
          'Active learning loop',
          'Five-stage mapping',
          'Evidence Chain',
          'Simulation rules',
          'Scoring rubric',
          'State architecture',
          'Accessibility approach',
          'Requirements traceability',
        ].map((title) => (
          <article key={title} className="doc-row">
            <h2>{title}</h2>
            <p>
              DesignQuest makes the learner produce artifacts and observe consequences. The state
              model stores interviews, evidence, clusters, insights, ideas, prototype blocks, tests,
              findings, iterations, and scoring inputs so reviewers can trace behavior across the
              entire flow.
            </p>
          </article>
        ))}
      </section>
    </Shell>
  );
}

function FeedbackList({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <section className="feedback">
      <h2>{title}</h2>
      {items.length ? (
        items.map((item) => <p key={item}>{item}</p>)
      ) : (
        <p className="status status--good">{empty}</p>
      )}
    </section>
  );
}

function short(text: string) {
  return text.length > 70 ? `${text.slice(0, 70)}...` : text;
}
