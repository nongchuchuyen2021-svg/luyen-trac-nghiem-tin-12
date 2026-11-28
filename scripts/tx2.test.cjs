const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function(name, ...args) { return resolve.call(this, name.startsWith('@/') ? path.join(root, name.slice(2)) : name, ...args); };
require.extensions['.ts'] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText, file);

const { TX2_LESSONS, taoDeTx2 } = require('../data/de-kiem-tra/thuong-xuyen-2.ts');
const { TX2_ID, TX2_COUNT, TX2_MC_COUNT, TX2_TF_COUNT, TX2_MINUTES, TX2_HEADERS, tinhDiemMotCauTfTx2, diemTx2 } = require('../lib/tx2-config.ts');
const { tronPhuongAn, phuThuocThuTu } = require('../lib/tron-phuong-an.ts');
const { soGiayTx2ConLai, theoDoiTabTx2 } = require('../lib/tx2-visibility.ts');
const { docBaiNop } = require('../lib/submission-data.ts');
const { dungMienNopBai } = require('../lib/submission-origin.ts');

const mcBank = TX2_LESSONS.flatMap(l => l.questions);
const tfBank = TX2_LESSONS.flatMap(l => l.tf);
const levels = ['nhan-biet', 'thong-hieu', 'van-dung'];

function validate(exam) {
  assert.equal(exam.mc.length, TX2_MC_COUNT);
  assert.equal(exam.tf.length, TX2_TF_COUNT);
  assert.equal(new Set(exam.mc.map(q => q.id)).size, TX2_MC_COUNT);
  assert.equal(new Set(exam.tf.map(q => q.id)).size, TX2_TF_COUNT);
  assert.equal(new Set(exam.tf.map(q => q.lessonId)).size, TX2_TF_COUNT);

  for (const [level, count] of [['nhan-biet', 6], ['thong-hieu', 5], ['van-dung', 5]]) {
    assert.equal(exam.mc.filter(q => q.difficulty === level).length, count);
  }
  for (const lesson of TX2_LESSONS) {
    assert.ok(exam.mc.filter(q => q.lessonId === lesson.id && q.difficulty === 'nhan-biet').length >= 1);
    assert.equal(exam.mc.filter(q => q.lessonId === lesson.id && q.difficulty === 'thong-hieu').length, 1);
    assert.equal(exam.mc.filter(q => q.lessonId === lesson.id && q.difficulty === 'van-dung').length, 1);
  }
  for (const q of exam.mc) {
    const original = mcBank.find(item => item.id === q.id);
    assert.ok(original);
    assert.equal(q.code, original.code);
    assert.equal(q.shuffledOptions[q.correctIndex], original.options[original.answer]);
  }
  for (const q of exam.tf) {
    const original = tfBank.find(item => item.id === q.id);
    assert.ok(original);
    assert.equal(q.statements.length, 4);
  }
}

test('classified questions & TF produce 1,000 balanced exams covering lessons 7-11', () => {
  assert.equal(TX2_LESSONS.length, 5);
  assert.equal(TX2_COUNT, 18);
  assert.equal(TX2_MINUTES, 20);
  assert.equal(new Set(mcBank.map(q => q.id)).size, mcBank.length);
  assert.equal(new Set(tfBank.map(q => q.id)).size, tfBank.length);

  const originalMc = JSON.stringify(mcBank);
  const originalTf = JSON.stringify(tfBank);
  const sets = new Set();
  const applicationLessons = new Set();
  const tfLessonsSeen = new Set();

  for (const lesson of TX2_LESSONS) {
    for (const level of levels) {
      assert.ok(lesson.questions.filter(q => q.difficulty === level).length >= 2, `${lesson.id} needs >=2 ${level}`);
    }
    assert.ok(lesson.tf.length >= 2, `${lesson.id} needs >=2 TF`);
  }

  for (let i = 0; i < 1000; i++) {
    const exam = taoDeTx2();
    validate(exam);
    sets.add([...exam.mc.map(q => q.id), ...exam.tf.map(q => q.id)].sort().join(','));
    for (const q of exam.mc) if (q.difficulty === 'van-dung') applicationLessons.add(q.lessonId);
    for (const q of exam.tf) tfLessonsSeen.add(q.lessonId);
  }

  assert.ok(sets.size > 1);
  assert.equal(applicationLessons.size, 5);
  assert.equal(tfLessonsSeen.size, 5);
  assert.equal(JSON.stringify(mcBank), originalMc);
  assert.equal(JSON.stringify(tfBank), originalTf);
});

