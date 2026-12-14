// Colombia liquidación laboral (CST). Reviewed 2026-12-14.
// 360-day commercial year (30-day months). Two bases:
//  - base prestacional = salario + auxilio de transporte (only when
//    salario <= 2 SMMLV) -> cesantías, intereses, prima de servicios.
//  - base salarial = salario (sin auxilio) -> vacaciones, indemnización,
//    salario pendiente.
// Amounts are rounded per item to whole pesos; total = sum of rounded items.
// Gross amounts only: no salud/pensión deductions, no retención en la fuente.
// Not covered: salario integral, contrato de aprendizaje, empleados
// públicos, prestación de servicios, art. 65 sanción por mora.

export const CO_2026 = {
  smmlv: 1750905, // Decreto 1469 de 2025
  auxilioTransporte: 249095, // Decreto 1470 de 2025
  auxilioCap: 3501810, // 2 SMMLV
  indemnizacionThreshold: 17509050, // 10 SMMLV, CST art. 64
  salarioIntegralMin: 22761765, // 13 SMMLV, CST art. 132
  uvt: 52374, // Resolución DIAN 000238 de 2025 (tax only; not in formulas)
};

const num = (v) => Math.max(0, Number(v) || 0);
const roundPesos = (v) => Math.round(Math.max(0, v));

