import { estimatePromotion as estimate } from '../lib/promotion.js';
const fieldGroups = [
  ['Pricing', [['name','Product name'],['price','List price ($)'],['discount','Discount per unit ($)'],['rate','Referral fee (%)']]],
  ['Unit costs', [['cost','Landed cost ($)'],['ship','Fulfillment ($)'],['other','Other costs ($)'],['promo','Promotion fee ($)']]],
  ['Advertising & target', [['ad','Ad spend per unit ($)'],['extra','Additional ad spend ($)'],['target','Target contribution ($)'],['conversion','Click-to-order conversion (%, optional)']]]
];
const example = {name:'Sample product',price:30,discount:3,rate:15,cost:12,ship:4,other:.5,promo:0,ad:3,extra:2,target:2,conversion:null};
const key='promo-us-v1', byId=id=>document.getElementById(id);
const money=value=>value.toLocaleString('en-US',{style:'currency',currency:'USD'});
let products=[{...example}],active=0;
try {
  const stored=JSON.parse(localStorage.getItem(key));
  if(Array.isArray(stored)&&stored.length&&stored.every(p=>p&&typeof p.name==='string')) products=stored;
} catch {}
function errorFor(k,p){
  if(k==='name' || (k==='conversion' && p[k] == null)) return '';
  if(k==='conversion' && p[k]>100) return 'Enter a conversion rate from 0 to 100%.';
  if(!Number.isFinite(p[k])||p[k]<0) return 'Enter a non-negative amount.';
  if(k==='price'&&p.price===0) return 'List price must be above zero.';
  if(k==='rate'&&p.rate>100) return 'Referral fee cannot exceed 100%.';
  if(k==='discount'&&p.discount>p.price) return 'Discount exceeds the list price.';
  return '';
}
function valid(p){return Object.keys(example).every(k=>!errorFor(k,p))}
function el(tag,text,cls){const node=document.createElement(tag);node.textContent=text??'';if(cls)node.className=cls;return node}
function persist(){try{localStorage.setItem(key,JSON.stringify(products));byId('status').textContent='Saved on this device'}catch{byId('status').textContent='Browser storage unavailable'}}
function menu(){byId('pick').replaceChildren(...products.map((p,i)=>new Option(p.name||'Untitled product',i)));byId('pick').value=active;byId('del').disabled=products.length===1}
function draw(){
  const p=products[active],ok=valid(p),s=estimate(p,p.discount,p.ad);
  byId('hero').textContent=ok?money(s.net):'—';
  byId('verdict').textContent=!ok?'Check the highlighted inputs.':(Math.abs(s.net-p.target)<.005?'On target':money(Math.abs(s.net-p.target))+(s.net>=p.target?' above target':' below target'));
  byId('even').textContent=ok?money(s.breakEven):'—';byId('cap').textContent=ok?money(s.cap):'—';
  const fullPrice = estimate(p, 0, p.ad);
  for (const [id, scenario] of [['full',fullPrice], ['deal',s]]) {
    byId(id+'-acos').textContent = !ok ? '—' : scenario.acos === null ? 'No break-even ratio' : scenario.acos.toFixed(2)+'%';
    byId(id+'-cpc').textContent = !ok ? '—' : scenario.breakEven < 0 ? 'Loss before ads' :
      scenario.cpc === null ? 'Enter conversion rate' : money(scenario.cpc);
  }
  const box=byId('scenarios');box.replaceChildren();
  if(ok){
    const cases=[['Full price',estimate(p,0,p.ad)],['Promotion',s],['Promotion + extra ads',estimate(p,p.discount,p.ad+p.extra)]];
    const scale=Math.max(1,...cases.map(([,v])=>Math.abs(v.net)));
    for(const [label,v] of cases){const row=el('div','','scenario'),track=el('div','','track'),fill=el('div','','fill');
      row.append(el('strong',label),el('b',money(v.net),v.net<0?'loss':''));fill.style.width=(100*Math.abs(v.net)/scale)+'%';if(v.net<0)fill.style.background='#ad4339';track.append(fill);
      box.append(row,track,el('small',money(v.revenue)+' sale price · '+money(v.ads)+' ad spend'));
    }
  }else box.append(el('p','Complete the inputs to compare scenarios.'));
  byId('all').replaceChildren(...products.map(item=>{const row=el('div','','row');row.append(el('span',item.name||'Untitled product'),el('b',valid(item)?money(estimate(item,item.discount,item.ad).net)+' / unit':'Check inputs'));return row}));
}
function validateFields(p){for(const [k] of fieldGroups.flatMap(g=>g[1])){const error=errorFor(k,p);byId(k).setAttribute('aria-invalid',String(Boolean(error)));byId(k+'-error').textContent=error}}
function edit(){
  const p=products[active];menu();const box=byId('fields');box.replaceChildren();
  for(const [title,fields] of fieldGroups){const group=el('fieldset');group.append(el('legend',title));box.append(group);
    for(const [k,title] of fields){const label=el('label',title),input=el('input'),error=el('span','','loss');input.id=k;error.id=k+'-error';input.setAttribute('aria-describedby',error.id);
      if(k!=='name'){input.type='number';input.min=0;input.step='any';input.inputMode='decimal'}input.value=p[k]??'';
      input.oninput=()=>{p[k]=k==='name'?input.value:input.validity.badInput?NaN:input.value===''?null:input.valueAsNumber;menu();validateFields(p);draw();persist()};label.append(input,error);group.append(label);
    }
  }validateFields(p);draw();
}
byId('pick').onchange=e=>{active=Number(e.target.value);edit()};
byId('add').onclick=()=>{active=products.length;products.push({...example,name:'Product '+(active+1)});edit();persist();byId('name').select()};
byId('del').onclick=()=>{if(products.length>1&&confirm('Remove this product from the planner?')){products.splice(active,1);active=Math.min(active,products.length-1);edit();persist()}};
edit();

byId('fields').addEventListener('change', function recordFirstCalculation() {
  if (!valid(products[active]) || typeof window.gtag !== 'function') return;
  window.gtag('event', 'calculator_used', {calculator_name:'amazon_promotion_profit'});
  byId('fields').removeEventListener('change', recordFirstCalculation);
});
