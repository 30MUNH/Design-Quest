import { Participant, Question, PrototypeScreen } from './types';

export const stages = ['empathize', 'define', 'ideate', 'prototype', 'test'] as const;

export const participants: Participant[] = [
  {
    id: 'maya',
    name: 'Maya Tran',
    role: 'First-year student',
    context: 'New to campus and still learning which buildings are open after class.',
    constraint: 'She loses confidence when room names assume prior campus knowledge.',
  },
  {
    id: 'jordan',
    name: 'Jordan Ellis',
    role: 'Group-study organizer',
    context: 'Coordinates study sessions for four to six classmates between labs.',
    constraint: 'Needs group-size, noise, outlets, and booking confidence before moving.',
  },
  {
    id: 'samira',
    name: 'Samira Okafor',
    role: 'Commuter student',
    context: 'Has limited time on campus and avoids unnecessary walking between floors.',
    constraint: 'Needs accessibility, distance, elevator, and real-time availability signals.',
  },
];

export const questions: Question[] = [
  {
    id: 'q-open-journey',
    text: 'Tell me about the last time you tried to find a place to study on campus.',
    kind: 'open',
    response:
      'I checked two buildings before finding a room. The stressful part was not knowing if I should keep walking or settle.',
    reaction: 'Relaxed. Adds concrete sequence and feelings.',
    observation: 'Students compare effort against confidence while searching for study space.',
  },
  {
    id: 'q-closed-time',
    text: 'Do you usually spend more than ten minutes looking?',
    kind: 'closed',
    response: 'Sometimes, but it depends on time of day and whether I am alone.',
    reaction: 'Answers briefly, with limited detail.',
    observation: 'Search time varies by context, making a single average less useful.',
  },
  {
    id: 'q-leading-map',
    text: 'Would a live map fix the problem for you?',
    kind: 'leading',
    response:
      'Maybe. A map sounds nice, but I also need to know whether the space actually fits what I am doing.',
    reaction: 'Hesitates; the proposed answer narrows the conversation.',
    observation: 'A live map alone may not address fit, availability, or confidence.',
  },
  {
    id: 'q-solution-first',
    text: 'Would you book rooms through an app if we built one?',
    kind: 'solution',
    response:
      'I might, but only if it is accurate. I have used reservation tools that looked official and were still wrong.',
    reaction: 'Skeptical because the solution arrived before the need was explored.',
    observation: 'Accuracy and trust matter more than adding booking by default.',
  },
  {
    id: 'q-follow-up',
    text: 'What made you decide to stop searching and choose that space?',
    kind: 'follow-up',
    response:
      'I could see open seats, noise level, and whether I could stay for a while. Those clues mattered more than the room name.',
    reaction: 'Engaged; builds from the participant story.',
    observation: 'Visible fit signals drive study-space choice more than building names.',
  },
];

export const seededIdeas = [
  {
    title: 'Fit-first study finder',
    description:
      'Search by quiet, group size, distance, accessibility, outlets, and current availability.',
    prompt: 'combine two ideas',
  },
  {
    title: 'Confidence trail',
    description:
      'Shows why a space is recommended with evidence labels and recent student updates.',
    prompt: 'remove a constraint',
  },
  {
    title: 'No-building-name mode',
    description: 'Guides students using landmarks, travel time, entrances, and floor cues.',
    prompt: 'design for an extreme user',
  },
  {
    title: 'Group launchpad',
    description: 'Creates a shared shortlist and confirms room fit before a group starts walking.',
    prompt: 'reverse it',
  },
  {
    title: 'Fallback finder',
    description: 'Plans backup options when a room becomes unavailable or too noisy.',
    prompt: 'remove a constraint',
  },
];

export const defaultScreens: PrototypeScreen[] = [
  {
    id: 'screen-search',
    title: 'Find a space',
    components: [
      {
        id: 'cmp-search',
        type: 'Search',
        label: 'Search by need, not building',
        linkedEvidenceIds: [],
      },
      { id: 'cmp-filter', type: 'Filter', label: 'Quiet now', linkedEvidenceIds: [] },
    ],
  },
  {
    id: 'screen-results',
    title: 'Compare options',
    components: [
      {
        id: 'cmp-list',
        type: 'Space availability list',
        label: 'Available now',
        linkedEvidenceIds: [],
      },
      {
        id: 'cmp-noise',
        type: 'Noise-level indicator',
        label: 'Noise: low',
        linkedEvidenceIds: [],
      },
    ],
  },
  {
    id: 'screen-details',
    title: 'Confirm fit',
    components: [
      {
        id: 'cmp-details',
        type: 'Room details',
        label: 'Seats, outlets, hours',
        linkedEvidenceIds: [],
      },
      {
        id: 'cmp-directions',
        type: 'Directions',
        label: 'Start directions',
        linkedEvidenceIds: [],
      },
    ],
  },
];
