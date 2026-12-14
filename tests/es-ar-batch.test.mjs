import test from 'node:test';
import assert from 'node:assert/strict';
import { amountInWordsEs, validateCurp, validateClabe } from '../src/lib/es-tools.js';
import { tafqit, zakat } from '../src/lib/ar-tools.js';
test('Spanish amount in words (RAE cases)',()=>{
  const cases=[[0,'cero pesos'],[1,'un peso'],[16,'dieciséis pesos'],[21,'veintiún pesos'],[31,'treinta y un pesos'],[100,'cien pesos'],[101,'ciento un pesos'],[500,'quinientos pesos'],[700,'setecientos pesos'],[900,'novecientos pesos'],[1000,'mil pesos'],[21000,'veintiún mil pesos'],[100000,'cien mil pesos'],[1000000,'un millón de pesos'],[1000500,'un millón quinientos pesos'],[2000000,'dos millones de pesos'],[1234567,'un millón doscientos treinta y cuatro mil quinientos sesenta y siete pesos'],[1.5,'un peso con cincuenta centavos'],[0.75,'cero pesos con setenta y cinco centavos']];
  for(const [n,exp] of cases) assert.equal(amountInWordsEs(n,'pesos'),exp,String(n));
  assert.equal(amountInWordsEs(21.20,'euros'),'veintiún euros con veinte céntimos');
});
test('CURP validation vectors',()=>{
  assert.equal(validateCurp('HEGG560427MVZRRL04').valid,true);
  assert.equal(validateCurp('GOMC850315HDFMNR07').valid,true);
  assert.equal(validateCurp('LOPA900101HDFRRN07').valid,true);
  assert.equal(validateCurp('HEGG560427MVZRRL05').valid,false);
  assert.equal(validateCurp('SHORT').valid,false);
});
test('CLABE validation vectors',()=>{
  assert.equal(validateClabe('032180000118359719').valid,true);
  assert.equal(validateClabe('012180000123456782').valid,true);
  assert.equal(validateClabe('032180000118359710').valid,false);
});
test('Arabic tafqit cases',()=>{
  const cases=[[1,'ريال سعودي واحد'],[2,'ريالان سعوديان'],[3,'ثلاثة ريالات سعودية'],[10,'عشرة ريالات سعودية'],[11,'أحد عشر ريالاً سعودياً'],[21,'واحد وعشرون ريالاً سعودياً'],[100,'مائة ريال سعودي'],[200,'مائتا ريال سعودي'],[1000,'ألف ريال سعودي'],[2000,'ألفا ريال سعودي'],[3000,'ثلاثة آلاف ريال سعودي'],[11000,'أحد عشر ألف ريال سعودي'],[100000,'مائة ألف ريال سعودي'],[1000000,'مليون ريال سعودي'],[0.05,'خمس هللات'],[0.01,'هللة واحدة']];
  for(const [n,exp] of cases) assert.equal(tafqit(n),exp,String(n));
});
test('Zakat vectors',()=>{
  const r=zakat({cash:100000,goldPrice:250,silverPrice:3});
  assert.equal(r.nisab,1785); assert.equal(r.amount,2500);
  assert.equal(zakat({cash:1000,goldPrice:250,silverPrice:3}).amount,0);
  const g=zakat({goldGrams:100,goldKarat:21,goldPrice:250,silverPrice:3});
  assert.ok(Math.abs(g.pureGold-87.5)<1e-9); assert.ok(Math.abs(g.goldValue-21875)<0.01);
});
