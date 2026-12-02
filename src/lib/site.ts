/**
 * Every piece of marketing copy that appears in more than one place, plus
 * the nav and legal metadata. Kept as data (not JSX) so it stays easy to
 * translate later and so pages can re-slice the same feature list.
 */

export const site = {
  name: 'Deenomics',
  tagline: 'Deen + Economics',
  /**
   * Used for canonical URLs and the sitemap. Matches the app, whose Privacy
   * and Terms links open deenomics.com/privacy and /terms
   * (expense-tracker-app/src/constants/legal.ts).
   */
  url: 'https://deenomics.com',
  description:
    'Deenomics is the Islamic wealth and expense tracker: automatic transaction capture, Zakat and Sadaqah on autopilot, an AI coach that answers in line with your deen, and goals from Hajj to your first home.',
  email: 'support@deenomics.com',
  /**
   * Placeholders — swap for the real listings the day you publish. The
   * Android listing will be (package id from expense-tracker-app's
   * android/app/build.gradle):
   * https://play.google.com/store/apps/details?id=com.octopidigital.deenomics
   * There is no iOS app yet, so there is no App Store URL to add.
   */
  playStoreUrl: '#',
  appStoreUrl: '#',
  /** Studio credit in the footer. Set `builderUrl` to link it. */
  builder: 'Octopi Digital',
  builderUrl: 'https://octopi-digital.com',
} as const;

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: '/why', label: 'Why' },
  { href: '/benefits', label: 'Benefits' },
  { href: '/features', label: 'Features' },
  { href: '/guide', label: 'Guide' },
  { href: '/zakat', label: 'Zakat' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/support', label: 'Support' },
];

export type Feature = {
  slug: string;
  eyebrow: string;
  title: string;
  blurb: string;
  detail: string;
  points: string[];
  /** Short, concrete capabilities shown as chips on the overview card.
   * Three, kept short enough to sit on one line so every card's divider
   * lines up across a row. */
  tags: string[];
  accent: 'green' | 'gold' | 'blue' | 'lavender' | 'orange';
};

