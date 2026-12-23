const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const crypto = require('node:crypto');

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

const { TX3_LESSONS, taoDeTx3 } = require('../data/de-kiem-tra/thuong-xuyen-3.ts');
const {
  TX3_ID,
  TX3_COUNT,
  TX3_MC_COUNT,
  TX3_TF_COUNT,
  TX3_MINUTES,
  TX3_TAB,
  TX3_HEADERS,
  tinhDiemMotCauTfTx3,
  diemMcTx3,
  diemTx3,
} = require('../lib/tx3-config.ts');
const { tx3Access, tx3Deadline, tx3CanSubmit } = require('../lib/tx3-schedule.ts');
const { tronPhuongAn, phuThuocThuTu } = require('../lib/tron-phuong-an.ts');
const { docBaiNop } = require('../lib/submission-data.ts');
const { dungMienNopBai } = require('../lib/submission-origin.ts');

const mcBank = TX3_LESSONS.flatMap((l) => l.questions);
const tfBank = TX3_LESSONS.flatMap((l) => l.tf);
const levels = ['nhan-biet', 'thong-hieu', 'van-dung'];
const at = (time) => Date.parse('2026-12-23T' + time + '+07:00');

function validate(exam) {
  assert.equal(exam.mc.length, TX3_MC_COUNT);
  assert.equal(exam.tf.length, TX3_TF_COUNT);
  assert.equal(new Set(exam.mc.map((q) => q.id)).size, TX3_MC_COUNT);
  assert.equal(new Set(exam.tf.map((q) => q.id)).size, TX3_TF_COUNT);
  assert.equal(new Set(exam.tf.map((q) => q.lessonId)).size, 2);

  for (const level of levels) {
    assert.equal(exam.mc.filter((q) => q.difficulty === level).length, 4);
  }
  for (const lesson of TX3_LESSONS) {
    for (const level of levels) {
      assert.equal(exam.mc.filter((q) => q.lessonId === lesson.id && q.difficulty === level).length, 2);
    }
    const tfCount = exam.tf.filter((q) => q.lessonId === lesson.id).length;
    assert.ok(tfCount === 1 || tfCount === 2, `${lesson.id} must have 1 or 2 TF questions, got ${tfCount}`);
  }
  for (const q of exam.mc) {
    const original = mcBank.find((item) => item.id === q.id);
    assert.ok(original);
    assert.equal(q.code, original.code);
    assert.equal(q.shuffledOptions[q.correctIndex], original.options[original.answer]);
  }
  for (const q of exam.tf) {
    const original = tfBank.find((item) => item.id === q.id);
    assert.ok(original);
    assert.equal(q.statements.length, 4);
  }
}

test('classified questions & TF produce 1,000 balanced exams covering lessons 12-13', () => {
  assert.equal(TX3_LESSONS.length, 2);
  assert.equal(TX3_MC_COUNT, 12);
  assert.equal(TX3_TF_COUNT, 3);
  assert.equal(TX3_COUNT, 15);
  assert.equal(TX3_MINUTES, 15);
  assert.equal(new Set(mcBank.map((q) => q.id)).size, mcBank.length);
  assert.equal(new Set(tfBank.map((q) => q.id)).size, tfBank.length);

  const originalMc = JSON.stringify(mcBank);
  const originalTf = JSON.stringify(tfBank);
  const sets = new Set();
  const twoTfLessons = new Set();

  for (const lesson of TX3_LESSONS) {
    for (const level of levels) {
      assert.ok(lesson.questions.filter((q) => q.difficulty === level).length >= 4, `${lesson.id} needs >=4 ${level}`);
    }
    assert.ok(lesson.tf.length >= 4, `${lesson.id} needs >=4 TF`);
  }

  for (let i = 0; i < 1000; i++) {
    const exam = taoDeTx3();
    validate(exam);
    sets.add([...exam.mc.map((q) => q.id), ...exam.tf.map((q) => q.id)].sort().join(','));
    for (const lesson of TX3_LESSONS) {
      if (exam.tf.filter((q) => q.lessonId === lesson.id).length === 2) twoTfLessons.add(lesson.id);
    }
  }

  assert.ok(sets.size > 1);
  assert.equal(twoTfLessons.size, 2);
  assert.equal(JSON.stringify(mcBank), originalMc);
  assert.equal(JSON.stringify(tfBank), originalTf);
});

test('100 replacements keep matrix and exclude every MC & TF question from the previous exam', () => {
  let previous = taoDeTx3();
  for (let i = 0; i < 100; i++) {
    const ids = [...previous.mc.map((q) => q.id), ...previous.tf.map((q) => q.id)];
    const next = taoDeTx3(ids);
    validate(next);
    assert.ok(next.mc.every((q) => !ids.includes(q.id)));
    assert.ok(next.tf.every((q) => !ids.includes(q.id)));
    previous = next;
  }
});

