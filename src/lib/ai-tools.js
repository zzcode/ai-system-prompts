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

// AGENTS.md generator + validator (open format stewarded by the Agentic AI
// Foundation; read by Codex, Cursor, Copilot and others). The validator is
// static and deterministic: length, commands, secrets, hidden text, TODOs.
export function buildAgentsMd(f = {}) {
  const lines = (v) => String(v ?? '').split('\n').map((s) => s.trim()).filter(Boolean);
  const name = String(f.name || '').trim() || 'Proyek Saya';
  const out = [`# ${name}`, ''];
  if (f.desc) out.push(String(f.desc).trim(), '');
  if (f.stack) out.push('## Stack', '', String(f.stack).trim(), '');
  const cmds = [['Install', f.install], ['Dev', f.dev], ['Test', f.test], ['Lint', f.lint], ['Build', f.build]].filter(([, v]) => String(v || '').trim());
  if (cmds.length) {
    out.push('## Commands', '');
    for (const [label, v] of cmds) out.push(`- ${label}: \`${String(v).trim()}\``);
    out.push('');
  }
  const rules = lines(f.rules);
  if (rules.length) out.push('## Rules', '', ...rules.map((r) => `- ${r}`), '');
  const never = lines(f.never);
  out.push('## Never', '', '- Never commit secrets, API keys, or .env files.', ...never.map((r) => `- ${r}`), '');
  out.push('## Done means', '', '- Run the test command above and report its real result before saying work is complete.', '');
  return out.join('\n');
}

