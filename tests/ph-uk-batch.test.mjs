import test from 'node:test';
import assert from 'node:assert/strict';
import { salaryBreakdown, thirteenthMonth, annualIncomeTax } from '../src/lib/ph-payroll.js';
import { poundsWords, statutoryMaternityPay } from '../src/lib/uk-tools.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<0.01,`${a} != ${b}`);
test('PH salary breakdown spec cases',()=>{
  near(salaryBreakdown(15000).net,13675); near(salaryBreakdown(20000).net,18300);
  near(salaryBreakdown(25000).net,22611.25); near(salaryBreakdown(30000).net,26542.50);
  near(salaryBreakdown(50000).net,42231.67); near(salaryBreakdown(100000).net,79787.50);
  near(salaryBreakdown(8000).net,7190); near(salaryBreakdown(1500).pagIbig,15);
  near(salaryBreakdown(20300).sssEmployee,1025); near(salaryBreakdown(4000).sssEmployee,250);
});
test('13th month',()=>{
  near(thirteenthMonth(360000).pay,30000); near(thirteenthMonth(180000).pay,15000);
  const r=thirteenthMonth(1200000); near(r.pay,100000); near(r.taxable,10000);
  near(thirteenthMonth(600000,20000).taxable,0); near(thirteenthMonth(285000).pay,23750);
});
test('TRAIN tax',()=>{
  near(annualIncomeTax(250000),0); near(annualIncomeTax(300000),7500);
  near(annualIncomeTax(600000),62500); near(annualIncomeTax(1000000),152500);
  near(annualIncomeTax(10000000),2902500);
});
test('UK pounds words',()=>{
  assert.equal(poundsWords(0.99),'Ninety-nine pence only');
  assert.equal(poundsWords(1.01),'One pound and one penny only');
  assert.equal(poundsWords(342.50),'Three hundred and forty-two pounds and fifty pence only');
  assert.equal(poundsWords(2050),'Two thousand and fifty pounds only');
  assert.equal(poundsWords(2500),'Two thousand five hundred pounds only');
  assert.equal(poundsWords(1000001.10),'One million and one pounds and ten pence only');
});
test('UK SMP',()=>{
  near(statutoryMaternityPay(30000/52).total,9527.94);
  near(statutoryMaternityPay(20000/52).total,8489.46);
  near(statutoryMaternityPay(129).total,4527.90);
  near(statutoryMaternityPay(600).total,9652.56);
});