test('all 24 option permutations preserve answers; position references stay fixed', () => {
  for (const q of mcBank) {
    assert.ok(levels.includes(q.difficulty), `${q.id} missing valid difficulty`);
    assert.equal(new Set(q.options).size, 4, `${q.id} has duplicate options`);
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

test('missing difficulty or TF pools fail before producing an incomplete exam', () => {
  const lesson = TX3_LESSONS[0];
  const savedQuestions = lesson.questions;
  const savedTf = lesson.tf;
  try {
    lesson.questions = savedQuestions.filter((q) => q.difficulty !== 'van-dung');
    assert.throws(() => taoDeTx3(), /thiếu câu/);
    lesson.questions = savedQuestions;
    lesson.tf = savedTf.slice(0, 2);
    assert.throws(() => taoDeTx3(), /thiếu câu đúng\/sai/);
  } finally {
    lesson.questions = savedQuestions;
    lesson.tf = savedTf;
  }
});

test('scoring combines 12 MC (7 pts total) and 3 TF (0.1/0.25/0.5/1.0 each)', () => {
  assert.equal(tinhDiemMotCauTfTx3(0), 0);
  assert.equal(tinhDiemMotCauTfTx3(1), 0.1);
  assert.equal(tinhDiemMotCauTfTx3(2), 0.25);
  assert.equal(tinhDiemMotCauTfTx3(3), 0.5);
  assert.equal(tinhDiemMotCauTfTx3(4), 1.0);
  assert.equal(diemTx3(0, [0, 0, 0]), 0);
  assert.equal(diemTx3(12, [1, 1, 1]), 10);
  assert.equal(diemTx3(12, [0, 0, 0]), 7);
  assert.equal(diemTx3(6, [1, 0.5, 0.25]), 5.25);
  assert.equal(diemTx3(10, [0.5, 0.25, 0.1]), 6.68);

  const possibleTfSums = [];
  const tfValues = [0, 0.1, 0.25, 0.5, 1.0];
  for (const a of tfValues) {
    for (const b of tfValues) {
      for (const c of tfValues) {
        possibleTfSums.push(Math.round((a + b + c) * 100) / 100);
      }
    }
  }
  for (let mc = 0; mc <= TX3_MC_COUNT; mc++) {
    const mcScore = diemMcTx3(mc);
    for (const tfSum of new Set(possibleTfSums)) {
      const expected = Math.round((mcScore + tfSum) * 100) / 100;
      assert.equal(diemTx3(mc, [tfSum, 0, 0]), expected, `mc=${mc}, tfSum=${tfSum}`);
    }
  }
});

test('TX3 is open 24/7 and /api/tx3/access validates time, input, and origin', async () => {
  for (const time of ['00:00:00', '07:05:00', '10:35:00', '15:18:00', '23:55:00']) {
    const now = at(time);
    assert.equal(tx3Access(now).open, true, time);
    assert.equal(tx3Deadline(now), now + TX3_MINUTES * 60_000, time);
    assert.equal(tx3CanSubmit(now), true, time);
  }
  assert.equal(
    dungMienNopBai(new Request('https://luyen-tin-12.vercel.app/api/nop-bai', { headers: { origin: 'https://luyen-tin-12.vercel.app' } }), {}),
    true
  );

  const savedNow = Date.now;
  const now = at('08:30:00');
  Date.now = () => now;
  const { GET, POST } = require('../app/api/tx3/access/route.ts');
  const call = async (body = { hoTen: 'Học Sinh Test', lop: '12A1' }, origin = 'https://luyen-tin-12.vercel.app') => {
    const r = await POST(
      new Request('https://luyen-tin-12.vercel.app/api/tx3/access', {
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
    assert.equal(good.data.deadline, now + TX3_MINUTES * 60_000);
    assert.equal(good.data.serverNow, now);
    assert.equal((await call(null)).status, 400);
    assert.equal((await call({ hoTen: 'A', lop: '1' })).status, 400);
    assert.equal((await call(undefined, 'https://foreign.invalid')).status, 403);
  } finally {
    Date.now = savedNow;
  }
});

const body = {
  hoTen: 'Học Sinh Test',
  lop: '12A1',
  baiId: TX3_ID,
  tenBai: 'Kiểm tra thường xuyên 3 — Tin học 12',
  dang: 'Thường xuyên',
  tongSoCau: 15,
  soCauDung: 12,
  diem: 6.68,
};

test('TX3 accepts decimal /10 with 15 questions while preserving TX2 and practice contracts', () => {
  assert.equal(docBaiNop(body).diem, 6.68);
  assert.equal(docBaiNop({ ...body, diem: 10 }).diem, 10);
  for (const bad of [
    null,
    [],
    { ...body, diem: 10.5 },
    { ...body, diem: -0.1 },
    { ...body, diem: NaN },
    { ...body, diem: Infinity },
    { ...body, tongSoCau: 18 },
    { ...body, dang: 'Thi thử' },
    { ...body, baiId: 'unknown' },
  ]) {
    assert.equal(docBaiNop(bad), null);
  }
  assert.equal(docBaiNop({ ...body, baiId: 'kiem-tra-tx2-12', tongSoCau: 18, diem: 8.25 }).diem, 8.25);
  assert.equal(docBaiNop({ ...body, baiId: 'bai-12', dang: 'Trắc nghiệm', tongSoCau: 16, diem: 88 }).diem, 88);
});

test('API submits TX3 via Apps Script webhook with tab TX3 and surfaces webhook errors as 502', async () => {
  const savedFetch = global.fetch;
  const savedSheetId = process.env.GOOGLE_SHEET_ID;
  delete process.env.GOOGLE_SHEET_ID;
  const received = [];
  let replyOk = true;
  global.fetch = async (url, init = {}) => {
    received.push({ url: String(url), payload: JSON.parse(init.body) });
    return Response.json(replyOk ? { ok: true } : { ok: false, error: 'Sheet busy' });
  };
  try {
    const { POST } = require('../app/api/nop-bai/route.ts');
    const call = async (b) => {
      const response = await POST(
        new Request('https://luyen-tin-12.vercel.app/api/nop-bai', {
          method: 'POST',
          headers: { origin: 'https://luyen-tin-12.vercel.app', 'content-type': 'application/json', 'x-forwarded-for': '192.0.2.101' },
          body: JSON.stringify(b),
        })
      );
      return { status: response.status, body: await response.json() };
    };
    const okRes = await call(body);
    assert.equal(okRes.status, 200);
    assert.equal(okRes.body.ok, true);
    assert.equal(received.length, 1);
    assert.equal(received[0].payload.baiId, TX3_ID);
    assert.equal(received[0].payload.tab, TX3_TAB);
    assert.equal(received[0].payload.tongSoCau, 15);
    assert.equal(received[0].payload.diem, 6.68);

    replyOk = false;
    const failRes = await call(body);
    assert.equal(failRes.status, 502);
    assert.equal(failRes.body.ok, false);
  } finally {
    global.fetch = savedFetch;
    if (savedSheetId === undefined) delete process.env.GOOGLE_SHEET_ID;
    else process.env.GOOGLE_SHEET_ID = savedSheetId;
  }
});

test('API writes /10 into a dedicated TX3 tab in Service Account fallback mode', async () => {
  const savedFetch = global.fetch;
  const keys = ['GOOGLE_SERVICE_ACCOUNT_EMAIL', 'GOOGLE_PRIVATE_KEY', 'GOOGLE_SHEET_ID'];
  const saved = keys.map((k) => process.env[k]);
  const { privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' },
  });
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL = 'test@example.invalid';
  process.env.GOOGLE_PRIVATE_KEY = privateKey;
  process.env.GOOGLE_SHEET_ID = 'mock-sheet';
  let tabExists = false;
  let header = [];
  const rows = [];
  global.fetch = async (url, init = {}) => {
    url = String(url);
    if (url.includes('oauth2.googleapis.com')) return Response.json({ access_token: 'mock', expires_in: 3600 });
    if (url.includes('?fields=')) return Response.json({ sheets: tabExists ? [{ properties: { title: TX3_TAB } }] : [] });
    if (url.endsWith(':batchUpdate')) {
      const payload = JSON.parse(init.body);
      assert.equal(payload.requests[0].addSheet.properties.title, TX3_TAB);
      tabExists = true;
      return Response.json({ replies: [{}] });
    }
    if (url.includes(':append')) {
      rows.push({ url, row: JSON.parse(init.body).values[0] });
      return Response.json({ updates: { updatedRows: 1 } });
    }
    if (init.method === 'PUT') {
      header = JSON.parse(init.body).values[0];
      return Response.json({ updatedRows: 1 });
    }
    return Response.json({ values: header.length ? [header] : [] });
  };
  try {
    const { POST } = require('../app/api/nop-bai/route.ts');
    const response = await POST(
      new Request('https://luyen-tin-12.vercel.app/api/nop-bai', {
        method: 'POST',
        headers: { origin: 'https://luyen-tin-12.vercel.app', 'content-type': 'application/json', 'x-forwarded-for': '192.0.2.102' },
        body: JSON.stringify(body),
      })
    );
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.equal(data.ok, true);
    assert.ok(tabExists);
    assert.deepEqual(header, TX3_HEADERS);
    assert.ok(decodeURIComponent(rows[0].url).includes("'TX3'!A:I"));
    assert.equal(rows[0].row[3], TX3_ID);
    assert.equal(rows[0].row[6], 6.68);
    assert.equal(rows[0].row[8], 15);
  } finally {
    global.fetch = savedFetch;
    keys.forEach((k, i) => {
      if (saved[i] === undefined) delete process.env[k];
      else process.env[k] = saved[i];
    });
  }
});
