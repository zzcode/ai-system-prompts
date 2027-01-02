
// Spanish number-to-words (RAE rules) + Mexico CURP/CLABE validators.
// Reviewed 2026-12-14. Pure frontend; sensitive inputs never leave the device.
const U=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const T=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
const H=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
function under100(n){ if(n<30) return U[n]; const t=Math.floor(n/10),u=n%10; return T[t]+(u?' y '+U[u]:''); }
function under1000(n){ if(n===100) return 'cien'; if(n<100) return under100(n);
  const h=Math.floor(n/100),r=n%100; return H[h]+(r?' '+under100(r):''); }
// apocope: uno -> un before masculine nouns / mil / millones
function apocope(s){ return s.replace(/veintiuno$/,'veintiún').replace(/(^| )uno$/,'$1un'); }
export function spanishWords(n){
  n=Math.floor(Math.abs(+n||0)); if(n===0) return 'cero';
  const parts=[]; const millions=Math.floor(n/1e6), thousands=Math.floor(n%1e6/1000), rest=n%1000;
  if(millions) parts.push(millions===1?'un millón':apocope(under1000(millions))+' millones');
  if(thousands) parts.push(thousands===1?'mil':apocope(under1000(thousands))+' mil');
  if(rest) parts.push(under1000(rest));
  return parts.join(' ');
}
export function amountInWordsEs(amount,currency='pesos'){
  const v=Math.max(0,Number(amount)||0);
  const whole=Math.floor(v), cents=Math.round((v-whole)*100);
  const names={pesos:['peso','pesos','centavo','centavos'],euros:['euro','euros','céntimo','céntimos'],soles:['sol','soles','céntimo','céntimos'],dolares:['dólar','dólares','centavo','centavos'],none:['','','','']};
  const [sing,plur,csing,cplur]=names[currency]||names.pesos;
  let words=apocope(spanishWords(whole));
  if(currency!=='none'){
    const needsDe=whole>=1e6&&whole%1e6===0;
    words+=' '+(needsDe?'de ':'')+(whole===1?sing:plur);
  }
  if(cents) words+=' con '+apocope(spanishWords(cents))+' '+(cents===1?csing:cplur);
  return words;
}

const CURP_STATES={AS:'Aguascalientes',BC:'Baja California',BS:'Baja California Sur',CC:'Campeche',CL:'Coahuila',CM:'Colima',CS:'Chiapas',CH:'Chihuahua',DF:'Ciudad de México',DG:'Durango',GT:'Guanajuato',GR:'Guerrero',HG:'Hidalgo',JC:'Jalisco',MC:'México',MN:'Michoacán',MS:'Morelos',NT:'Nayarit',NL:'Nuevo León',OC:'Oaxaca',PL:'Puebla',QT:'Querétaro',QR:'Quintana Roo',SP:'San Luis Potosí',SL:'Sinaloa',SR:'Sonora',TC:'Tabasco',TS:'Tamaulipas',TL:'Tlaxcala',VZ:'Veracruz',YN:'Yucatán',ZS:'Zacatecas',NE:'Nacido en el Extranjero'};
function curpCharValue(c){ if(c>='0'&&c<='9') return +c; if(c==='Ñ') return 24;
  const code=c.charCodeAt(0)-64; return code+(c>'N'?1:0)+9; } // A=10..N=23, O=25..Z=36
