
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