export function validateAgentsMd(text) {
  const src = String(text ?? '');
  const issues = [];
  const add = (code, level) => issues.push({ code, level });
  if (!src.trim()) { add('empty', 'error'); return { issues, stats: { lines: 0, bytes: 0 }, ok: false }; }
  const lineCount = src.split('\n').length;
  if (lineCount > 200) add('too-long', 'warning');
  if (!/^#\s+\S/m.test(src)) add('no-title', 'warning');
  if (!/(^|\n)#{1,3}\s*(commands|perintah|setup|build|test)/i.test(src) && !/`(npm|pnpm|yarn|bun|pytest|go test|cargo|make)\b/.test(src)) add('no-commands', 'warning');
  if (SECRET_RE.test(src)) add('secret', 'error');
  if (scanHiddenText(src).total > 0) add('hidden-text', 'error');
  if (/<!--/.test(src)) add('html-comment', 'warning');
  if (/\b(TODO|TBD|FIXME|lorem ipsum)\b/i.test(src)) add('todo', 'warning');
  const headings = [...src.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim().toLowerCase());
  if (new Set(headings).size !== headings.length) add('duplicate-heading', 'warning');
  return { issues, stats: { lines: lineCount, bytes: new TextEncoder().encode(src).length }, ok: !issues.some((i) => i.level === 'error') };
}

// DESIGN.md generator (Google Stitch open format, alpha): YAML design tokens
// in front matter plus markdown rationale sections in canonical order.
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
export function buildDesignMd(f = {}) {
  const th = f.lang === 'th';
  const T = th ? { overview: (n) => `${n}: ระบบภาพเดียวที่ใช้สม่ำเสมอทุกหน้าจอ`, primary: 'การกระทำหลักและลิงก์สำคัญ', background: 'พื้นหลังหน้า', text: 'ตัวอักษรหลักบนพื้นหลัง', accent: 'เน้นอย่างประหยัด ไม่ใช้เต็มหน้าจอ', typo: (font) => `${font} สำหรับข้อความ UI ทั้งหมด ขนาดพื้นฐาน 16px line-height 1.6 (เหลือที่ให้สระบนและวรรณยุกต์ไทย)`, layout: (u) => `ระยะห่างใช้ทวีคูณ ${u}px อย่าใช้ค่าสุ่มนอกสเกล`, shapes: (r) => `มุมโค้งมาตรฐาน ${r}px สำหรับการ์ด ปุ่ม และช่องกรอก`, do: 'ใช้ token ข้างบนตามค่าจริง อย่าสร้างสีหรือขนาดใหม่', dont: 'อย่าใช้สีเน้นกับข้อความยาวหรือพื้นหลังขนาดใหญ่' } : { overview: (n) => `${n}: satu sistem visual yang dipakai konsisten di semua layar.`, primary: 'aksi utama dan tautan penting.', background: 'latar halaman.', text: 'teks utama di atas latar.', accent: 'penekanan hemat, bukan untuk memenuhi layar.', typo: (font) => `${font} untuk semua teks antarmuka; ukuran dasar 16px, line-height 1.6.`, layout: (u) => `Jarak memakai kelipatan ${u}px; jangan memakai nilai acak di luar skala.`, shapes: (r) => `Radius sudut standar ${r}px untuk kartu, tombol, dan input.`, do: 'pakai token di atas persis; jangan mengarang warna atau ukuran baru.', dont: 'jangan memakai warna aksen untuk teks panjang atau latar besar.' };
  const hex = (v, fallback) => (HEX_RE.test(String(v || '').trim()) ? String(v).trim().toUpperCase() : fallback);
  const name = String(f.name || '').trim() || 'Produk Saya';
  const desc = String(f.desc || '').trim();
  const primary = hex(f.primary, '#146356');
  const background = hex(f.background, '#FAFAF7');
  const text = hex(f.text, '#1C2420');
  const accent = hex(f.accent, primary);
  const font = String(f.font || '').trim() || 'Inter';
  const spacing = Math.max(2, Math.min(16, Number(f.spacing) || 4));
  const radius = Math.max(0, Math.min(32, Number(f.radius) || 8));
  const voice = String(f.voice || '').trim();
  const yamlName = name.replace(/"/g, '');
  return [
    '---',
    'version: alpha',
    `name: "${yamlName}"`,
    ...(desc ? [`description: "${desc.replace(/"/g, '')}"`] : []),
    'colors:',
    `  primary: "${primary}"`,
    `  background: "${background}"`,
    `  text: "${text}"`,
    `  accent: "${accent}"`,
    'typography:',
    '  body-md:',
    `    fontFamily: "${font.replace(/"/g, '')}"`,
    '    fontSize: 16px',
    '    lineHeight: 1.6',
    'rounded:',
    `  md: ${radius}px`,
    'spacing:',
    `  unit: ${spacing}px`,
    '---',
    '',
    '## Overview',
    '',
    desc || T.overview(name),
    '',
    '## Colors',
    '',
    `- Primary ${primary}: ${T.primary}`,
    `- Background ${background}: ${T.background}`,
    `- Text ${text}: ${T.text}`,
    `- Accent ${accent}: ${T.accent}`,
    '',
    '## Typography',
    '',
    `- ${T.typo(font)}`,
    '',
    '## Layout',
    '',
    `- ${T.layout(spacing)}`,
    '',
    '## Shapes',
    '',
    `- ${T.shapes(radius)}`,
    '',
    "## Do's and Don'ts",
    '',
    `- Do: ${T.do}`,
    `- Don't: ${T.dont}`,
    ...(voice ? ['', '## Voice & Content Strategy', '', voice] : []),
    '',
  ].join('\n');
}

// OpenAI model retirement scanner (checked 2026-12-19 against
// developers.openai.com/api/docs/deprecations): gpt-4o, gpt-4o-mini,
// gpt-4.1 and gpt-4.1-mini plus dated snapshots shut down 2027-01-14 on
// the OpenAI API; recommended replacement gpt-6-luna; fine-tuned versions
// follow their base model. Sibling variants with other dates
// (gpt-4o-mini-tts, gpt-4o-audio, realtime, transcribe, gpt-4.1-nano)
// must NOT match, hence the strict trailing boundary.
export const RETIRED_MODELS = [
  { base: 'gpt-4o', ids: ['gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20'], input: 2.5, output: 10 },
  { base: 'gpt-4o-mini', ids: ['gpt-4o-mini', 'gpt-4o-mini-2024-07-18'], input: null, output: null },
  { base: 'gpt-4.1', ids: ['gpt-4.1', 'gpt-4.1-2025-04-14'], input: null, output: null },
  { base: 'gpt-4.1-mini', ids: ['gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14'], input: null, output: null },
];
export const RETIREMENT = { shutdown: '2027-01-14', replacement: 'gpt-6-luna', replacementInput: 0.1, replacementOutput: 0.5, azureShutdown: '2027-04-14' };

export function scanRetiredModels(text, now = new Date()) {
  const src = String(text || '');
  const hits = [];
  for (const group of RETIRED_MODELS) {
    for (const id of [...group.ids].sort((a, b) => b.length - a.length)) {
      const esc = id.replaceAll('.', '\\.');
      // Plain ID, or fine-tuned ft:<id>:org::suffix / ft-<id> forms.
      const re = new RegExp(`(?<![A-Za-z0-9_-])(ft[:\\-]${esc}(?::[A-Za-z0-9_\\-]+(?:::[A-Za-z0-9_\\-]+)?)?|${esc})(?![A-Za-z0-9_\\-])`, 'g');
      for (const m of src.matchAll(re)) {
        const line = src.slice(0, m.index).split('\n').length;
        hits.push({ found: m[1], id, base: group.base, fineTuned: m[1].startsWith('ft'), line, index: m.index });
      }
    }
  }
  // A dated snapshot also contains its base ID prefix; the trailing
  // boundary already prevents double counting, but sort by position.
  hits.sort((a, b) => a.index - b.index);
  const shutdown = new Date(RETIREMENT.shutdown + 'T00:00:00Z');
  const daysLeft = Math.ceil((shutdown - now) / 86400000);
  return {
    hits,
    bases: [...new Set(hits.map((h) => h.base))],
    daysLeft,
    shutdown: RETIREMENT.shutdown,
    replacement: RETIREMENT.replacement,
    usesMaxTokens: /(?<![A-Za-z0-9_])max_tokens(?![A-Za-z0-9_])/.test(src),
  };
}

// Secret redactor for pasting into AI chats (added 2026-12-20; demand
// signal: Wring 2.0 "redact secrets before you paste into AI" was #4 on
// Product Hunt 2026-12-19; id/th SERPs for the local query return only
// English pages). Pattern-based, runs locally; never a guarantee.
function luhnOk(digits) {
  let sum = 0, alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = digits.charCodeAt(i) - 48;
    if (alt) { d *= 2; if (d > 9) d -= 9; }
    sum += d; alt = !alt;
  }
  return digits.length >= 13 && sum % 10 === 0;
}
function thaiIdOk(d) {
  if (!/^\d{13}$/.test(d)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += (d.charCodeAt(i) - 48) * (13 - i);
  return (11 - (sum % 11)) % 10 === d.charCodeAt(12) - 48;
}
export function redactSecrets(text, locale = 'id') {
  const src = String(text || '');
  const found = [];
  const add = (type, start, end, prio) => { if (end > start) found.push({ type, start, end, prio, value: src.slice(start, end) }); };
  const scan = (re, type, prio, group = 0, ok = null) => {
    for (const m of src.matchAll(re)) {
      const v = m[group];
      if (!v || (ok && !ok(v))) continue;
      const start = group === 0 ? m.index : m.index + m[0].lastIndexOf(v);
      add(type, start, start + v.length, prio);
    }
  };
  scan(/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, 'private-key', 100);
  scan(/\bsk-ant-[A-Za-z0-9_-]{16,}/g, 'api-key', 90);
  scan(/\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}/g, 'api-key', 90);
  scan(/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g, 'api-key', 90);
  scan(/\bgithub_pat_[A-Za-z0-9_]{20,}/g, 'api-key', 90);
  scan(/\bAKIA[0-9A-Z]{16}\b/g, 'api-key', 90);
  scan(/\bAIza[0-9A-Za-z_-]{35}\b/g, 'api-key', 90);
  scan(/\bxox[baprs]-[A-Za-z0-9-]{10,}/g, 'api-key', 90);
  scan(/\b(?:sk|rk)_live_[A-Za-z0-9]{16,}/g, 'api-key', 90);
  scan(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{5,}/g, 'token', 85);
  scan(/\bBearer\s+([A-Za-z0-9._~+/-]{12,}={0,2})/gi, 'token', 80, 1);
  scan(/\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]+:([^\s@]{3,})@/gi, 'password', 80, 1);
  scan(/(?:api[_-]?key|client[_-]?secret|secret|token|password|passwd|pwd)\s*[:=]\s*["']?([^\s"',;]{4,})/gi, 'password', 70, 1,
    (v) => !/^(?:your|xxx+|\*+|changeme|example|placeholder|\$\{|<)/i.test(v));
  scan(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, 'email', 60);
  if (locale === 'id') {
    scan(/(?<!\d)\d{16}(?!\d)/g, 'nik', 65);
    scan(/(?:\+62|0)8(?:[\s-]?\d){7,12}/g, 'phone', 55);
  }
  if (locale === 'th') {
    scan(/(?<!\d)\d{13}(?!\d)/g, 'thai-id', 65, 0, thaiIdOk);
    scan(/(?:\+66|0)[689](?:[\s-]?\d){7,8}/g, 'phone', 55);
  }
  scan(/(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)/g, 'card', 50, 0, (v) => luhnOk(v.replace(/[ -]/g, '')));
  found.sort((a, b) => a.start - b.start || b.prio - a.prio || (b.end - b.start) - (a.end - a.start));
  const kept = [];
  let cursor = -1;
  for (const f of found) { if (f.start >= cursor) { kept.push(f); cursor = f.end; } }
  const LABEL = { 'private-key': 'PRIVATE_KEY', 'api-key': 'API_KEY', token: 'TOKEN', password: 'PASSWORD', email: 'EMAIL', card: 'CARD', phone: 'PHONE', nik: 'NIK', 'thai-id': 'THAI_ID' };
  const counters = {}, map = {}, seen = new Map(), counts = {};
  let out = '', last = 0;
  for (const f of kept) {
    const key = f.type + '|' + f.value;
    if (!seen.has(key)) {
      counters[f.type] = (counters[f.type] || 0) + 1;
      const ph = `[${LABEL[f.type]}_${counters[f.type]}]`;
      seen.set(key, ph); map[ph] = f.value;
    }
    f.placeholder = seen.get(key);
    counts[f.type] = (counts[f.type] || 0) + 1;
    out += src.slice(last, f.start) + f.placeholder;
    last = f.end;
  }
  out += src.slice(last);
  return {
    redacted: out, total: kept.length, counts, map,
    findings: kept.map((f) => ({ type: f.type, placeholder: f.placeholder, length: f.value.length })),
  };
}
export function restoreSecrets(text, map) {
  let out = String(text || '');
  for (const [ph, v] of Object.entries(map || {})) out = out.split(ph).join(v);
  return out;
}

// ---- Claude 5.6 request migration checker (2026-12-23 intel) ----
// Anthropic released Claude Opus 5.6 (claude-opus-5-6) and Sonnet 5.6
// (claude-sonnet-5-6) on 2026-12-21. Rules checked 2026-12-23 against
// platform.claude.com/docs/en/models/opus-5-6/migration-guide. Several
// of these already applied on 5.5; the checker only claims "this
// returns 400 on 5.6", not "new in 5.6". Text scan like
// scanRetiredModels: pasted JSON or code, runs locally, heuristic —
// a clean scan is not proof the request will succeed (data-retention,
// thinking-block binding and schema_enforcement_failed cannot be seen
// statically and are listed on the pages instead).
export const CLAUDE_56 = {
  opus: 'claude-opus-5-6', sonnet: 'claude-sonnet-5-6',
  opusInput: 4, opusOutput: 20, sonnetInput: 2, sonnetOutput: 10,
  opusMaxOutput: 128000, released: '2026-12-21', checked: '2026-12-23',
};

export function scanClaude56Request(text) {
  const src = String(text ?? '');
  const issues = [];
  const lineOf = (idx) => src.slice(0, idx).split('\n').length;
  const add = (code, level, detail, idx) => issues.push({ code, level, detail, line: lineOf(idx) });
  if (!src.trim()) return { issues: [{ code: 'empty', level: 'error', detail: '', line: 1 }], errors: 1, warnings: 0, ok: false, has56: false };
  // 1. Sampling parameters are rejected (400): remove them.
  for (const m of src.matchAll(/["']?(temperature|top_p|top_k)["']?\s*[:=]/g)) {
    add('sampling-param', 'error', m[1], m.index);
  }
  // 2. Forced tool use is rejected: tool_choice type any/tool -> auto.
  for (const m of src.matchAll(/["']?tool_choice["']?\s*[:=]\s*\{[^}]{0,160}?["']?type["']?\s*[:=]\s*["'](any|tool)["']/g)) {
    add('tool-choice-forced', 'error', m[1], m.index);
  }
  // 3a. Thinking cannot be disabled on 5.6; control depth with effort.
  for (const m of src.matchAll(/["']?thinking["']?\s*[:=]\s*\{[^}]{0,160}?["']?type["']?\s*[:=]\s*["']disabled["']/g)) {
    add('thinking-disabled', 'error', 'disabled', m.index);
  }
  // 3b. Legacy thinking budget is rejected: adaptive + effort instead.
  for (const m of src.matchAll(/["']?budget_tokens["']?\s*[:=]/g)) {
    add('thinking-budget', 'error', 'budget_tokens', m.index);
  }
  // 4. Assistant prefill: last message must not be role assistant.
  const roles = [...src.matchAll(/["']?role["']?\s*[:=]\s*["'](user|assistant|system)["']/g)];
  if (roles.length && roles[roles.length - 1][1] === 'assistant') {
    add('assistant-prefill', 'error', 'assistant', roles[roles.length - 1].index);
  }
  // 5. Nonstandard JSON Schema keywords (e.g. nullable) return 400.
  for (const m of src.matchAll(/["']?nullable["']?\s*[:=]/g)) {
    add('schema-nonstandard', 'error', 'nullable', m.index);
  }
  // 6. Old computer-use tool type must move to the toolset type.
  for (const m of src.matchAll(/computer_20251124/g)) {
    add('computer-tool-old', 'error', 'computer_20251124', m.index);
  }
  // 7. The 300K-output beta header does nothing on 5.6.
  for (const m of src.matchAll(/output-300k-2026-03-24/g)) {
    add('beta-header-300k', 'error', 'output-300k-2026-03-24', m.index);
  }
  // max_tokens above the Opus 5.6 standard output cap (128K) errors.
  for (const m of src.matchAll(/["']?max_tokens["']?\s*[:=]\s*(\d[\d_]*)/g)) {
    const v = Number(m[1].replaceAll('_', ''));
    if (v > CLAUDE_56.opusMaxOutput) add('max-tokens-over', 'warning', String(v), m.index);
  }
  // Older model IDs: suggest the 5.6 IDs. 5.6 IDs themselves pass.
  const oldId = /claude-(?:(?:opus|sonnet|haiku)-\d+(?:-\d+)?(?:-\d{8})?|\d(?:-\d)?-(?:opus|sonnet|haiku)(?:-\d{8})?|2(?:\.\d)?|instant-\d(?:\.\d)?)(?![A-Za-z0-9-])/g;
  for (const m of src.matchAll(oldId)) {
    if (/-(?:opus|sonnet|haiku)-5-6(?:-\d{8})?$/.test(m[0])) continue;
    add('old-model-id', 'warning', m[0], m.index);
  }
  issues.sort((a, b) => a.line - b.line);
  const errors = issues.filter((i) => i.level === 'error').length;
  return {
    issues, errors, warnings: issues.length - errors, ok: errors === 0,
    has56: /claude-(?:opus|sonnet)-5-6(?:-\d{8})?(?![A-Za-z0-9-])/.test(src),
  };
}