function parseISO(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return null;
  const [, y, mo, d] = m.map(Number);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

// Inclusive commercial-day count: (y2-y1)*360 + (m2-m1)*30
// + (min(d2,30)-min(d1,30)) + 1. E.g. 2026-01-01 -> 2026-12-31 = 360.
export function commercialDays(fromISO, toISO) {
  const a = parseISO(fromISO), b = parseISO(toISO);
  if (!a || !b) return 0;
  const days = (b.y - a.y) * 360 + (b.m - a.m) * 30
    + (Math.min(b.d, 30) - Math.min(a.d, 30)) + 1;
  return Math.max(0, days);
}

function laterISO(a, b) { return a >= b ? a : b; }

// Auxilio applies automatically when salario <= 2 SMMLV; pass conAuxilio
// true/false to override (e.g. auxilio not received despite low salary).
function resolveAuxilio(salario, conAuxilio, auxilioMonto) {
  const applies = conAuxilio == null
    ? salario > 0 && salario <= CO_2026.auxilioCap
    : Boolean(conAuxilio);
  return applies ? num(auxilioMonto ?? CO_2026.auxilioTransporte) : 0;
}

// Prima de servicios (CST art. 306): base prestacional x días del
// semestre / 360. Full semester at minimum wage = $1.000.000.
export function primaServicios({ salarioMensual = 0, diasSemestre = 180, dias = null, conAuxilio = null, auxilioMonto = null } = {}) {
  const salario = num(salarioMensual);
  const auxilio = resolveAuxilio(salario, conAuxilio, auxilioMonto);
  const basePrestacional = salario + auxilio;
  const d = Math.min(180, num(dias ?? diasSemestre));
  return {
    salario, auxilio, basePrestacional, dias: d,
    prima: roundPesos(basePrestacional * d / 360),
  };
}

// Indemnización por despido sin justa causa (CST art. 64).
// Indefinido: salario < 10 SMMLV -> 30 días primer año + 20/año adicional
// (proporcional); salario >= 10 SMMLV -> 20 + 15. Fijo: salarios del
// tiempo restante. Obra o labor: tiempo restante, mínimo 15 días.
// Base salarial: sin auxilio de transporte.
export function indemnizacion({ salarioMensual = 0, tipoContrato = 'indefinido', diasServicio = null, anosServicio = null, diasRestantes = 0 } = {}) {
  const salario = num(salarioMensual);
  let diasIndemnizacion;
  let tramo;
  if (tipoContrato === 'fijo') {
    diasIndemnizacion = num(diasRestantes);
    tramo = 'fijo';
  } else if (tipoContrato === 'obra') {
    diasIndemnizacion = Math.max(15, num(diasRestantes));
    tramo = 'obra';
  } else {
    const anos = anosServicio != null ? num(anosServicio) : num(diasServicio) / 360;
    const alto = salario >= CO_2026.indemnizacionThreshold;
    diasIndemnizacion = alto
      ? 20 + 15 * Math.max(0, anos - 1)
      : 30 + 20 * Math.max(0, anos - 1);
    tramo = alto ? 'indefinido-10smmlv-o-mas' : 'indefinido-menos-10smmlv';
  }
  return {
    salario, tipoContrato, tramo, diasIndemnizacion,
    monto: roundPesos(salario / 30 * diasIndemnizacion),
  };
}

// Liquidación al terminar el contrato: cesantías (año en curso) +
// intereses 12% + prima proporcional del semestre + vacaciones no
// disfrutadas + salario pendiente (+ indemnización art. 64 solo si
// motivo = 'despido-sin-justa').
// motivo: 'renuncia' | 'despido-sin-justa' | 'despido-con-justa' | 'fin-plazo'
// tipoContrato: 'indefinido' | 'fijo' | 'obra' (fijo/obra: diasRestantes
// o fechaFinContrato; restantes = días comerciales tras el retiro).
export function liquidacionColombia({
  salarioMensual = 0,
  fechaIngreso = null,
  fechaRetiro = null,
  motivo = 'renuncia',
  tipoContrato = 'indefinido',
  diasRestantes = null,
  fechaFinContrato = null,
  diasVacacionesDisfrutados = 0,
  diasVacacionesPendientes = null,
  diasSalarioSinPagar = 0,
  conAuxilio = null,
  auxilioMonto = null,
  incluirAuxilioPendiente = false,
  cesantiasAniosAnterioresNoConsignadas = false,
} = {}) {
  const salario = num(salarioMensual);
  const auxilio = resolveAuxilio(salario, conAuxilio, auxilioMonto);
  const basePrestacional = salario + auxilio;

  const diasServicio = commercialDays(fechaIngreso, fechaRetiro);
  const retiro = parseISO(fechaRetiro);
  let diasCesantias = diasServicio;
  let diasPrima = diasServicio;
  if (retiro && fechaIngreso) {
    const inicioAno = `${retiro.y}-01-01`;
    const inicioSemestre = retiro.m <= 6 ? inicioAno : `${retiro.y}-07-01`;
    if (!cesantiasAniosAnterioresNoConsignadas) {
      diasCesantias = commercialDays(laterISO(fechaIngreso, inicioAno), fechaRetiro);
    }
    diasPrima = commercialDays(laterISO(fechaIngreso, inicioSemestre), fechaRetiro);
  }

  const cesantias = roundPesos(basePrestacional * diasCesantias / 360);
  // Ley 52 de 1975: 12% anual sobre las cesantías, mismo periodo.
  const interesesCesantias = roundPesos(cesantias * diasCesantias * 0.12 / 360);
  const prima = roundPesos(basePrestacional * diasPrima / 360);

  // Vacaciones (CST arts. 186/189/192): 15 días hábiles por año, sin
  // auxilio. Override with diasVacacionesPendientes when known.
  let vacaciones;
  let diasVacaciones;
  if (diasVacacionesPendientes != null) {
    diasVacaciones = num(diasVacacionesPendientes);
    vacaciones = roundPesos(salario / 30 * diasVacaciones);
  } else {
    diasVacaciones = Math.max(0, 15 * diasServicio / 360 - num(diasVacacionesDisfrutados));
    vacaciones = roundPesos(Math.max(0,
      salario * diasServicio / 720 - num(diasVacacionesDisfrutados) * salario / 30));
  }

  const diasSinPagar = num(diasSalarioSinPagar);
  const salarioPendiente = roundPesos(salario / 30 * diasSinPagar);
  // Auxilio de los días sin pagar: opt-in, often already paid separately.
  const auxilioPendiente = incluirAuxilioPendiente
    ? roundPesos(auxilio / 30 * diasSinPagar) : 0;

  let indemn = { diasIndemnizacion: 0, monto: 0, tramo: null };
  if (motivo === 'despido-sin-justa') {
    const restantes = diasRestantes != null ? num(diasRestantes)
      : fechaFinContrato ? Math.max(0, commercialDays(fechaRetiro, fechaFinContrato) - 1)
      : 0;
    indemn = indemnizacion({
      salarioMensual: salario, tipoContrato,
      diasServicio, diasRestantes: restantes,
    });
  }

  const total = cesantias + interesesCesantias + prima + vacaciones
    + salarioPendiente + auxilioPendiente + indemn.monto;

  return {
    salario, auxilio, basePrestacional, baseSalarial: salario,
    diasServicio, diasCesantias, diasPrima, diasVacaciones,
    cesantias, interesesCesantias, prima, vacaciones,
    salarioPendiente, auxilioPendiente,
    indemnizacion: indemn.monto,
    diasIndemnizacion: indemn.diasIndemnizacion,
    tramoIndemnizacion: indemn.tramo,
    total,
  };
}
