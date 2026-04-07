'use client';

export type AuditSurface = 'ASAP' | 'Ops Dashboard' | 'Fleet Manager' | 'Customer Mobile' | 'Commander' | 'Greenfield';
export type AuditStatus = 'draft' | 'self-reviewed' | 'pending-review' | 'approved' | 'needs-work';
export type ChecklistStatus = 'pass' | 'fail' | 'na' | 'pending';
export type ChecklistSeverity = 'critical' | 'major' | 'minor';
export type CommentSeverity = 'blocking' | 'suggestion' | 'praise';

export interface ChecklistItem {
  id: string;
  category: string;
  rule: string;
  description: string;
  severity: ChecklistSeverity;
}

export interface ChecklistResult {
  itemId: string;
  status: ChecklistStatus;
  notes: string;
}

export interface ReviewComment {
  id: string;
  itemId: string | null;
  comment: string;
  severity: CommentSeverity;
}

export interface DesignerReview {
  reviewer: string;
  reviewedAt: Date;
  decision: 'approved' | 'needs-work';
  comments: ReviewComment[];
}

export interface PrototypeAudit {
  id: string;
  prototypeName: string;
  surface: AuditSurface;
  submitter: string;
  submittedAt: Date;
  status: AuditStatus;
  prototypeUrl: string;
  hypothesis: string;
  checklistResults: ChecklistResult[];
  designerReview?: DesignerReview;
}

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'ls-01', category: 'Layout & Spacing', rule: '8px grid consistency', description: 'All spacing uses MUI sx units (p:1=8px). No arbitrary pixel values.', severity: 'major' },
  { id: 'ls-02', category: 'Layout & Spacing', rule: 'No inline style objects', description: 'All styling uses the MUI sx prop. No style={{ }} objects on any element.', severity: 'critical' },
  { id: 'ls-03', category: 'Layout & Spacing', rule: 'No external CSS files', description: 'Zero .css or .module.css files created for this prototype.', severity: 'critical' },
  { id: 'ct-01', category: 'Colors & Tokens', rule: 'Official tokens only', description: 'All colors reference the design token system. No arbitrary hex codes.', severity: 'critical' },
  { id: 'ct-02', category: 'Colors & Tokens', rule: 'Correct surface palette', description: 'ASAP/Ops uses standard tokens. Greenfield uses Quiet Command (qc) tokens.', severity: 'critical' },
  { id: 'ct-03', category: 'Colors & Tokens', rule: 'Status chip colors', description: 'Status chips use the defined semantic color map (success=green, warning=amber, etc.).', severity: 'major' },
  { id: 'ty-01', category: 'Typography', rule: 'Correct font family', description: 'Ubuntu for standard surfaces. Sora/Figtree/Source Code Pro for Greenfield.', severity: 'critical' },
  { id: 'ty-02', category: 'Typography', rule: 'MUI typography variants', description: 'Uses MUI variants (h3, body1, caption) not arbitrary size overrides.', severity: 'major' },
  { id: 'cp-01', category: 'Components', rule: 'MUI components only', description: 'No raw HTML form elements (input, select, textarea). Use MUI equivalents.', severity: 'critical' },
  { id: 'cp-02', category: 'Components', rule: 'Icons imported individually', description: "import SearchIcon from '@mui/icons-material/Search' — no barrel imports.", severity: 'major' },
  { id: 'cp-03', category: 'Components', rule: 'No new npm packages', description: 'No packages added beyond what is in package.json.', severity: 'critical' },
  { id: 'br-01', category: 'Branding', rule: 'Airspace logo present', description: 'The /airspace-logo.svg appears in the header or nav bar.', severity: 'critical' },
  { id: 'br-02', category: 'Branding', rule: 'Correct surface shell', description: 'Prototype uses the correct shell component and theme for its surface.', severity: 'critical' },
  { id: 'br-03', category: 'Branding', rule: "'use client' directive", description: "Every page and component file begins with 'use client' as the first line.", severity: 'critical' },
  { id: 'cd-01', category: 'Content & Data', rule: 'Mock data in mockData.ts', description: 'All data lives in src/prototype/data/mockData.ts. No hardcoded data in components.', severity: 'major' },
  { id: 'cd-02', category: 'Content & Data', rule: 'Realistic content', description: 'No lorem ipsum or placeholder text. Uses real names, IDs, and scenarios.', severity: 'major' },
  { id: 'cd-03', category: 'Content & Data', rule: 'Dynamic timestamps', description: 'Timestamps computed relative to new Date(), not hardcoded strings.', severity: 'minor' },
  { id: 'ix-01', category: 'Interactivity', rule: 'Minimum 2–3 states or views', description: 'Demonstrates at least 2–3 interactive views (tabs, drill-down, wizard, etc.).', severity: 'critical' },
  { id: 'ix-02', category: 'Interactivity', rule: 'React hooks for state', description: 'All UI state managed via useState or useReducer. No class components.', severity: 'major' },
  { id: 'bld-01', category: 'Build', rule: 'Build passes', description: 'npm run build completes with zero errors.', severity: 'critical' },
  { id: 'bld-02', category: 'Build', rule: 'Type check passes', description: 'npm run typecheck completes with zero errors.', severity: 'critical' },
];

