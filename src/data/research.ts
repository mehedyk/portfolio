/**
 * Research shown in the Research section, the chatbot fallback and the crawler-visible
 * summary in index.html. Every number below comes from the LiteForensicNet site / thesis.
 */
const BASE = 'https://liteforensicnetbymehedyk.vercel.app';

export interface ResearchDoc { label: string; note: string; href: string }
export interface ResearchMetric { value: string; label: string; hint?: string }

export const THESIS = {
  name: 'LiteForensicNet',
  title: 'A Lightweight CNN with Forensic Cue Features for Deepfake Detection',
  kind: 'Undergraduate thesis · Daffodil International University · 2026',
  supervisor: 'Supervised by Afsana Begum, Assistant Professor, Dept. of Software Engineering',
  site: BASE,
  summary:
    'It started as a search for a small deepfake detector and turned into an audit. Before training anything, I looked for every way the fake and real videos could be told apart without looking at a face, closed those routes, and only then asked what a 50.7K-parameter network can still do.',
  findings: [
    {
      title: 'The data lied first',
      body: 'Fake clips carried twice the bitrate of real ones. A classifier reading one number per video reached 0.97 AUC. After re-encoding both classes to one target, that shortcut fell to 0.512.',
    },
    {
      title: 'RGB memorised rooms',
      body: 'With only four fake scenes, a network that sees colour learns the rooms. Adding RGB dropped the same network to 0.570 AUC on unseen scenes.',
    },
    {
      title: 'Four cues held',
      body: 'Error level analysis, an SRM noise residual, a blending boundary and block-DCT energy, with no RGB at all, reached 0.997 mean AUC and 0.988 on the hardest unseen scene.',
    },
  ],
  metrics: [
    { value: '0.997', label: 'Mean video AUC', hint: 'four unseen fake scenes' },
    { value: '50.7K', label: 'Parameters', hint: '0.017% of the 303M GenD detector' },
    { value: '522', label: 'Videos after the audit', hint: '423 fake · 99 real' },
    { value: '10', label: 'Claims tested by code', hint: '8 passed · 2 failed, both kept in' },
  ] satisfies ResearchMetric[],
  cues: ['Error level analysis', 'SRM noise residual', 'Blending boundary', 'Block-DCT energy'],
  pipeline: ['Generate', 'Audit', 'Train', 'Compare', 'Draw', 'Verify'],
  docs: [
    { label: 'Thesis', note: 'Five chapters + appendices', href: `${BASE}/docs/thesis.pdf` },
    { label: 'Defense slides', note: 'The 12-minute talk', href: `${BASE}/docs/slides.pdf` },
    { label: 'Paper draft', note: 'Manuscript in preparation', href: `${BASE}/docs/paper.pdf` },
  ] satisfies ResearchDoc[],
} as const;

export interface ResearchItem { title: string; status: string; body: string; tags: string[] }

/** Other work in progress — kept short on purpose until there is something public to link. */
export const OTHER_RESEARCH: ResearchItem[] = [
  {
    title: 'AI-generated vs human-written Bangla text',
    status: 'Manuscript in preparation · team project',
    body: 'Telling machine-written Bangla apart from human writing, on a merged and de-duplicated corpus built from two public Mendeley datasets. I own the methodology chapter.',
    tags: ['NLP', 'Bangla', 'Text classification'],
  },
  {
    title: 'Explainable coronary stenosis detection',
    status: 'In progress',
    body: 'Finding narrowed arteries in X-ray angiography on the ARCADE dataset, comparing segmentation models and checking where they look with Grad-CAM, with a cross-dataset test planned.',
    tags: ['Medical imaging', 'Segmentation', 'Explainability'],
  },
];
