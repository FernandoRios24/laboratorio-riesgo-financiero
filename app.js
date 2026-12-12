'use strict'
const HGB='Boosting de histogramas', RF='Bosque aleatorio'
const labels=['Límite / 10 000','Edad en décadas','Mora reciente','Máxima mora','Meses en mora','Uso reciente','Uso medio','Pago reciente','Pago medio']
const sigmoid=z=>1/(1+Math.exp(-z))
const dot=(b,x)=>x.reduce((s,v,i)=>s+b[i+1]*v,b[0])
// Standard normal CDF via erf (Abramowitz & Stegun 7.1.26).
function phi(z){
 const x=Math.abs(z)/Math.sqrt(2),t=1/(1+.3275911*x)
 const erfc=(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x)
 return z<0?erfc/2:1-erfc/2
}
function leaf(nodes,x){
 let n=nodes[0]
 while(n.length>1)n=nodes[x[n[0]]<=n[1]?n[2]:n[3]]
 return n[0]
}
function score(x){
 const e=engine, f=x.map(Math.fround)
 const w=x.map((v,i)=>{const b=e.bins[i];return b.w[b.cuts.filter(c=>v>=c).length]})
 const p={'Prevalencia de ajuste':e.prevalence,Logit:sigmoid(dot(e.Logit,x)),Probit:phi(dot(e.Probit,x)),
 L2:sigmoid(dot(e.L2,x)),WoE:sigmoid(dot(e.WoE,w)),'Sin edad':sigmoid(dot(e['Sin edad'],x.filter((_,i)=>i!==1))),
 [RF]:e.forest.reduce((s,t)=>s+leaf(t,f),0)/e.forest.length,
 [HGB]:sigmoid(e.boosting.reduce((s,t)=>s+leaf(t,x),e.base))}
 for(const [name,[a,b]] of Object.entries(e.sigmoid)){
  const v=Math.min(1-1e-8,Math.max(1e-8,p[name]))
  p[name+' calibrado']=sigmoid(a+b*Math.log(v/(1-v)))
 }
 const [cuts,vals]=e.iso, v=p[HGB], j=cuts.findIndex(c=>c>=v)
 p['Boosting isotónico']=j<0?vals.at(-1):j===0?vals[0]:vals[j-1]+(vals[j]-vals[j-1])*(v-cuts[j-1])/(cuts[j]-cuts[j-1])
 return p
}
const fields=[['Límite · NT$',10000,1000000,100,150000],['Edad · años',21,79,1,35],
 ['Mora septiembre · meses',0,8,1,1],['Peor mora abril–agosto',0,8,1,2],['Meses con mora abril–agosto',0,5,1,2],
 ['Saldo septiembre · NT$',-50000,1000000,1,60000],['Saldo medio abril–agosto',-50000,1000000,1,45000],
 ['Pago septiembre · NT$',0,1000000,1,5000],['Pago medio abril–agosto',0,1000000,1,6000]]
