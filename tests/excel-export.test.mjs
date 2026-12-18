import test from 'node:test';
import assert from 'node:assert/strict';

// Exercise the page handlers with synthetic inputs and no network or real clipboard.
async function converter(t) {
  const controls = new Map(), events = [], downloads = [];
  function element() {
    return {
      value: '', checked: true, handlers: {},
      addEventListener(type, fn) { this.handlers[type] = fn; },
      replaceChildren() {}, append() {}, remove() {}, focus() {}, select() {},
      click() { downloads.push(this.download); }
    };
  }
  function get(id) {
    if (!controls.has(id)) controls.set(id, element());
    return controls.get(id);
  }
  const browser = {clipboard: {async writeText() {}}};
  const globals = {
    document: {getElementById: get, createElement: element, body: element()},
    navigator: browser, window: {gtag: (...args) => events.push(args)}
  };
  for (const [key, value] of Object.entries(globals)) {
    const old = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {value, configurable: true});
    t.after(() => old ? Object.defineProperty(globalThis, key, old) : delete globalThis[key]);
  }
  await import('../src/scripts/excel-to-json.js?' + encodeURIComponent(t.name));
  const field = name => get('xj-' + name);
  const fire = (name, type = 'click') => field(name).handlers[type]();
  function paste(csv) {
    field('csv').value = csv;
    fire('csv', 'input');
    return fire('convert');
  }
  return {field, fire, paste, events, downloads, browser};
}

test('editing CSV invalidates preview, header toggle and both exports until reconversion', async t => {
  const {field, fire, paste, events, downloads} = await converter(t);
  await paste('Code\n0012');
  assert.deepEqual(JSON.parse(field('output').value), [{Code:'0012'}]);
  field('csv').value = 'Code\n0042';
  fire('csv', 'input');
  fire('headers', 'change');
  await fire('copy');
  fire('download');
  assert.equal(field('result').hidden, true);
  assert.equal(field('output').value, '');
  assert.deepEqual([events, downloads], [[], []]);
  await fire('convert');
  assert.deepEqual(JSON.parse(field('output').value), [{Code:'0042'}]);
  await fire('copy');
  fire('download');
  assert.deepEqual(downloads, ['kodatools-data.json']);
  assert.deepEqual(events, [['event', 'excel_json_copied']]);
});

test('late parsing and clipboard callbacks cannot restore stale state', async t => {
  const {field, fire, paste, browser, events} = await converter(t);
  const pending = paste('Code\n0012');
  fire('clear');
  await pending;
  assert.equal(field('result').hidden, true);
  await paste('Code\n0042');
  let finish;
  browser.clipboard.writeText = () => new Promise(resolve => { finish = resolve; });
  const copying = fire('copy');
  fire('csv', 'input');
  finish();
  await copying;
  assert.match(field('status').textContent, /CSV changed/);
  assert.deepEqual(events, []);
});

test('sample, empty, failed and opted-out exports send no conversion events', async t => {
  const {field, fire, paste, browser, events} = await converter(t);
  fire('sample');
  await fire('convert');
  await fire('copy');
  await paste('Code');
  await fire('copy');
  await paste('Code\n0012');
  browser.globalPrivacyControl = true;
  await fire('copy');
  browser.globalPrivacyControl = false;
  browser.doNotTrack = '1';
  await paste('Code\n0013');
  await fire('copy');
  browser.doNotTrack = '0';
  field('file').files = [new File(['Private\n0014'], 'private.csv')];
  await fire('file', 'change');
  browser.clipboard.writeText = async () => { throw new Error('denied'); };
  await fire('copy');
  assert.deepEqual(events, []);
  fire('download');
  fire('download');
  assert.deepEqual(events, [['event', 'excel_json_download_requested']]);
});