test('100 replacements keep matrix and exclude every MC & TF question from the previous exam', () => {
  let previous = taoDeTx2();
  for (let i = 0; i < 100; i++) {
    const ids = [...previous.mc.map(q => q.id), ...previous.tf.map(q => q.id)];
    const next = taoDeTx2(ids);
    validate(next);
    assert.ok(next.mc.every(q => !ids.includes(q.id)));
    assert.ok(next.tf.every(q => !ids.includes(q.id)));
    previous = next;
  }
});

test('all 24 option permutations preserve answers; position references stay fixed', () => {
  for (const q of mcBank) {
    assert.ok(levels.includes(q.difficulty));
    assert.equal(new Set(q.options).size, 4);
    if (phuThuocThuTu(q)) {
      assert.deepEqual(tronPhuongAn(q).shuffledOptions, q.options);
      continue;
    }
    const permutations = new Set();
    for (let a = 0; a < 4; a++) {
      for (let b = 0; b < 3; b++) {
        for (let c = 0; c < 2; c++) {
          const values = [(a + 0.5) / 4, (b + 0.5) / 3, (c + 0.5) / 2];
          const result = tronPhuongAn(q, () => values.shift());
          assert.equal(result.shuffledOptions[result.correctIndex], q.options[q.answer]);
          permutations.add(JSON.stringify(result.shuffledOptions));
        }
      }
    }
    assert.equal(permutations.size, 24);
  }
});

test('scoring combines 16 MC (0.5 each) and 2 TF (0.1/0.25/0.5/1.0)', () => {
  assert.equal(tinhDiemMotCauTfTx2(0), 0);
  assert.equal(tinhDiemMotCauTfTx2(1), 0.1);
  assert.equal(tinhDiemMotCauTfTx2(2), 0.25);
  assert.equal(tinhDiemMotCauTfTx2(3), 0.5);
  assert.equal(tinhDiemMotCauTfTx2(4), 1.0);
  assert.equal(diemTx2(16, [1, 1]), 10);
  assert.equal(diemTx2(12, [0.5, 0.25]), 6.75);
});

test('tab changes fire once per transition, clean up and use real deadlines', () => {
  const listeners = new Set(), events = [];
  const doc = { hidden: false, addEventListener: (type, fn) => listeners.add(fn), removeEventListener: (type, fn) => listeners.delete(fn) };
  const stop = theoDoiTabTx2(doc, v => events.push(v));
  const emit = () => [...listeners].forEach(fn => fn());
  emit(); doc.hidden = true; emit(); emit(); doc.hidden = false; emit();
  assert.deepEqual(events, [true, false]);
  stop(); doc.hidden = true; emit();
  assert.equal(events.length, 2);
  assert.equal(listeners.size, 0);
  assert.equal(soGiayTx2ConLai(1201000, 1000), 1200);
  assert.equal(soGiayTx2ConLai(1201000, 61000), 1140);
  assert.equal(soGiayTx2ConLai(1201000, 1201001), 0);
});

test('missing difficulty pools fail before producing an incomplete exam', () => {
  const lesson = TX2_LESSONS[0], saved = lesson.questions;
  try {
    lesson.questions = saved.filter(q => q.difficulty !== 'van-dung');
    assert.throws(() => taoDeTx2(), /thiếu câu/);
  } finally {
    lesson.questions = saved;
  }
});

const body = { hoTen: 'Học Sinh Test', lop: '12A1', baiId: TX2_ID, tenBai: 'TX2 Tin học 12', dang: 'Thường xuyên', tongSoCau: 18, soCauDung: 15, diem: 8.25 };

