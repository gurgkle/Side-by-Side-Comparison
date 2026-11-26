export type VersionId = 'original' | 'v1' | 'v2';

export interface UxVersion {
  id: VersionId;
  index: string;
  name: string;
  shortName: string;
  focusLabel: string;
  url: string;
  domainHost: string;
  summary: string;
  keyChanges: string[];
  targetTask: string;
}

export const UX_VERSIONS: UxVersion[] = [
  {
    id: 'original',
    index: '01',
    name: 'Original Replica',
    shortName: 'Original',
    focusLabel: 'Baseline Control',
    url: 'https://shopeeoriginal-six.vercel.app/',
    domainHost: 'shopeeoriginal-six.vercel.app',
    summary:
      'Baseline faithful recreation of the standard Shopee marketplace interface, preserving dense promotional banners, nested utility menus, and multi-layered navigation.',
    keyChanges: [
      'Dense promotional banners competing with primary search and navigation',
      'Fragmented account and order settings scattered across secondary menus',
      'Minimal inline feedback during account actions and form states',
    ],
    targetTask: 'Baseline navigation, product discovery, and account lookup',
  },
  {
    id: 'v1',
    index: '02',
    name: 'Version 1 — Intuitive Accounts',
    shortName: 'Version 1',
    focusLabel: 'Intuitive Accounts',
    url: 'https://shopeenew-seven.vercel.app/',
    domainHost: 'shopeenew-seven.vercel.app',
    summary:
      'First iteration focused on restructuring account workflows, unifying profile controls, surfacing order status, and reducing friction in authentication and user preferences.',
    keyChanges: [
      'Consolidated account hub grouping profile, wallet, addresses, and orders',
      'Clearer entry points for sign-in, security preferences, and saved items',
      'Reduced cognitive load inside account management and order tracking views',
    ],
    targetTask: 'Account onboarding, profile management, and order tracking clarity',
  },
  {
    id: 'v2',
    index: '03',
    name: 'Version 2 — Nielsen Heuristics',
    shortName: 'Version 2',
    focusLabel: "Nielsen's 10 Heuristics",
    url: 'https://shopeev2.vercel.app/',
    domainHost: 'shopeev2.vercel.app',
    summary:
      'Comprehensive usability refinement audited against Jakob Nielsen’s 10 Usability Heuristics, pairing clear system feedback and error prevention with minimalist visual hierarchy.',
    keyChanges: [
      'Explicit system status indicators across cart, filters, and checkout steps',
      'Consistent controls, clear undo/back paths, and preventive form validation',
      'De-cluttered visual hierarchy prioritizing primary shopping and account tasks',
    ],
    targetTask: 'End-to-end heuristic compliance, error prevention, and visual restraint',
  },
];

export type CriterionCategory = 'accounts' | 'nielsen';

export interface ComparisonCriterion {
  code: string;
  category: CriterionCategory;
  categoryLabel: string;
  principle: string;
  original: string;
  v1: string;
  v2: string;
}

export const COMPARISON_CRITERIA: ComparisonCriterion[] = [
  {
    code: 'A1',
    category: 'accounts',
    categoryLabel: 'Intuitive Accounts',
    principle: 'Account Entry & Identity Visibility',
    original: 'Small header links separated across top utility bar; easy to overlook.',
    v1: 'Unified account trigger with clear identity state and direct profile summary.',
    v2: 'Consistent top-right account anchor with predictable state feedback.',
  },
  {
    code: 'A2',
    category: 'accounts',
    categoryLabel: 'Intuitive Accounts',
    principle: 'Profile, Wallet & Order Grouping',
    original: 'Orders, vouchers, and personal info dispersed across multiple tabs.',
    v1: 'Task-grouped account workspace connecting orders, saved items, and details.',
    v2: 'Streamlined account hierarchy adhering to recognition over recall.',
  },
  {
    code: 'A3',
    category: 'accounts',
    categoryLabel: 'Intuitive Accounts',
    principle: 'Credential & Preference Flows',
    original: 'Dense forms with minimal inline guidance during updates.',
    v1: 'Step-by-step account controls with plain-language labels and clear actions.',
    v2: 'Preventive validation, clear recovery hints, and explicit confirmation states.',
  },
  {
    code: 'H01',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '01. Visibility of System Status',
    original: 'Limited feedback on filter changes, cart additions, and page state.',
    v1: 'Improved status feedback inside account and order tracking views.',
    v2: 'Immediate visual feedback across cart counts, active filters, and transitions.',
  },
  {
    code: 'H02',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '02. Match Between System & Real World',
    original: 'Marketplace jargon and platform-specific labels mixed into primary nav.',
    v1: 'Human-readable account terminology ("My Orders", "Saved Addresses").',
    v2: 'Plain, familiar shopping and account vocabulary aligned to user mental models.',
  },
  {
    code: 'H03',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '03. User Control & Freedom',
    original: 'Deep modal stacks and nested views make backing out disorienting.',
    v1: 'Predictable back navigation inside account sub-sections.',
    v2: 'Clear cancel, remove, undo, and breadcrumb exits across key workflows.',
  },
  {
    code: 'H04',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '04. Consistency & Standards',
    original: 'Mixed button styles, competing badge treatments, and varied card grids.',
    v1: 'Standardized account form patterns and list row layouts.',
    v2: 'Unified design tokens, button hierarchy, and predictable interaction rules.',
  },
  {
    code: 'H05',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '05. Error Prevention',
    original: 'Errors primarily surface after form submission or checkout step.',
    v1: 'Clearer field labels and safer destructive action placement in accounts.',
    v2: 'Proactive input constraints, disabled invalid states, and confirmation prompts.',
  },
  {
    code: 'H06',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '06. Recognition Rather Than Recall',
    original: 'Users must remember which sub-menu houses vouchers or settings.',
    v1: 'Contextual account quick-links surface recent orders and key settings upfront.',
    v2: 'Persistent search context, visible active filters, and scannable categories.',
  },
  {
    code: 'H07',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '07. Flexibility & Efficiency of Use',
    original: 'Promotional clutter slows down repeat buyers seeking fast checkout.',
    v1: 'Direct shortcuts to recent orders, re-ordering, and saved account details.',
    v2: 'Rapid filter toggles, keyboard-friendly navigation, and low-friction cart flow.',
  },
  {
    code: 'H08',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '08. Aesthetic & Minimalist Design',
    original: 'High-saturation banners, overlapping badges, and tight visual crowding.',
    v1: 'Calmer account panels with improved spacing and clearer typography.',
    v2: 'Disciplined whitespace, restrained accent usage, and high signal-to-noise ratio.',
  },
  {
    code: 'H09',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '09. Help Users Recognize, Diagnose & Recover from Errors',
    original: 'Generic or terse alerts without clear next-step instructions.',
    v1: 'Readable account feedback explaining what failed and how to retry.',
    v2: 'Actionable inline error messaging paired with clear recovery controls.',
  },
  {
    code: 'H10',
    category: 'nielsen',
    categoryLabel: "Nielsen's 10 Heuristics",
    principle: '10. Help & Documentation',
    original: 'Help center buried in footer links away from point of need.',
    v1: 'Contextual support entry points surfaced alongside order and account actions.',
    v2: 'Inline helper hints, shipping/return clarity, and accessible support paths.',
  },
];
