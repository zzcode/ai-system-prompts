import test from 'node:test';
import assert from 'node:assert/strict';
import { CO_2026, commercialDays, liquidacionColombia, indemnizacion, primaServicios } from '../src/lib/co-tools.js';

test('CO 2026 parameters', () => {
  assert.equal(CO_2026.smmlv, 1750905);
  assert.equal(CO_2026.auxilioTransporte, 249095);
  assert.equal(CO_2026.smmlv + CO_2026.auxilioTransporte, 2000000);
  assert.equal(CO_2026.auxilioCap, 3501810);
  assert.equal(CO_2026.indemnizacionThreshold, 17509050);
});

test('commercial days (360-day year, inclusive)', () => {
  assert.equal(commercialDays('2026-01-01', '2026-12-31'), 360);
  assert.equal(commercialDays('2026-01-01', '2026-06-30'), 180);
  assert.equal(commercialDays('2026-07-01', '2026-09-30'), 90);
  assert.equal(commercialDays('2025-12-01', '2026-11-30'), 360);
  assert.equal(commercialDays('2026-12-31', '2026-01-01'), 0);
  assert.equal(commercialDays('bad', '2026-01-01'), 0);
});

// Spec example A: salario mínimo, año completo, renuncia.
test('A: salario mínimo año completo renuncia', () => {
  const r = liquidacionColombia({
    salarioMensual: 1750905, fechaIngreso: '2026-01-01', fechaRetiro: '2026-12-31',
    motivo: 'renuncia',
  });
  assert.equal(r.basePrestacional, 2000000);
  assert.equal(r.diasCesantias, 360);
  assert.equal(r.diasPrima, 180);
  assert.equal(r.cesantias, 2000000);
  assert.equal(r.interesesCesantias, 240000);
  assert.equal(r.prima, 1000000);
  assert.equal(r.vacaciones, 875453);
  assert.equal(r.indemnizacion, 0);
  assert.equal(r.total, 4115453);
});

// Spec example B: $2.500.000, semestre, 15 días sin pagar.
test('B: $2.500.000 semestre renuncia con salario pendiente', () => {
  const r = liquidacionColombia({
    salarioMensual: 2500000, fechaIngreso: '2026-01-01', fechaRetiro: '2026-06-30',
    motivo: 'renuncia', diasSalarioSinPagar: 15,
  });
  assert.equal(r.basePrestacional, 2749095);
  assert.equal(r.cesantias, 1374548);
  assert.equal(r.interesesCesantias, 82473);
  assert.equal(r.prima, 1374548);
  assert.equal(r.vacaciones, 625000);
  assert.equal(r.salarioPendiente, 1250000);
  assert.equal(r.auxilioPendiente, 0);
  assert.equal(r.total, 4706569);
});

// Spec example C: despido sin justa causa, 3,5 años, vacaciones pendientes 15.
test('C: despido sin justa causa 3,5 años', () => {
  const r = liquidacionColombia({
    salarioMensual: 3000000, fechaIngreso: '2023-07-01', fechaRetiro: '2026-12-31',
    motivo: 'despido-sin-justa', tipoContrato: 'indefinido',
    diasVacacionesPendientes: 15,
  });
  assert.equal(r.diasServicio, 1260);
  assert.equal(r.diasCesantias, 360);
  assert.equal(r.diasPrima, 180);
  assert.equal(r.cesantias, 3249095);
  assert.equal(r.interesesCesantias, 389891);
  assert.equal(r.prima, 1624548);
  assert.equal(r.vacaciones, 1500000);
  assert.equal(r.diasIndemnizacion, 80);
  assert.equal(r.indemnizacion, 8000000);
  assert.equal(r.total, 14763534);
});

// Spec D: indemnización branches.
test('D: indemnización fijo / alto salario / obra mínimo', () => {
  const fijo = indemnizacion({ salarioMensual: 2000000, tipoContrato: 'fijo', diasRestantes: 90 });
  assert.equal(fijo.diasIndemnizacion, 90);
  assert.equal(fijo.monto, 6000000);
  const alto = indemnizacion({ salarioMensual: 18000000, tipoContrato: 'indefinido', anosServicio: 2 });
  assert.equal(alto.diasIndemnizacion, 35);
  assert.equal(alto.monto, 21000000);
  const obra = indemnizacion({ salarioMensual: 2000000, tipoContrato: 'obra', diasRestantes: 5 });
  assert.equal(obra.diasIndemnizacion, 15);
  assert.equal(obra.monto, 1000000);
  // Under one year, indefinido still pays the full first-year tranche.
  const corto = indemnizacion({ salarioMensual: 2000000, tipoContrato: 'indefinido', diasServicio: 180 });
  assert.equal(corto.diasIndemnizacion, 30);
});

// Spec E: boundaries.
test('E: auxilio cap, 10 SMMLV tranche, vacaciones floor, period starts', () => {
  assert.equal(primaServicios({ salarioMensual: 3501810 }).auxilio, 249095);
  assert.equal(primaServicios({ salarioMensual: 3501811 }).auxilio, 0);
  assert.equal(primaServicios({ salarioMensual: 1750905, diasSemestre: 180 }).prima, 1000000);
  assert.equal(primaServicios({ salarioMensual: 1750905, diasSemestre: 90 }).prima, 500000);
  const umbral = indemnizacion({ salarioMensual: 17509050, tipoContrato: 'indefinido', anosServicio: 1 });
  assert.equal(umbral.diasIndemnizacion, 20);
  const bajoUmbral = indemnizacion({ salarioMensual: 17509049, tipoContrato: 'indefinido', anosServicio: 1 });
  assert.equal(bajoUmbral.diasIndemnizacion, 30);
  // Vacaciones disfrutadas beyond accrual floor at 0, never negative.
  const vac = liquidacionColombia({
    salarioMensual: 2000000, fechaIngreso: '2026-01-01', fechaRetiro: '2026-06-30',
    diasVacacionesDisfrutados: 30,
  });
  assert.equal(vac.vacaciones, 0);
  // Retiro en enero: cesantías/prima count only from Jan 1 of retiro year.
  const enero = liquidacionColombia({
    salarioMensual: 1750905, fechaIngreso: '2024-03-01', fechaRetiro: '2026-01-31',
  });
  assert.equal(enero.diasCesantias, 30); // commercial month caps at 30
  assert.equal(enero.diasPrima, 30);
  // Despido con justa causa / fin de plazo: no indemnización.
  for (const motivo of ['despido-con-justa', 'fin-plazo', 'renuncia']) {
    const r = liquidacionColombia({
      salarioMensual: 3000000, fechaIngreso: '2023-07-01', fechaRetiro: '2026-12-31', motivo,
    });
    assert.equal(r.indemnizacion, 0, motivo);
  }
  // Cesantías de años anteriores no consignadas: full-period count.
  const noConsignadas = liquidacionColombia({
    salarioMensual: 1750905, fechaIngreso: '2025-01-01', fechaRetiro: '2026-12-31',
    cesantiasAniosAnterioresNoConsignadas: true,
  });
  assert.equal(noConsignadas.diasCesantias, 720);
  assert.equal(noConsignadas.cesantias, 4000000);
});
