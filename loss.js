;(() => {
"use strict"
// Pure calculations shared by the page and the Node regression test.
const assets = [
  {segment:'Vivienda', n:30, pd:.02, lgd:.24, ead:48000},
  {segment:'Consumo', n:90, pd:.05, lgd:.45, ead:9000},
  {segment:'Microcrédito', n:60, pd:.10, lgd:.55, ead:5500}
]
const cases = [
  {name:'Base', pd:1, lgd:0, ead:1, weight:.60},
  {name:'Adverso', pd:1.5, lgd:.08, ead:1.05, weight:.30},
  {name:'Severo', pd:2.25, lgd:.18, ead:1.10, weight:.10}
]
const settings = [
  ['Multiplicador de PD', .5, 2, .05, 1, '×'],
  ['Ajuste de LGD', -20, 20, 1, 0, ' pp'],
  ['Multiplicador de EAD', .5, 2, .05, 1, '×'],
  ['Descuento anual', 0, 20, .5, 6, ' %']
]
const seed=350, runs=12000
const total=(rows,fn)=>rows.reduce((sum,x)=>sum+fn(x),0)
const states=['Vigente','Vigilancia','Incumplimiento']
function evaluate(scenario,values){
  if(!Number.isInteger(scenario)||!cases[scenario]||!Array.isArray(values)||values.length!==4||
     settings.some(([,min,max],i)=>!Number.isFinite(values[i])||values[i]<min||values[i]>max))
    throw RangeError('Comprueba los parámetros del escenario')
  const [multPD,addLGD,multEAD,rate]=values, s=cases[scenario]
  const rows=assets.map(a=>{
    const pd=a.pd*s.pd*multPD, lgd=a.lgd+s.lgd+addLGD/100, ead=a.ead*s.ead*multEAD
    const amount=lgd*ead/(1+rate/100), el=pd*amount
    // Conditional probabilities of moving to watchlist or recovering given survival.
    const watch=.05*s.pd*multPD, cure=.6/(1+s.pd*multPD)
    const transition=[[ (1-pd)*(1-watch),(1-pd)*watch,pd ],
      [ (1-2*pd)*cure,(1-2*pd)*(1-cure),2*pd ],[0,0,1]]
    return {segment:a.segment,n:a.n,pd,lgd,ead,amount,el,transition}
  })
  const exposure=total(rows,r=>r.n*r.ead)
  const loss=total(rows,r=>r.n*r.el)
  const hhi=total(rows,r=>(r.n*r.ead/exposure)**2)
  // Total variance conditional on common state S, E[S]=1 and Var[S]=0.25.
  const variance=.25*loss*loss+total(rows,r=>r.n*r.amount**2*(r.pd-1.25*r.pd**2))
  return {scenario:s.name,rows,exposure,loss,hhi,sd:Math.sqrt(variance)}
}
function simulate(summary){
  // Park–Miller with fixed seed. Same draws across scenarios for paired comparisons.
  let state=seed
  function random(){state=state*16807%2147483647;return state/2147483647}
  const sample=[]
  for(let i=0;i<runs;i++){
    const shock=random()<.2?2:.75
    let loss=0
    for(const r of summary.rows){
      let count=0
      for(let j=0;j<r.n;j++) if(random()<r.pd*shock) count++
      loss+=r.amount*count
    }
    sample.push(loss)
  }
  sample.sort((a,b)=>a-b)
  const mean=total(sample,x=>x)/runs
  const bins=Array(24).fill(0), width=Math.ceil(sample[runs-1]/24)
  for(const x of sample) bins[Math.min(23,Math.floor(x/width))]++
  return {bins,width,mean,p99:sample[Math.ceil(.99*runs)-1]}
}
function csv(values,scenarios,selected,mc){
  const rows=[['Cartera sintetica USD 12 meses','semilla','simulaciones','PD factor','LGD pp','EAD factor','descuento %'],
    ['Sensibilidad',seed,runs,...values],[],
    ['Escenario','Peso','Segmento','Operaciones','PD','LGD','EAD individual','EL individual','EAD agregada','EL agregada']]
  for(const [i,s] of scenarios.entries()){
    for(const r of s.rows) rows.push([s.scenario,cases[i].weight,r.segment,r.n,r.pd,r.lgd,r.ead,r.el,r.n*r.ead,r.n*r.el])
  }
  rows.push([],['Escenario','EL USD','Desviacion USD','HHI'])
  for(const s of scenarios) rows.push([s.scenario,s.loss,s.sd,s.hhi])
  rows.push(['Media ponderada',scenarios.reduce((sum,s,i)=>sum+s.loss*cases[i].weight,0)],[],
    ['Escenario','Media simulada','P99','P99 menos EL'],[selected.scenario,mc.mean,mc.p99,mc.p99-selected.loss],[],
    ['Desde USD','Hasta USD','Frecuencia'])
  mc.bins.forEach((n,i)=>rows.push([i*mc.width,(i+1)*mc.width,n]))
  rows.push([],['Segmento','Desde',...states])
  for(const r of selected.rows) r.transition.forEach((t,i)=>rows.push([r.segment,states[i],...t]))
  return '\uFEFF'+rows.map(row=>row.join(',')).join('\r\n')
}
const dollar=new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD',maximumFractionDigits:0})
const money=x=>dollar.format(x)
const fmt=(x,n=2)=>x.toLocaleString('es-EC',{minimumFractionDigits:n,maximumFractionDigits:n})
const pct=x=>fmt(100*x)+' %'
const table=(columns,rows)=>`<div class="scroll" role="region" aria-label="${columns.join(', ')}" tabindex="0"><table><thead><tr>${columns.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`
function controls(){
  return settings.map(([name,min,max,step,value],i)=>`<label>${name} <output for="el-range-${i}"></output><input aria-label="${name}" id="el-range-${i}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join('')
}
const spread=`<style>
#elab{font-variant-numeric:tabular-nums}
#elab .el-tools,#elab .el-split{display:grid;gap:1rem 2rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
#elab label{display:block;font-size:.92rem;min-width:0}
#elab select,#elab input{display:block;width:100%;max-width:100%;box-sizing:border-box;margin:6px 0;accent-color:#17574d}
#elab input{min-height:26px;cursor:pointer;padding:0}
#elab .el-major{border-block:1px solid currentColor;padding-block:1.2rem;margin:1.4rem 0}
#elab .el-major strong{display:block;color:#a03b21;font:normal clamp(2.35rem,6.4vw,5rem)/1.3 Georgia,serif;letter-spacing:-.055em}
#elab output{float:right;color:#a03b21;font-weight:600}
#elab .scroll{overflow:auto}#elab td,#elab th{text-align:right;white-space:nowrap}
#elab th:first-child{text-align:left}
#elab .el-hist{width:100%;height:168px;display:flex;align-items:stretch;gap:2px;border-bottom:1px solid;margin-top:1.8rem}
#elab .el-share{display:block;margin-top:.28rem;width:100%;height:4px;background:#17574d18}
#elab .el-share i{display:block;height:100%}
#elab pre{overflow:auto;max-height:24rem}
#elab .el-hist button{border:0;background:none;flex:1 1 0;min-width:0;min-height:0;padding:0;display:flex;align-items:flex-end;border-radius:0;margin:0;cursor:crosshair}
#elab .el-hist i{background:#17574d;display:block;width:100%}
#elab .el-hist button:is(:hover,:focus-visible,[aria-pressed=true]) i{background:#ac3819}
#elab .el-axis{display:flex;justify-content:space-between;font-size:.85rem}
#elab .el-caption{font-size:.92rem;min-height:3em}
#elab .el-actions{display:flex;gap:.75rem;flex-wrap:wrap}
</style>
<div id="elab">
<small>III　/　Cartera sintética · USD · 12 meses</small>
<h1>Pérdida esperada y estrés</h1>
<p>¿Qué pesa más, la frecuencia de impagos o el saldo en riesgo? Cambia el escenario para comparar 180 créditos ficticios. La exposición se concentra en vivienda, pero un préstamo de menor saldo puede perder una fracción mayor de su valor.</p>
<div class="el-tools">
<label>Escenario<select id="el-scenario">${cases.map((s,i)=>`<option value="${i}">${s.name}</option>`).join('')}</select></label>
<label>Crédito representativo<select id="el-segment">${assets.map((a,i)=>`<option value="${i}">${a.segment}</option>`).join('')}</select></label>
</div>
<div class="el-major el-split" aria-live="polite" id="el-head"></div>
<details open><summary>Sensibilidad de toda la cartera</summary>
<p>Los ajustes cambian los tres escenarios. El selector de crédito cambia únicamente el ejemplo individual y su matriz.</p>
<div class="el-tools">${controls()}</div>
<div class="el-actions"><button type="button" id="el-reset">Restablecer</button><button type="button" id="el-export">Descargar CSV</button></div></details>
<h2>¿Dónde se concentra la pérdida?</h2>
<div id="el-composition"></div>
<details><summary>Comparación de escenarios y supuestos</summary><div id="el-cases"></div>
<p>Los pesos son ilustrativos. Cada escenario multiplica la probabilidad anual de incumplimiento (PD) y el saldo al incumplir (EAD), y suma puntos porcentuales a la fracción perdida (LGD). Después se aplican los ajustes de sensibilidad.</p>
${table(['Escenario','Peso','PD ×','LGD, pp','EAD ×'],cases.map(s=>[s.name,pct(s.weight),fmt(s.pd),fmt(s.lgd*100,0),fmt(s.ead)]))}
<p>Valores iniciales por operación, antes de aplicar estrés.</p>
${table(['Segmento','Créditos','PD','LGD','EAD'],assets.map(r=>[r.segment,r.n,pct(r.pd),pct(r.lgd),money(r.ead)]))}</details>
<h2>La cola de pérdidas</h2>
<p>En cada réplica cambia el entorno común de los deudores. Las barras agrupan el número de réplicas por pérdida descontada. Selecciona un intervalo para consultar su frecuencia.</p>
<div id="el-dist"></div>
<details><summary>Transición anual entre estados</summary><div id="el-matrix"></div>
<p>Las filas indican el origen y las columnas el destino. Toda la cartera parte vigente. En vigilancia se duplica la PD y el incumplimiento es absorbente. Dada la supervivencia, la probabilidad de entrar en vigilancia es 0,05 × m y la de volver a vigente desde vigilancia es 0,6 / (1 + m), con m igual al multiplicador total de PD. Estas reglas hipotéticas no provienen de historiales observados.</p></details>
<details><summary>Método, incertidumbre y alcance contable</summary>
<p><b>ELᵢ = PDᵢ × LGDᵢ × EADᵢ / (1 + r).</b> Se supone un único déficit de efectivo al mes 12 y una tasa de descuento anual común r. Se suman las pérdidas individuales. No hay amortizaciones, pagos anticipados ni recuperaciones posteriores al horizonte.</p>
<p><b>Monte Carlo.</b> En cada una de 12 000 réplicas, un factor común S duplica la PD con probabilidad 20 % y la multiplica por 0,75 en el 80 % restante. Así E[S] = 1. Cada deudor incumple independientemente condicionado a S, con probabilidad S × PD. El factor representa dependencia residual dentro del escenario. La PD condicional máxima permitida es 90 %. Se reutilizan números pseudoaleatorios Park–Miller con semilla 350 para comparar escenarios.</p>
<p><b>Dispersión.</b> Con Aᵢ = LGDᵢ × EADᵢ / (1 + r), la varianza de la pérdida total es 0,25 EL² + Σ Aᵢ² (PDᵢ − 1,25 PDᵢ²). El primer término mide el componente común. Se muestra la desviación estándar exacta y se usa el exceso del percentil 99 simulado sobre EL como medida ilustrativa de pérdida inesperada. El percentil es el valor ordenado 11 880 y tiene error de simulación.</p>
<p><b>Alcance.</b> Esta aproximación anual no implementa NIIF 9. Una medición contable exige justificar escenarios e información prospectiva, considerar variaciones significativas del riesgo y pérdidas de vida completa cuando proceda, y descontar déficits de efectivo conforme al instrumento. Los pesos y la tasa aquí son supuestos. Véase el <a href="https://www.ifrs.org/content/dam/ifrs/project/fi-impairment/ifrs-standard/published-documents/project-summary-july-2014.pdf#page=19">resumen del IASB sobre NIIF 9</a>.</p></details>
<details><summary>Fuentes longitudinales y reproducibilidad</summary>
<p>Se consultaron los portales de <a href="https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset">Freddie Mac</a> y <a href="https://capitalmarkets.fanniemae.com/credit-risk-transfer/fannie-mae-single-family-loan-performance-data">Fannie Mae</a>. Ambos requieren registro para acceder a los historiales. Fannie Mae ofrece un archivo de ejemplo para preparar la base. Sin autorización para los historiales ni para redistribuirlos, no se incorporó ningún registro. La cartera es independiente del estudio UCI y de toda institución financiera.</p>
<p>El CSV usa coma como delimitador, punto decimal y tasas en fracción salvo los ajustes en puntos porcentuales y el descuento en porcentaje. Incluye los tres escenarios, concentraciones, intervalos y matrices del escenario elegido. Para reproducir, ejecuta <code>make -C loss verify</code> en el proyecto local.</p>
<details><summary>Código de cálculo</summary><pre><code id="el-source"></code></pre></details></details>
</div>`
window.loss={perdida:spread}
window.initLoss=function(page){
  const host=document.getElementById('elab')
  if(!host||page!=='perdida') return
  const el=id=>host.querySelector('#el-'+id)
  const ranges=[...host.querySelectorAll('input')]
  el('source').textContent=[evaluate,simulate].join('\n\n')
  function draw(){
    const values=ranges.map(r=>r.valueAsNumber)
    host.querySelectorAll('output').forEach((o,i)=>o.value=fmt(values[i],i===1?0:2)+settings[i][5])
    const scenarios=cases.map((_,i)=>evaluate(i,values))
    const s=scenarios[+el('scenario').value]
    const r=s.rows[+el('segment').value]
    const mc=simulate(s)
    const weighted=scenarios.reduce((acc,x,i)=>acc+x.loss*cases[i].weight,0)
    const top=s.rows.reduce((a,b)=>a.n*a.el>=b.n*b.el?a:b)
    el('head').innerHTML=`<div>EL de cartera · ${s.scenario}<strong>${money(s.loss)}</strong>${pct(s.loss/s.exposure)} del saldo expuesto</div>
      <div>EL individual · ${r.segment}<strong>${money(r.el)}</strong>${pct(r.pd)} × ${pct(r.lgd)} × ${money(r.ead)} / ${fmt(1+values[3]/100,3)}</div>`
    const share=(fraction,color)=>`${pct(fraction)}<span aria-hidden="true" class="el-share"><i style="width:${fraction*100}%;background:${color}"></i></span>`
    el('composition').innerHTML=`<p>${top.segment} genera el <b>${pct(top.n*top.el/s.loss)}</b> de la pérdida esperada y representa el ${pct(top.n*top.ead/s.exposure)} de la exposición.</p>`+
      table(['Segmento','% EAD','% EL','N','PD','LGD','EAD total','EL total'],s.rows.map(x=>[x.segment,share(x.n*x.ead/s.exposure,'#17574d'),share(x.n*x.el/s.loss,'#a03b21'),x.n,pct(x.pd),pct(x.lgd),money(x.ead*x.n),money(x.n*x.el)]))+
      `<p>Exposición conjunta de ${money(s.exposure)}. La suma de las cuotas de exposición por segmento al cuadrado (HHI) es ${fmt(s.hhi,3)}. Con tres segmentos iguales sería 0,333 y con toda la exposición en uno sería 1.</p>`
    el('cases').innerHTML=table(['Escenario','EL','Cambio frente a base','Desv. estándar'],scenarios.map(x=>[x.scenario,money(x.loss),pct(x.loss/scenarios[0].loss-1),money(x.sd)]))+`<p>EL ponderada de los tres escenarios <b>${money(weighted)}</b>.</p>`
    el('matrix').innerHTML=table([r.segment,...states],r.transition.map((row,i)=>[states[i],...row.map(pct)]))
    const max=Math.max(...mc.bins)
    const label=i=>`De ${money(i*mc.width)} a ${money((i+1)*mc.width)} · ${mc.bins[i]} réplicas (${pct(mc.bins[i]/runs)})`
    el('dist').innerHTML=`<div class="el-hist">${mc.bins.map((x,i)=>`<button type="button" title="${label(i)}" aria-label="${label(i)}"><i style="height:${100*x/max}%"></i></button>`).join('')}</div>
      <div class="el-axis"><span>USD 0</span><span>${money(mc.width*12)}</span><span>${money(mc.width*24)}</span></div>
      <div class="el-caption" id="el-caption"></div>
      <p>En el percentil 99 se pierden <b>${money(mc.p99)}</b>. La diferencia frente a la media teórica es <b>${money(mc.p99-s.loss)}</b> de pérdida inesperada bajo esta definición.</p>
      <p>Media simulada de ${money(mc.mean)} frente a ${money(s.loss)} de pérdida esperada. La desviación estándar teórica es ${money(s.sd)}.</p>`
    const bars=el('dist').querySelectorAll('button')
    function inspect(i){
      bars.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
      el('caption').textContent=label(i)
    }
    bars.forEach((b,i)=>{b.onclick=b.onfocus=b.onpointerenter=()=>inspect(i)})
    inspect(mc.bins.indexOf(max))
    el('export').onclick=()=>{
      const a=document.createElement('a')
      const url=URL.createObjectURL(new Blob([csv(values,scenarios,s,mc)],{type:'text/csv;charset=utf-8'}))
      a.href=url
      a.download='perdida-sintetica-'+s.scenario.toLowerCase()+'.csv'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(url),2000)
    }
  }
  el('reset').onclick=()=>{
    el('scenario').selectedIndex=el('segment').selectedIndex=0
    ranges.forEach((r,i)=>r.value=settings[i][4])
    draw()
  }
  let timer
  host.oninput=e=>{
    clearTimeout(timer)
    if(e.target.type!=='range')return draw()
    // Report the value immediately. Defer the Monte Carlo rerun until the drag pauses.
    const i=ranges.indexOf(e.target)
    host.querySelectorAll('output')[i].value=fmt(e.target.valueAsNumber,i===1?0:2)+settings[i][5]
    timer=setTimeout(draw,90)
  }
  host.onchange=e=>{if(e.target.type==='range'){clearTimeout(timer);draw()}}
  draw()
}

})();
