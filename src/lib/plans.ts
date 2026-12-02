import { fallbackPlanFacts, type PlanFacts, type PlanId } from '@/lib/site';

/**
 * Reads the live plan catalogue from the backend's public `GET /plans`
 * (no auth — expense-tracker-server/API-LIST.md, "Plans"), so the prices and
 * limits on this site can never drift from what the app charges and enforces.
 *
 * Set DEENOMICS_API_URL to the API base, e.g. `https://api.deenomics.com/api/v1`.
 * When it is not set — or the server is unreachable, slow, or returns
 * anything unexpected — the verified `fallbackPlanFacts` are used instead,
 * so a build never fails and a page never shows a broken price.
 *
 * Server-side only: called from page components at build time, and again at
 * most once an hour per page after that (`REVALIDATE_SECONDS`).
 */

export const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 5000;

type ApiFeatures = {
  aiMessagesPerMonth: number | null;
  maxGoals: number | null;
  export: boolean;
  advancedAnalytics: boolean;
};

type ApiPlan = {
  id: string;
  features: ApiFeatures;
  prices: { cycle: string; price: { amount: string; currency: string } }[];
};

const isLimit = (v: unknown): v is number | null =>
  v === null || (typeof v === 'number' && Number.isInteger(v) && v >= 0);

function isFeatures(v: unknown): v is ApiFeatures {
  if (!v || typeof v !== 'object') return false;
  const f = v as Record<string, unknown>;
  return (
    isLimit(f.aiMessagesPerMonth) &&
    isLimit(f.maxGoals) &&
    typeof f.export === 'boolean' &&
    typeof f.advancedAnalytics === 'boolean'
  );
}

/** A BDT price as a positive number, or null if it is anything else. */
function bdtPrice(plan: ApiPlan, cycle: 'monthly' | 'yearly'): number | null {
  const p = plan.prices?.find((x) => x?.cycle === cycle)?.price;
  // The site formats every price in taka; any other currency is a mismatch, not a price.
  if (!p || p.currency !== 'BDT') return null;
  const n = Number(p.amount);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Turns the API payload into PlanFacts, or null if any part is missing or malformed. */
function parse(body: unknown): PlanFacts | null {
  const data = (body as { success?: boolean; data?: unknown })?.data;
  if (!Array.isArray(data)) return null;

  const byId = (id: PlanId) => data.find((p) => (p as ApiPlan)?.id === id) as ApiPlan | undefined;
  const free = byId('free');
  const premium = byId('premium');
  if (!free || !premium || !isFeatures(free.features) || !isFeatures(premium.features)) return null;

  const monthly = bdtPrice(premium, 'monthly');
  const yearly = bdtPrice(premium, 'yearly');
  if (monthly === null || yearly === null) return null;

  const pick = (f: ApiFeatures) => ({ aiMessagesPerMonth: f.aiMessagesPerMonth, maxGoals: f.maxGoals });
  const gates = (f: ApiFeatures) => ({ export: f.export, advancedAnalytics: f.advancedAnalytics });

  return {
    premium: { monthly, yearly },
    limits: { free: pick(free.features), premium: pick(premium.features) },
    gates: { free: gates(free.features), premium: gates(premium.features) },
    source: 'live',
  };
}

export async function getPlanFacts(): Promise<PlanFacts> {
  const base = process.env.DEENOMICS_API_URL?.trim().replace(/\/+$/, '');
  if (!base) return fallbackPlanFacts;

  try {
    const res = await fetch(`${base}/plans`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`GET /plans returned ${res.status}`);
    const facts = parse(await res.json());
    if (!facts) throw new Error('GET /plans returned an unexpected shape');
    return facts;
  } catch (err) {
    console.warn(`[plans] using fallback prices: ${err instanceof Error ? err.message : String(err)}`);
    return fallbackPlanFacts;
  }
}
