// Static share/icon image emitted at build time (kept as text so it
// ships through the normal file-push flow; no binary in the repo).
const b64 = [
  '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',
  'RK5CYII=',
].join('');
export function GET() {
  return new Response(Buffer.from(b64, 'base64'), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