export const features: Feature[] = [
  {
    slug: 'capture',
    eyebrow: 'Zero data entry',
    title: 'Your transactions log themselves',
    blurb:
      'Deenomics reads your bank SMS and payment notifications, drafts the transaction, and waits for one tap of approval.',
    detail:
      'Every bank alert and wallet notification that lands on your phone is parsed into a draft transaction — amount, merchant, category, account. Nothing is saved until you approve it from the inbox, so your ledger stays accurate without you ever opening a spreadsheet.',
    points: [
      'Bank SMS and payment notifications read on your phone first',
      'A review inbox — nothing is recorded without your approval',
      'Manual, voice, and photo entry whenever you prefer',
      'Works offline and syncs when you reconnect',
    ],
    tags: ['Bank SMS', 'Notifications', 'Voice entry'],
    accent: 'green',
  },
  {
    slug: 'zakat',
    eyebrow: 'Fard, handled',
    title: 'Zakat and Sadaqah, calculated correctly',
    blurb:
      'A gold Nisab at today’s rate, a Hawl cycle that tracks itself, and the 2.5% worked out across every asset you own.',
    detail:
      'Deenomics watches your zakatable wealth against a gold Nisab of 85g, starts the Hawl the moment you cross it, resets it if you fall below, and tells you the exact amount due and the day it falls. Sadaqah, purification of interest received, and your payment history live in the same PIN-locked vault.',
    points: [
      'Nisab of 85g gold, at the live rate or your own',
      'Hawl cycle starts, resets, and completes automatically',
      'Cash, bank, gold, silver, investments, business stock',
      'Sadaqah log and income purification, kept private',
    ],
    tags: ['Nisab', 'Hawl cycle', 'Sadaqah log'],
    accent: 'gold',
  },
  {
    slug: 'ai-coach',
    eyebrow: 'Guidance you can ask',
    title: 'An AI coach that knows your deen',
    blurb:
      'Chat or speak. Ask why your spending drifted, what to do about a loan, or whether an earning is halal.',
    detail:
      'The coach sees your real numbers, so the answers are about your money, not generic advice. Ask it out loud on a call, type at midnight, or send a photo of a receipt. Answers come with Qur’an and Hadith citations where a ruling is involved.',
    points: [
      'Voice calls, chat, and photo questions',
      'Answers grounded in your actual income and spending',
      'Qur’an and Hadith citations on rulings',
      'Speaks English, বাংলা, العربية and اردو',
    ],
    tags: ['Voice calls', 'Chat', 'Qur\u2019an citations'],
    accent: 'lavender',
  },
  {
    slug: 'goals',
    eyebrow: 'Niyyah to numbers',
    title: 'Goals worth saving for',
    blurb:
      'Hajj, marriage, a home, your children’s education — each with a target, a date, and a monthly figure that is actually achievable.',
    detail:
      'Pick a goal type, set the amount and the deadline, and Deenomics works backwards to the monthly contribution. Progress updates as money moves, so you always know how far you have left to go.',
    points: [
      'Hajj fund, marriage, home, car, education, retirement',
      'Monthly contribution worked out from your target date',
      'Add money in a couple of taps, with a note on each contribution',
      'Separate wealth and savings goals, or your own custom one',
    ],
    tags: ['Hajj fund', 'Marriage', 'Education'],
    accent: 'green',
  },
  {
    slug: 'wealth',
    eyebrow: 'The full picture',
    title: 'Assets, liabilities, and a health score',
    blurb:
      'One number for where you stand — built from your income, your savings, your spending, and your debt.',
    detail:
      'Log property, vehicles, investments, gold, and business holdings on one side; loans, credit, and dues on the other. The financial health score rolls four pillars — income stability, savings performance, spending discipline, and debt management — into a single reading, from Risk Zone through to Growing, and shows what moved each one.',
    points: [
      'Assets and liabilities in one net-worth view',
      'Financial health score across four pillars',
      'Want vs need tagging on every expense',
      'Export your data as JSON or PDF (Premium)',
    ],
    tags: ['Net worth', 'Health score', 'Want vs need'],
    accent: 'blue',
  },
  {
    slug: 'guide',
    eyebrow: 'Knowledge, in context',
    title: 'The Islamic finance guide, built in',
    blurb:
      'Halal earnings, riba, Zakat and Sadaqah, financial planning and Islamic ethics — plus a daily verse and hadith wisdom.',
    detail:
      'A reference library written for people managing real money: what makes an earning halal, how riba shows up in ordinary products, the rules that govern wealth in Islam, and how to plan without falling into them. A daily verse and hadith sit on your home screen.',
    points: [
      'Halal earnings, riba, and the financial rules of Islam',
      'Zakat and Sadaqah explained end to end',
      'Islamic ethics and financial planning',
      'Daily verse and hadith wisdom',
    ],
    tags: ['Riba', 'Halal earnings', 'Daily verse'],
    accent: 'orange',
  },
];

export type AppCapability = {
  /** Which part of the app it belongs to, shown as the card's kicker. */
  area: string;
  title: string;
  body: string;
  /** Short facts shown as chips under the body. */
  chips: string[];
};

/**
 * The capabilities behind the six pillars that the deep dives above do not
 * cover, each checked against the app (expense-tracker-app) and its server.
 * Shown on /features under "More in the app".
 */
