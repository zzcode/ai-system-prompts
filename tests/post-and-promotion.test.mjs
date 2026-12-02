import assert from 'node:assert/strict';
import test from 'node:test';
import { postHoleEstimate } from '../src/lib/materials.js';
import { estimatePlan, parseSavedPlan } from '../src/lib/material-plan.js';
import { estimatePromotion } from '../src/lib/promotion.js';

const fence = {kind:'fence',label:'Fence posts',product:'Concrete mix',values:[10,24,3.5,6,10,0],bagSize:80,yield:0.6,unitPrice:5};
test('six square posts use eleven whole bags, preserving the item on reload', () => {
  const group = estimatePlan([fence]).groups[0];
  assert.equal(group.quantity,11);
  assert.equal(group.cost,55);
  assert.deepEqual(parseSavedPlan(JSON.stringify({version:1,title:'Test',items:[fence]})).items,[fence]);
});
test('reject impossible geometry and combine matching slab and post purchases', () => {
  assert.equal(postHoleEstimate(4,24,3.5,6,0,0),null);
  assert.ok(postHoleEstimate(4,24,3.5,6,0,1));
  assert.equal(postHoleEstimate(10,24,3.5,1.5,0,0),null);
  const slab = {...fence,kind:'concrete',values:[1,1,1,0]};
  const groups = estimatePlan([slab,fence]).groups;
  assert.equal(groups.length,1);
  assert.equal(groups[0].quantity,11);
});
const item = {price:30,rate:15,cost:12,ship:4,other:0.5,promo:0,target:2,conversion:8};
test('ACoS uses the actual price and maximum CPC rounds down to a whole-cent bid', () => {
  assert.equal(estimatePromotion(item,0,3).acos,30);
  const deal = estimatePromotion(item,3,3);
  assert.equal(deal.acos.toFixed(2),'23.89');
  assert.equal(deal.cpc,0.51);
  assert.equal(estimatePromotion({...item,promo:1},3,3).cpc,0.43);
});
test('zero sales, negative margin, zero conversion and previous products without conversion', () => {
  assert.equal(estimatePromotion(item,30,0).acos,null);
  assert.equal(estimatePromotion({...item,cost:100},3,0).cpc,null);
  assert.equal(estimatePromotion({...item,conversion:0},3,0).cpc,0);
  assert.equal(estimatePromotion({...item,conversion:undefined},3,0).cpc,null);
});
