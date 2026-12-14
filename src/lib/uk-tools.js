// UK tools, reviewed 2026-12-14. SMP 2026/27 per GOV.UK.
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function under100(n){ if(n<20) return ONES[n]; return TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:''); }
function under1000(n){ if(n<100) return under100(n); const r=n%100; return ONES[Math.floor(n/100)]+' hundred'+(r?' and '+under100(r):''); }
export function britishWords(n){
  n=Math.floor(Math.abs(+n||0)); if(n===0) return 'zero';
  const scales=[[1e9,'billion'],[1e6,'million'],[1e3,'thousand']]; const parts=[]; let rest=n;
  for(const [v,name] of scales){ if(rest>=v){ const q=Math.floor(rest/v); parts.push(under1000(q)+' '+name); rest%=v; } }
  if(rest){ parts.push((parts.length&&rest<100?'and ':'')+under1000(rest)); }
  return parts.join(' ');
}
export function poundsWords(amount){
  const v=Math.max(0,Number(amount)||0);
  const pounds=Math.floor(v), pence=Math.round((v-pounds)*100);
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  if(pounds===0&&pence===0) return 'Zero pounds only';
  if(pounds===0) return cap(britishWords(pence))+(pence===1?' penny':' pence')+' only';
  let s=britishWords(pounds)+(pounds===1?' pound':' pounds');
  if(pence) s+=' and '+britishWords(pence)+(pence===1?' penny':' pence');
  return cap(s)+' only';
}
export const SMP_STANDARD_RATE=194.32, SMP_LEL=129;
const r2=n=>Math.round(n*100)/100;
export function statutoryMaternityPay(awe){
  const weekly=Math.max(0,Number(awe)||0);
  const first6Weekly=r2(weekly*0.9), restWeekly=r2(Math.min(SMP_STANDARD_RATE,weekly*0.9));
  return {awe:weekly,first6Weekly,restWeekly,first6Total:r2(first6Weekly*6),restTotal:r2(restWeekly*33),total:r2(first6Weekly*6+restWeekly*33),qualifiesEarnings:weekly>=SMP_LEL};
}