export const appCapabilities: AppCapability[] = [
  {
    area: 'Home',
    title: 'Your money at a glance',
    body: 'The home screen opens on your net worth and how it moved against last month, its trend over time, and your financial health score. The Financial Zone shows income, expense, savings, assets and liabilities for today, this week or this month. Quick actions add income, an expense or Sadaqah, or open the Zakat calculator, in one tap.',
    chips: ['Net worth vs last month', 'Financial Zone', 'Quick actions'],
  },
  {
    area: 'Capture',
    title: 'Interest flagged, and purified',
    body: 'When a bank SMS shows interest (riba), the app flags it and asks you to confirm if it is unsure — Islamic banks call their halal returns “profit” too. Interest you received is set aside for purification and tracked on its own: it is not counted as Sadaqah or towards your Zakat.',
    chips: ['Riba detection', 'Purification', 'You confirm'],
  },
  {
    area: 'Capture',
    title: 'Bank accounts found for you',
    body: 'Balances in your bank messages reveal the accounts behind them. The app suggests each one with its latest balance, and you accept, edit, or dismiss it before it joins your Assets.',
    chips: ['From SMS', 'Latest balance', 'Review first'],
  },
  {
    area: 'Capture',
    title: 'You choose who gets read',
    body: 'Every SMS sender has its own switch. Banks and wallets are turned on automatically; shops, telecoms and personal numbers stay off unless you turn them on. Turned one on? Rescan your inbox for the last 30, 60 or 90 days.',
    chips: ['Per-sender control', 'Inbox rescan'],
  },
  {
    area: 'Capture',
    title: 'Tap payments, captured',
    body: 'Paying by tap often sends no SMS. With notification access on, the app reads alerts from a short list of wallet and banking apps, like Google Pay, so those payments are recorded too. Every other app is ignored.',
    chips: ['Google Pay', 'Android only'],
  },
  {
    area: 'Transactions',
    title: 'Every transaction, sorted',
    body: 'Expenses fall into twelve categories — food, housing, transport, utilities, healthcare, education, entertainment, shopping, charity, savings, debt payment and other — and income into six sources: salary, business, freelance, rental, investment and other. Each records how you paid: cash, card, bank, mobile or other. View any week, month, year or custom range, see spending as a chart, get an alert for your top category, and swipe a row to edit or delete it.',
    chips: ['12 categories', '6 income sources', 'Swipe to edit'],
  },
  {
    area: 'AI coach',
    title: 'Call your coach',
    body: 'Start a live voice call and talk your finances through, with mute and speaker controls. Every call and every chat is kept in its own history so you can pick up where you left off.',
    chips: ['Live voice calls', 'Call history', 'Chat history'],
  },
  {
    area: 'AI coach',
    title: 'Speak to fill the form',
    body: 'Adding a transaction, a goal, an asset or a Zakat payment? Say the details out loud and the form fills itself in — then you check it before saving.',
    chips: ['Transactions', 'Goals', 'Assets', 'Zakat'],
  },
  {
    area: 'AI coach',
    title: 'Answers that take you there',
    body: 'Send a photo, such as a receipt, and ask about it. When an answer points to part of the app — your goals, your vault, a setting — it comes with a card that opens that screen in one tap.',
    chips: ['Photos', 'Jump-to-screen cards'],
  },
  {
    area: 'Goals',
    title: 'Thirteen kinds of goal',
    body: 'Wealth goals for the long term — become a millionaire or a billionaire, buy a house, a retirement fund, an education fund, a Hajj fund. Savings goals for nearer needs — emergency savings, Hajj, marriage, a car, children’s education. Or name your own. Each gets a suggested monthly target.',
    chips: ['7 wealth goals', '6 savings goals', 'Monthly target'],
  },
  {
    area: 'Wealth',
    title: 'Assets and liabilities, in detail',
    body: 'Eight kinds of asset — cash, bank accounts, gold and silver, investments, real estate, vehicles, businesses and other — and five kinds of liability: loans, mortgages, credit cards, personal debts and other. Liabilities keep their interest rate, monthly payment and due date, and every payment you make is tracked.',
    chips: ['8 asset types', '5 liability types', 'Payment tracking'],
  },
  {
    area: 'Zakat',
    title: 'A Zakat dashboard behind your PIN',
    body: 'See this year’s obligation with what you have paid and what remains, broken down by asset. The Nisab & Hawl panel shows your threshold, what you hold, the date you began accruing, days held and days left to the Hawl. Last year’s giving sits beside an estimate for this year, and you can change the gold weight and karat used for your Nisab.',
    chips: ['Paid vs remaining', 'Days to Hawl', 'Last year & estimate'],
  },
  {
    area: 'Zakat',
    title: 'A gold rate tool built for Bangladesh',
    body: 'Set your rate per gram or per vori (1 vori = 11.664g) for 22K or 24K gold — the two update each other. A live reference price and today’s USD and GBP to BDT rates sit alongside, and any gold you hold is valued for you.',
    chips: ['Gram or vori', '22K / 24K', 'Live reference'],
  },
  {
    area: 'Insight',
    title: 'Reports on your terms',
    body: 'Analysis and reports by week, month or year, or any custom range — income against expense, where your spending went, your goals, net worth and Zakat position — with AI-written insights on what changed.',
    chips: ['Weekly to yearly', 'Custom range', 'AI insights'],
  },
  {
    area: 'Security',
    title: 'Locked down',
    body: 'A 4-digit app PIN with fingerprint or face unlock. The Secret Vault and the Zakat Vault each ask for your PIN again. Change your password, sign in with Google, or log out of every device at once.',
    chips: ['App PIN', 'Biometrics', 'PIN-locked vaults'],
  },
  {
    area: 'Everyday',
    title: 'Reminders you set',
    body: 'Daily reminders at the times you pick, so logging never slips. Notifications come in five kinds — spending alerts, daily insights, goal milestones, Zakat reminders and support replies — and each has its own switch.',
    chips: ['Daily reminders', '5 notification types'],
  },
  {
    area: 'Support',
    title: 'Help, inside the app',
    body: 'Live chat with the team, tickets with up to three attachments that you can track to a reply, a phone line open 10AM–10PM every day, and email answered within 24 hours. Plus a help centre, FAQs and user guides.',
    chips: ['Live chat', 'Tickets', 'Call line'],
  },
  {
    area: 'Your data',
    title: 'Yours to take, or to erase',
    body: 'Download everything as JSON or PDF. Reset all your financial data and keep the account, or delete the account entirely — both confirmed with your password, and both permanent.',
    chips: ['Export', 'Reset', 'Delete'],
  },
];

