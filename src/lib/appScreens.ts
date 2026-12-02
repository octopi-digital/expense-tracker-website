/**
 * Real screens of the Deenomics app (screenshots from a demo account, in
 * public/app/) and where they can be tapped.
 *
 * All coordinates are in "screenshot units": the screen is 460 wide and a
 * single screen is 1027 high; stitched, scrolling screens are taller. A tap
 * target is [x, y, width, height].
 *
 * Only screens that were actually captured appear here. Nothing is redrawn,
 * so every figure on screen is exactly what the app showed.
 */

export type ScreenId =
  | 'home'
  | 'transactions'
  | 'add-income'
  | 'add-expense'
  | 'coach'
  | 'call'
  | 'zakat'
  | 'sadaqah'
  | 'vault-pin'
  | 'vault'
  | 'goals-wealth'
  | 'goals-savings'
  | 'goal-create'
  | 'guide'
  | 'riba'
  | 'hadith'
  | 'verse'
  | 'privacy'
  | 'analysis';

export type Rect = [number, number, number, number];

export type Spot = {
  rect: Rect;
  label: string;
  /** Screen to open; 'back' returns to the previous one. */
  to?: ScreenId | 'back';
  /** An in-screen reaction instead of (or as well as) navigating. */
  act?: 'call' | 'want' | 'need' | 'export' | 'saved' | 'goal';
  /** No pulsing dot (back arrows, tab bar). */
  quiet?: boolean;
};

export type AppScreen = {
  title: string;
  /** Height in screenshot units (1027 = one screen). */
  height: number;
  /** Colour of the status bar text. */
  status: 'light' | 'dark';
  /** Shows the app's tab bar along the bottom. */
  tabs?: 'home' | 'inline';
  spots: Spot[];
};

export const SCREEN_W = 460;
export const SCREEN_H = 1027;
/** Height of the separately held Home tab bar. */
export const TABBAR_H = 88;

export const tabSpots: Spot[] = [
  { rect: [4, 950, 84, 76], label: 'Home tab', to: 'home', quiet: true },
  { rect: [96, 950, 84, 76], label: 'Transaction tab', to: 'transactions', quiet: true },
  { rect: [188, 945, 84, 80], label: 'AI coach', to: 'coach', quiet: true },
  { rect: [280, 950, 84, 76], label: 'Goals tab', to: 'goals-savings', quiet: true },
];

const back = (x: number, y: number): Spot => ({ rect: [x, y, 48, 48], label: 'Back', to: 'back', quiet: true });

