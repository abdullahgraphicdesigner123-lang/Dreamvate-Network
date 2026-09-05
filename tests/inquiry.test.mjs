import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submitInquiry } from '../src/lib/inquiry.ts';

const data = { full_name: 'Test Person', email: 'test@example.com', message: 'A new website' };

test('submits the brief and accepts explicit API confirmation', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, '/api/leads');
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(options.body), data);
    return Response.json({ success: true }, { status: 201 });
  });
  await submitInquiry(data);
});

for (const [name, body] of [
  ['HTML fallback', '<html>Application shell</html>'],
  ['missing acknowledgement', '{}'],
  ['false acknowledgement', '{"success":false}'],
  ['null payload', 'null'],
]) {
  test(`rejects a 200 response containing ${name}`, async (t) => {
    t.mock.method(globalThis, 'fetch', async () => new Response(body));
    await assert.rejects(submitInquiry(data), /could not confirm your inquiry/);
  });
}

test('preserves a useful API validation error', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ error: 'Please provide a valid email.' }, { status: 400 }));
  await assert.rejects(submitInquiry(data), /valid email/);
});

test('rejects server errors even when success is present', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }, { status: 500 }));
  await assert.rejects(submitInquiry(data));
});

test('provides a direct-contact fallback after a network failure', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => { throw new TypeError('Failed to fetch'); });
  await assert.rejects(submitInquiry(data), /contact us directly before resending/);
});

test('aborts a stalled request and reports uncertain delivery', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(globalThis, 'fetch', async (_url, options) => new Promise((_resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
  }));
  const assertion = assert.rejects(submitInquiry(data), /request took too long/);
  t.mock.timers.tick(20_000);
  await assertion;
});
