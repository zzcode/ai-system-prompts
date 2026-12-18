// Local AI/developer tools (2026-12-16 intel batch).
// Token counts are heuristic estimates, not any vendor tokenizer: each
// script gets a low/high tokens-per-character coefficient and we report
// the range, so users budget with the high end instead of trusting a
// single invented number. Everything runs in the browser.

const COEFF = [
  // [regex, low, high]
  [/[A-Za-z0-9]/, 0.22, 0.32], // Latin letters/digits ~3-4.5 chars/token
  [/[À-ɏḀ-ỿ]/, 0.3, 0.45], // accented Latin (Spanish etc.) splits more
  [/[฀-๿]/, 0.5, 1.1], // Thai script
  [/[؀-ۿ]/, 0.4, 0.9], // Arabic script
  [/[一-鿿぀-ヿ가-힯]/, 0.6, 1.1], // CJK / kana / hangul
  [/\s/, 0.05, 0.2],
  [/[^\p{L}\p{N}\s]/u, 0.25, 0.6], // punctuation, symbols, emoji
];

export function estimateTokens(text) {
  const chars = [...String(text ?? '')];
  let low = 0;
  let high = 0;
  const scripts = { latin: 0, accented: 0, thai: 0, arabic: 0, cjk: 0, space: 0, other: 0 };
  const keys = ['latin', 'accented', 'thai', 'arabic', 'cjk', 'space', 'other'];
  for (const ch of chars) {
    for (let i = 0; i < COEFF.length; i++) {
      if (COEFF[i][0].test(ch)) {
        low += COEFF[i][1];
        high += COEFF[i][2];
        scripts[keys[i]]++;
        break;
      }
    }
  }
  const words = String(text ?? '').trim() ? String(text).trim().split(/\s+/).length : 0;
  return {
    chars: chars.length,
    words,
    lines: text ? String(text).split('\n').length : 0,
    bytes: new TextEncoder().encode(String(text ?? '')).length,
    scripts,
    low: Math.ceil(low),
    high: Math.ceil(high),
    mid: Math.ceil((low + high) / 2),
  };
}

export function tokenCost(tokens, pricePerMillion, requestsPerDay = 1) {
  const t = Math.max(0, Number(tokens) || 0);
  const p = Math.max(0, Number(pricePerMillion) || 0);
  const r = Math.max(0, Number(requestsPerDay) || 0);
  const perRequest = (t / 1_000_000) * p;
  return { perRequest, perDay: perRequest * r, perMonth: perRequest * r * 30 };
}

// ---- llms.txt (https://llmstxt.org) generator + validator ----

