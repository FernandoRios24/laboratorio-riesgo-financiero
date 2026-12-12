;(()=>{
'use strict'
const {thesis: t,isar,logit,chile} = {"thesis": {"growth": [0.6872, -0.7913, -0.6353, 2.351, 4.3542, 3.9548, 4.7651, 5.2028, 4.4071, -1.3245, 5.4267, 4.8076, 2.884, 3.5132, 1.8098, 1.1435, 0.7161, 1.9232, 0.8344, -0.1537, -9.024, 8.4278, 3.8391, 1.5323, 1.063], "coefs": [[-1.584, -1.5837186079712553, 0.7249974043945813, -1.6220975869795764], [0.041, 0.041370193229161516, 0.07900132656183821, 0.04034349835030364], [-0.357, -0.35671712568469577, 0.10921524101751592, -0.36423500659081787], [-2.075, -2.074715800493686, 2.0044955496902963, -2.0781382162068587], [-3.672, -3.67150386872947, 4.262781270276588, -3.8143430585740683], [0.061, 0.061053618359052014, 0.02648366521035955, 0.061124927464609506], [0.048, 0.04756574574236012, 0.015153244121489749, 0.04877336005722399]], "cov": [[0.52562123637888, -0.009700291633330338], [-0.009700291633325244, 0.00022962080740546363]], "country": [["ARG", 26.325972250484305], ["BOL", 8.010731197197797], ["BRA", 38.13962024660004], ["CHL", 14.222491080553205], ["COL", 26.041276714767474], ["CRI", 60.023345677235795], ["ECU", 7.290609758371014], ["MEX", 77.95147309687482], ["PAN", 10.351376074151743], ["PER", 12.501964960145887], ["PRY", 9.579972585792811], ["URY", 25.302889631062715]]}, "isar": [["CUB", 21.6999608303956, 91.5375636672326, 88.8261142498431, 76.0299613625006, 37.9961908580593, 63.2179581936062, 62.9796629522155, 50.9766666666667], ["CRI", 67.3134107490032, 88.4072580645161, 49.2074017990449, 77.7656638846424, 31.9165998396151, 62.9220668673643, 63.346703469718, 54.5866666666667], ["VEN", 81.5122723673793, 87.2453310696095, 40.7987849976073, 74.3730831137327, 13.0813953488372, 59.4021733794332, 60.8235287902347, 53.3033333333333], ["BRA", 74.4476481025071, 48.0130517826825, 50.815703047839, 58.2707844021395, 61.0481823041967, 58.519073927873, 59.1326826793243, 53.0633333333333], ["PAN", 60.7336248014159, 73.4693336162988, 45.1375802869041, 76.0601123860792, 26.9997995188452, 56.4800901219086, 57.4409398994989, 50.6833333333333], ["DOM", 43.4707785398361, 75.429753820034, 32.9393573420983, 58.1999284426887, 67.17037556803, 55.4420387425374, 53.0023424423075, 50.5], ["ECU", 30.3956130043087, 87.1683998302207, 67.265931297865, 57.7238900800264, 17.6398356054531, 52.0387339635748, 51.9825210783037, 45.71], ["COL", 39.0480581518048, 75.7454371816638, 38.3220655362029, 61.1146896398929, 34.6389668537824, 49.7738434726694, 48.9402498503534, 45.91], ["ARG", 34.7642064737136, 32.8125, 49.4782922130564, 80.5453623858708, 50.0, 49.5200722145282, 50.7683525552248, 46.5633333333333], ["URY", 28.2264449722882, 37.9032258064516, 33.177022224992, 86.4127601487152, 61.2895950280674, 49.4018096361029, 49.3718710543865, 46.42], ["SLV", 19.7809440241918, 88.6831494057725, 62.203330150798, 32.7822669033328, 42.0542635658915, 49.1007908099973, 46.5980345521766, 44.8566666666667], ["MEX", 18.4117756200136, 68.1663837011885, 52.1325817668461, 50.8841495789786, 36.8100106923283, 45.280980271871, 44.1721776680422, 41.9733333333333], ["PER", 42.82653917717, 83.5393675721562, 36.9262412719858, 39.7429675040405, 17.3073710237904, 44.0684973098286, 43.0908246962679, 42.6833333333333], ["BOL", 73.5263005603863, 42.0601655348048, 33.159292377673, 30.0321914576757, 40.7001804330393, 43.8956260727158, 44.2826188556072, 44.98], ["CHL", 32.3702478085906, 50.0, 46.2016217043171, 60.7120933087784, 29.5684643143545, 43.7704854272081, 44.383755161059, 41.72], ["PRY", 56.1362277609417, 9.12828947368421, 15.647920619252, 50.4022452998957, 85.7641673349372, 43.4157700977422, 42.7956995890393, 46.4233333333333], ["HTI", 10.7805558538531, 73.9733658743633, 45.3456864978137, 16.1048689138577, 56.7528735632184, 40.5914701406212, 36.7804471285951, 39.5533333333333], ["NIC", 64.7598551659929, 0.0, 22.4562011178698, 45.2358303524577, 34.7275126971398, 33.435879866692, 35.9085142540955, 38.86], ["HND", 46.3209756879618, 38.8184422750424, 30.2981609811987, 18.6796149245324, 20.6445469125902, 30.9523481562651, 31.1401717812572, 35.28], ["GTM", 31.5617081394869, 35.009019524618, 6.92167577413479, 16.1612698245947, 48.0118952151831, 27.5331136956035, 25.382753130327, 34.67]], "chile": {"results": [[0.3593629107429938, 0.8577798620674941, 21.808463140896944, 0.42332871601415034, -1.9693024273010098, -1.741994404139998, -2.441009788625742], [0.2519299247956631, 0.4217398293517583, 1.26838800463239, 1.6324932570445079, -3.817598314294746, -3.51087340672815, -4.534505423343417]], "eg": -1.9980952846553395, "critical": [-3.621960646954043, -2.9515059498034137, -3.884757759331667]}, "logit": [-0.460534327892476, -0.588638088148794, -1.05955056225837, 0.181494767467681, 0.203875]}
const n=(v,k=3)=>Number(v).toFixed(k).replace('.',',')
const select=(id,text,entries,current)=>`<label>${text} <select id="${id}">${entries.map(([k,v])=>`<option value="${k}" ${k===current?'selected':''}>${v}</option>`).join('')}</select></label>`
const table=(heads,rows)=>`<div class="scroll" tabindex="0" style="overflow-x:auto"><table><thead><tr>${heads.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
const note=(caption,html)=>`<details><summary>${caption}</summary>${html}</details>`
const index=items=>items.map(([slug,title,body],i)=>`<div style="padding:1.2em 0;border-top:1px solid #80808055"><small>0${i+1}</small><h2 style="margin:.25em 0"><a href="#${slug}">${title} ↗</a></h2>${body}</div>`).join('')
const credit='Fernando Augusto Ríos Cabrera'
const names=['Log del GPR','IED / PIB','Manufacturas','Instituciones','Inflación transformada','Comercio mundial','Interacción']
const jobs=[
 ['banca','Banco de Loja','Abril – septiembre de 2026 · Pasantía remunerada de medio tiempo · Asistente de Banca Empresas y Pymes',
 'Analicé la capacidad de pago y el sustento financiero de solicitudes de empresas y pequeños negocios. Participé en la estructuración y el trámite de operaciones de crédito.',
 'Di seguimiento a la cartera de clientes corporativos y pymes. Gestioné cobros de operaciones vencidas y negocié pagos. También apliqué procedimientos de prevención de lavado de activos en la vinculación y el seguimiento de clientes.',
 'La experiencia de originación y cobranza me permite distinguir la información disponible al decidir un crédito de las señales de mora que aparecen después. Mi trabajo en el banco no incluyó validación institucional de modelos.'],
 ['utpl','Logit institucional en la UTPL','Abril – septiembre de 2025 · Pasantía remunerada de medio tiempo · Asistente de Investigación y Proyectos',
 'Construí desde cero un modelo Logit que aportó información para la toma de decisiones universitarias. Preparé y depuré información académica y socioeconómica, diseñé indicadores de desempeño y elaboré reportes y presentaciones ejecutivas para la coordinación.',
 'Para comunicar una probabilidad estimada conviene explicar primero qué evento representa, cuáles son sus límites y qué decisión puede informar. El código, los datos y las métricas del modelo institucional no están disponibles para esta reproducción.'],
 ['finanzas','API-LOJA','Febrero – diciembre de 2024 · Asistente de Finanzas · Medio tiempo',
 'Actualicé flujos de caja para monitorear ingresos, egresos y liquidez. Participé en conciliaciones para comprobar la correspondencia de los registros contables con los movimientos reales.',
 'Usé tablas dinámicas y macros de Excel para automatizar tareas contables y elaborar reportes para la gerencia.'],
 ['soporte','UEF La Dolorosa','Octubre de 2021 – abril de 2022 · Auxiliar de Soporte Técnico · Medio tiempo',
 'Resolví incidencias informáticas y apoyé a usuarios. Colaboré en el diseño y mantenimiento de bases internas y elaboré informes técnicos.']
]
const back='<p><a href="#investigacion">← Investigación econométrica</a></p>'
const isoNames={ARG:'Argentina',BOL:'Bolivia',BRA:'Brasil',CHL:'Chile',COL:'Colombia',CRI:'Costa Rica',CUB:'Cuba',DOM:'República Dominicana',ECU:'Ecuador',GTM:'Guatemala',HND:'Honduras',HTI:'Haití',MEX:'México',NIC:'Nicaragua',PAN:'Panamá',PER:'Perú',PRY:'Paraguay',SLV:'El Salvador',URY:'Uruguay',VEN:'Venezuela'}
const labelCountry=([k])=>[k,isoNames[k]+' · '+k]
const countries=t.country.map(labelCountry).sort()
const periods=['Niveles logarítmicos','Primeras diferencias de logs']
const dimensions=['Biodiversidad','Bosques','Clima','Salud ambiental','Agricultura','ISAR regional','Peso por indicador','Escala global']
function macro(){
 const lo=Math.floor(Math.min(...t.growth,0)),hi=Math.ceil(Math.max(...t.growth,0))
 const y=v=>20+175*(hi-v)/(hi-lo)
 return `<figure class="plot"><small>PIB por habitante · crecimiento medio anual</small>
 <svg role="img" aria-label="Promedio simple del crecimiento anual de las doce economías, 2000 a 2024" viewBox="0 0 510 230">
 ${[lo,0,hi].map(v=>`<text x="42" y="${y(v)+4}" text-anchor="end">${v}%</text><path d="M47 ${y(v)}H505" stroke="currentColor" opacity=".3"/>`).join('')}
 ${t.growth.map((v,i)=>`<rect x="${50+18*i}" y="${y(Math.max(v,0))}" width="14" height="${Math.abs(y(v)-y(0))}" fill="${v<0?'#ac3819':'#15574c'}"><title>${2000+i} · ${n(v,2)} %</title></rect>${i%6===0?`<text x="${57+i*18}" y="220" text-anchor="middle">${2000+i}</text>`:''}`).join('')}
 </svg><figcaption>Extensión descriptiva sobre la base de la tesis. Cada país pesa 1/12. No es la tasa de crecimiento del agregado regional.</figcaption></figure>`
}
const pages={
investigacion:`<h1>Investigación econométrica</h1>${index([
 ['tesis','Riesgo geopolítico y crecimiento','Tesis propia · 12 economías de América Latina, 2000–2024. ¿Cuánto cambia la asociación según la composición exportadora?'],
 ['isar','Sostenibilidad ambiental regional','En coautoría con Leonardo Medina · Cómo cambian las posiciones de 20 países al modificar la normalización y los pesos.'],
 ['chile','Diagnóstico de una función de producción','Reproducción independiente · Series públicas de Chile para evaluar el riesgo de obtener relaciones espurias.']
])}`,
tesis:`${back}<small>Tesis de Economía · UTPL · 2026</small><h1>Geopolítica, fragmentación del comercio y su impacto en el crecimiento económico de América Latina</h1>
<p><strong>Autor</strong> · ${credit}<br>Dirección académica · Patricia Yolanda Guerrero Riofrío</p>
<p>¿Cómo cambia la relación entre el riesgo geopolítico y el crecimiento del PIB per cápita según la estructura exportadora? Mi hipótesis fue que la fragmentación comercial reduce el crecimiento y que el efecto depende de la composición productiva. La asociación estimada cambia de signo cerca del 33,3 % de exportaciones manufactureras.</p>
${macro()}
<h2>Un choque, doce economías</h2><p>Elige una economía para calcular la variación asociada a un aumento del 10 % en el índice de riesgo geopolítico mundial (GPR), con las demás variables y las medias fijas.</p>
${select('rCountry','País · ISO',countries,'ECU')}
<div aria-live="polite" id="rEffects"></div>
<p>La línea muestra la interacción estimada. Los puntos usan la participación manufacturera media de 2000–2024. El intervalo es aproximado, con errores agrupados por país y solo 12 grupos.</p>
${note('Pregunta, fuentes y especificación',`<p>Panel balanceado de 300 observaciones, 12 países y 25 años. Con el primer rezago quedan 288. El crecimiento anual del PIB per cápita se expresa en puntos porcentuales. Los regresores entran con un año de rezago.</p>
<p>Relacioné el logaritmo natural del GPR con la participación manufacturera en las exportaciones, medida de 0 a 100. Incluí su producto, la IED como porcentaje del PIB, ln(1 + inflación/100), el comercio mundial y el promedio de Estado de derecho, estabilidad política y control de la corrupción.</p>
<p>Fuentes declaradas en la investigación · WDI y WGI del Banco Mundial, Caldara e Iacoviello, UNCTAD, CEPALSTAT, FMI y OMC. La réplica conserva la base de la tesis. Las unidades originales de inflación y comercio mundial requieren contraste con los proveedores antes de reutilizar la serie.</p>
<p>El modelo de efectos aleatorios correlacionados de Mundlak añade medias nacionales. La derivada respecto de ln(GPR) es β₁ + β₇ × manufacturas. Para un cambio del 10 % multiplico esa pendiente por ln(1,1).</p>`)}
${note('Selección de modelo y robustez · resultados originales',`<p>Hausman no rechaza efectos aleatorios en la base (p = 0,5747). Al añadir la interacción, las cuatro medias son conjuntamente relevantes en Mundlak (χ² = 14,57, p = 0,0057). El VIF máximo de 1,29 corresponde al modelo base sin interacción.</p>
<p>Wald modificado (p = 0,0001) y Wooldridge (p = 0,0085) apuntan a heterocedasticidad y autocorrelación. Los errores agrupados permiten dependencia dentro de cada país. Con PCSE y AR(1) la interacción alcanza 0,045 con error de 0,030 y pierde precisión. Con segundo rezago de IED, manufacturas e inflación llega a 0,046 en 276 filas.</p>
<p>Los efectos anuales absorben la variación común del GPR. Por eso su coeficiente aislado no se interpreta con efectos completos de año. El GPR aproxima el choque y no mide directamente la fragmentación.</p>`)}
<h2>Contraste con Stata</h2><p>Las siete pendientes publicadas coinciden a tres decimales con la reconstrucción en R y Python. La tabla muestra la estimación y el intervalo normal del 95 % de la réplica.</p>
${select('rCoef','Coeficiente',names.map((v,i)=>[i,v]),6)}
<div id="rForest"></div>
${table(['Regresor','Stata M5','R y Python','IC 95 %','Alternativa'],t.coefs.map(([b,x,se,z],i)=>[names[i],n(b),n(x,4),`${n(x-1.96*se)} a ${n(x+1.96*se)}`,n(z)]))}
${note('Cómo se reconstruyó el resultado',`<p>Reconstruí por mínimos cuadrados las pendientes de la tabla 4 y el Wald de la tesis con cuatro medias de todo el período (IED, manufacturas, instituciones e inflación). Esta combinación reproduce las cifras redondeadas y no demuestra cuál fue el comando final. Las medias usan todo el historial y solo sirven para análisis retrospectivo.</p>
<p>La alternativa emplea las medias de 24 rezagos disponibles e incluye la media de la interacción, como en el script ampliado. Coincide con las pendientes de efectos fijos. El coeficiente del GPR pasa de −1,584 a −1,622. Stata no se volvió a ejecutar. Los contrastes de selección se transcriben de la tesis, salvo el Wald conjunto recalculado.</p>
<pre><code>xtset pais_id year
xtreg crecimiento L.(gpr ied man inst inf comercio inter) ///
    media_ied media_man media_inst media_inf, re vce(cluster pais_id)</code></pre><p>Esquema en sintaxis Stata con nombres abreviados. El manuscrito de artículo derivado es un documento diferente de la tesis.</p>`)}
<p>Una exposición desigual al mismo choque justifica explorar escenarios diferenciados de estrés. Este panel no estima morosidad ni establece causalidad.</p>${back}`,
isar:`${back}<small>Investigación en coautoría · EPI 2024</small><h1>Índice de Sostenibilidad Ambiental Regional</h1>
<p>${credit} y Leonardo Medina</p><p>Entre 20 países, Ecuador obtiene 52,0 puntos y ocupa el séptimo lugar. Cambiar la escala de referencia altera el orden más que sustituir la ponderación por dimensiones.</p>
${select('rIso','País',isar.map(labelCountry).sort(),'ECU')} ${select('rDim','Vista',dimensions.map((v,i)=>[i,v]),5)}
<div id="rRanking"></div>
${note('De 14 indicadores a cinco dimensiones',`<p>La rutina de R reunió por código ISO los indicadores de Yale EPI 2024. En la réplica utilicé la copia local de las puntuaciones de la edición 2024. En Chile y Uruguay imputamos PFL con el mínimo regional. En Uruguay imputamos además TCG con la mediana. Esta regla puede penalizar a un país por falta de datos. La correlación entre saneamiento y agua inseguros alcanzó 0,977, así que promediamos USD y UWD antes de normalizar.</p>
<p>Los tres componentes principales de los 14 indicadores estandarizados explican en conjunto el 66,4 % de la varianza, frente al 66,3 % al sumar los porcentajes redondeados del informe. Usamos el PCA para diagnóstico y mantuvimos pesos explícitos.</p>
<p>Tras escalar los 13 indicadores resultantes entre 0 y 100 por mínimo y máximo regionales, promediamos dentro de cada dimensión y asignamos 20 % a cada una. La segunda versión asigna 1/13 a cada indicador. La tercera aplica pesos por dimensión en la escala global de origen.</p>
<pre><code>pca &lt;- prcomp(d, scale.=TRUE)
escala &lt;- function(x) 100*(x-min(x))/diff(range(x))
isar &lt;- rowMeans(dimensiones)</code></pre>`)}
<p>La correlación de rangos con el índice base fue 0,980 al cambiar los pesos y 0,910 al cambiar la escala. Reproduje con R y Python las 160 cifras de dimensiones e índices a una decimal. En scoring, repetir este contraste permite detectar dependencia de los pesos y cambios de orden al modificar la población de referencia.</p>${back}`,
chile:`${back}<small>Reproducción independiente · Chile · 1990–2024</small><h1>¿Una función de producción o una tendencia compartida?</h1>
<p>Con 35 años de datos públicos, la relación logarítmica entre PIB, inversión fija y fuerza laboral presenta alta colinealidad y residuos persistentes. La prueba sobre los residuos no aporta evidencia suficiente de cointegración. Reformulé el ejercicio para estudiar variaciones de corto plazo.</p>
${select('rMode','Especificación',periods.map((v,i)=>[i,v]),0)}
<div aria-live="polite" id="rChile"></div>
${note('Diagnóstico y decisiones',`<p>La regresión Cobb–Douglas incluye constante, log de la formación bruta de capital fijo y log de la fuerza laboral. El flujo de inversión aproxima imperfectamente el stock de capital. La fuerza laboral tampoco mide horas trabajadas.</p>
<p>Pruebas ADF con un rezago, constante y tendencia en niveles y solo constante al diferenciar. En niveles no rechazo raíz unitaria. Tras diferenciar rechazo esa hipótesis para las tres series. El estadístico Engle–Granger sobre residuos, sin constante y con un rezago, es ${n(chile.eg)} frente al crítico simulado de ${n(chile.critical[2])}.</p>
<p>Valores críticos al 5 % aproximados mediante 3 000 réplicas de paseos aleatorios gaussianos independientes con la misma longitud y regresores determinísticos, semilla 2026. La muestra pequeña limita la potencia. Mínimos cuadrados en diferencias estima asociaciones de crecimiento y no elasticidades estructurales de largo plazo.</p>`)}
<p>Fuente · Banco Mundial, WDI, corte de la API del 11 de noviembre de 2026. ${['NY.GDP.MKTP.KD','NE.GDI.FTOT.KD','SL.TLF.TOTL.IN'].map((s,i)=>`<a href="https://api.worldbank.org/v2/country/CHL/indicator/${s}?date=1990:2024&amp;format=json">${['PIB real','FBCF real','Fuerza laboral'][i]}</a>`).join(' · ')}. Cálculos propios sobre las tres series públicas.</p>${back}`,
experiencia:`<h1>Experiencia profesional</h1><p>En la UTPL construí un Logit para apoyar decisiones universitarias. En Banco de Loja analicé capacidad de pago y di seguimiento a operaciones de crédito.</p>
${index([jobs[1],jobs[0],...jobs.slice(2)].map(([id,title,desc])=>[id,title,desc]))}`,
cv:`<small>Loja · Ecuador</small><h1>${credit}</h1><p>Economista de la Universidad Técnica Particular de Loja (2026) y bachiller técnico en Sistemas por la UEF La Dolorosa (2022).</p>
<h2>Trayectoria</h2>${jobs.map(([k,title,when,body])=>`<h3><a href="#${k}">${title} ↗</a></h3><p>${when}</p><p>${body}</p>`).join('')}
<h2>Investigación y herramientas</h2><p><a href="#tesis">Panel de crecimiento latinoamericano</a> en Stata y réplica con R y Python. <a href="#isar">Índice ambiental regional</a> en R. Preparación de datos en SQL y automatización de reportes con Excel.</p>
<p>Trabajo de campo en Puyango y Zapotillo. Integrante del equipo ganador del Innovafest con el proyecto de meliponicultura. Talleres de oratoria y mentoría en el Foro de Oradores del Ecuador.</p>
<p>Español nativo · Inglés C1 declarado</p><button type="button" id="rPrint">Imprimir currículum</button>`
}
for(const [key,title,when,...body] of jobs)
 pages[key]=`<a href="#experiencia">← Experiencia profesional</a><h1>${title}</h1><p><em>${when}</em></p>${body.map(p=>`<p>${p}</p>`).join('')}`
pages.utpl+=`<h2>Ejercicio independiente con datos sintéticos</h2>
<p>Demostración de método. El evento binario ficticio y los dos predictores se generaron en R con semilla 350. Ninguna variable ni cifra procede de la UTPL.</p>
<label>Actividad estandarizada <input type="range" id="rActivity" min="-2" max="2" step=".1" value="0"></label>
<label>Asistencia simulada <input type="range" id="rAttendance" min="0" max="100" value="65"></label>
<p aria-live="polite" id="rLogit"></p>
${note('Estimación en R y desempeño',`<p>De 800 observaciones independientes, 600 se usaron para estimar el Logit y 200 para evaluar. El Brier es ${n(logit[3],4)} frente a ${n(logit[4],4)} con la prevalencia de ajuste. El generador logístico favorece el método y limita la interpretación del desempeño.</p>
<pre><code>model &lt;- glm(event ~ activity + attendance,
             data=train, family=binomial())
predict(model, newdata=test, type="response")</code></pre>
<p>η = ${n(logit[0])} − ${n(-logit[1])} × actividad − ${n(-logit[2])} × asistencia en fracción. La probabilidad es 1 / (1 + exp(−η)).</p>`)}`
const el=id=>document.getElementById(id)
function coefficient(){
 const j=Number(el('rCoef').value)
 const [ref,x,se,alt]=t.coefs[j]
 const width=Math.max(Math.abs(x)+1.96*se,Math.abs(alt),Math.abs(ref))*1.08
 const X=z=>280+150*z/width
 el('rForest').innerHTML=`<svg viewBox="0 0 450 155" style="width:100%;height:auto" role="img" aria-label="${names[j]}, intervalo de confianza y contraste de especificaciones" fill="currentColor" font-size="14">
 <path d="M280 8V115" stroke="currentColor" opacity=".5" stroke-dasharray="3 3"/>
 <path d="M${X(x-1.96*se)} 57H${X(x+1.96*se)}" stroke="#ac3819" stroke-width="3"/>
 ${[ref,x,alt].map((v,i)=>`<text x="2" y="${26+36*i}">${['Stata M5','R y Python','Alternativa'][i]}</text><circle cx="${X(v)}" cy="${21+36*i}" r="5" fill="${i===1?'#ac3819':'currentColor'}"><title>${n(v,4)}</title></circle>`).join('')}
 <path d="M130 115H430" stroke="currentColor" opacity=".4"/>
 ${[-width,0,width].map(v=>`<text text-anchor="middle" x="${X(v)}" y="137">${n(v,2)}</text>`).join('')}</svg>`
}
function effects(){
 coefficient()
 const key=el('rCountry').value
 const m=t.country.find(r=>r[0]===key)[1]
 const k=Math.log1p(.1)
 const effect=x=>k*(t.coefs[0][1]+x*t.coefs[6][1])
 const half=1.96*k*Math.sqrt(t.cov[0][0]+2*m*t.cov[0][1]+m*m*t.cov[1][1])
 const X=x=>48+5*x,Y=x=>135-440*effect(x)
 el('rEffects').innerHTML=`<p><strong>${key} · ${n(m,2)} % de manufacturas · ${n(effect(m))} puntos porcentuales de crecimiento</strong><br>IC del 95 % de ${n(effect(m)-half)} a ${n(effect(m)+half)} puntos.</p>
 <svg viewBox="0 0 480 260" style="width:100%;display:block;height:auto;font:14px sans-serif" fill="currentColor" role="img" aria-label="Cambio del crecimiento en puntos porcentuales según peso manufacturero">
 ${[-.2,-.1,0,.1,.2].map(y=>`<path d="M48 ${135-440*y}h400" stroke="currentColor" opacity="${y?.13:.6}"/><text x="3" y="${140-440*y}">${n(y,1)}</text>`).join('')}
 <path d="M48 ${Y(0)}L448 ${Y(80)}" stroke="currentColor" stroke-width="2"/>
 ${[0,20,40,60,80].map(i=>`<text x="${X(i)}" y="248" text-anchor="middle">${i}%</text>`).join('')}
 ${t.country.map(([c,x])=>`<circle cx="${X(x)}" cy="${Y(x)}" r="4"><title>${c} · ${n(effect(x))} pp</title></circle>`).join('')}
 <circle cx="${X(m)}" cy="${Y(m)}" r="7" fill="#ae4020"/><text x="${X(m)}" y="${Y(m)-14}" text-anchor="middle">${key}</text></svg>`
}
function ranking(){
 const key=el('rIso').value,i=Number(el('rDim').value)+1
 const sorted=isar.slice().sort((a,b)=>b[i]-a[i])
 const row=sorted.find(r=>r[0]===key)
 el('rRanking').innerHTML=`<p aria-live="polite"><strong>${key} · ${n(row[i],1)} puntos · posición ${sorted.indexOf(row)+1} de 20</strong></p>`+
 sorted.map(r=>`<div style="display:grid;grid-template-columns:3.2em 1fr 3.2em;align-items:center;gap:.5em;font-variant-numeric:tabular-nums;${r===row?'font-weight:bold':''}"><span title="${isoNames[r[0]]}">${r[0]}</span><div style="background:#80808018"><div title="${n(r[i],2)}" style="height:.65em;width:${r[i]}%;background:${r===row?'#ac3819':'#24574e'}"></div></div><span style="text-align:right">${n(r[i],1)}</span></div>`).join('')
}
function diagnosis(){
 const i=Number(el('rMode').value)
 el('rChile').innerHTML=table(['Medida','Estimación'],['Coeficiente FBCF','Coeficiente laboral','VIF máximo','Durbin–Watson','ADF PIB','ADF FBCF','ADF fuerza laboral','Crítico ADF · 5 %'].map((v,j)=>[v,n([...chile.results[i],chile.critical[i]][j])]))+
 (i?'<p>Al diferenciar, el VIF cae y Durbin–Watson se acerca a 2. Un crecimiento de la inversión un punto porcentual mayor se asocia aproximadamente con 0,25 puntos adicionales de crecimiento del producto.</p>':'<p>El VIF superior a 20 indica fuerte colinealidad. Durbin–Watson cerca de cero sugiere autocorrelación positiva en los residuos.</p>')
}
function simulate(){
 const a=Number(el('rActivity').value),s=Number(el('rAttendance').value)
 el('rLogit').textContent=`Actividad ${n(a,1)} · asistencia ${s} % · probabilidad del evento simulado ${n(100/(1+Math.exp(-(logit[0]+logit[1]*a+logit[2]*s/100))),2)} %`
}
window.research=pages
window.initResearch=page=>{
 if(page==='cv')el('rPrint').onclick=()=>window.print()
 const entry={tesis:[effects,'rCountry','rCoef'],isar:[ranking,'rIso','rDim'],utpl:[simulate,'rActivity','rAttendance'],chile:[diagnosis,'rMode']}[page]
 if(!entry)return
 const [render,...ids]=entry
 for(const id of ids)el(id).oninput=render
 render()
}
})();