export type BillingCycle = 'monthly' | 'yearly';

export type PlanId = 'free' | 'premium';

/**
 * The plan catalogue — mirrors the backend exactly
 * (expense-tracker-server/src/config/plans.ts, also served publicly at
 * GET /plans). That file is the source of truth and enforces every limit in
 * code, so change a price or limit there first, then here.
 */
export const billing = {
  currency: 'BDT',
  cycles: {
    monthly: { label: 'Monthly' },
    yearly: { label: 'Yearly' },
  },
} as const;

/** ৳ with thousands separators. */
export function taka(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}

/**
 * What a yearly plan saves against twelve monthly payments, as a rounded
 * percent — the same calculation the backend's `yearlySavingsPct()` does.
 * Returns null for free plans, where the idea does not apply.
 */
export function yearlySavingsPct(amounts: Record<BillingCycle, number>): number | null {
  const twelveMonths = amounts.monthly * 12;
  if (twelveMonths <= 0) return null;
  const pct = Math.round((1 - amounts.yearly / twelveMonths) * 100);
  return pct > 0 ? pct : null;
}

export type SubscriptionPlan = {
  id: PlanId;
  name: string;
  /** Amount charged per billing cycle, in BDT. 0 = free. */
  amounts: Record<BillingCycle, number>;
  summary: string;
  features: string[];
  cta: string;
  /** The one card given the dark, gold-ringed treatment. */
  featured: boolean;
  badge?: string;
};

/**
 * The numbers every price and limit on the site is built from — the same
 * fields the backend's public `GET /plans` returns. `getPlanFacts()` in
 * `lib/plans.ts` reads them live from the server when DEENOMICS_API_URL is
 * set, and falls back to these values (verified against
 * expense-tracker-server/src/config/plans.ts) when it is not or the server
 * cannot be reached.
 */