export const screens: Record<ScreenId, AppScreen> = {
  home: {
    title: 'Home',
    height: 1491,
    status: 'light',
    tabs: 'home',
    spots: [
      { rect: [18, 436, 92, 108], label: 'Add income', to: 'add-income' },
      { rect: [130, 436, 92, 108], label: 'Add expense', to: 'add-expense' },
      { rect: [241, 436, 92, 108], label: 'Add Sadaqah', to: 'sadaqah' },
      { rect: [352, 436, 92, 108], label: 'Zakat calculator', to: 'zakat' },
      { rect: [70, 668, 320, 120], label: 'Financial health report', to: 'analysis' },
      { rect: [163, 1025, 280, 115], label: 'Assets and liabilities', to: 'vault-pin' },
      { rect: [30, 1268, 400, 180], label: 'Goals', to: 'goals-savings' },
    ],
  },
  transactions: {
    title: 'Transactions',
    height: 1027,
    status: 'dark',
    tabs: 'inline',
    spots: [{ rect: [216, 70, 94, 46], label: 'Add a transaction', to: 'add-income' }],
  },
  'add-income': {
    title: 'Add income',
    height: 1027,
    status: 'dark',
    spots: [back(12, 64), { rect: [236, 138, 196, 52], label: 'Switch to expense', to: 'add-expense' }],
  },
  'add-expense': {
    title: 'Add expense',
    height: 1027,
    status: 'dark',
    spots: [
      back(24, 62),
      { rect: [34, 138, 196, 52], label: 'Switch to income', to: 'add-income' },
      { rect: [40, 723, 185, 43], label: 'Mark as a want', act: 'want' },
      { rect: [235, 723, 185, 43], label: 'Mark as a need', act: 'need' },
    ],
  },
  coach: {
    title: 'AI coach',
    height: 1027,
    status: 'dark',
    spots: [
      back(14, 60),
      { rect: [20, 712, 214, 46], label: 'Yes, let’s discuss Zakat', to: 'zakat' },
      { rect: [20, 834, 266, 46], label: 'Any updates on Hajj savings?', to: 'goals-savings' },
      { rect: [342, 974, 46, 46], label: 'Talk to your coach', to: 'call' },
    ],
  },
  call: {
    title: 'AI voice call',
    height: 1027,
    status: 'light',
    spots: [back(18, 64), { rect: [184, 900, 92, 92], label: 'Start the call', act: 'call' }],
  },
  zakat: {
    title: 'Zakat and Sadaqah',
    height: 1027,
    status: 'dark',
    spots: [back(20, 72), { rect: [34, 972, 392, 52], label: 'Log a payment', to: 'sadaqah' }],
  },
  sadaqah: {
    title: 'Add Zakat or Sadaqah',
    height: 1027,
    status: 'dark',
    spots: [back(20, 72), { rect: [18, 809, 424, 69], label: 'Save payment', act: 'saved' }],
  },
  'vault-pin': {
    title: 'Secret Vault PIN',
    height: 1027,
    status: 'dark',
    spots: [back(8, 60)],
  },
  vault: {
    title: 'Secret Vault',
    height: 1027,
    status: 'dark',
    spots: [back(6, 60)],
  },
  'goals-wealth': {
    title: 'Wealth goals',
    height: 1027,
    status: 'dark',
    tabs: 'inline',
    spots: [
      { rect: [236, 136, 203, 46], label: 'Savings goals', to: 'goals-savings' },
      { rect: [297, 71, 142, 44], label: 'Add goals', to: 'goal-create' },
    ],
  },
  'goals-savings': {
    title: 'Savings goals',
    height: 1027,
    status: 'dark',
    tabs: 'inline',
    spots: [
      { rect: [22, 136, 207, 46], label: 'Wealth goals', to: 'goals-wealth' },
      { rect: [297, 71, 142, 44], label: 'Add goals', to: 'goal-create' },
    ],
  },
  'goal-create': {
    title: 'Create a goal',
    height: 1027,
    status: 'dark',
    spots: [back(12, 62), { rect: [20, 884, 330, 69], label: 'Create goal', act: 'goal' }],
  },
  guide: {
    title: 'Islamic Guide',
    height: 1027,
    status: 'dark',
    spots: [
      back(12, 58),
      { rect: [18, 362, 424, 74], label: 'Riba (interest)', to: 'riba' },
      { rect: [18, 692, 424, 74], label: 'Hadith wisdom', to: 'hadith' },
      { rect: [18, 774, 424, 74], label: 'Daily verse', to: 'verse' },
    ],
  },
  riba: { title: 'Riba lesson', height: 1027, status: 'dark', spots: [back(14, 58)] },
  hadith: { title: 'Hadith wisdom', height: 1027, status: 'dark', spots: [back(12, 58)] },
  verse: { title: 'Daily verse', height: 1027, status: 'dark', spots: [back(12, 58)] },
  privacy: {
    title: 'Privacy and security',
    height: 1027,
    status: 'dark',
    spots: [back(14, 60), { rect: [36, 872, 388, 101], label: 'Export my data', act: 'export' }],
  },
  analysis: {
    title: 'Analysis and report',
    height: 1953,
    status: 'dark',
    spots: [back(14, 64)],
  },
};

export const screenSrc = (id: ScreenId) => `/app/${id}.webp`;

/** The Secret Vault keypad: digit keys, delete, and where the PIN dots sit. */
export const keypad = {
  cols: [18, 164, 311],
  rows: [443, 531, 618, 705],
  keyW: 131,
  keyH: 71,
  dots: [124, 178, 232, 286],
  dotY: 389,
};
