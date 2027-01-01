import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SALARY_GRADE_2027, SALARY_GRADE_2026_STEP1, salaryGrade2027 } from '../src/lib/ph-payroll.js';

// Salary Grade 2027 (EO 64 s.2024 fourth tranche, effective 2027-01-01).
// Table cross-checked cell by cell 2027-01-01 across two independent
// reproductions of the EO 64 schedule (identical, 258 cells).
test('SG 2027 anchors: SG1, SG11 Teacher I, SG33 President', () => {
  assert.equal(SALARY_GRADE_2027[0][0], 15208);
  assert.equal(SALARY_GRADE_2027[10][0], 33387);
  assert.equal(SALARY_GRADE_2027[10][7], 35292);
  assert.equal(SALARY_GRADE_2027[32][0], 459469);
  assert.equal(SALARY_GRADE_2027[32][1], 472641);
  assert.equal(SALARY_GRADE_2026_STEP1[0], 14634);
  assert.equal(SALARY_GRADE_2026_STEP1[10], 31705);
  assert.equal(SALARY_GRADE_2026_STEP1[32], 449157);
});

test('SG 2027 shape: 33 grades, SG33 two steps, 258 cells, monotonic', () => {
  assert.equal(SALARY_GRADE_2027.length, 33);
  assert.equal(SALARY_GRADE_2026_STEP1.length, 33);
  assert.equal(SALARY_GRADE_2027[32].length, 2);
  assert.equal(SALARY_GRADE_2027.flat().length, 258);
  for (const row of SALARY_GRADE_2027) {
    if (row.length !== 2) assert.equal(row.length, 8);
    for (let i = 1; i < row.length; i++) assert.ok(row[i] > row[i - 1], 'steps increase');
  }
  for (let g = 1; g < 33; g++) {
    assert.ok(SALARY_GRADE_2027[g][0] > SALARY_GRADE_2027[g - 1][0], 'Step 1 increases by grade');
    assert.ok(SALARY_GRADE_2027[g][0] > SALARY_GRADE_2026_STEP1[g], '2027 Step 1 above 2026');
  }
  // SG 7 cells where a third reproduction differed by PHP 10 (not used).
  assert.equal(SALARY_GRADE_2027[6][1], 22024);
  assert.equal(SALARY_GRADE_2027[6][5], 22683);
});

test('salaryGrade2027 calculator: annual, Step 1 comparison, clamping', () => {
  const t = salaryGrade2027({ grade: 11, step: 1 });
  assert.equal(t.monthly, 33387);
  assert.equal(t.annual, 400644);
  assert.equal(t.step1Increase, 1682);
  assert.ok(Math.abs(t.step1Pct - 5.3) < 0.05);
  assert.equal(t.position, 'Teacher I');
  const p = salaryGrade2027({ grade: 33, step: 8 });
  assert.equal(p.step, 2);
  assert.equal(p.monthly, 472641);
  assert.equal(salaryGrade2027({ grade: 15, step: 1 }).position, 'Nurse I');
});

test('salary-grade-2027 page registered and interlinked', () => {
  const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  assert.ok(read('src/data/sitemap-pages.js').includes("'/ph/salary-grade-2027'"));
  assert.ok(read('src/data/site-index.js').includes("'/ph/salary-grade-2027'"));
  assert.ok(read('src/data/search-focus.js').includes("'/ph/salary-grade-2027': '2027-01-01'"));
  assert.ok(read('src/lib/market-nav.js').includes("'/ph/salary-grade-2027'"));
  assert.ok(read('src/pages/ph/index.astro').includes("'/ph/salary-grade-2027'"));
  for (const f of ['salary-calculator', 'contributions-calculator', 'minimum-wage', '13th-month-pay-calculator']) {
    assert.ok(read(`src/pages/ph/${f}.astro`).includes('href="/ph/salary-grade-2027"'), `${f} links in`);
  }
  const page = read('src/pages/ph/salary-grade-2027.astro');
  for (const href of ['/ph/salary-calculator', '/ph/contributions-calculator', '/ph/13th-month-pay-calculator', '/ph/minimum-wage']) {
    assert.ok(page.includes(`href="${href}"`), `page links to ${href}`);
  }
  assert.ok(page.includes('₱33,387') && page.includes('Executive Order No. 64'));
});