export type PlanFacts = {
  /** Premium price per billing cycle, in BDT. */
  premium: Record<BillingCycle, number>;
  /** Limits per plan; `null` means unlimited. */
  limits: Record<PlanId, { aiMessagesPerMonth: number | null; maxGoals: number | null }>;
  /** Plan-gated features, as the backend declares them. */
  gates: Record<PlanId, { export: boolean; advancedAnalytics: boolean }>;
  /** Where the numbers came from — useful when checking a deploy. */
  source: 'live' | 'fallback';
};

export const fallbackPlanFacts: PlanFacts = {
  premium: { monthly: 299, yearly: 2999 },
  limits: {
    free: { aiMessagesPerMonth: 5, maxGoals: 3 },
    premium: { aiMessagesPerMonth: null, maxGoals: null },
  },
  gates: {
    free: { export: false, advancedAnalytics: false },
    premium: { export: true, advancedAnalytics: true },
  },
  source: 'fallback',
};

const aiLimit = (n: number | null) => (n === null ? 'Unlimited AI messages' : `${n} AI messages a month`);
const goalLimit = (n: number | null) => (n === null ? 'Unlimited financial goals' : `Up to ${n} financial goals`);

/** The two plan cards. Feature lists follow the app's Subscription screen. */
export function buildPlans(f: PlanFacts): SubscriptionPlan[] {
  const premiumGates = f.gates.premium;
  return [
    {
      id: 'free',
      name: 'Free',
      amounts: { monthly: 0, yearly: 0 },
      summary: 'See where your money actually goes.',
      features: [
        'Income and expense tracking',
        'Automatic SMS and notification capture',
        'Zakat calculator and Sadaqah log',
        goalLimit(f.limits.free.maxGoals),
        aiLimit(f.limits.free.aiMessagesPerMonth),
        'Basic reports and standard support',
      ],
      cta: 'Download free',
      featured: false,
    },
    {
      id: 'premium',
      name: 'Premium',
      amounts: { ...f.premium },
      summary: 'Unlimited AI and everything unlocked.',
      features: [
        'Everything in Free',
        aiLimit(f.limits.premium.aiMessagesPerMonth),
        goalLimit(f.limits.premium.maxGoals),
        ...(premiumGates.advancedAnalytics ? ['Advanced analytics and reports'] : []),
        'Enhanced financial insights',
        ...(premiumGates.export ? ['Export your data'] : []),
        'Priority support',
      ],
      cta: 'Go Premium',
      featured: true,
    },
  ];
}

export type ComparisonRow = {
  label: string;
  free: string;
  premium: string;
};

const INCLUDED = 'Included';
const NOT_INCLUDED = '—';
const gate = (on: boolean) => (on ? INCLUDED : NOT_INCLUDED);
const aiCell = (n: number | null) => (n === null ? 'Unlimited' : `${n} a month`);
const goalCell = (n: number | null) => (n === null ? 'Unlimited' : `Up to ${n}`);

/** Side-by-side feature matrix — the same rows as the app's Compare Plans screen. */
export function buildPlanComparison(f: PlanFacts): ComparisonRow[] {
  const { free, premium } = f.limits;
  return [
    { label: 'Expense & income tracking', free: INCLUDED, premium: INCLUDED },
    { label: 'Automatic transaction capture', free: INCLUDED, premium: INCLUDED },
    { label: 'Zakat & Sadaqah', free: INCLUDED, premium: INCLUDED },
    { label: 'AI messages', free: aiCell(free.aiMessagesPerMonth), premium: aiCell(premium.aiMessagesPerMonth) },
    { label: 'Financial goals', free: goalCell(free.maxGoals), premium: goalCell(premium.maxGoals) },
    { label: 'Advanced analytics', free: gate(f.gates.free.advancedAnalytics), premium: gate(f.gates.premium.advancedAnalytics) },
    { label: 'Enhanced insights', free: NOT_INCLUDED, premium: INCLUDED },
    { label: 'Custom reports', free: NOT_INCLUDED, premium: INCLUDED },
    { label: 'Export data', free: gate(f.gates.free.export), premium: gate(f.gates.premium.export) },
    { label: 'Multi-currency support', free: INCLUDED, premium: INCLUDED },
    { label: 'Ad-free experience', free: NOT_INCLUDED, premium: INCLUDED },
    { label: 'Priority support', free: NOT_INCLUDED, premium: INCLUDED },
    { label: 'Early access to new features', free: NOT_INCLUDED, premium: INCLUDED },
  ];
}

