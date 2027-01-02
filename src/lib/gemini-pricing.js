// Gemini API pricing (USD per 1M tokens, Standard paid tier).
// Checked 2027-01-02 against Google's official pricing page:
// https://ai.google.dev/gemini-api/docs/pricing
// Gemini 3.8 Flash and 3.6 Flash introductory pricing ended 2027-01-01:
// input/output doubled from $0.75/$3.75 to $1.50/$7.50. `dec2026` keeps the
// December 2026 rates so the page can show the before/after difference.
// Prices change often; the page labels every figure an estimate.

export const GEMINI_MODELS = [
  { id: 'gemini-4-carbon', name: 'Gemini 4 Carbon', input: 4.0, output: 20.0, cached: 0.2 },
  { id: 'gemini-4-neon', name: 'Gemini 4 Neon', input: 3.0, output: 15.0, cached: 0.15 },
  { id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen', input: 1.5, output: 7.5, cached: 0.075 },
  { id: 'gemini-helium', name: 'Gemini Helium', input: 1.5, output: 7.5, cached: 0.075 },
  { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', input: 1.5, output: 7.5, cached: 0.15, dec2026: { input: 0.75, output: 3.75, cached: 0.15 } },
  { id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash', input: 1.5, output: 7.5, cached: 0.15, dec2026: { input: 0.75, output: 3.75, cached: 0.15 } },
  { id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash-Lite', input: 0.3, output: 2.5, cached: 0.03 },
  { id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash-Lite', input: 0.25, output: 1.5, cached: 0.025, note: 'Audio input is $0.50 per 1M tokens instead of $0.25.' },
  {
    id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro Preview',
    input: 2.0, output: 12.0, cached: 0.2,
    longContext: { threshold: 200000, input: 4.0, output: 18.0, cached: 0.4 },
    note: 'Prompts over 200k input tokens use the higher $4.00 / $18.00 tier (cached $0.40).',
  },
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash Preview', input: 0.5, output: 3.0, cached: 0.05 },
  { id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash-Lite', input: 0.1, output: 0.4, cached: 0.01 },
];

export function geminiModel(id) {
  return GEMINI_MODELS.find((m) => m.id === id) ?? GEMINI_MODELS[4];
}

// Rates that apply for a given prompt size. Only 3.1 Pro Preview is tiered:
// input tokens above the 200k threshold move the whole request to the
// long-context rates.
export function geminiRates(model, inputTokens) {
  if (model.longContext && inputTokens > model.longContext.threshold) {
    return { input: model.longContext.input, output: model.longContext.output, cached: model.longContext.cached, longContext: true };
  }
  return { input: model.input, output: model.output, cached: model.cached, longContext: false };
}

function costWithRates(rates, { inputTokens, cachedTokens, outputTokens }, factor) {
  const uncachedTokens = Math.max(0, inputTokens - cachedTokens);
  const uncachedCost = (uncachedTokens / 1e6) * rates.input * factor;
  const cachedCost = (cachedTokens / 1e6) * rates.cached * factor;
  const outputCost = (outputTokens / 1e6) * rates.output * factor;
  return { uncachedTokens, uncachedCost, cachedCost, outputCost, perRequest: uncachedCost + cachedCost + outputCost };
}

// tier: 'standard' (full price) or 'batch' (Batch / Flex, 50% of Standard).
// outputTokens includes thinking tokens, which Google bills at the output
// rate. cachedTokens is the part of inputTokens served from context cache.
export function geminiCost({ modelId, inputTokens = 0, cachedTokens = 0, outputTokens = 0, requestsPerMonth = 0, tier = 'standard' } = {}) {
  const model = geminiModel(modelId);
  const input = Math.max(0, Number(inputTokens) || 0);
  const cached = Math.min(input, Math.max(0, Number(cachedTokens) || 0));
  const output = Math.max(0, Number(outputTokens) || 0);
  const requests = Math.max(0, Number(requestsPerMonth) || 0);
  const factor = tier === 'batch' ? 0.5 : 1;
  const rates = geminiRates(model, input);
  const now = costWithRates(rates, { inputTokens: input, cachedTokens: cached, outputTokens: output }, factor);
  // December 2026 comparison only exists for the two models whose
  // introductory pricing doubled on 2027-01-01.
  const dec = model.dec2026
    ? costWithRates(model.dec2026, { inputTokens: input, cachedTokens: cached, outputTokens: output }, factor)
    : null;
  return {
    model,
    rates,
    factor,
    inputTokens: input,
    cachedTokens: cached,
    outputTokens: output,
    ...now,
    perMonth: now.perRequest * requests,
    dec2026PerRequest: dec ? dec.perRequest : null,
    dec2026PerMonth: dec ? dec.perRequest * requests : null,
    increasePerMonth: dec ? (now.perRequest - dec.perRequest) * requests : null,
  };
}
