import test from 'node:test';
import assert from 'node:assert/strict';
import { MARKET_NAV, marketNavFor } from '../src/lib/market-nav.js';

test('dynamic nav: every market has hub + own clusters only', () => {
  for (const [market, nav] of Object.entries(MARKET_NAV)) {
    assert.ok(nav.hub.startsWith('/'), market);
    assert.ok(nav.primary.length >= 4 && nav.primary.length <= 4, market);
    for (const item of [...nav.primary, ...nav.topics]) {
      if (market === 'us') assert.ok(!/^\/(ph|th|es|ar|uk|ng|ke|id)\//.test(item.href), item.href);
      else assert.ok(item.href.startsWith(`/${market}/`), `${market}: ${item.href}`);
      assert.ok(item.label.length > 1, item.href);
    }
  }
  assert.equal(marketNavFor('es').primary[0].label, 'Factura');
  assert.equal(marketNavFor('th').primary[0].label, 'QR พร้อมเพย์');
  assert.equal(marketNavFor('xx'), MARKET_NAV.us);
});