/** Built from the fallback numbers, for anything that cannot await the live ones. */
export const plans = buildPlans(fallbackPlanFacts);
export const planComparison = buildPlanComparison(fallbackPlanFacts);

/** `topic` is the small label shown above the question. */
export type Faq = { q: string; a: string; topic?: string };

/** The price question's answer is generated from the plan numbers — see `buildFaqs`. */
export const PRICE_FAQ_Q = 'Should I pay monthly or yearly?';

const baseFaqs: Faq[] = [
  {
    topic: 'Privacy & SMS',
    q: 'Does Deenomics connect to my bank account?',
    a: 'No. Deenomics never asks for your banking credentials and never links to your account. It reads the SMS and push notifications your bank already sends to your phone, turns them into draft transactions, and waits for you to approve each one.',
  },
  {
    topic: 'Zakat & Shariah',
    q: 'How is the Zakat calculated?',
    a: 'Your zakatable wealth — cash, bank balances, gold and silver, business stock, and investments, less your debts — is measured against a Nisab of 85g of gold at your gold rate. Once you cross it, the Hawl (lunar year) begins. When it completes, Deenomics shows 2.5% of the qualifying wealth as the amount due, with the working shown line by line.',
  },
  {
    topic: 'Privacy & security',
    q: 'Is my financial data private?',
    a: 'Your data is encrypted in transit and at rest, and the Zakat Vault and Secret Vault sit behind a PIN separate from your device unlock. We do not sell data and we do not share it with advertisers.',
  },
  {
    topic: 'Using the app',
    q: 'Which languages does the app support?',
    a: 'English, বাংলা, العربية and اردو, with right-to-left layout for Arabic and Urdu. The AI coach replies in the language you have chosen in the app.',
  },
  {
    topic: 'Using the app',
    q: 'Does it work offline?',
    a: 'Yes. Transactions, goals, and vault entries are stored on your device and sync the next time you are online. The AI coach is the one feature that needs a connection.',
  },
  {
    topic: "Who it's for",
    q: 'Can I use it if I am not Muslim?',
    a: 'Absolutely. The tracking, goals, analytics, and AI coaching work for anyone. The Zakat and Islamic guidance features are simply there when you want them.',
  },
  {
    topic: 'Billing & BDT plans',
    q: PRICE_FAQ_Q,
    a: '', // filled in by buildFaqs()
  },
  {
    topic: 'Billing & BDT plans',
    q: 'How do I cancel Premium?',
    a: 'From Profile → Subscription, at any time. Your Premium features stay active until the end of the period you have already paid for, and nothing is deleted when it ends.',
  },
];

function priceAnswer(f: PlanFacts): string {
  const { monthly, yearly } = f.premium;
  const saving = yearlySavingsPct(f.premium);
  const perMonth = taka(Math.round(yearly / 12));
  const savingText = saving ? ` — a saving of ${saving}% over paying monthly` : '';
  return `Monthly is ${taka(monthly)} and yearly is ${taka(yearly)}, which works out at about ${perMonth} a month${savingText}. Both unlock exactly the same features, and you can switch between them whenever you like.`;
}

/** The FAQ list, with the price answer worked out from the plan numbers. */
export function buildFaqs(f: PlanFacts): Faq[] {
  return baseFaqs.map((item) => (item.q === PRICE_FAQ_Q ? { ...item, a: priceAnswer(f) } : item));
}

export const faqs = buildFaqs(fallbackPlanFacts);

export const stats: { value: string; label: string }[] = [
  { value: '4', label: 'Languages, with full RTL' },
  { value: '2.5%', label: 'Zakat, worked out for you' },
  { value: '0', label: 'Bank credentials ever asked for' },
  { value: '24/7', label: 'AI coach, voice or chat' },
];
