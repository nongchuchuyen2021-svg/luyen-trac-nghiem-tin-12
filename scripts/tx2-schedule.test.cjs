const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) {
  return resolve.call(this, name.startsWith('@/') ? path.join(root, name.slice(2)) : name, ...args);
};
require.extensions['.ts'] = (mod, file) =>
  mod._compile(
    ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    }).outputText,
    file
  );

const { tx2Access, tx2Deadline, tx2CanSubmit } = require('../lib/tx2-schedule.ts');
const at = (time) => Date.parse('2026-11-30T' + time + '+07:00');

test('TX2 is open 24/7 and gives full 15-minute deadline', () => {
  for (const time of ['00:00:00', '07:05:00', '10:35:00', '15:18:00', '23:55:00']) {
    const now = at(time);
    assert.equal(tx2Access(now).open, true, time);
    assert.equal(tx2Deadline(now), now + 15 * 60_000, time);
    assert.equal(tx2CanSubmit(now), true, time);
  }
});

test('start API uses server time and validates origins and student identity', async () => {
  const savedNow = Date.now;
  let now = at('15:18:00');
  Date.now = () => now;
  const { GET, POST } = require('../app/api/tx2/access/route.ts');
  const call = async (body = { hoTen: 'Học Sinh Test', lop: '12A1' }, origin = 'https://school.example') => {
    const r = await POST(
      new Request('https://school.example/api/tx2/access', {
        method: 'POST',
        headers: { origin },
        body: JSON.stringify(body),
      })
    );
    return { status: r.status, data: await r.json() };
  };
  try {
    const status = await GET();
    assert.match(status.headers.get('Cache-Control'), /no-store/);
    assert.equal((await status.json()).open, true);
    const good = await call();
    assert.equal(good.status, 200);
    assert.equal(good.data.deadline, at('15:33:00'));
    assert.equal(good.data.serverNow, now);
    assert.equal((await call(null)).status, 400);
    assert.equal((await call({ hoTen: 'A', lop: '1' })).status, 400);
    assert.equal((await call(undefined, 'https://foreign.invalid')).status, 403);
  } finally {
    Date.now = savedNow;
  }
});

test('submission API accepts TX2 at any hour', async () => {
  const savedNow = Date.now;
  const savedFetch = global.fetch;
  let now = at('15:18:00');
  let writes = 0;
  Date.now = () => now;
  global.fetch = async () => {
    writes++;
    return Response.json({ ok: true });
  };
  const { POST } = require('../app/api/nop-bai/route.ts');
  const body = {
    hoTen: 'Kiểm Tra Lịch',
    lop: '12A1',
    baiId: 'kiem-tra-tx2-12',
    tenBai: 'Kiểm tra thường xuyên 2',
    dang: 'Thường xuyên',
    diem: 10,
    soCauDung: 18,
    tongSoCau: 18,
  };
  const call = async (b = body) =>
    POST(
      new Request('https://school.example/api/nop-bai', {
        method: 'POST',
        headers: { origin: 'https://school.example' },
        body: JSON.stringify(b),
      })
    );
  try {
    assert.equal((await call()).status, 200);
    assert.equal(writes, 1);
    now = at('22:00:00');
    assert.equal((await call()).status, 200);
    assert.equal(writes, 2);
  } finally {
    Date.now = savedNow;
    global.fetch = savedFetch;
  }
});