test('TX2 accepts decimal /10 while preserving integer /100 practice scores', () => {
  assert.equal(docBaiNop(body).diem, 8.25);
  assert.equal(docBaiNop({ ...body, diem: 6.85 }).diem, 6.85);
  for (const bad of [null, [], { ...body, diem: 10.5 }, { ...body, diem: -0.1 }, { ...body, diem: NaN }, { ...body, diem: Infinity }, { ...body, tongSoCau: 15 }, { ...body, dang: 'Thi thử' }, { ...body, baiId: 'unknown' }]) {
    assert.equal(docBaiNop(bad), null);
  }
  assert.equal(docBaiNop({ ...body, baiId: 'bai-07', dang: 'Trắc nghiệm', diem: 93 }).diem, 93);
});

test('same-site and configured origins pass, unrelated and null origins fail', () => {
  for (const host of ['luyen-trac-nghiem-tin-12.vercel.app', 'school.example', 'preview-123.vercel.app']) {
    assert.equal(dungMienNopBai(new Request('https://' + host + '/api/nop-bai', { headers: { origin: 'https://' + host } }), {}), true);
  }
  for (const origin of ['null', 'bad url', 'https://unrelated.example']) {
    assert.equal(dungMienNopBai(new Request('https://school.example/api/nop-bai', { headers: { origin } }), {}), false);
  }
});

test('API writes /10 into a dedicated TX2 tab; classroom IPs work; failures stay errors', async () => {
  const originalNow = Date.now;
  Date.now = () => Date.parse('2026-11-28T08:00:00+07:00');
  const savedFetch = global.fetch, keys = ['GOOGLE_SERVICE_ACCOUNT_EMAIL', 'GOOGLE_PRIVATE_KEY', 'GOOGLE_SHEET_ID'], saved = keys.map(k => process.env[k]);
  const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL = 'test@example.invalid';
  process.env.GOOGLE_PRIVATE_KEY = privateKey;
  process.env.GOOGLE_SHEET_ID = 'mock-sheet';
  let tabExists = false, header = [], failAppend = false;
  const rows = [];
  global.fetch = async (url, init = {}) => {
    url = String(url);
    if (url.includes('oauth2.googleapis.com')) return Response.json({ access_token: 'mock', expires_in: 3600 });
    if (url.includes('?fields=')) return Response.json({ sheets: tabExists ? [{ properties: { title: 'TX2' } }] : [] });
    if (url.endsWith(':batchUpdate')) { tabExists = true; return Response.json({ replies: [{}] }); }
    if (url.includes(':append')) { if (failAppend) return new Response('failed', { status: 503 }); rows.push({ url, row: JSON.parse(init.body).values[0] }); return Response.json({ updates: { updatedRows: 1 } }); }
    if (init.method === 'PUT') { header = JSON.parse(init.body).values[0]; return Response.json({ updatedRows: 1 }); }
    return Response.json({ values: header.length ? [header] : [] });
  };
  try {
    const { POST } = require('../app/api/nop-bai/route.ts');
    const call = async (b, origin = 'https://school.example') => {
      const response = await POST(new Request('https://school.example/api/nop-bai', { method: 'POST', headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': '192.0.2.100' }, body: JSON.stringify(b) }));
      return { status: response.status, body: await response.json() };
    };
    assert.equal((await call(body, 'https://attacker.example')).status, 403);
    assert.equal((await call(null)).status, 400);
    assert.equal(rows.length, 0);
    const first = await call(body);
    assert.equal(first.status, 200);
    assert.equal(first.body.ok, true);
    assert.ok(tabExists);
    assert.deepEqual(header, TX2_HEADERS);
    assert.ok(decodeURIComponent(rows[0].url).includes("'TX2'!A:I"));
    assert.equal(rows[0].row[6], 8.25);
  } finally {
    Date.now = originalNow;
    global.fetch = savedFetch;
    keys.forEach((k, i) => { if (saved[i] === undefined) delete process.env[k]; else process.env[k] = saved[i]; });
  }
});