export function validateCurp(input){
  const curp=String(input||'').toUpperCase().replace(/[\s-]/g,'');
  const errors=[];
  if(curp.length!==18) return {valid:false,errors:['La CURP debe tener 18 caracteres.']};
  if(!/^[A-ZÑ]{4}\d{6}[HMX][A-Z]{2}[A-ZÑ]{3}[A-Z0-9]\d$/.test(curp)) errors.push('La estructura no coincide con el formato de la CURP.');
  const yy=+curp.slice(4,6), mm=+curp.slice(6,8), dd=+curp.slice(8,10);
  const leap=(yy%4===0);
  const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
  if(mm<1||mm>12||dd<1||dd>days[mm-1]) errors.push('La fecha de nacimiento no es válida.');
  const state=curp.slice(11,13);
  if(!CURP_STATES[state]) errors.push('El código de entidad de nacimiento no es válido.');
  let sum=0; for(let i=0;i<17;i++) sum+=curpCharValue(curp[i])*(18-i);
  const digit=(10-(sum%10))%10;
  if(digit!==+curp[17]) errors.push('El dígito verificador no coincide.');
  return {valid:errors.length===0,errors,state:CURP_STATES[state]||null,sex:curp[10],birth:`${curp.slice(8,10)}/${curp.slice(6,8)}/${curp.slice(4,6)}`};
}
export function validateClabe(input){
  const clabe=String(input||'').replace(/[\s-]/g,'');
  const errors=[];
  if(!/^\d{18}$/.test(clabe)) return {valid:false,errors:['La CLABE debe tener 18 dígitos.']};
  const weights=[3,7,1]; let sum=0;
  for(let i=0;i<17;i++) sum+=(+clabe[i]*weights[i%3])%10;
  const digit=(10-(sum%10))%10;
  if(digit!==+clabe[17]) errors.push('El dígito verificador no coincide.');
  return {valid:errors.length===0,errors,institution:clabe.slice(0,3),plaza:clabe.slice(3,6),account:clabe.slice(6,17)};
}

// Mexico finiquito / aguinaldo (LFT). Reviewed 2026-12-14.
// Aguinaldo: 15 days minimum, pro-rated; ISR exempt up to 30 UMA.
// Vacaciones by seniority (2023 reform): 12 days year 1, +2/yr to 20 at
// year 5, then +2 every 5 years. Prima vacacional 25%.
// Prima de antigüedad: 12 days/year, salary capped at 2x minimum wage.
export function vacationDays(yearsOfService) {
  const y = Math.floor(Math.max(0, Number(yearsOfService) || 0));
  if (y < 1) return 12; // pro-rated in first year
  if (y <= 5) return 10 + y * 2;
  return 20 + Math.ceil((y - 5) / 5) * 2;
}
export function aguinaldo({ monthlySalary = 0, daysWorked = 365, dailySalary = null, umaDaily = 117.31 } = {}) {
  const daily = dailySalary != null ? Math.max(0, Number(dailySalary) || 0)
    : Math.max(0, Number(monthlySalary) || 0) / 30;
  const days = Math.min(Math.max(0, Number(daysWorked) || 0), 365);
  const full = daily * 15;
  const amount = full * days / 365;
  const exempt = Math.min(amount, 30 * Math.max(0, Number(umaDaily) || 0));
  return { daily, full, amount, exempt, taxable: amount - exempt, days };
}
export function finiquito({ monthlySalary = 0, yearsOfService = 0, daysWorkedThisYear = 0, unpaidDays = 0, unusedVacationDays = null, reason = 'renuncia', include20Days = false, minimumWageDaily = 315.04 } = {}) {
  const salary = Math.max(0, Number(monthlySalary) || 0);
  const daily = salary / 30;
  const years = Math.max(0, Number(yearsOfService) || 0);
  const daysYear = Math.min(Math.max(0, Number(daysWorkedThisYear) || 0), 365);
  const unpaid = daily * Math.max(0, Number(unpaidDays) || 0);
  const aguinaldoPart = daily * 15 * daysYear / 365;
  const vacEntitlement = vacationDays(years);
  const vacDays = unusedVacationDays != null
    ? Math.max(0, Number(unusedVacationDays) || 0)
    : vacEntitlement * daysYear / 365;
  const vacaciones = daily * vacDays;
  const primaVacacional = vacaciones * 0.25;
  const cappedDaily = Math.min(daily, 2 * Math.max(0, Number(minimumWageDaily) || 0));
  const primaAntiguedad = (reason === 'despido' || years >= 15)
    ? cappedDaily * 12 * years : 0;
  // Indemnización uses salario diario integrado (SDI): daily wage plus
  // proportional aguinaldo and vacation premium. The 20-days-per-year
  // component (LFT art. 50) is conditional, not automatic — opt-in only.
  const sdi = daily * (1 + (15 + vacEntitlement * 0.25) / 365);
  const indemnizacion = reason === 'despido'
    ? sdi * 90 + (include20Days ? sdi * 20 * years : 0) : 0;
  const total = unpaid + aguinaldoPart + vacaciones + primaVacacional + primaAntiguedad + indemnizacion;
  return { daily, sdi, unpaid, aguinaldoPart, vacDays, vacaciones, primaVacacional, primaAntiguedad, indemnizacion, total };
}