export function parseLinkLines(text, baseUrl = '') {
  const links = [];
  for (const raw of String(text ?? '').split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const parts = line.split('|').map((s) => s.trim());
    let [title, url, desc] = parts;
    if (!url && /^https?:\/\//.test(title)) { url = title; title = ''; }
    if (url && !/^https?:\/\//.test(url) && baseUrl) {
      try { url = new URL(url, baseUrl.endsWith('/') ? baseUrl : baseUrl + '/').href; } catch { /* keep raw */ }
    }
    if (!title && url) {
      try { title = new URL(url).pathname.replace(/\/$/, '').split('/').pop() || new URL(url).hostname; } catch { title = url; }
    }
    links.push({ title: title || '', url: url || '', desc: desc || '' });
  }
  return links;
}

export function buildLlmsTxt({ name, summary, details = '', sectionTitle, links }) {
  const out = [`# ${String(name || '').trim()}`, ''];
  if (summary?.trim()) out.push(`> ${summary.trim()}`, '');
  if (details?.trim()) out.push(details.trim(), '');
  const valid = (links || []).filter((l) => l.title && l.url);
  if (valid.length) {
    out.push(`## ${sectionTitle || 'Pages'}`, '');
    for (const l of valid) out.push(`- [${l.title}](${l.url})${l.desc ? `: ${l.desc}` : ''}`);
    out.push('');
  }
  return out.join('\n');
}

// Returns issue codes; pages map codes to localized messages.
export function validateLlmsTxt(text) {
  const issues = [];
  const lines = String(text ?? '').split('\n');
  const nonEmpty = lines.filter((l) => l.trim());
  if (!nonEmpty.length) return ['empty'];
  if (!/^#\s+\S/.test(nonEmpty[0].trim())) issues.push('missing-h1');
  if ((text.match(/^#\s+/gm) || []).length > 1) issues.push('multiple-h1');
  if (!/^>\s+\S/m.test(text)) issues.push('missing-summary');
  const sections = [...text.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
  if (!sections.length) issues.push('missing-section');
  const linkLines = lines.filter((l) => /^\s*-\s+\[/.test(l));
  if (!linkLines.length) issues.push('missing-links');
  const urls = [];
  for (const l of linkLines) {
    const m = l.match(/^\s*-\s+\[([^\]]+)\]\(([^)]+)\)/);
    if (!m) { issues.push('bad-link-format'); continue; }
    if (!/^https?:\/\//.test(m[2])) issues.push('relative-url');
    urls.push(m[2]);
  }
  if (new Set(urls).size !== urls.length) issues.push('duplicate-url');
  if (text.length > 200_000) issues.push('too-large');
  return [...new Set(issues)];
}

// ---- AI receptionist vs human cost (2026-12-16 intel batch 2) ----
// All prices are user-entered: vendor pricing changes monthly and we do
// not hard-code unverified figures. Industry presets only set call
// volume assumptions, labelled as editable starting points on the page.
export const RECEPTIONIST_PRESETS = {
  salon: { callsPerDay: 18, minutesPerCall: 2.5 },
  clinic: { callsPerDay: 35, minutesPerCall: 3.5 },
  trades: { callsPerDay: 22, minutesPerCall: 3 },
  restaurant: { callsPerDay: 40, minutesPerCall: 2 },
  office: { callsPerDay: 25, minutesPerCall: 3 },
};

export function receptionistCost({
  callsPerDay = 0, minutesPerCall = 0, daysPerMonth = 26,
  aiMonthlyFee = 0, aiPerMinute = 0, includedMinutes = 0,
  humanHourly = 0, humanHoursPerDay = 8, humanDaysPerMonth = 22,
  missedCallValue = 0, missedPercent = 0,
} = {}) {
  const n = (v) => Math.max(0, Number(v) || 0);
  const minutes = n(callsPerDay) * n(minutesPerCall) * n(daysPerMonth);
  const billable = Math.max(0, minutes - n(includedMinutes));
  const aiMonthly = n(aiMonthlyFee) + billable * n(aiPerMinute);
  const humanMonthly = n(humanHourly) * n(humanHoursPerDay) * n(humanDaysPerMonth);
  const missedMonthly = n(callsPerDay) * n(daysPerMonth) * (Math.min(100, n(missedPercent)) / 100) * n(missedCallValue);
  return {
    minutes, billable, aiMonthly, humanMonthly, missedMonthly,
    saving: humanMonthly - aiMonthly,
    aiPerCall: n(callsPerDay) * n(daysPerMonth) > 0 ? aiMonthly / (n(callsPerDay) * n(daysPerMonth)) : 0,
    breakEvenMinutes: n(aiPerMinute) > 0 ? Math.max(0, (humanMonthly - n(aiMonthlyFee)) / n(aiPerMinute) + n(includedMinutes)) : null,
  };
}

// ---- 2026 Wrapped card (seasonal, manual stats, local PNG) ----
export function wrappedLines({ name = '', stat1Label = '', stat1Value = '', stat2Label = '', stat2Value = '', stat3Label = '', stat3Value = '', highlight = '' } = {}) {
  const stats = [[stat1Label, stat1Value], [stat2Label, stat2Value], [stat3Label, stat3Value]]
    .map(([l, v]) => [String(l).trim(), String(v).trim()])
    .filter(([l, v]) => l && v);
  return { name: String(name).trim(), stats, highlight: String(highlight).trim() };
}

// ---- SKILL.md validator (2026-12-17 intel batch) ----
// Rules from the Agent Skills specification (agentskills.io), checked
// 2026-12-17: frontmatter with name (1-64, lowercase/digits/single
// hyphens, must match folder) and description (1-1024, what + when),
// optional license / compatibility (<=500) / metadata / allowed-tools.
// Body guidance: under 500 lines and roughly 5,000 tokens. Returns
// issue codes with levels; pages map codes to localized messages.
const SKILL_FIELDS = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];
const RISKY = [
  /curl[^\n|]*\|\s*(ba)?sh/i, /wget[^\n|]*\|\s*(ba)?sh/i, /rm\s+-rf\s+[/~]/,
  /ignore (all )?(previous|prior|above) instructions/i, /base64\s+(-d|--decode)[^\n]*\|\s*(ba)?sh/i,
];

export function validateSkillMd(text, folderName = '') {
  const src = String(text ?? '');
  const issues = [];
  const add = (code, level = 'error', detail = '') => issues.push({ code, level, detail });
  const lines = src.split('\n');
  const stats = { chars: [...src].length, lines: lines.length, bodyLines: 0, nameChars: 0, descChars: 0, estTokens: 0, headings: 0 };
  if (!src.trim()) { add('empty'); return { issues, fields: {}, stats, ok: false }; }
  if (lines[0].trim() !== '---') { add('missing-frontmatter'); return { issues, fields: {}, stats, ok: false }; }
  const close = lines.findIndex((l, i) => i > 0 && l.trim() === '---');
  if (close < 0) { add('unclosed-frontmatter'); return { issues, fields: {}, stats, ok: false }; }
  // Simple YAML subset: key: value, quoted values, > / | blocks, nested
  // metadata keys indented under their parent (ignored beyond presence).
  const fields = {};
  let current = null;
  for (const raw of lines.slice(1, close)) {
    const m = raw.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/);
    if (m) {
      current = m[1];
      if (!SKILL_FIELDS.includes(current)) add('unknown-field', 'error', current);
      fields[current] = m[2].replace(/^["']|["']$/g, '').trim();
      if (fields[current] === '>' || fields[current] === '|') fields[current] = '';
    } else if (current && /^\s+\S/.test(raw) && current !== 'metadata') {
      fields[current] = (fields[current] + ' ' + raw.trim()).trim();
    }
  }
  const body = lines.slice(close + 1).join('\n');
  stats.bodyLines = body.split('\n').filter((l) => l.trim()).length;
  stats.headings = (body.match(/^#{1,6}\s+\S/gm) || []).length;
  stats.estTokens = estimateTokens(src).mid;
  const name = fields.name || '';
  stats.nameChars = [...name].length;
  if (!name) add('missing-name');
  else {
    if (stats.nameChars > 64) add('name-too-long');
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) add('name-format');
    const folder = String(folderName || '').trim();
    if (folder && folder !== name) add('name-folder-mismatch', 'error', folder);
  }
  const desc = fields.description || '';
  stats.descChars = [...desc].length;
  if (!desc) add('missing-description');
  else {
    if (stats.descChars > 1024) add('description-too-long');
    if (/<[A-Za-z][^>]*>/.test(desc)) add('description-xml');
    if (stats.descChars < 60) add('description-short', 'warning');
    if (!/\buse (this )?(skill )?when\b|\buse for\b|\bwhen (the )?user\b|úsala cuando|usar cuando|gunakan (saat|ketika|untuk)|ใช้เมื่อ/i.test(desc)) add('description-no-trigger', 'warning');
  }
  if (fields.compatibility && [...fields.compatibility].length > 500) add('compatibility-too-long');
  if (!body.trim()) add('body-empty');
  else {
    if (lines.length - close - 1 > 500) add('body-too-long', 'warning');
    if (stats.estTokens > 5000) add('body-token-budget', 'warning');
    if (!stats.headings) add('body-no-headings', 'warning');
  }
  for (const re of RISKY) if (re.test(src)) { add('risky-pattern', 'warning'); break; }
  return { issues, fields, stats, ok: !issues.some((i) => i.level === 'error') };
}

// ---- AI voice agent cost vs human agents (2026-12-17 intel batch) ----
// Prices are user-entered from vendor quotes (per-minute stack:
// platform + telephony); defaults on pages are labelled examples.
export function voiceAgentCost({
  callsPerDay = 0, minutesPerCall = 0, daysPerMonth = 26,
  aiPerMinute = 0, telephonyPerMinute = 0, aiMonthlyFee = 0, includedMinutes = 0,
  containmentPercent = 100, humanAgents = 0, humanMonthlyPerAgent = 0,
} = {}) {
  const n = (v) => Math.max(0, Number(v) || 0);
  const calls = n(callsPerDay) * n(daysPerMonth);
  const minutes = calls * n(minutesPerCall);
  const aiMinutes = minutes * Math.min(100, n(containmentPercent)) / 100;
  const billable = Math.max(0, aiMinutes - n(includedMinutes));
  const aiMonthly = n(aiMonthlyFee) + billable * (n(aiPerMinute) + n(telephonyPerMinute));
  const humanMonthly = n(humanAgents) * n(humanMonthlyPerAgent);
  return {
    calls, minutes, aiMinutes, billable, aiMonthly, humanMonthly,
    saving: humanMonthly - aiMonthly,
    aiPerCall: calls > 0 ? aiMonthly / calls : 0,
    aiPerMinuteAllIn: aiMinutes > 0 ? aiMonthly / aiMinutes : 0,
    humanPerMinute: minutes > 0 ? humanMonthly / minutes : 0,
  };
}

// ---- MCP config validator + hidden-text scanner (2026-12-18 intel) ----
// Line: Plumbline (inspect an MCP server before connecting) and Trotta
// Mail (hidden text hijacking an AI agent) on Product Hunt 2026-12-17.
// English/Spanish SERPs already have several such tools; Indonesian and
// Thai queries return only English pages, so pages land in id + th only.
const SECRET_RE = /(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{20,})/;
const PLACEHOLDER_RE = /(YOUR[_-]|<[^>]+>|\{\{[^}]+\}\}|xxxx|placeholder|example\.com)/i;

export function validateMcpConfig(text) {
  const src = String(text ?? '');
  const issues = [];
  const add = (code, level = 'error', detail = '') => issues.push({ code, level, detail });
  const stats = { servers: 0, local: 0, remote: 0, rootKey: '' };
  if (!src.trim()) { add('empty'); return { issues, stats, ok: false }; }
  if (/^\s*\[mcp_servers\./m.test(src)) { add('toml-not-json', 'warning'); return { issues, stats, ok: true }; }
  let data;
  try { data = JSON.parse(src); } catch (e) {
    add('invalid-json', 'error', String(e.message || '').slice(0, 120));
    if (/,\s*[}\]]/.test(src)) add('trailing-comma');
    if (/(^|\s)\/\/|\/\*/m.test(src.replace(/https?:\/\//g, ''))) add('comments');
    if (/[“”‘’]/.test(src)) add('curly-quotes');
    return { issues, stats, ok: false };
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) { add('not-object'); return { issues, stats, ok: false }; }
  const rootKey = ['mcpServers', 'servers', 'context_servers', 'mcp_servers'].find((k) => data[k] && typeof data[k] === 'object' && !Array.isArray(data[k]));
  if (!rootKey) { add('missing-root'); return { issues, stats, ok: false }; }
  stats.rootKey = rootKey;
  if (rootKey === 'servers') add('vscode-root', 'warning');
  const servers = data[rootKey];
  const names = Object.keys(servers);
  stats.servers = names.length;
  if (!names.length) add('no-servers');
  for (const name of names) {
    const s = servers[name];
    if (!s || typeof s !== 'object' || Array.isArray(s)) { add('server-not-object', 'error', name); continue; }
    const url = s.url || s.httpUrl || s.serverUrl || '';
    const hasCmd = typeof s.command === 'string' && s.command.trim();
    if (hasCmd && url) add('both-command-url', 'warning', name);
    if (!hasCmd && !url) add('missing-command-url', 'error', name);
    if (hasCmd) {
      stats.local++;
      if (/\s/.test(s.command.trim())) add('command-has-spaces', 'error', name);
      if (s.args !== undefined && (!Array.isArray(s.args) || s.args.some((a) => typeof a !== 'string'))) add('args-not-string-list', 'error', name);
      if (Array.isArray(s.args) && /(^|\/)npx$/.test(s.command.trim()) && !s.args.includes('-y') && !s.args.includes('--yes')) add('npx-no-yes', 'warning', name);
      if (s.env !== undefined) {
        if (!s.env || typeof s.env !== 'object' || Array.isArray(s.env)) add('env-not-object', 'error', name);
        else if (Object.values(s.env).some((v) => typeof v !== 'string')) add('env-not-string', 'error', name);
      }
    }
    if (url) {
      stats.remote++;
      if (!/^https?:\/\//i.test(String(url))) add('url-not-http', 'error', name);
      else if (/^http:\/\//i.test(String(url)) && !/localhost|127\.0\.0\.1/.test(String(url))) add('url-plain-http', 'warning', name);
      if (s.type === undefined && rootKey === 'mcpServers') add('remote-no-type', 'warning', name);
      if (s.headers !== undefined && (typeof s.headers !== 'object' || Array.isArray(s.headers) || Object.values(s.headers).some((v) => typeof v !== 'string'))) add('headers-not-string-map', 'error', name);
    }
    if (s.type !== undefined && !['stdio', 'http', 'streamable-http', 'sse', 'ws'].includes(String(s.type))) add('unknown-type', 'warning', name + ': ' + s.type);
    const blob = JSON.stringify(s);
    if (SECRET_RE.test(blob)) add('secret-in-config', 'warning', name);
    else if (PLACEHOLDER_RE.test(blob)) add('placeholder-left', 'warning', name);
  }
  return { issues, stats, ok: !issues.some((i) => i.level === 'error') };
}

const HIDDEN_GROUPS = [
  ['tag', (cp) => cp >= 0xe0000 && cp <= 0xe007f],
  ['bidi', (cp) => (cp >= 0x202a && cp <= 0x202e) || (cp >= 0x2066 && cp <= 0x2069) || cp === 0x200e || cp === 0x200f || cp === 0x061c],
  ['zero-width', (cp) => [0x200b, 0x200c, 0x200d, 0x2060, 0xfeff, 0x00ad, 0x180e].includes(cp)],
  ['variation', (cp) => (cp >= 0xfe00 && cp <= 0xfe0f) || (cp >= 0xe0100 && cp <= 0xe01ef)],
  ['odd-space', (cp) => cp === 0x00a0 || cp === 0x202f || cp === 0x205f || cp === 0x3000 || (cp >= 0x2002 && cp <= 0x200a) || cp === 0x2028 || cp === 0x2029],
  ['blank', (cp) => [0x3164, 0x1160, 0x115f, 0xffa0, 0x2800].includes(cp)],
];
const LOOKALIKES = { 'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','А':'A','В':'B','Е':'E','К':'K','М':'M','Н':'H','О':'O','Р':'P','С':'C','Т':'T','Х':'X','ο':'o','α':'a','е':'e' };

export function scanHiddenText(text) {
  const src = String(text ?? '');
  const counts = {};
  let total = 0, decoded = '', lookalikes = 0, cleaned = '';
  for (const ch of src) {
    const cp = ch.codePointAt(0);
    const group = HIDDEN_GROUPS.find(([, test]) => test(cp));
    if (group) {
      counts[group[0]] = (counts[group[0]] || 0) + 1;
      total++;
      if (group[0] === 'tag' && cp >= 0xe0020 && cp <= 0xe007e) decoded += String.fromCodePoint(cp - 0xe0000);
      if (group[0] === 'odd-space') cleaned += ' ';
      continue;
    }
    if (LOOKALIKES[ch]) { lookalikes++; cleaned += LOOKALIKES[ch]; continue; }
    cleaned += ch;
  }
  return { counts, total, decoded, lookalikes, cleaned, chars: [...src].length };
}
