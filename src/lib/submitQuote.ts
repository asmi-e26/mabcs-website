export type QuoteRequest = {
  service: string;
  property: string;
  name: string;
  company: string; 
  consent: boolean;
  phone: string;
  email: string;
  area: string;
  via: string;
  message: string;
};

/**
 * Placeholder that mimics the prototype (a short delay, then success).
 * Phase 2: replace the body with a call to a route handler, e.g.
 *   const res = await fetch("/api/quote", { method: "POST", body: JSON.stringify(data) });
 */
export async function submitQuote(data: QuoteRequest): Promise<{ ok: boolean }> {
  void data;
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}