// Letter helpers (round 3): notice-period dates and late-payment sums.
export function addDaysISO(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  d.setUTCDate(d.getUTCDate() + (Math.trunc(Number(days)) || 0));
  return d.toISOString().slice(0, 10);
}
export function daysBetweenISO(fromISO, toISO) {
  const a = new Date(`${fromISO}T00:00:00Z`), b = new Date(`${toISO}T00:00:00Z`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return null;
  return Math.round((b - a) / 86400000);
}
export function cobroTotals({ amount = 0, annualRatePercent = 0, daysOverdue = 0 } = {}) {
  const principal = Math.max(0, Number(amount) || 0);
  const days = Math.max(0, Number(daysOverdue) || 0);
  const interest = principal * Math.max(0, Number(annualRatePercent) || 0) / 100 * days / 365;
  return { principal, days, interest, total: principal + interest };
}

// ITP vivienda usada España, tipos generales 2026 por comunidad (Ministerio
// de Hacienda, Tributación Autonómica 2026), revisado 2026-12-19.
// mode: flat = tipo único sobre todo; scale = por tramos; whole = tipo según
// valor total aplicado a todo. Base = mayor(precio, valor de referencia).
export const ITP_RATES = {
  andalucia:{name:'Andalucía',mode:'flat',rate:0.07},
  aragon:{name:'Aragón',mode:'scale',bands:[[400000,0.08],[450000,0.085],[500000,0.09],[750000,0.095],[Infinity,0.10]]},
  asturias:{name:'Asturias',mode:'whole',bands:[[300000,0.08],[500000,0.09],[Infinity,0.10]]},
  baleares:{name:'Illes Balears',mode:'scale',bands:[[400000,0.08],[600000,0.09],[1000000,0.10],[2000000,0.12],[Infinity,0.13]]},
  canarias:{name:'Canarias',mode:'flat',rate:0.065},
  cantabria:{name:'Cantabria',mode:'flat',rate:0.09},
  castillaMancha:{name:'Castilla-La Mancha',mode:'flat',rate:0.09},
  castillaLeon:{name:'Castilla y León',mode:'scale',bands:[[250000,0.08],[Infinity,0.10]]},
  cataluna:{name:'Cataluña',mode:'scale',bands:[[600000,0.10],[900000,0.11],[1500000,0.12],[Infinity,0.13]]},
  valencia:{name:'Comunitat Valenciana',mode:'whole',bands:[[1000000,0.09],[Infinity,0.11]]},
  extremadura:{name:'Extremadura',mode:'scale',bands:[[360000,0.08],[600000,0.10],[Infinity,0.11]]},
  galicia:{name:'Galicia',mode:'flat',rate:0.08},
  madrid:{name:'Comunidad de Madrid',mode:'flat',rate:0.06},
  murcia:{name:'Región de Murcia',mode:'flat',rate:0.0775},
  rioja:{name:'La Rioja',mode:'flat',rate:0.07},
  navarra:{name:'Navarra (foral)',mode:'flat',rate:0.06},
  paisVasco:{name:'País Vasco (foral, vivienda)',mode:'flat',rate:0.04},
};
export function itpEspana({ price = 0, referenceValue = 0, region = 'madrid' } = {}) {
  const base = Math.max(Math.max(0, Number(price) || 0), Math.max(0, Number(referenceValue) || 0));
  const r = ITP_RATES[region] || ITP_RATES.madrid;
  let tax = 0;
  if (r.mode === 'flat') tax = base * r.rate;
  else if (r.mode === 'whole') { const b = r.bands.find(([cap]) => base <= cap); tax = base * b[1]; }
  else { let prev = 0; for (const [cap, rate] of r.bands) { const slice = Math.max(0, Math.min(base, cap) - prev); tax += slice * rate; prev = cap; if (base <= cap) break; } }
  return { base, tax, effectiveRate: base ? tax / base : 0, regionName: r.name };
}

// ITP coche segunda mano España 2027: valor fiscal = precio medio de la
// Orden HAC/1394/2026 (BOE 29-12-2026, en vigor 01-01-2027) x porcentaje
// por antigüedad (Anexo IV, sin cambios). Base = mayor(precio pactado,
// valor fiscal). Taxi/autoescuela/alquiler sin conductor: 70% del resultado.
// Tipos autonómicos verificados 2027-01-01: Madrid 4%, Cataluña 5%
// (0 emisiones 0%), Castilla y León 5% (8% si >15 caballos fiscales),
// Galicia 3%. Resto de comunidades: tipo editable, no se presume.
export const ITP_COCHE_PORCENTAJES = [100, 84, 67, 56, 47, 39, 34, 28, 24, 19, 17, 13, 10];
export function itpCocheEspana({ precio = 0, precioMedio = 0, antiguedadAnios = 0, tipo = 0.04, usoEspecial = false } = {}) {
  const age = Math.max(0, Number(antiguedadAnios) || 0);
  const pct = ITP_COCHE_PORCENTAJES[Math.min(Math.max(Math.ceil(age), 1), 13) - 1] / 100;
  let valorFiscal = Math.max(0, Number(precioMedio) || 0) * pct;
  if (usoEspecial) valorFiscal *= 0.7;
  const base = Math.max(Math.max(0, Number(precio) || 0), valorFiscal);
  const rate = Math.max(0, Number(tipo) || 0);
  return { porcentaje: pct, valorFiscal, base, tipo: rate, impuesto: base * rate };
}

// Cuota de autónomos España 2027 (RETA por rendimientos netos).
// Real Decreto-ley 46/2026 (BOE-A-2026-26373, 16-12-2026, convalidado
// 22-12-2026) mantiene para 2027 los 15 tramos de 2025 de la disposición
// transitoria primera del RDL 13/2022 (tabla reducida 3 + general 12).
// Tipo total 31,60%: contingencias comunes 28,30 + profesionales 1,30 +
// cese de actividad 0,90 + formación 0,10 + MEI 1,00 (MEI 2027 = 1%,
// disposición transitoria 43ª LGSS). La base máxima de los tramos 11 y 12
// sigue al tope del Régimen General 2027 y queda pendiente de la orden de
// cotización: baseMax null, no se incrusta ninguna cifra sin verificar.
// Rendimientos computables (art. 308 LGSS): rendimiento neto IRPF + cuotas
// pagadas, menos gastos genéricos 7% (3% societarios y asimilados).
// Verificado 2027-01-02.
export const AUTONOMOS_TIPO_2027 = 0.316;
export const AUTONOMOS_TRAMOS_2027 = [
  { id: 'reducida-1', nombre: 'Tabla reducida 1', hasta: 670, baseMin: 653.59, baseMax: 718.94 },
  { id: 'reducida-2', nombre: 'Tabla reducida 2', hasta: 900, baseMin: 718.95, baseMax: 900 },
  { id: 'reducida-3', nombre: 'Tabla reducida 3', hasta: 1166.70, hastaExclusivo: true, baseMin: 849.67, baseMax: 1166.70 },
  { id: 'general-1', nombre: 'Tabla general 1', hasta: 1300, baseMin: 950.98, baseMax: 1300 },
  { id: 'general-2', nombre: 'Tabla general 2', hasta: 1500, baseMin: 960.78, baseMax: 1500 },
  { id: 'general-3', nombre: 'Tabla general 3', hasta: 1700, baseMin: 960.78, baseMax: 1700 },
  { id: 'general-4', nombre: 'Tabla general 4', hasta: 1850, baseMin: 1143.79, baseMax: 1850 },
  { id: 'general-5', nombre: 'Tabla general 5', hasta: 2030, baseMin: 1209.15, baseMax: 2030 },
  { id: 'general-6', nombre: 'Tabla general 6', hasta: 2330, baseMin: 1274.51, baseMax: 2330 },
  { id: 'general-7', nombre: 'Tabla general 7', hasta: 2760, baseMin: 1356.21, baseMax: 2760 },
  { id: 'general-8', nombre: 'Tabla general 8', hasta: 3190, baseMin: 1437.91, baseMax: 3190 },
  { id: 'general-9', nombre: 'Tabla general 9', hasta: 3620, baseMin: 1519.61, baseMax: 3620 },
  { id: 'general-10', nombre: 'Tabla general 10', hasta: 4050, baseMin: 1601.31, baseMax: 4050 },
  { id: 'general-11', nombre: 'Tabla general 11', hasta: 6000, baseMin: 1732.03, baseMax: null },
  { id: 'general-12', nombre: 'Tabla general 12', hasta: Infinity, baseMin: 1928.10, baseMax: null },
];
const round2 = (n) => Math.round(n * 100) / 100;
export function tramoAutonomos2027(rendimientoMensual) {
  const r = Math.max(0, Number(rendimientoMensual) || 0);
  return AUTONOMOS_TRAMOS_2027.find((t) => (t.hastaExclusivo ? r < t.hasta : r <= t.hasta));
}
export function cuotaAutonomos2027({ rendimientoMensual = 0, baseElegida = 0 } = {}) {
  const tramo = tramoAutonomos2027(rendimientoMensual);
  const elegida = Math.max(0, Number(baseElegida) || 0);
  let baseAplicada = tramo.baseMin;
  if (elegida > 0) {
    baseAplicada = Math.max(tramo.baseMin, elegida);
    if (tramo.baseMax != null) baseAplicada = Math.min(tramo.baseMax, baseAplicada);
  }
  return {
    tramo, tipo: AUTONOMOS_TIPO_2027,
    baseMin: tramo.baseMin, baseMax: tramo.baseMax, baseAplicada,
    cuotaMin: round2(tramo.baseMin * AUTONOMOS_TIPO_2027),
    cuotaMax: tramo.baseMax == null ? null : round2(tramo.baseMax * AUTONOMOS_TIPO_2027),
    cuota: round2(baseAplicada * AUTONOMOS_TIPO_2027),
  };
}
// Rendimiento computable mensual desde datos anuales de IRPF:
// (rendimiento neto + cuotas pagadas) x (1 - gastos genéricos) / 12.
export function rendimientoComputableMensual({ rendimientoNetoAnual = 0, cuotasAnuales = 0, gastosGenericos = 0.07 } = {}) {
  const total = Math.max(0, Number(rendimientoNetoAnual) || 0) + Math.max(0, Number(cuotasAnuales) || 0);
  const pct = Math.min(1, Math.max(0, Number(gastosGenericos) || 0));
  return round2(total * (1 - pct) / 12);
}
// Previsión de regularización: cuota debida por la base mínima del tramo
// real frente a la cuota mensual pagada. Positivo = a ingresar (pagar antes
// de fin del mes siguiente a la notificación); negativo = devolución (antes
// del 30 de abril del año siguiente, tras los datos de Hacienda). No incluye
// bonificaciones, pluriactividad ni tarifa plana.
export function regularizacionAutonomos2027({ cuotaPagadaMensual = 0, rendimientoMensualReal = 0, meses = 12 } = {}) {
  const debida = cuotaAutonomos2027({ rendimientoMensual: rendimientoMensualReal });
  const pagada = round2(Math.max(0, Number(cuotaPagadaMensual) || 0));
  const m = Math.min(12, Math.max(0, Math.trunc(Number(meses) || 0)));
  const diferenciaMensual = round2(debida.cuotaMin - pagada);
  return {
    tramo: debida.tramo, baseMin: debida.baseMin, cuotaDebidaMin: debida.cuotaMin,
    cuotaPagadaMensual: pagada, meses: m, diferenciaMensual,
    total: round2(diferenciaMensual * m),
  };
}
