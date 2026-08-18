export interface StageTheory {
  stage: 'empathize' | 'define' | 'ideate' | 'prototype' | 'test';
  stageNumber: string;
  title: string;
  summary: string;
  userGuide: {
    goal: string;
    steps: string[];
    proTips: string[];
    commonMistakes: string[];
  };
  uxTheory: {
    corePrinciples: string[];
    lawsAndHeuristics: { name: string; description: string; application: string }[];
    methodologies: string[];
  };
  uiFrontendTheory: {
    designTokens: string[];
    accessibilityRules: string[];
    componentPatterns: string[];
    antiPatterns: string[];
  };
}

export const stageTheories: Record<string, StageTheory> = {
  empathize: {
    stage: 'empathize',
    stageNumber: '01',
    title: 'Empathize & Qualitative User Research',
    summary:
      'Immerse in user context, listen actively without judgment, uncover genuine pain points, and distinguish objective evidence from unverified assumptions.',
    userGuide: {
      goal: 'Gather objective facts and behavioral observations from simulated student personas to establish a solid empirical evidence chain.',
      steps: [
        'Select each simulated persona (Maya, Jordan, Samira) from the participant switcher to understand their distinct context and constraints.',
        'Review research questions and prioritize Open Questions to prompt authentic journey narratives.',
        'Avoid leading questions and premature solution-first inquiries that bias participant answers.',
        'Observe responses and reactions, then classify each insight into a card: Fact, Interpretation, or Assumption.',
        'Click "Open transcript" at any time to audit the chronological interview transcript.',
      ],
      proTips: [
        'Green badges (Open Questions) yield the highest richness and objective behavioral signal.',
        'A high Fact-to-Assumption ratio directly boosts your Research Rigor score in the final assessment.',
      ],
      commonMistakes: [
        'Saving subjective designer opinions or hypotheses as confirmed Facts.',
        'Asking closed Yes/No questions that prevent discovering root motivations.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Say vs. Do Discrepancy: What users say often diverges from what they actually do. Observing behavioral patterns is more reliable than taking opinions at face value.',
        'Confirmation Bias Mitigation: Avoid phrasing questions to validate pre-existing product hypotheses.',
        'Extreme User Representation: Research edge cases (e.g., first-year novices, accessibility constraints, large group coordinators) to reveal universal improvements.',
      ],
      lawsAndHeuristics: [
        {
          name: 'Hawthorne Effect',
          description:
            'Individuals modify their responses and behavior when they are aware of being evaluated or interviewed.',
          application:
            'Use neutral, open questions asking about past concrete events rather than future hypothetical preferences.',
        },
        {
          name: "Jakob's Law of Internet User Experience",
          description:
            'Users spend most of their time on other apps; they expect your system to work similarly to familiar patterns.',
          application:
            'Learn how students currently search, navigate, and evaluate space availability on standard campus tools.',
        },
      ],
      methodologies: [
        'In-Depth Semi-Structured Interviewing',
        'Empathy Mapping (Says, Thinks, Does, Feels)',
        'Persona Archetype Modeling',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Semantic Color Coding: Green for Facts/Open questions, Yellow for Needs/Interpretations, Coral/Red for Assumptions/Leading questions.',
        'Typographic Contrast: Strong visual distinction between researcher prompts and verbatim participant quotations.',
      ],
      accessibilityRules: [
        'WCAG 1.3.1 Info and Relationships: Structure QA pairs using semantic HTML `<article>` and `<button aria-label="...">`.',
        'Keyboard Focus Ring: Full keyboard navigability via Tab/Enter/Space with high-contrast `:focus-visible` styling.',
      ],
      componentPatterns: [
        'Interactive Interview Card: Expandable response cards revealing reaction notes upon asking.',
        'Evidence Badge Counter: Real-time dynamic pill indicators tracking evidence volume.',
      ],
      antiPatterns: [
        'Hiding essential text behind excessively slow animations.',
        'Using color alone as the sole indicator of classification without text labels.',
      ],
    },
  },
  define: {
    stage: 'define',
    stageNumber: '02',
    title: 'Define & Problem Framing',
    summary:
      'Synthesize raw research data into thematic clusters (Affinity Clustering), distill core user insights, and formulate actionable Point of View (POV) and How Might We (HMW) statements without premature solution bias.',
    userGuide: {
      goal: 'Link empirical evidence into a crisp Point of View statement and craft open-ended How Might We questions that spark creative divergence.',
      steps: [
        'Inspect the 4 synthesis affinity clusters: Access & Availability, Noise & Fit, Finding Confidence, Navigation.',
        'Click evidence cards to assign them into corresponding thematic clusters.',
        'Click "Build insight from clusters" to synthesize clustered evidence into an actionable insight.',
        'Fill in the 3 core components of the Point of View: [User] + [Need] + [Insight].',
        'Formulate a How Might We question: "How might we [Support Need] so that [Desired Outcome]?"',
        'Check supporting evidence boxes below to establish formal Evidence Chain linkages.',
        'Review the Framing Checks box to ensure no premature solution keywords (e.g., "build an app") contaminate the problem space.',
      ],
      proTips: [
        'Standard POV Formula: "First-year students [User] need a way to judge room suitability before walking [Need] because building codes hide noise and seat availability [Insight]".',
        'An effective HMW broadens the solution landscape: "How might we help students compare study spaces quickly?" rather than "How might we build a reservation app?".',
      ],
      commonMistakes: [
        'Locking into a single implementation mechanism prematurely within the HMW statement.',
        'Framing the problem too broadly (untestable) or too narrowly (eliminates innovation).',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Problem Space vs. Solution Space: Keep the Define stage strictly inside the Problem Space. Do not jump to Solution Space yet.',
        'Root Cause Analysis: Discover underlying friction (fear of wasted walking effort) rather than surface symptoms (missing room plaque).',
        'Actionable Point of View: A precise POV naturally catalyzes dozens of distinct design directions in Ideation.',
      ],
      lawsAndHeuristics: [
        {
          name: "Miller's Law",
          description: 'The average person can hold only 7 ± 2 items in short-term working memory.',
          application:
            'Group dozens of raw interview snippets into 3-5 concise affinity clusters to reduce cognitive load.',
        },
        {
          name: "Hick's Law",
          description:
            'The time it takes to make a decision increases logarithmically with the number and complexity of choices.',
          application: 'Frame the user problem around decision velocity and rapid fit comparison.',
        },
      ],
      methodologies: [
        'Affinity Diagramming (KJ Method Clustering)',
        'Stanford d.school POV Madlib Formulation',
        'HMW (How Might We) Divergence Catalyst',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Sticky Whiteboard Aesthetic: Yellow and orange post-it containers with hard Neo-Brutalist drop shadows mimicking a physical design studio.',
        'Live Preview Banner: Real-time visual POV banner that reacts synchronously to every keystroke.',
      ],
      accessibilityRules: [
        'WCAG 3.3.2 Labels or Instructions: Provide explicit labels, field hints, and placeholder guidelines for every input.',
        'Live Region Announcements: Screen readers receive automatic updates when insights are synthesized.',
      ],
      componentPatterns: [
        'Dropzone Cluster Cards: Dashed-border receiving targets with badge counters indicating linked evidence.',
        'Real-time Framing Quality Indicator: Red/green dynamic feedback panel auditing semantic validity.',
      ],
      antiPatterns: [
        'Unstructured long forms lacking clear visual boundaries.',
        'Accepting user text input without providing an immediate formatted preview.',
      ],
    },
  },
  ideate: {
    stage: 'ideate',
    stageNumber: '03',
    title: 'Ideate & Solution Divergence',
    summary:
      'Explore wide solution possibilities through divergent thinking prompts, score candidate concepts across 3 innovation dimensions, and converge on the most promising idea for prototyping.',
    userGuide: {
      goal: 'Generate diverse concepts addressing the validated POV, score them across Desirability, Feasibility, and Viability, and select 1 winner to prototype.',
      steps: [
        'Leverage lateral thinking prompts: Reverse it, Remove a constraint, Combine two ideas, Design for an extreme user.',
        'Review seeded concepts and examine their multi-attribute scores (Desirability, Feasibility, Viability).',
        'Add custom ideas or combine two existing concepts to create hybrid solutions.',
        'Click "Select to prototype" on the idea that best resolves the evidence-backed student problem.',
        'Click "Mark stage complete" or navigate directly to the Prototype workspace.',
      ],
      proTips: [
        'Ideas linked to verified research evidence earn bonus points in your Final Learning Assessment.',
        'Breakthrough concepts frequently emerge from eliminating standard assumptions (e.g., navigating without building names).',
      ],
      commonMistakes: [
        'Committing to the very first obvious idea without exploring radical alternatives.',
        'Selecting technically complex features that do not solve the core student frustration.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Divergent vs. Convergent Thinking: First expand quantity and variety without self-censorship, then apply structured criteria to converge on the top candidate.',
        'Quantity Breeds Quality: The first ideas are usually conventional; ideas 5 through 10 often introduce genuine innovation.',
        'IDEO 3-Lens Innovation Matrix: Breakthrough solutions sit at the intersection of Desirability (User Need), Feasibility (Technical Capability), and Viability (Operational Sustainability).',
      ],
      lawsAndHeuristics: [
        {
          name: "Tesler's Law (Law of Conservation of Complexity)",
          description:
            'Every system has an inherent amount of complexity that cannot be removed, only shifted between user and system.',
          application:
            'Smart design transfers complexity away from the student (walking aimlessly) onto the software (automated availability filters).',
        },
        {
          name: 'Aesthetic-Usability Effect',
          description:
            'Users perceive visually cohesive and structured designs as inherently more usable and credible.',
          application:
            'Present candidate concepts in balanced bento cards with clear multidimensional scoring visual cues.',
        },
      ],
      methodologies: [
        'SCAMPER Lateral Ideation Framework',
        'Crazy Eights & Brainwriting',
        'Weighted Multi-Criteria Decision Matrix',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Selected State Affirmation: Selected cards feature green background, 2px border, and heavy green offset shadow (`5px 5px 0px var(--green-dark)`).',
        'Category Pill Badges: Soft purple tags highlight creative thinking prompts.',
      ],
      accessibilityRules: [
        'WCAG 4.1.2 Name, Role, Value: Selection buttons communicate explicit state (`aria-pressed` / "Selected to prototype").',
        'Sufficient Touch Target: All interactive selection buttons exceed 44x44px for reliable mobile tapping.',
      ],
      componentPatterns: [
        'Bento Idea Grid: Responsive multi-column grid automatically adapting to viewport width.',
        'Concept Combiner Dropdown: Form pairing two distinct ideas into an emergent hybrid concept.',
      ],
      antiPatterns: [
        'Losing user selection state when navigating between stages.',
        'Displaying raw numeric scores without contextual visual rating scales.',
      ],
    },
  },
  prototype: {
    stage: 'prototype',
    stageNumber: '04',
    title: 'Prototype & UI Architecture Wireframing',
    summary:
      'Translate conceptual ideas into an interactive 3-screen mobile wireframe, configure modular UI components, annotate testing assumptions, and audit architectural defects before usability testing.',
    userGuide: {
      goal: 'Construct a 3-screen wireframe (Search, Compare, Details), insert essential UI components, and document assumptions to test.',
      steps: [
        'Review the "Active concept" banner at the top to keep your selected idea in focus.',
        'Inspect the 3 mobile screen mockups: Screen 1 (Find a space), Screen 2 (Compare options), Screen 3 (Confirm fit).',
        'Add critical UI blocks using the "Add block" menu (e.g., Group-size selector, Noise indicator, Accessibility info, Campus map).',
        'Use [Up] and [Down] buttons to adjust the visual hierarchy and screen order of blocks.',
        'Enter an "Assumption to test" for each block to define what will be validated in testing.',
        'Review the "Prototype checks" feedback box: Resolve missing accessibility or capacity controls before proceeding.',
        'Examine the user journey flow in the "Prototype preview" panel at the bottom.',
      ],
      proTips: [
        'A comprehensive study-space flow must provide: Quiet filters, Live availability, Route navigation, and Accessibility/Elevator cues.',
        'Any defect left unaddressed (such as missing accessibility details) will trigger a simulated test failure in Stage 5.',
      ],
      commonMistakes: [
        'Overloading screens with decorative components unrelated to the core task.',
        'Omitting accessibility requirements, leaving mobility-constrained students stranded.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Low-Fidelity Speed over Pixel Perfection: The purpose of low-fidelity prototyping is rapid validation of information flow and hypotheses at minimum cost.',
        'Visual Hierarchy & Flow: Screen 1 guides discovery, Screen 2 facilitates comparison, and Screen 3 enables decisive confirmation with clear CTAs.',
        'Error Prevention (Nielsen Heuristic #5): Design clear availability and noise indicators so users never navigate toward unavailable rooms.',
      ],
      lawsAndHeuristics: [
        {
          name: "Fitts's Law",
          description:
            'The time to acquire a target is a function of the distance to and width of the target.',
          application:
            'Position primary navigation triggers (Start directions, Add block) in prominent, easily clickable zones.',
        },
        {
          name: 'Law of Proximity (Gestalt)',
          description:
            'Objects positioned close to each other are perceived as belonging together.',
          application:
            'Enclose component labels, type selectors, and order buttons within unified bordered container blocks.',
        },
      ],
      methodologies: [
        'Screen-by-Screen User Journey Wireframing',
        'Assumption-Driven Component Annotation',
        'Interactive Usability Defect Heuristic Checklist',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Mobile Device Frame Mockup: 26px rounded corners with 3.5px solid borders and a 9:41 5G status bar for realistic context.',
        'Component Block Affordance: Light blue background (`--accent-soft`) distinguishing modular blocks from the phone canvas.',
      ],
      accessibilityRules: [
        'WCAG 2.5.5 Target Size: Reorder (Up/Down) and Delete buttons meet touch target guidelines.',
        'Accessible Form Controls: Every component type dropdown and label input features explicit `aria-label` bindings.',
      ],
      componentPatterns: [
        'Reorderable Stacked List: Modular UI blocks with responsive order manipulation.',
        'Live Journey Preview Strip: Sequential 3-step timeline summarizing the complete end-to-end user path.',
      ],
      antiPatterns: [
        'Placing destructive delete actions directly adjacent to reorder buttons without spacing.',
        'Failing to display immediate validation feedback when empty components are added.',
      ],
    },
  },
  test: {
    stage: 'test',
    stageNumber: '05',
    title: 'Usability Testing & Iterative Optimization',
    summary:
      'Execute task-based usability simulations, analyze think-aloud utterances, log empirical findings, apply targeted iterations, and re-test to verify performance improvement.',
    userGuide: {
      goal: 'Execute a simulated usability test, diagnose friction points, classify findings, apply iterations, and prove measurable improvement in Round 2.',
      steps: [
        'Review the assigned Usability Task in the yellow briefing card.',
        'Click "Run simulated test" to launch the trial with simulated student participants.',
        'Inspect the results: Task completion status, Time taken, and Participant satisfaction score.',
        'Review the Actions Timeline and verbatim Think-aloud Quotes to pinpoint where breakdowns occurred.',
        'Classify findings using the dropdown: "Observed behavior", "Participant said", or "Researcher inference".',
        'Click "Apply iteration" to automatically resolve detected prototype defects.',
        'Click "Run simulated test" again for Round 2: Observe faster completion, higher satisfaction, and full task success!',
        'Click "Open learning report" to inspect your comprehensive Design Thinking score breakdown.',
      ],
      proTips: [
        'The Double Test Loop (Test 1 $\\rightarrow$ Detect defects $\\rightarrow$ Iterate $\\rightarrow$ Test 2) provides empirical proof of design thinking in action.',
        'Properly classifying all findings maximizes your Usability Analysis rubric score.',
      ],
      commonMistakes: [
        'Dismissing participant confusion as user error rather than a prototype defect.',
        'Testing only once without executing a verified iteration loop.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Think-Aloud Protocol: Asking participants to continuously verbalize their thoughts reveals discrepancies between their mental model and the system model.',
        "Nielsen's 5-User Rule: Testing with just 5 representative users uncovers up to 85% of core usability flaws.",
        'Iterative Refinement Cycle: No initial prototype is perfect; the true power of design thinking lies in the speed of learning from failure and refining.',
      ],
      lawsAndHeuristics: [
        {
          name: "Jakob Nielsen's 10 Usability Heuristics",
          description:
            'Gold standard usability principles including Visibility of System Status, Match Between System and Real World, and Recognition Over Recall.',
          application:
            'Map participant complaints against usability heuristics to diagnose why a step failed.',
        },
        {
          name: 'Peak-End Rule',
          description:
            'People judge an experience largely based on how they felt at its peak and at its end.',
          application:
            'Ensure the final confirmation and direction-guidance steps are frictionless and reassuring.',
        },
      ],
      methodologies: [
        'Concurrent Think-Aloud Usability Testing',
        'Task Completion & Time-on-Task Metric Logging',
        'Double-Loop Design Thinking Iteration Matrix',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Timeline Visual Nodes: Connected accent dots illustrating sequential participant interactions over time.',
        'Callout Quote Cards: Italicized quote blocks with clear borders reflecting authentic usability lab audio captures.',
      ],
      accessibilityRules: [
        'WCAG 4.1.3 Status Messages: Usability outcomes and round score updates announce dynamically without stealing focus.',
        'Color Contrast for Result Badges: Completion badges (Green) and incomplete badges (Coral) maintain contrast ratios above 4.5:1.',
      ],
      componentPatterns: [
        'Split Test Comparison Card: Side-by-side comparative summary benchmarking Round 1 against Round 2.',
        'Finding Classification Dropdown: In-place evidence tagging control for immediate qualitative coding.',
      ],
      antiPatterns: [
        'Overwriting previous test data without preserving comparative before-and-after history.',
        'Biasing test metrics by ignoring critical qualitative participant feedback.',
      ],
    },
  },
};