const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);

export const MOCK_AUDITS: PrototypeAudit[] = [
  {
    id: 'AUD-001',
    prototypeName: 'Driver Earnings Dashboard',
    surface: 'Commander',
    submitter: 'Marcus Chen',
    submittedAt: daysAgo(3),
    status: 'approved',
    prototypeUrl: 'http://localhost:3001',
    hypothesis: 'Drivers need visibility into weekly earnings trends to understand income stability.',
    checklistResults: CHECKLIST_ITEMS.map(item => ({
      itemId: item.id,
      status: (['ls-02', 'ct-01'].includes(item.id) ? 'fail' : 'pass') as ChecklistStatus,
      notes: item.id === 'ls-02' ? 'Inline style found on map container.' : item.id === 'ct-01' ? 'Custom amber hex used outside token system.' : '',
    })),
    designerReview: {
      reviewer: 'Sarah Rodriguez',
      reviewedAt: daysAgo(1),
      decision: 'approved',
      comments: [
        { id: 'c1', itemId: 'ls-02', comment: 'Minor inline style on map wrapper — converted to sx. Acceptable for merge.', severity: 'suggestion' },
        { id: 'c2', itemId: null, comment: 'Strong use of the mobile shell. Earnings breakdown is clear and scannable.', severity: 'praise' },
      ],
    },
  },
  {
    id: 'AUD-002',
    prototypeName: 'Order Exception Triage',
    surface: 'Ops Dashboard',
    submitter: 'James Thompson',
    submittedAt: daysAgo(1),
    status: 'pending-review',
    prototypeUrl: 'http://localhost:3002',
    hypothesis: 'Dispatchers spend too long identifying which exceptions need immediate action.',
    checklistResults: CHECKLIST_ITEMS.map(item => ({
      itemId: item.id,
      status: (
        item.id === 'ty-01' ? 'fail' :
        item.id === 'br-01' ? 'fail' :
        item.id === 'ix-01' ? 'fail' :
        item.severity === 'minor' ? 'na' : 'pass'
      ) as ChecklistStatus,
      notes: item.id === 'ty-01' ? 'Used Sora font instead of Ubuntu on Ops surface.' :
             item.id === 'br-01' ? 'Logo missing from sidebar header.' :
             item.id === 'ix-01' ? 'Only one view state implemented.' : '',
    })),
  },
  {
    id: 'AUD-003',
    prototypeName: 'Fleet Capacity Planner',
    surface: 'Fleet Manager',
    submitter: 'Priya Patel',
    submittedAt: daysAgo(5),
    status: 'needs-work',
    prototypeUrl: 'http://localhost:3003',
    hypothesis: 'Fleet operators need to predict capacity gaps 48 hours in advance.',
    checklistResults: CHECKLIST_ITEMS.map(item => ({
      itemId: item.id,
      status: (
        ['ct-01', 'ct-02', 'cp-01', 'cp-03', 'bld-01'].includes(item.id) ? 'fail' : 'pass'
      ) as ChecklistStatus,
      notes: item.id === 'ct-01' ? 'Multiple off-brand hex codes found (#FF5733, #1A1A1A).' :
             item.id === 'cp-01' ? 'Raw <select> elements used for date range picker.' :
             item.id === 'cp-03' ? 'lodash added to package.json without approval.' :
             item.id === 'bld-01' ? 'Build fails on TypeScript strict mode errors.' : '',
    })),
    designerReview: {
      reviewer: 'Sarah Rodriguez',
      reviewedAt: daysAgo(2),
      decision: 'needs-work',
      comments: [
        { id: 'c1', itemId: 'ct-01', comment: 'Color consistency is a blocker. Replace all custom hex values with the approved token set.', severity: 'blocking' },
        { id: 'c2', itemId: 'cp-03', comment: 'lodash must be removed. Native array methods are sufficient.', severity: 'blocking' },
        { id: 'c3', itemId: null, comment: 'The capacity forecast chart concept is strong — worth revisiting once blockers are resolved.', severity: 'praise' },
      ],
    },
  },
  {
    id: 'AUD-004',
    prototypeName: 'STAT Order Intake',
    surface: 'ASAP',
    submitter: 'David Okafor',
    submittedAt: daysAgo(0.3),
    status: 'self-reviewed',
    prototypeUrl: 'http://localhost:3004',
    hypothesis: 'Healthcare customers need a faster intake flow for STAT orders.',
    checklistResults: CHECKLIST_ITEMS.map(item => ({
      itemId: item.id,
      status: (item.severity === 'minor' ? 'na' : 'pass') as ChecklistStatus,
      notes: '',
    })),
  },
];
