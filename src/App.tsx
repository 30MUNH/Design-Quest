import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Boxes,
  Brain,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileText,
  GitBranch,
  Info,
  Lightbulb,
  Printer,
  RefreshCw,
  Search,
  Sparkles,
  TestTube2,
  User,
  Users,
} from 'lucide-react';
import React from 'react';
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { participants, questions, stages } from './data';
import { stageTheories } from './theoryData';
import {
  detectPrototypeIssues,
  evidenceStatus,
  scoreSession,
  validateProblemStatement,
} from './engine';
import { SessionProvider, useSession } from './state';
import { Stage } from './types';

const stageMeta: Record<
  Stage,
  { label: string; step: string; icon: typeof Search; route: string; hint: string }
> = {
  empathize: {
    label: 'Empathize',
    step: '01',
    icon: Search,
    route: '/workspace/empathize',
    hint: 'Interview & observe users',
  },
  define: {
    label: 'Define',
    step: '02',
    icon: GitBranch,
    route: '/workspace/define',
    hint: 'Synthesize insights & POV',
  },
  ideate: {
    label: 'Ideate',
    step: '03',
    icon: Lightbulb,
    route: '/workspace/ideate',
    hint: 'Brainstorm divergent ideas',
  },
  prototype: {
    label: 'Prototype',
    step: '04',
    icon: Boxes,
    route: '/workspace/prototype',
    hint: 'Build testable wireframes',
  },
  test: {
    label: 'Test',
    step: '05',
    icon: TestTube2,
    route: '/workspace/test',
    hint: 'Simulate user trials & iterate',
  },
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
        <div className="badge-pill">
          <Sparkles size={14} /> Active-Learning Simulation
        </div>
        <p className="eyebrow">DesignQuest</p>
        <h1>Learn design thinking by making decisions that leave evidence.</h1>
        <p>
          Play the product designer for a campus study-space challenge. Interview simulated
          participants, frame the problem, generate ideas, build a testable prototype, watch it
          fail, and iterate.
        </p>
        <div className="feature-chips">
          <span>
            <CheckCircle2 size={15} /> 5 Interactive Stages
          </span>
          <span>
            <Activity size={15} /> Real-Time Consequences
          </span>
          <span>
            <GitBranch size={15} /> 7-Layer Evidence Chain
          </span>
        </div>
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
        <div className="chain-preview__header">
          <Compass size={18} />
          <h3>Decision Evidence Chain</h3>
        </div>
        {[
          { name: 'Observation', desc: 'Facts vs Assumptions', color: 'yellow' },
          { name: 'Insight', desc: 'Synthesized Patterns', color: 'purple' },
          { name: 'Problem', desc: 'POV & HMW Statements', color: 'coral' },
          { name: 'Idea', desc: 'Divergent Solutions', color: 'orange' },
          { name: 'Prototype', desc: 'Testable UI Blocks', color: 'blue' },
          { name: 'Test', desc: 'Usability Consequences', color: 'coral' },
          { name: 'Iteration', desc: 'Evidence-Led Pivot', color: 'green' },
        ].map((item, index) => (
          <div className="chain-preview__step" key={item.name}>
            <span className="step-num">{index + 1}</span>
            <div className="step-content">
              <strong>{item.name}</strong>
              <small>{item.desc}</small>
            </div>
            <ChevronRight size={16} className="step-arrow" />
          </div>
        ))}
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
        <div className="badge-pill">
          <Compass size={14} /> Design Brief
        </div>
        <p className="eyebrow">Campus challenge</p>
        <h1>
          Students waste time walking between buildings and floors to find a suitable study space.
        </h1>
        <p className="brief__lead">
          Your job is to design a solution that helps students discover and use an appropriate study
          space. Every major decision should connect to evidence or be marked as an assumption.
        </p>

        <div className="section-head">
          <Users size={20} />
          <h2>Target User Personas</h2>
        </div>

        <div className="participant-grid">
          {participants.map((participant) => (
            <article className="tile participant-card" key={participant.id}>
              <div className="participant-card__head">
                <span className="tag">Simulated participant</span>
                <span className="avatar-badge">{participant.name[0]}</span>
              </div>
              <h3>{participant.name}</h3>
              <p className="participant-card__role">{participant.role}</p>
              <div className="participant-card__constraint">
                <strong>Key Context & Constraint:</strong>
                <p>{participant.context}</p>
                <small>{participant.constraint}</small>
              </div>
            </article>
          ))}
        </div>

        <div className="brief__actions">
          <button
            className="button button--primary"
            onClick={() => navigate('/workspace/empathize')}
          >
            Enter workspace <ArrowRight size={18} />
          </button>
        </div>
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
  const facts = state.evidence.filter((item) => item.type === 'Fact').length;

  return (
    <div className={compact ? 'app app--compact' : 'app'}>
      <aside className="sidebar">
        <div className="sidebar__top">
          <NavLink to="/" className="brand" title="Return to home">
            <Sparkles size={22} className="brand__icon" />
            <span>DesignQuest</span>
          </NavLink>
          <div className="challenge-name">
            <Compass size={14} />
            <span>{state.challenge}</span>
          </div>

          <nav aria-label="Design thinking stages" className="stage-nav">
            {stages.map((stage) => {
              const meta = stageMeta[stage];
              const Icon = meta.icon;
              const isDone = state.completedStages.includes(stage);
              return (
                <NavLink key={stage} to={meta.route} className="stage-link">
                  <Icon size={18} className="stage-link__icon" />
                  <div className="stage-link__text">
                    <span>{meta.label}</span>
                    <small>{meta.hint}</small>
                  </div>
                  <span className="stage-link__step">{meta.step}</span>
                  {isDone && <small className="badge-done">done</small>}
                </NavLink>
              );
            })}
          </nav>

          <div className="meters" aria-label="Progress summary">
            <div className="meters__head">
              <label>Overall progress</label>
              <strong>{progress}%</strong>
            </div>
            <progress value={progress} max={100} />
            <div className="meters__stats">
              <span className="stat-chip stat-chip--evidence">
                <CheckCircle2 size={13} /> {state.evidence.length} evidence ({facts} facts)
              </span>
              <span className="stat-chip stat-chip--assumption">
                <AlertTriangle size={13} /> {assumptions} assumptions
              </span>
            </div>
          </div>

          <div className="sidebar__actions">
            <button className="button button--ghost" onClick={() => setChainOpen(true)}>
              Evidence Chain <GitBranch size={17} />
            </button>
            <div className="sidebar__row">
              <NavLink className="button button--ghost" to="/report">
                <Award size={16} /> Report
              </NavLink>
              <NavLink className="button button--ghost" to="/docs">
                <BookOpen size={16} /> Reviewer docs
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
            title="Reset simulation state"
          >
            Restart <RefreshCw size={15} />
          </button>
          <span role="status" className="save-state">
            <span className={`save-dot ${saved ? 'save-dot--saved' : 'save-dot--saving'}`} />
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
      <div className="coach__header">
        <div className="coach__title">
          <Brain size={22} />
          <h2>Design Coach</h2>
        </div>
        <span className="coach__pulse" title="Active mentor listening" />
      </div>
      <p className="coach__subtitle">Active heuristic guidance for this stage:</p>
      <div className="coach__feed">
        {state.coachEvents.slice(0, 4).map((event, idx) => (
          <article className="coach__bubble" key={`${event}-${idx}`}>
            <span className="coach__tag">
              <Info size={13} /> Feedback
            </span>
            <p>{event}</p>
          </article>
        ))}
      </div>
      <div className="coach__nudge">
        <Lightbulb size={16} />
        <p className="muted">
          Nudge: decisions become stronger when their evidence chain is visible.
        </p>
      </div>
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
    <StagePage
      title="Empathize"
      stage="empathize"
      action={() => dispatch({ type: 'complete', stage: 'empathize' })}
    >
      <div className="stage-intro">
        <p>
          Interview 3 simulated student personas. Ask open-ended questions to uncover real
          behaviors. Watch out for leading or solution-first questions. Save observations with
          proper classifications (Fact, Interpretation, or Assumption).
        </p>
      </div>

      <div className="split">
        <section className="empathize__left">
          <div className="section-head">
            <User size={18} />
            <h2>Simulated participants</h2>
          </div>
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
          <article className="tile persona-preview">
            <div className="persona-preview__head">
              <span className="tag">Simulated participant</span>
              <span className="avatar-badge">{participant.name[0]}</span>
            </div>
            <h3>{participant.name}</h3>
            <p className="persona-preview__role">{participant.role}</p>
            <div className="persona-preview__details">
              <div>
                <strong>Context:</strong> {participant.context}
              </div>
              <div>
                <strong>Constraint:</strong> {participant.constraint}
              </div>
            </div>
            <button
              className="button button--ghost transcript-trigger"
              onClick={() => setTranscriptOpen(true)}
            >
              <FileText size={16} /> Open transcript
            </button>
          </article>
        </section>

        <section className="empathize__right">
          <div className="section-head">
            <Search size={18} />
            <h2>Interview questions</h2>
          </div>
          <div className="question-list">
            {questions.map((question) => (
              <article className="question" key={question.id}>
                <div className="question__head">
                  <span className={`badge badge--${question.kind}`}>{question.kind}</span>
                  <h3>{question.text}</h3>
                </div>
                <button
                  className="button button--ask"
                  aria-label={`Ask: ${question.text}`}
                  onClick={() => dispatch({ type: 'ask', participantId, questionId: question.id })}
                >
                  Ask
                </button>
                {asked.includes(question.id) && (
                  <div className="response">
                    <div className="response__bubble">
                      <strong>Response:</strong>
                      <p>{question.response}</p>
                    </div>
                    <div className="response__reaction">
                      <strong>Reaction:</strong>
                      <small>{question.reaction}</small>
                    </div>
                    <div className="response__actions">
                      <span className="actions-label">Classify & save evidence card:</span>
                      <div className="actions">
                        {(['Fact', 'Interpretation', 'Assumption'] as const).map((type) => (
                          <button
                            key={type}
                            className={`button button--classify button--${type.toLowerCase()}`}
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
                  </div>
                )}
              </article>
            ))}
          </div>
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
    <StagePage
      title="Define"
      stage="define"
      action={() => dispatch({ type: 'complete', stage: 'define' })}
    >
      <div className="stage-intro">
        <p>
          Synthesize interview observations into theme clusters, extract actionable insights, and
          frame a rigorous Point of View (POV) and How Might We (HMW) statement without locking into
          a solution too early.
        </p>
      </div>

      <div className="split">
        <section>
          <div className="section-head">
            <GitBranch size={18} />
            <h2>Synthesis clusters</h2>
          </div>
          <div className="cluster-list">
            {state.clusters.map((cluster) => (
              <article className="tile cluster-card" key={cluster.id}>
                <div className="cluster-card__header">
                  <label className="cluster-label">Cluster Theme</label>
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
                </div>
                <div className="dropzone">
                  <span className="dropzone__hint">Click evidence to assign to this cluster:</span>
                  {state.evidence.map((evidence) => {
                    const isLinked = cluster.evidenceIds.includes(evidence.id);
                    return (
                      <button
                        key={evidence.id}
                        className={`cluster-item-btn ${isLinked ? 'cluster-item-btn--linked' : ''}`}
                        onClick={() =>
                          dispatch({
                            type: 'cluster',
                            clusterId: cluster.id,
                            evidenceId: evidence.id,
                          })
                        }
                      >
                        {isLinked ? '✓ Linked: ' : 'Add '} {short(evidence.text)}
                      </button>
                    );
                  })}
                  <div className="cluster-counter">
                    <strong>{cluster.evidenceIds.length} linked observations</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <button
            className="button button--primary insight-create-btn"
            onClick={() =>
              dispatch({
                type: 'insight',
                text: 'Students choose study spaces when they can judge fit and confidence before walking.',
                evidenceIds: selectedEvidence,
              })
            }
          >
            <Sparkles size={16} /> Create insight from selected evidence
          </button>
        </section>

        <section>
          <div className="section-head">
            <FileText size={18} />
            <h2>Point of View builder</h2>
          </div>
          <div className="statement-preview">
            <span className="preview-tag">Live POV Preview</span>
            <p>
              {state.pov.user || '[User]'} needs {state.pov.need || '[need]'} because{' '}
              {state.pov.because || '[insight]'}.
            </p>
          </div>
          <div className="form-fields">
            {(['user', 'need', 'because'] as const).map((field) => (
              <label key={field} className="field-block">
                <span>{field === 'user' ? 'User' : field === 'need' ? 'needs' : 'because'}</span>
                <input
                  value={state.pov[field]}
                  placeholder={
                    field === 'user'
                      ? 'Students planning solo or group study'
                      : field === 'need'
                        ? 'a way to judge fit before walking'
                        : 'availability, access, and noise are hard to trust remotely'
                  }
                  onChange={(event) => dispatch({ type: 'pov', field, value: event.target.value })}
                />
              </label>
            ))}
          </div>

          <div className="section-head hmw-head">
            <Lightbulb size={18} />
            <h2>How Might We</h2>
          </div>
          <div className="statement-preview statement-preview--hmw">
            <span className="preview-tag">Live HMW Preview</span>
            <p>
              How might we {state.hmw.support || '[support a user need]'} so that{' '}
              {state.hmw.outcome || '[desired outcome]'}?
            </p>
          </div>
          <div className="form-fields">
            <label className="field-block">
              <span>How might we</span>
              <input
                value={state.hmw.support}
                placeholder="support students in comparing study-space fit"
                onChange={(event) =>
                  dispatch({ type: 'hmw', field: 'support', value: event.target.value })
                }
              />
            </label>
            <label className="field-block">
              <span>so that</span>
              <input
                value={state.hmw.outcome}
                placeholder="they choose confidently before spending effort walking"
                onChange={(event) =>
                  dispatch({ type: 'hmw', field: 'outcome', value: event.target.value })
                }
              />
            </label>
          </div>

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
    <StagePage
      title="Ideate"
      stage="ideate"
      action={() => dispatch({ type: 'complete', stage: 'ideate' })}
    >
      <div className="stage-intro">
        <p>
          Brainstorm diverse ideas using lateral thinking prompts. Evaluate ideas by Desirability,
          Feasibility, and Viability, combine promising concepts, and select the winning idea to
          prototype.
        </p>
      </div>

      <div className="toolbar">
        <span className="toolbar-label">
          <Sparkles size={14} /> Brainstorming Prompts:
        </span>
        {[
          'reverse it',
          'remove a constraint',
          'combine two ideas',
          'design for an extreme user',
        ].map((prompt) => (
          <span className="tag tag--prompt" key={prompt}>
            {prompt}
          </span>
        ))}
      </div>

      <div className="idea-grid">
        {state.ideas.map((idea) => (
          <article className={idea.selected ? 'tile tile--selected' : 'tile'} key={idea.id}>
            <div className="idea-card__head">
              <span className="tag tag--prompt">{idea.prompt}</span>
              {idea.selected && <span className="selected-badge">✓ Selected</span>}
            </div>
            <h3>{idea.title}</h3>
            <p>{idea.description}</p>
            <div className="score-row">
              <span>Desirability {idea.scores.desirability}/5</span>
              <span>Feasibility {idea.scores.feasibility}/5</span>
              <span>Viability {idea.scores.viability}/5</span>
              <span className={idea.linkedInsightIds.length ? 'link-good' : 'link-none'}>
                Evidence {idea.linkedInsightIds.length ? 'linked' : 'not linked'}
              </span>
            </div>
            <button
              className={`button ${idea.selected ? 'button--primary' : 'button--ghost'}`}
              onClick={() => dispatch({ type: 'select-idea', ideaId: idea.id })}
            >
              Select to prototype
            </button>
          </article>
        ))}
      </div>

      <section className="lab-panel add-combine-panel">
        <div className="section-head">
          <Lightbulb size={18} />
          <h2>Add and combine ideas</h2>
        </div>
        <div className="split">
          <div className="custom-idea-box">
            <h3>Add Custom Idea</h3>
            <label>
              Idea title
              <input
                placeholder="e.g. Real-Time Fit Matcher"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </label>
            <label>
              Idea description
              <textarea
                placeholder="Describe how students discover and confirm space fit..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </label>
            <button
              className="button button--primary"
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
          </div>

          <div className="combine-idea-box">
            <h3>Combine Existing Concepts</h3>
            <label>
              First idea to combine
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
            </label>
            <label>
              Second idea to combine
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
            </label>
            <button
              className="button button--primary"
              onClick={() => dispatch({ type: 'combine', firstId: first, secondId: second })}
            >
              Combine ideas
            </button>
          </div>
        </div>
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
    <StagePage
      title="Prototype"
      stage="prototype"
      action={() => dispatch({ type: 'complete', stage: 'prototype' })}
    >
      <div className="stage-intro">
        <p>
          Build a low-fidelity wireframe across 3 screen flows. Configure interactive UI blocks,
          connect blocks to research evidence, and explicitly document prototype assumptions to be
          tested in usability simulation.
        </p>
      </div>

      {state.selectedIdeaId && (
        <section className="lab-panel selected-idea-banner">
          <span className="tag">Active concept</span>
          <h2>Selected idea</h2>
          <p>{state.ideas.find((idea) => idea.id === state.selectedIdeaId)?.title}</p>
        </section>
      )}

      <div className="prototype-grid">
        {state.screens.map((screen) => (
          <article className="phone" key={screen.id}>
            <div className="phone__status-bar">
              <span>9:41</span>
              <span>●●● 5G</span>
            </div>
            <div className="phone__screen-header">
              <h3>{screen.title}</h3>
            </div>
            <div className="phone__components">
              {screen.components.map((component) => (
                <div className="component-block" key={component.id}>
                  <div className="component-block__header">
                    <strong>{component.type}</strong>
                    <span className="component-block__label">{component.label}</span>
                  </div>
                  <label className="component-block__select">
                    <span>Evidence link</span>
                    <select
                      aria-label={`Evidence link for ${component.label}`}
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
                  <label className="component-block__input">
                    <span>Assumption to test</span>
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
                  <div className="component-block__buttons">
                    <button
                      className="button button--sm"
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
                      className="button button--sm"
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
                      className="button button--sm button--danger"
                      onClick={() =>
                        dispatch({ type: 'remove-component', componentId: component.id })
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="phone__add-block">
              <label>
                <span>Component type</span>
                <select
                  aria-label={`Component type for ${screen.title}`}
                  value={componentType}
                  onChange={(event) => setComponentType(event.target.value)}
                >
                  {componentTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Component label</span>
                <input
                  aria-label={`Component label for ${screen.title}`}
                  value={label}
                  onChange={(event) => setLabel(event.target.value)}
                />
              </label>
              <button
                className="button button--primary add-block-btn"
                onClick={() =>
                  dispatch({ type: 'add-component', screenId: screen.id, componentType, label })
                }
              >
                Add block
              </button>
            </div>
          </article>
        ))}
      </div>

      <FeedbackList
        title="Prototype-quality checks"
        items={issues.map((issue) => `${issue.severity}: ${issue.text}`)}
        empty="Prototype covers the task path and important needs."
      />

      <section className="lab-panel preview-panel">
        <div className="section-head">
          <Boxes size={18} />
          <h2>Prototype preview</h2>
        </div>
        <div className="preview-flow">
          {state.screens.map((screen, idx) => (
            <article className="preview-flow__step" key={screen.id}>
              <span className="step-badge">Step {idx + 1}</span>
              <strong>{screen.title}</strong>
              <p>{screen.components.map((component) => component.label).join(' → ')}</p>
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
    <StagePage
      title="Test"
      stage="test"
      action={() => dispatch({ type: 'complete', stage: 'test' })}
    >
      <div className="stage-intro">
        <p>
          Simulate a real student usability test. Evaluate how the prototype performs against
          untested assumptions and missing requirements. Record findings and apply evidence-led
          iterations.
        </p>
      </div>

      <section className="lab-panel test-control-panel">
        <div className="section-head">
          <TestTube2 size={20} />
          <h2>Usability lab</h2>
        </div>
        <div className="test-task-box">
          <strong>Evaluation Task:</strong>
          <p>Find a quiet study space that is available now and suitable for your needs.</p>
        </div>
        <div className="actions test-actions">
          <button className="button button--primary" onClick={() => dispatch({ type: 'run-test' })}>
            <TestTube2 size={16} /> Run simulated test
          </button>
          <button
            className="button button--ghost"
            onClick={() =>
              dispatch({
                type: 'iterate',
                change:
                  'Added group size, access details, and backup empty state after usability failure.',
              })
            }
          >
            <RefreshCw size={16} /> Apply iteration
          </button>
        </div>
      </section>

      {latest && (
        <article className="test-result">
          <div className="test-result__header">
            <span className={latest.completed ? 'status status--good' : 'status status--risk'}>
              Round {latest.round}: {latest.completed ? 'completed' : 'not completed'}
            </span>
            <span className="time-badge">{latest.time} minutes of effort</span>
          </div>
          <h2 className="test-result__headline">{latest.time} minutes of effort</h2>

          <div className="split test-details-split">
            <div className="test-actions-box">
              <div className="section-head">
                <Activity size={16} />
                <h3>Actions</h3>
              </div>
              <ul className="timeline-list">
                {latest.actions.map((item, idx) => (
                  <li key={`${item}-${idx}`}>
                    <span className="timeline-dot" />
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="test-thinkaloud-box">
              <div className="section-head">
                <User size={16} />
                <h3>Think-aloud</h3>
              </div>
              <div className="quote-feed">
                {latest.comments.map((item, idx) => (
                  <blockquote className="think-quote" key={`${item}-${idx}`}>
                    <p>“{item}”</p>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          <FeedbackList
            title="Findings"
            items={latest.issues.map((issue) => `${issue.severity}: ${issue.text}`)}
            empty="No major usability issues found in this simulated run."
          />

          {latest.issues.length > 0 && (
            <section className="lab-panel findings-panel">
              <div className="section-head">
                <FileText size={18} />
                <h2>Record a finding</h2>
              </div>
              <div className="finding-rows-list">
                {latest.issues.map((issue) => (
                  <div className="finding-row" key={issue.id}>
                    <p className="finding-text">{issue.text}</p>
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
              </div>
            </section>
          )}
        </article>
      )}

      <div className="test-footer-nav">
        <NavLink className="button button--primary" to="/report">
          <Award size={18} /> Open learning report
        </NavLink>
      </div>
    </StagePage>
  );
}

function StageKnowledgeKit({ stage }: { stage: Stage }) {
  const [open, setOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'guide' | 'ux' | 'ui'>('guide');
  const theory = stageTheories[stage];
  if (!theory) return null;

  return (
    <div className="stage-kit">
      <button
        className={`stage-kit__toggle ${open ? 'stage-kit__toggle--active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className="stage-kit__toggle-title">
          <BookOpen size={16} />
          <span>
            {theory.stageNumber}. {theory.titleVi} — <strong>Lý thuyết UI/UX & Hướng dẫn</strong>
          </span>
        </div>
        <ChevronRight
          size={16}
          className={`stage-kit__arrow ${open ? 'stage-kit__arrow--rotated' : ''}`}
        />
      </button>

      {open && (
        <div className="stage-kit__drawer">
          <p className="stage-kit__summary">{theory.summary}</p>

          <div className="stage-kit__tabs" role="tablist">
            <button
              className={`stage-kit__tab ${activeTab === 'guide' ? 'active' : ''}`}
              onClick={() => setActiveTab('guide')}
            >
              🎯 Hướng dẫn các bước (User Guide)
            </button>
            <button
              className={`stage-kit__tab ${activeTab === 'ux' ? 'active' : ''}`}
              onClick={() => setActiveTab('ux')}
            >
              🧠 Lý thuyết UX & Quy luật tâm lý
            </button>
            <button
              className={`stage-kit__tab ${activeTab === 'ui' ? 'active' : ''}`}
              onClick={() => setActiveTab('ui')}
            >
              🎨 UI Design Tokens & Accessibility
            </button>
          </div>

          <div className="stage-kit__content">
            {activeTab === 'guide' && (
              <div className="stage-kit__pane">
                <div className="stage-kit__goal">
                  <strong>Mục tiêu cốt lõi:</strong> {theory.userGuide.goal}
                </div>
                <div className="stage-kit__split">
                  <div>
                    <h4>Các bước thực hiện chuẩn:</h4>
                    <ol className="stage-kit__list">
                      {theory.userGuide.steps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h4>Mẹo đạt điểm tối đa (Pro Tips):</h4>
                    <ul className="stage-kit__tips">
                      {theory.userGuide.proTips.map((tip, idx) => (
                        <li key={idx}>💡 {tip}</li>
                      ))}
                    </ul>
                    <h4>Lỗi thường gặp (Common Pitfalls):</h4>
                    <ul className="stage-kit__mistakes">
                      {theory.userGuide.commonMistakes.map((mistake, idx) => (
                        <li key={idx}>⚠️ {mistake}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ux' && (
              <div className="stage-kit__pane">
                <h4>Nguyên lý UX cốt lõi:</h4>
                <ul className="stage-kit__list">
                  {theory.uxTheory.corePrinciples.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>

                <h4>Quy luật & Tiêu chuẩn đánh giá (Laws & Heuristics):</h4>
                <div className="stage-kit__laws">
                  {theory.uxTheory.lawsAndHeuristics.map((law, idx) => (
                    <div className="law-card" key={idx}>
                      <div className="law-card__name">⚖️ {law.name}</div>
                      <p className="law-card__desc">{law.description}</p>
                      <div className="law-card__app">
                        <strong>Ứng dụng trong bước này:</strong> {law.application}
                      </div>
                    </div>
                  ))}
                </div>

                <h4>Phương pháp luận áp dụng:</h4>
                <div className="tag-chips">
                  {theory.uxTheory.methodologies.map((m, idx) => (
                    <span className="tag" key={idx}>
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'ui' && (
              <div className="stage-kit__pane">
                <div className="stage-kit__split">
                  <div>
                    <h4>UI Tokens & Trực quan hoá:</h4>
                    <ul className="stage-kit__list">
                      {theory.uiFrontendTheory.designTokens.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                    <h4>Mẫu thiết kế (Component Patterns):</h4>
                    <ul className="stage-kit__list">
                      {theory.uiFrontendTheory.componentPatterns.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Tiêu chuẩn tiếp cận (WCAG & Accessibility):</h4>
                    <ul className="stage-kit__list">
                      {theory.uiFrontendTheory.accessibilityRules.map((item, idx) => (
                        <li key={idx}>♿ {item}</li>
                      ))}
                    </ul>
                    <h4>Anti-patterns cần tránh:</h4>
                    <ul className="stage-kit__mistakes">
                      {theory.uiFrontendTheory.antiPatterns.map((item, idx) => (
                        <li key={idx}>🚫 {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StagePage({
  title,
  stage,
  children,
  action,
}: {
  title: string;
  stage?: Stage;
  children: React.ReactNode;
  action: () => void;
}) {
  return (
    <section className="stage-page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Workspace stage</p>
          <h1>{title}</h1>
        </div>
        <button className="button button--primary complete-stage-btn" onClick={action}>
          <CheckCircle2 size={16} /> Mark stage complete
        </button>
      </header>
      {stage && <StageKnowledgeKit stage={stage} />}
      {children}
    </section>
  );
}

function EvidenceBoard() {
  const { state, dispatch } = useSession();
  return (
    <section className="evidence-board">
      <div className="section-head">
        <GitBranch size={18} />
        <h2>Evidence cards</h2>
      </div>
      {state.evidence.length === 0 ? (
        <p className="empty">
          Ask a question, then save an observation as a fact, interpretation, or assumption.
        </p>
      ) : (
        <div className="evidence-board__grid">
          {state.evidence.map((item) => (
            <article className="evidence-card" key={item.id}>
              <div className="evidence-card__header">
                <span className={`status status--${evidenceStatus(state, item.id)}`}>
                  {evidenceStatus(state, item.id)}
                </span>
              </div>
              <p>{item.text}</p>
              <div className="evidence-card__select">
                <label>Classification:</label>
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
              </div>
            </article>
          ))}
        </div>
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
      {state.evidence.length === 0 ? (
        <p className="empty">No evidence cards saved yet. Complete Empathize interviews first.</p>
      ) : (
        state.evidence.map((item) => (
          <label key={item.id} className="selector-item">
            <input
              type="checkbox"
              checked={selected.includes(item.id)}
              onChange={() => onToggle(item.id)}
            />
            <span>{short(item.text)}</span>
          </label>
        ))
      )}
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
          <button className="button button--ghost button--close" onClick={onClose}>
            Close
          </button>
        </header>
        <div className="dialog__body">
          {asked.length === 0 ? (
            <p className="empty">No questions have been asked yet.</p>
          ) : (
            asked.map((questionId) => {
              const question = questions.find((item) => item.id === questionId)!;
              return (
                <article className="chain-row transcript-row" key={questionId}>
                  <span className={`badge badge--${question.kind}`}>{question.kind}</span>
                  <div className="transcript-content">
                    <p>
                      <strong>Question:</strong> {question.text}
                    </p>
                    <p>
                      <strong>Response:</strong> {question.response}
                    </p>
                    <p>
                      <strong>Reaction:</strong> {question.reaction}
                    </p>
                  </div>
                  <strong className="status status--partial">simulated</strong>
                </article>
              );
            })
          )}
        </div>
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
          <div className="dialog-title-group">
            <GitBranch size={20} />
            <h2>Evidence Chain</h2>
          </div>
          <button className="button button--ghost button--close" onClick={onClose}>
            Close
          </button>
        </header>
        <p className="dialog-intro">
          Trace every design decision from initial observation to problem framing, prototype blocks,
          and verified test results:
        </p>
        <div className="chain-list">
          {rows.map((row, index) => (
            <article key={`${row.kind}-${index}`} className="chain-row">
              <span className="chain-kind">{row.kind}</span>
              <p className="chain-text">{row.text || 'Not created yet'}</p>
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
        <div className="badge-pill">
          <Award size={14} /> Evaluation Summary
        </div>
        <p className="eyebrow">Learning report</p>
        <div className="report-hero">
          <h1>{score.overall}% overall learning score</h1>
          <p className="report-hero__subtitle">
            Evaluated on research quality, evidence-to-decision alignment, ideation breadth,
            prototype fidelity, and response to testing feedback.
          </p>
        </div>

        <div className="rubric">
          <Score label="Research and interview quality" value={score.interviewQuality} />
          <Score label="Evidence-to-decision alignment" value={score.alignment} />
          <Score label="Divergent ideation" value={score.ideation} />
          <Score label="Prototype testability" value={score.prototype} />
          <Score label="Response to feedback and iteration" value={score.response} />
        </div>

        <div className="report-feedback-cards">
          <article className="report-feedback-card report-feedback-card--good">
            <div className="section-head">
              <CheckCircle2 size={18} />
              <h3>Strongest Behavior</h3>
            </div>
            <p>
              Strongest behavior:{' '}
              {state.evidence.length >= 5
                ? 'You collected enough evidence to compare patterns.'
                : 'You started creating traceable observations.'}
            </p>
          </article>

          <article className="report-feedback-card report-feedback-card--opportunity">
            <div className="section-head">
              <AlertTriangle size={18} />
              <h3>Learning Opportunity</h3>
            </div>
            <p>
              Learning opportunity:{' '}
              {validateProblemStatement(state)[0] ??
                'Keep testing assumptions beyond this simulated scenario.'}
            </p>
          </article>
        </div>

        <article className="test-comparison-card">
          <div className="section-head">
            <Activity size={18} />
            <h3>Usability Test Progression</h3>
          </div>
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
        </article>

        <div className="report-actions">
          <button className="button button--primary" onClick={() => window.print()}>
            <Printer size={18} /> Print report
          </button>
        </div>
      </section>
    </Shell>
  );
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div className="score-box">
      <label>{label}</label>
      <progress value={value} max={100} />
      <strong>{value}%</strong>
    </div>
  );
}

function Docs() {
  const [docTab, setDocTab] = React.useState<'theory' | 'guide' | 'system'>('theory');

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

  const systemTitles = [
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
  ];

  return (
    <Shell compact>
      <section className="docs">
        <div className="badge-pill">
          <BookOpen size={14} /> Knowledge Hub & Documentation
        </div>
        <p className="eyebrow">Reviewer documentation</p>
        <h1>Mechanics, rationale, rubric, architecture, and limitations</h1>

        <div className="docs-nav-tabs" role="tablist" aria-label="Documentation sections">
          <button
            className={`docs-nav-tab ${docTab === 'theory' ? 'active' : ''}`}
            onClick={() => setDocTab('theory')}
          >
            🧠 Lý thuyết UI/UX & Frontend (5 Bước)
          </button>
          <button
            className={`docs-nav-tab ${docTab === 'guide' ? 'active' : ''}`}
            onClick={() => setDocTab('guide')}
          >
            📖 Hướng dẫn sử dụng chi tiết
          </button>
          <button
            className={`docs-nav-tab ${docTab === 'system' ? 'active' : ''}`}
            onClick={() => setDocTab('system')}
          >
            ⚙️ Kiến trúc & Rubric Reviewer
          </button>
        </div>

        {docTab === 'theory' && (
          <div className="docs-theory-deck">
            {stages.map((stage) => {
              const theory = stageTheories[stage];
              return (
                <article key={stage} className="tile theory-stage-card">
                  <div className="theory-stage-card__head">
                    <span className="badge badge--open">Giai đoạn {theory.stageNumber}</span>
                    <h2>{theory.titleVi}</h2>
                    <small className="eyebrow">{theory.titleEn}</small>
                  </div>
                  <p className="theory-stage-card__summary">{theory.summary}</p>

                  <div className="stage-kit__split">
                    <div>
                      <h3>🧠 Nguyên lý UX & Quy luật tâm lý</h3>
                      <ul className="stage-kit__list">
                        {theory.uxTheory.corePrinciples.map((p, idx) => (
                          <li key={idx}>{p}</li>
                        ))}
                      </ul>

                      <div className="stage-kit__laws" style={{ marginTop: '0.75rem' }}>
                        {theory.uxTheory.lawsAndHeuristics.map((law, idx) => (
                          <div className="law-card" key={idx}>
                            <div className="law-card__name">⚖️ {law.name}</div>
                            <p className="law-card__desc">{law.description}</p>
                            <div className="law-card__app">
                              <strong>Ứng dụng:</strong> {law.application}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3>🎨 UI Design Tokens & Frontend Accessibility</h3>
                      <ul className="stage-kit__list">
                        {theory.uiFrontendTheory.designTokens.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>

                      <h4 style={{ marginTop: '0.75rem' }}>Tiêu chuẩn tiếp cận (WCAG 2.2):</h4>
                      <ul className="stage-kit__list">
                        {theory.uiFrontendTheory.accessibilityRules.map((item, idx) => (
                          <li key={idx}>♿ {item}</li>
                        ))}
                      </ul>

                      <h4 style={{ marginTop: '0.75rem' }}>Anti-patterns cần tránh:</h4>
                      <ul className="stage-kit__mistakes">
                        {theory.uiFrontendTheory.antiPatterns.map((item, idx) => (
                          <li key={idx}>🚫 {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {docTab === 'guide' && (
          <div className="docs-guide-deck">
            {stages.map((stage) => {
              const theory = stageTheories[stage];
              return (
                <article key={stage} className="tile guide-stage-card">
                  <div className="theory-stage-card__head">
                    <span className="step-badge">Bước {theory.stageNumber}</span>
                    <h2>{theory.titleVi}</h2>
                  </div>
                  <div className="stage-kit__goal" style={{ margin: '0.75rem 0' }}>
                    <strong>Mục tiêu:</strong> {theory.userGuide.goal}
                  </div>
                  <div className="stage-kit__split">
                    <div>
                      <h3>Các bước thực hiện chuẩn:</h3>
                      <ol className="stage-kit__list">
                        {theory.userGuide.steps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h3>💡 Mẹo đạt điểm cao (Pro Tips):</h3>
                      <ul className="stage-kit__tips">
                        {theory.userGuide.proTips.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                      <h3 style={{ marginTop: '0.75rem' }}>⚠️ Sai lầm thường gặp:</h3>
                      <ul className="stage-kit__mistakes">
                        {theory.userGuide.commonMistakes.map((mistake, idx) => (
                          <li key={idx}>{mistake}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className={docTab === 'system' ? 'docs-list' : 'docs-list docs-list--hidden'}>
          {docs.map(([title, body]) => (
            <article key={title} className="doc-row">
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
          {systemTitles.map((title) => (
            <article key={title} className="doc-row">
              <h2>{title}</h2>
              <p>
                DesignQuest makes the learner produce artifacts and observe consequences. The state
                model stores interviews, evidence, clusters, insights, ideas, prototype blocks,
                tests, findings, iterations, and scoring inputs so reviewers can trace behavior
                across the entire flow.
              </p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function FeedbackList({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <section className="feedback">
      <div className="section-head">
        {items.length ? (
          <AlertCircle size={18} className="feedback-icon feedback-icon--warn" />
        ) : (
          <CheckCircle2 size={18} className="feedback-icon feedback-icon--good" />
        )}
        <h2>{title}</h2>
      </div>
      {items.length ? (
        <div className="feedback-items">
          {items.map((item, idx) => (
            <div className="feedback-item" key={`${item}-${idx}`}>
              <AlertTriangle size={15} />
              <p>{item}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="status status--good status--full-width">{empty}</p>
      )}
    </section>
  );
}

function short(text: string) {
  return text.length > 70 ? `${text.slice(0, 70)}...` : text;
}