function transform(values){
 if(values.length!==9||values.some((v,i)=>!Number.isInteger(v)||v<fields[i][1]||v>fields[i][2]||v%fields[i][3]))throw Error('Comprueba los límites y los incrementos indicados en cada campo.')
 const [limit,age,delay,max,n,b,avg,p,pavg]=values
 if(Boolean(max)!==Boolean(n))throw Error('La peor mora previa y el número de meses con mora previa deben ser ambos cero o ambos positivos.')
 const x=[limit/10000,age/10,delay,Math.max(max,delay),n+Number(delay>0),b/limit,(b+5*avg)/(6*limit),p/limit,(p+5*pavg)/(6*limit)]
 const i=x.findIndex((v,i)=>v<engine.bounds[0][i]||v>engine.bounds[1][i])
 if(i>=0)throw Error(labels[i]+' fuera del rango de ajuste. Revisa los importes respecto al límite.')
 return x
}
;
const $=id=>document.getElementById(id)
const fmt=(x,n=4)=>Number(x).toFixed(n).replace('.',','), pct=x=>fmt(x*100,2)+' %'
const options=(names,v)=>names.map(k=>`<option ${k===v?'selected':''}>${k}</option>`).join('')
const table=(cols,rows)=>`<div class="scroll" tabindex="0"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const fold=(title,body)=>`<details><summary>${title}</summary>${body}</details>`
const code=k=>fold('Ver código · '+k,`<pre><code>${sources[k]}</code></pre>`)
const results=review.results, boost=HGB+' calibrado',names=Object.keys(results)
const nums=rows=>`<div class="nums">${rows.map(([l,v])=>`<div><small>${l}</small><strong>${v}</strong></div>`).join('')}</div>`
function plot(lines,mode){
 const axis={deciles:['PD media','Tasa observada'],roc:['Falsos positivos','Sensibilidad'],pr:['Sensibilidad','Precisión']}[mode]
 const pt=([x,y])=>[44+x*444,252-y*238]
 return `<figure class="plot"><small>${axis[1]}</small><svg viewBox="0 0 515 292" role="img" aria-label="${axis.join(' frente a ')}">
 ${[0,.25,.5,.75,1].map(v=>{let [x,y]=pt([v,v]);return `<path d="M44 ${y}H488 M${x} 14V252" stroke="currentColor" opacity=".15"/><text x="38" y="${y+5}" text-anchor="end">${100*v}%</text><text x="${x}" y="275" text-anchor="middle">${100*v}%</text>`}).join('')}
 <path d="M44 252L488 14" stroke="currentColor" stroke-dasharray="4 6" opacity="${mode==='pr'?0:.6}"/>
 ${lines.map((k,i)=>`<g stroke="${i?'#ad421f':'#15665b'}" fill="${i?'#ad421f':'#15665b'}"><polyline fill="none" stroke-width="2.7" points="${results[k][mode].map(pt).join(' ')}"/>${results[k][mode].map(p=>`<circle cx="${pt(p)[0]}" cy="${pt(p)[1]}" r="${mode==='deciles'?4:1.8}"><title>${k} · ${p.map(pct).join(' / ')}</title></circle>`).join('')}</g>`).join('')}</svg>
 <small>${axis[0]}</small><figcaption>${lines.map((k,i)=>`<span style="color:${i?'#a53d19':'#15574c'}">● ${k.replace(' de histogramas','')}</span>`).join('　')}</figcaption></figure>`
}
const routes=[
 ['scoring','Credit Scoring Laboratory','De un historial de pagos a una probabilidad de impago.'],
 ['validacion','Model Validation Center','Discriminación, calibración y alertas de deterioro.'],
 ['perdida','Pérdida esperada y estrés','Escenarios y simulación de una cartera sintética.'],
 ['observatorio','Ecuador Banking Intelligence','Balances y comparaciones entre entidades.'],
 ['alertas','Banking Early Warning System','Pronóstico, incertidumbre y señales de alerta.'],
 ['gobierno','Gobierno de modelos','Inventario, evidencias y decisiones de revisión.']]
const directory=routes.map(([k,title,desc],i)=>`<a class="entry" href="#${k}"><small>0${i+1}</small><div>${title}<p>${desc}</p></div><span>↗</span></a>`).join('')
const home=()=>`<div class="mast">Fernando Augusto Ríos Cabrera</div><div class="by"><small>Economista cuantitativo y científico de datos</small><small>Loja · Ecuador</small></div>
<section class="lead"><div><small>01　/　Riesgo de crédito</small><h1>¿Quién dejará<br><em>de pagar?</em></h1>
<p>En 30 000 historiales de crédito comparo el logit con modelos de árboles. El boosting mejora el ordenamiento del riesgo. ¿Qué tan fiables son sus probabilidades?</p>
<a class="cta" href="#validacion">Revisar la evidencia　↗</a>　<a href="#scoring">Simular un perfil</a></div>
<div><label>Calibración en prueba <select id="hero"><option>Original</option><option>Sigmoide</option></select></label><div id="heroPlot">${plot(['Logit',HGB],'deciles')}</div></div></section>
${nums([['ROC AUC · boosting','0,7718'],['Diferencia vs. logit','+0,0312'],['IC 95 % · diferencia','0,0216 – 0,0403']])}
<h2>Laboratorio financiero</h2>${directory}
<h2>Investigación y práctica</h2>
<div class="split"><div><small>Tesis · UTPL</small><h3><a href="#tesis">Geopolítica, comercio y crecimiento en América Latina ↗</a></h3></div><div><small>Experiencia institucional</small><h3><a href="#utpl">Del tratamiento de datos al modelo Logit en la UTPL ↗</a></h3></div></div>
<a class="cta" href="#evidencia">Competencias en riesgo de modelo　↗</a>`
function simulator(){
 return `<h1>Riesgo de impago</h1><p class="intro">Modifica un perfil para estimar la probabilidad de incumplimiento el mes siguiente en el contexto de Taiwán, 2005. Los importes se expresan en dólares taiwaneses.</p>
 <div class="split"><form id="profile"><div class="inputs">${fields.map(([l,min,max,step,v],i)=>`<label>${l}<input type="number" title="De ${min} a ${max} en pasos de ${step}" min="${min}" max="${max}" step="${step}" required value="${v}" id="v${i}"></label>`).join('')}</div><button type="reset">Restablecer perfil</button></form>
 <div><label>Modelo <select id="model">${options(names,boost)}</select></label><div id="prediction" aria-live="polite"></div></div></div>
 <p>La simulación verifica rangos univariantes y coherencia de mora. Los resúmenes de abril a agosto no permiten verificar toda la trayectoria ni garantizan que el perfil conjunto sea frecuente. Sin uso para decisiones crediticias.</p>
 <div id="explain"></div>
 ${fold('Diagnóstico e interpretación del logit',table(['Variable','β','IC 95 % β','OR','Efecto medio','VIF','IV','Δ AUC¹'],labels.map((l,i)=>{
 let b=engine.Logit[i+1],d=1.96*engine.se[i+1]
 return [l,fmt(b),fmt(b-d)+' a '+fmt(b+d),fmt(Math.exp(b)),pct(engine.ame[i]),fmt(engine.vif[i],2),fmt(engine.bins[i].iv),fmt(engine.importance[i])]
 }))+'<p>IC Wald binomial. OR = exp(β). Efecto medio = β × promedio de p(1−p) en ajuste, derivada local por unidad incluso para variables discretas. VIF alto indica redundancia. ¹ Caída media de AUC del boosting al permutar cada variable cinco veces en calibración. Los predictores correlacionados pueden sustituirse.</p>')}
 ${fold('Scorecard, regularización y transformaciones','<p>El logit L2 usa predictores estandarizados en ajuste y penalización unitaria. La scorecard estima un logit L2 con pesos de evidencia por deciles únicos de ajuste. WoE = ln(fracción de no eventos / fracción de eventos), con 0,5 por celda. IV suma las diferencias de fracciones multiplicadas por WoE. Los cortes son inclusivos por la izquierda. No se seleccionan variables por IV.</p>'+code('features.sql')+code('develop.py'))}
 <a class="cta" href="#estudio">Estudio original y tablas　↗</a>`
}
function initScore(){
 function calc(){
  $('explain').innerHTML=''
  const values=fields.map((_,i)=>$('v'+i).valueAsNumber)
  let x
  try{x=transform(values)}catch(e){$('prediction').textContent=e.message;return}
  const p=score(x), k=$('model').value,v=p[k]
  $('prediction').innerHTML=`<div class="big">${pct(v)}</div>PD a un mes · ${Math.round(600-20*Math.log2(Math.max(1e-8,v)/Math.max(1e-8,1-v)))} puntos
  <p>Escala ilustrativa de 600 puntos con odds 1 a 1. Duplicar las odds de impago resta 20 puntos. Se limita la probabilidad a [10⁻⁸, 1−10⁻⁸] para el puntaje.</p>
  <small>Sensibilidad · mora de septiembre</small>${table(['Meses','PD'],[0,1,2,3,6,8].map(t=>{let a=values.slice();a[2]=t;return [t,pct(score(transform(a))[k])]}))}`
  $('explain').innerHTML=`<h2>¿Qué mueve la estimación?</h2><div class="split"><div><h3>Comparación de PD</h3>${table(['Modelo','PD'],names.map(m=>[m,pct(p[m])]))}</div><div><h3>Contribuciones del logit</h3>${table(['Variable','Valor SQL','β × x'],[['Constante','1',fmt(engine.Logit[0])],...labels.map((l,i)=>[l,fmt(x[i]),fmt(x[i]*engine.Logit[i+1])])])}<p>La suma es el logaritmo de las odds del logit original. Una contribución positiva eleva esas odds respecto al vector cero. No implica causalidad.</p></div></div>`
 }
 $('profile').oninput=$('model').onchange=calc
 $('profile').onreset=()=>setTimeout(calc,0)
 $('profile').onsubmit=e=>e.preventDefault()
 calc()
}
;
function validation(){
 return `<h1>Validación de modelos</h1>
 <p class="intro">El boosting separa mejor los casos que el logit en esta cohorte. La mejora no acredita estabilidad futura. Evalúa ambos resultados por separado.</p>
 <div class="split"><label>Referencia<select id="ref">${options(names,'Logit')}</select></label><label>Alternativa<select id="alt">${options(names,boost)}</select></label></div>
 <div id="compare"></div>
 <label>Curva <select id="curve"><option value="deciles">Calibración</option><option value="roc">ROC</option><option value="pr">Precisión y sensibilidad</option></select></label>
 <div class="split"><div id="curveview"></div><div><h3>Cómo leer las curvas</h3><p>En calibración, un punto sobre la diagonal indica que la PD media subestima el riesgo. Cada grupo contiene 600 clientes ordenados por PD, con desempate estable. La referencia constante se agrupa en un punto.</p><p>ROC y precisión–sensibilidad se dibujan con hasta 121 puntos. Las métricas usan las 6 000 observaciones de prueba. La prevalencia de eventos es 22,12 %.</p></div></div>
 <div id="segment"></div>
 <h2>¿Cuánto cuesta cambiar el corte?</h2>
 <p>Ensayo sobre el boosting original en <b>calibración</b>. Positivo si PD ≥ corte. El deslizador no modifica las métricas de prueba ni define una política.</p>
 <label>Umbral <output id="cutLabel"></output><input id="cut" type="range" min="0" max="100" value="25"></label>
 <div id="confusion"></div>
 <h2>Estabilidad y deterioro</h2><p>Experimentos separados con el boosting original. En el primero se repiten perfiles con mora reciente para alterar la mezcla. En el segundo se sustituyen PD por valores permutados con intensidad creciente. El nivel cero compara particiones aleatorias. Ningún nivel representa una fecha.</p>
 <div class="split"><label>Intensidad simulada <output id="level"></output><input type="range" min="0" max="10" value="0" id="shift"></label><label>Distribución<select id="variable">${options(['PD',...labels])}</select></label></div><div id="monitor"></div>
 ${fold('Diseño, incertidumbre y límites',`<p>Validación interna de una sola cohorte. Ajuste, calibración y prueba separados por cliente con semilla 350. IC percentil de AUC y Brier mediante 250 remuestras de prueba con reemplazo, sin reajustar. Para la diferencia del estudio original se usaron 500 remuestras pareadas estratificadas.</p>
 <p>La sigmoide estima a + b logit(PD) en calibración y aplica la logística inversa. La alternativa isotónica estima una función monótona por tramos para explorar no linealidad, con riesgo de sobreajuste y empates. La regresión diagnóstica en prueba solo mide desviaciones respecto a (0, 1). No realimenta el ajuste.</p>
 <p>PSI sobre PD frente a calibración y CSI sobre variables frente a ajuste. Σ(q−p) ln(q/p) sobre cortes de deciles únicos de referencia y 0,5 añadido a cada frecuencia. Señales didácticas sin valor normativo.</p>${code('review.py')}`)}
 <a href="#gobierno" class="cta">Revisar hallazgos y decisiones　↗</a>`
}
function matrix([tn,fp,fn,tp]){
 return table(['Real / Predicho','Sin impago','Impago'],[['Sin impago',tn,fp],['Impago',fn,tp]])+`<p>Sensibilidad ${pct(tp/(tp+fn))}　·　Especificidad ${pct(tn/(tn+fp))}　·　Precisión ${tp+fp?pct(tp/(tp+fp)):'indefinida'}</p>`
}
function findings(r){
 const [,,mean,auc,brier]=r.values
 return [
 ['AUC ≥ 0,70',auc>=.7,'Alta','Ordenamiento débil. Revisar especificación y datos.'],
 ['Brier < prevalencia de referencia',brier<results[names[0]].values[4],'Media','Sin mejora de error. Revisar probabilidades.'],
 ['Brecha media ≤ 1 pp',Math.abs(mean-r.values[1])<=.01,'Media','Sesgo agregado. Revisar por segmento.'],
 ['Pendiente entre 0,9 y 1,1',r.regression&&Math.abs(r.regression[1]-1)<=.1,'Media','Dispersión inadecuada o pendiente no estimable. Revisar calibración.'],
 ['Evidencia temporal y local',false,'Crítica','Transferencia desconocida. Bloquear uso y solicitar cohorte local posterior.']
 ]
}
function checks(r){
 return table(['Criterio ilustrativo','Estado','Severidad potencial','Riesgo y respuesta si falla'],findings(r).map(([c,ok,s,t])=>[c,ok?'Pasa':'Revisar',s,t]))
}
function initValidation(){
 function compare(){
  const keys=[$('ref').value,$('alt').value], [a,b]=keys.map(k=>results[k])
  const row=r=>[fmt(r.values[3]),r.ci[0].map(x=>fmt(x)).join(' – '),fmt(2*r.values[3]-1),fmt(r.ks),fmt(r.ap),fmt(r.values[4]),r.ci[1].map(x=>fmt(x)).join(' – '),fmt(r.loss),pct(r.values[2]),r.regression?r.regression.map(x=>fmt(x)).join(' / '):'Sin variación']
  const av=row(a),bv=row(b)
  $('compare').innerHTML=nums([['Δ AUC',fmt(b.values[3]-a.values[3])],['Δ Brier',fmt(b.values[4]-a.values[4])],['Prueba','6 000']])+table(['Métrica',...keys],['ROC AUC ↑','IC 95 %','Gini ↑','KS ↑','AP ↑','Brier ↓','IC 95 %','Log loss ↓','PD media','Intercepto / pendiente'].map((k,i)=>[k,av[i],bv[i]]))
  $('curveview').innerHTML=plot(keys,$('curve').value)
  $('segment').innerHTML=fold('Segmentos y revisión de edad',`<p>La comparación descriptiva no acredita equidad. Se omiten sexo, educación y estado civil por su sensibilidad y riesgo de discriminación. La edad permite auditar diferencias, sin justificar su uso en una decisión. Persisten posibles proxies.</p>${table(['Segmento','N','Tasa','AUC ref.','AUC alt.','PD alt.','Brier alt.'],b.groups.map(([n,y,p,auc,bs],i)=>[['21–29','30–49','50 o más','Sin mora reciente','Con mora reciente'][i],n,pct(y),fmt(a.groups[i][3]),fmt(auc),pct(p),fmt(bs)]))}<p>AUC logit con edad ${fmt(results.Logit.values[3])} y sin edad ${fmt(results['Sin edad'].values[3])}. La similitud agregada no excluye diferencias individuales.</p>`)+fold('Matriz de prueba · alternativa al 25 % fijo',matrix(b.matrix))+fold('Hallazgos de la alternativa · criterios demostrativos',checks(b))
 }
 function threshold(){
  const t=+$('cut').value
  $('cutLabel').value=t+' %'
  $('confusion').innerHTML=matrix(review.thresholds[t])
 }
 function monitor(){
  const k=+$('shift').value,j=$('variable').selectedIndex,s=review.scenarios[k],v=j?s.csi[j-1]:s.psi
  $('level').value=`${k} repeticiones / ${10*k} % de sustitución`
  const worst=Math.max(...s.csi.map(c=>c.index),s.psi.index)
  $('monitor').innerHTML=nums([['PSI de mezcla',fmt(s.psi.index)],['CSI máximo',fmt(Math.max(...s.csi.map(c=>c.index)))],['AUC con ruido',fmt(s.noise[3])]])+
  `<p>Deriva · ${worst>=.25?'alta, investigar antes de usar':worst>=.1?'en observación':'baja'} (máximo PSI o CSI, cortes 0,10 y 0,25). Mezcla · PD ${pct(s.mix[2])} frente a ${pct(s.mix[1])} observado. ${Math.abs(s.mix[2]-s.mix[1])>.01?'Alerta de descalibración superior a 1 pp.':''} Ruido · Brier ${fmt(s.noise[4])}.</p>`+
  fold(`${j?'CSI':'PSI'} ${fmt(v.index)} · comparar distribuciones`,table(['Desde (inclusive)','Referencia','Mezcla'],v.bands.map(([a,b],i)=>[i?fmt(v.cuts[i-1]):'−∞',pct(a),pct(b)])))
 }
 for(const id of ['ref','alt','curve'])$(id).onchange=compare
 $('cut').oninput=threshold
 $('shift').oninput=$('variable').onchange=monitor
 compare();threshold();monitor()
}
;
function governance(){
 return `<h1>Gobierno de modelos</h1><p class="intro">Expediente de revisión. Ningún modelo tiene autorización para decisiones reales. Desarrollo y revisión se ejecutan por separado dentro del mismo proyecto personal, sin independencia organizacional.</p>
 <label>Inventario · ficha de modelo<select id="inventory">${options([...names,'Pérdida sintética','Alerta de mora'],boost)}</select></label><div id="card"></div>
 <h2>Marco de referencia</h2>
 <p>Consulta del 11 de diciembre de 2026. La <a href="https://www.superbancos.gob.ec/bancos/codificacion-de-normas-de-la-sb-libro-uno-sistema-financiero/">codificación de la Superintendencia de Bancos</a> lista los capítulos I y II del título IX, libro I, para los sectores financieros público y privado en Ecuador. El capítulo I incorpora la reforma SB-2026-0447 de 6 de febrero de 2026. El II consultado recoge SB-2021-2263. El alcance de una implementación concreta exige revisión jurídica de las resoluciones y sus transitorias.</p>
 <p>Basilea publica PAP20 y RMA30 con fecha 1 de enero de 2026 en su guía consolidada. Orientación internacional para bancos y supervisores, sin atribuirle fuerza legal automática en Ecuador. Esta matriz identifica brechas y no acredita cumplimiento.</p>
 ${table(['Fuente y principio','Evidencia disponible','Brecha'],[
 ['<a href="https://www.superbancos.gob.ec/bancos/descargas/41656/">SB IX.I</a> arts. 2 y 4 · riesgo de modelo y líneas','Scripts separados, inventario','Falta revisión independiente'],
 ['SB IX.I art. 7 t · evaluación al menos anual del backtesting','<a href="#alertas">48 cortes históricos</a>','Sin proceso anual institucional'],
 ['SB IX.I art. 9 · pruebas de estrés documentadas','<a href="#perdida">Escenarios y parámetros</a>','Faltan responsables y cartera representativa'],
 ['<a href="https://www.superbancos.gob.ec/bancos/wp-content/uploads/downloads/2022/02/L1_IX_cap_II.pdf">SB IX.II</a> arts. 6–7 · monitoreo y revisión periódica','<a href="#validacion">PSI, CSI y segmentos</a>','Sin flujo operativo ni juicio de crédito formal'],
 ['<a href="https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/pap/20">PAP20</a> · validación de pérdida esperada','Contraste analítico y simulación','Sin estimación local, validación externa ni provisión contable'],
 ['<a href="https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30">RMA30</a> · estrés y uso en decisiones','Comparación de severidades','Sin vínculo con capital ni planes institucionales']])}
 ${fold('Acta propuesta e historial de cambios','<p>v1 · Cuatro familias, referencia y calibración sigmoide. v2 · Comparadores L2, WoE, sin edad e isotónico, simulación, series bancarias y revisión separada. Corte técnico 11/12/2026.</p><p>Propuesta sin firmas. El responsable de desarrollo congelaría datos, código y parámetros. Una unidad independiente replicaría la evidencia y documentaría objeciones. El comité decidiría alcance, vigencia y condiciones solo después de cerrar hallazgos críticos. Ante deterioro, suspender y volver a revisión manual. Mantener registro de incidencias y versiones.</p>')}`
}
function initGovernance(){
 function render(){
  const k=$('inventory').value,r=results[k],loss=k==='Pérdida sintética'
  const method=k.replace(' calibrado','')
  const desc={'Prevalencia de ajuste':'Frecuencia de ajuste',Logit:'GLM logístico',Probit:'GLM normal acumulado',L2:'Logit regularizado','Sin edad':'Logit sin edad',WoE:'Logit sobre pesos de evidencia',[RF]:'200 árboles, hoja mínima 40',[HGB]:'120 iteraciones, 15 hojas','Boosting isotónico':'Boosting e isotónica en calibración'}
  $('card').innerHTML=`<h2>${k}</h2><small>${r?'PD':'SIM'}-${String($('inventory').selectedIndex+1).padStart(2,'0')} · v2.0 · revisión interna parcial</small>
  <p>${r?'Ordenar riesgo de impago a un mes en UCI 350. '+desc[method]+(k.endsWith(' calibrado')?' con sigmoide':'')+'.':loss?'Cuantificar pérdidas a doce meses mediante Bernoulli y LGD fija en 180 exposiciones sintéticas.':'Anticipar mora mensual agregada con persistencia y autorregresiones en datos SB e inflación WDI.'}</p>
  <p>Riesgo inherente alto por posible uso fuera del dominio. Materialidad actual educativa, sin exposición monetaria comprometida.</p>
  ${r?nums([['AUC',fmt(r.values[3])],['Brier',fmt(r.values[4])],['AP',fmt(r.ap)]])+checks(r):loss?'<p>Contraste de la media simulada con la esperanza teórica en tres escenarios. Hallazgo alto por supuestos sin estimar. Obtener datos longitudinales y contrastar dependencia antes de estimar capital.</p>':'<p>Comparar MAE contra persistencia. Ninguna extensión mejora la referencia en los cuatro bancos. Hallazgo alto por escaso valor incremental. Solicitar series con fechas reales de publicación y evaluar nuevos orígenes.</p>'}
  <h3>Decisión propuesta · solo investigación</h3><p>Monitoreo mensual de ${r?'mezcla, tasas observadas, AUC y Brier':loss?'concentraciones y parámetros de pérdida':'errores y cobertura de intervalos'}. Revisión anual y ante cambios de datos o supuestos. Los criterios son demostrativos y no pertenecen a Banco de Loja.</p>
  <a class="cta" href="#${r?'validacion':loss?'perdida':'alertas'}">Consultar pruebas ↗</a>`
 }
 $('inventory').onchange=render;render()
}
const evidence=`<h1>Riesgo de modelo en la práctica</h1><p>La experiencia en Banco de Loja aporta contexto de crédito. Las pruebas de validación corresponden al laboratorio independiente.</p>${[
 ['banca','Crédito y cartera','Capacidad de pago, seguimiento y recuperación en banca de empresas y pymes.'],
 ['utpl','Modelización institucional','Construcción de un logit y comunicación para la toma de decisiones.'],
 ['validacion','Revisión técnica','Bootstrap, pruebas de calibración y comparación sin edad.'],
 ['observatorio','Ingeniería de datos','SQL relacional y series de cuatro entidades.'],
 ['tesis','Econometría','Contraste de Stata con R y Python en un panel latinoamericano.'],
 ['gobierno','Seguimiento y control','Registro de brechas y límites de uso.']].map(([k,t,d])=>`<a class="entry" href="#${k}"><div>${t}<p>${d}</p></div>↗</a>`).join('')}`
const documentation=()=>`<h1>Documentación técnica</h1><p>Los laboratorios financieros son proyectos independientes desarrollados con asistencia de IA y datos públicos o sintéticos. No son modelos de Banco de Loja. La autoría, dirección académica y coautoría se describen en cada investigación.</p>
 <h2>Cómo se obtiene la evidencia</h2><p><a href="https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients">Yeh · UCI 350</a> → validación SHA-256 → SQLite → GLM en R y modelos de Python → revisión técnica → JavaScript estático. La prueba es común a todos los candidatos y ya fue consultada en el estudio original. Una decisión futura necesitaría una cohorte nueva.</p>
 <p>Semilla 350 para partición, árboles y remuestreo. El comparador exporta nodos, coeficientes, cortes y calibradores. XGBoost no forma parte del entorno fijado. Se usa HistGradientBoosting. Detalles de los demás análisis en cada módulo.</p>
 <p><code>make verify</code> reproduce el proyecto completo en el entorno local del autor con los insumos originales. <code>make browser</code> repite el control visual en Chrome. La web funciona sin esos insumos.</p>
 ${Object.keys(sources).map(code).join('')}<p><a href="#estudio">Informe de credit scoring</a> · <a href="#evidencia">Competencias y evidencias</a></p>`
;
const nav={inicio:'Inicio',laboratorio:'Laboratorio financiero',investigacion:'Investigación econométrica',experiencia:'Experiencia profesional',cv:'Currículum',docs:'Documentación técnica'}
const pages={inicio:home,laboratorio:()=>'<h1>Laboratorio financiero</h1><p class="intro">Seis módulos para estudiar cómo se estima, se valida y se controla el riesgo.</p>'+directory,scoring:simulator,validacion:validation,gobierno:governance,evidencia:evidence,docs:documentation,estudio:study,...window.research,...window.loss,...window.ecuador}
function route(){
 const key=location.hash.slice(1)
 const page=Object.hasOwn(pages,key)?key:'inicio'
 const index=routes.findIndex(r=>r[0]===page)
 const group=page in nav?page:index>=0||page==='estudio'?'laboratorio':['tesis','isar','chile'].includes(page)?'investigacion':'experiencia'
 $('menu').innerHTML=Object.entries(nav).map(([k,t])=>`<a href="#${k}" ${k===group?'aria-current="page"':''}>${t}</a>`).join('')
 $('toggle').setAttribute('aria-expanded','false')
 const next=routes[(index+1)%6]
 const content=typeof pages[page]==='function'?pages[page]():pages[page]
 $('stage').innerHTML=page==='inicio'?content:`<article>${index>=0?`<div class="crumb"><a href="#laboratorio">← Laboratorio</a>　/　0${index+1} de 06</div>`:''}${content}${index>=0?`<a class="entry next" href="#${next[0]}"><small>Siguiente</small><div>${next[1]}</div>→</a>`:''}</article>`
 if(page==='inicio')$('hero').onchange=()=>{
  const s=$('hero').selectedIndex?' calibrado':''
  $('heroPlot').innerHTML=plot(['Logit'+s,HGB+s],'deciles')
 }
 if(page==='scoring')initScore()
 if(page==='validacion')initValidation()
 if(page==='gobierno')initGovernance()
 if(window.research&&page in window.research)window.initResearch(page)
 if(window.loss&&page in window.loss)window.initLoss(page)
 if(window.ecuador&&page in window.ecuador)window.initEcuador(page)
 document.title=(page==='inicio'?'Financial Risk Laboratory':document.querySelector('h1')?.innerText)+' · Fernando Augusto Ríos Cabrera'
 window.scrollTo(0,0)
 $('stage').focus({preventScroll:true})
}
$('toggle').onclick=()=>{$('toggle').setAttribute('aria-expanded',String($('toggle').getAttribute('aria-expanded')!=='true'))}
$('menu').onclick=()=>$('toggle').setAttribute('aria-expanded','false')
window.onhashchange=route
route()
