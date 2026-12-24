// Datos generales de la ruta: líneas (fases), semanas, proyectos y biblioteca de recursos.
// Para añadir o cambiar una semana del calendario, edita SEMANAS. El contenido detallado
// de cada semana (días, pasos, ejercicios) vive aparte, en contenido/semanas/semana-NN.js.

/** Fecha de inicio por defecto (lunes). Cada persona puede cambiarla en «Ajustes». */
export const INICIO_POR_DEFECTO = '2026-12-07';

export const LINEAS=[
{id:'g',name:'Línea 1 · Excel'},
{id:'b',name:'Línea 2 · SQL'},
{id:'a',name:'Línea 3 · Power BI'},
{id:'r',name:'Línea 4 · Python y estadística'},
{id:'k',name:'Línea 5 · Proyecto final y empleo'}];

// Una entrada por semana, en orden. Campos:
//   l: línea (g, b, a, r, k)   t: título   tasks: tareas de la semana   wed: el bloque largo del miércoles
//   en: tarea de inglés        n: nota (festivos)   h: hito (si lo hay)
export const SEMANAS=[
{en:"Instala una app de inglés (Duolingo o similar) y crea un mazo de Anki de vocabulario de datos: 10 palabras al día",l:'g',t:'Arranque y fórmulas clave',tasks:['Crea tu repo «data-portfolio» en GitHub con una carpeta por proyecto','Excel/Sheets: BUSCARX, SUMAR.SI.CONJUNTO, SI, fechas y texto','Limpieza: duplicados, tipos, validación de datos, tablas estructuradas'],wed:'Practica con un CSV de movimientos bancarios: categoriza gastos y saca totales por mes'},
{en:"Aprende el nombre en inglés de cada fórmula que uses (XLOOKUP, SUMIFS, pivot table): viene en la chuleta de cada semana",l:'g',t:'Tablas dinámicas y primer dashboard',tasks:['Tablas dinámicas, segmentaciones y gráficos','Fórmulas de matriz: FILTRAR, UNICOS y ORDENAR','Referencias mixtas ($A2, C$1) para construir una tabla de ratios','Reto de certificación (opcional, en inglés): examen final de Saylor Academy PRDV006 Spreadsheets II, gratis, supervisado por webcam, aprobado con 70 % (el domingo)'],wed:'Proyecto 1: Santander, BBVA y CaixaBank 2023-2025, con sus ratios clave',h:'Hito 1 · Primer dashboard en GitHub'},
{en:"Un episodio de BBC 6 Minute English al día en los huecos",l:'b',t:'SQL básico (semana suave de Navidad)',tasks:['Instala PostgreSQL y DBeaver','SELECT, WHERE, ORDER BY, GROUP BY, HAVING','Ejercicios cortos de SQLBolt, que también se pueden hacer en el móvil'],wed:'Miércoles ligero: carga los datos del proyecto 1 en PostgreSQL',n:'24 y 25 dic: libres'},
{en:"Vocabulario de SQL y bases de datos en inglés en tu mazo de Anki",l:'b',t:'JOINs y subconsultas (semana suave)',tasks:['INNER, LEFT y anti-joins; subconsultas','15 ejercicios de nivel fácil en DataLemur o StrataScratch','Reto de certificación (opcional, en inglés): examen final de Saylor PRDV007 Spreadsheets III (gráficos, línea de tendencia y funciones de base de datos), gratis'],wed:'Diseña el modelo de tablas para el proyecto 2 (lo tuyo: diseño de BBDD)',n:'31 dic y 1 ene: libres'},
{en:"Lee en inglés la página de la documentación de PostgreSQL de la función que estés aprendiendo",l:'b',t:'CTEs, CASE y fechas',tasks:['WITH (CTE), CASE WHEN, funciones de fecha','Estadística: media, mediana, percentiles y dispersión, en SQL','Reto de certificación: HackerRank SQL (Basic), 30 min, gratis (el miércoles)'],wed:'Proyecto 2: carga un dataset de transacciones con fraude (p. ej. PaySim en Kaggle)',n:'6 ene: Reyes'},
{en:"Escribe 3 frases en inglés al día sobre lo que haces en tu proyecto",l:'b',t:'Funciones ventana y cohortes',tasks:['ROW_NUMBER, RANK, LAG/LEAD, SUM() OVER','Análisis de cohortes y totales acumulados','Empieza freeCodeCamp Relational Databases (5 proyectos con PostgreSQL, Bash y Git, gratis): un proyecto esta semana','Repite 5 de tus consultas en BigQuery (sandbox gratis) sobre un dataset público: es el almacén de datos que más piden las ofertas remotas'],wed:'Proyecto 2: patrones de fraude por tipo, importe y hora'},
{en:"Escribe en inglés el README del proyecto 2 (luego la IA te lo corrige, no antes)",l:'b',t:'Cierre del proyecto SQL',tasks:['README con 5 hallazgos y las consultas que los demuestran','Trabaja como en un equipo remoto: rama, pull request y merge en GitHub. Desde hoy, todo lo público (README, commits, repos) en inglés','Reto: 3 ejercicios de nivel medio cronometrados','Reto de certificación: HackerRank SQL (Intermediate), 35 min, gratis; y si vas bien, el examen de freeCodeCamp Relational Databases'],wed:'Proyecto 2: conclusiones y recomendaciones de negocio',h:'Hito 2 · 60 ejercicios SQL y proyecto 2 publicado'},
{en:"Primera conversación semanal en inglés (intercambio gratis en Barcelona o Tandem en el móvil, 30 min): una por semana hasta el final. Vocabulario: P&L, revenue, margin, default rate",l:'a',t:'Power BI: datos y modelo',tasks:['Power Query, modelo en estrella, relaciones','Primeros visuales y filtros','LinkedIn en inglés: titular, «About» y banner; «Open to work» con trabajo remoto (España y EMEA)'],wed:'Conecta Power BI a tu PostgreSQL del proyecto 2'},
{en:"Un tutorial corto de Power BI en inglés con subtítulos en inglés",l:'a',t:'DAX básico',tasks:['Medidas, CALCULATE, inteligencia de tiempo','Diseño de dashboards: jerarquía, color con intención, una pregunta por página'],wed:'Proyecto 3: cartera de préstamos (Lending Club): morosidad por segmento'},
{en:"Grábate 1 minuto explicando tu dashboard en inglés (solo para ti)",l:'a',t:'Dashboard de riesgo de crédito',tasks:['Terminar y pulir el proyecto 3','Vídeo de 1 minuto explicando el dashboard','Post de LinkedIn con la conclusión principal','Simulacro oficial del PL-300 (practice assessment de Microsoft Learn, gratis)'],wed:'Proyecto 3: página de resumen ejecutivo y KPIs',h:'Hito 3 · Dashboard Power BI y mitad del camino'},
{en:"Lee un artículo corto de análisis de datos en inglés al día",l:'r',t:'pandas para quien ya sabe Python',tasks:['Jupyter o VS Code; leer, limpiar, groupby, merge, pivot','Repite en pandas 5 consultas que ya hiciste en SQL','Certificado freeCodeCamp Data Analysis with Python (gratis, sin examen): resuelve los 2 primeros proyectos (Mean-Variance-SD y Demographic Data Analyzer) y súbelos a GitHub'],wed:'Explora con yfinance los precios del S&P 500, el Euro Stoxx 50 y el IBEX 35'},
{en:"Haz el test EF SET (gratis, 50 min) y pon tu nivel certificado en el CV y LinkedIn. Luego traduce tu CV tú primero; la IA lo revisa después",l:'r',t:'Visualización y estadística descriptiva',tasks:['matplotlib, seaborn o plotly','freeCodeCamp Data Analysis with Python: termina los 3 proyectos que faltan (Medical Data Visualizer, Page View Time Series y Sea Level Predictor) y reclama el certificado','Distribuciones, correlación, regresión lineal simple e intervalos de confianza','CV versión 1 en inglés (una página, sin foto, formato internacional) y su versión en español','Prepara el examen de Saylor BUS204 Business Statistics: repasa las unidades de descriptiva, probabilidad e intervalos'],wed:'Proyecto 4: rentabilidad, volatilidad, drawdown y correlaciones de EE. UU., Europa y España (S&P 500, Euro Stoxx 50, IBEX 35)'},
{en:"Escribe tu pitch «Tell me about yourself» de 60 segundos en inglés",l:'r',t:'Test de hipótesis y A/B test',tasks:['Test t, chi cuadrado, p-valor explicado sin jerga','Simula un A/B test en Python','Reto de certificación: examen final de Saylor CS250 Python for Data Science (pandas, scipy.stats, statsmodels, scikit-learn), gratis, aprobado con 70 %','Añade la sección «Certificaciones» al CV: pocas y bien elegidas, con los proyectos delante. Opcional: HackerRank Python (Basic), solo si te sobra media hora','Reto de certificación: examen final de Saylor BUS204 Business Statistics (contrastes y regresión incluidos), gratis, aprobado con 70 %; opcional la versión con créditos universitarios ACE por 5 $'],wed:'Proyecto 4: cartera de ejemplo frente a los tres índices, con conclusiones en inglés',h:'Hito 4 · 4 proyectos y CV listo'},
{en:"Graba el pitch cada día de esta semana hasta que salga sin leer",l:'k',t:'Proyecto final: planteamiento',tasks:['Neobanco europeo ficticio: genera datos sintéticos de clientes con Python (o usa un dataset de churn bancario)','Súbelos a BigQuery (sandbox gratis)','Empieza a aplicar: 5 candidaturas esta semana, la mitad a empresas internacionales (portales en la pestaña «Remoto» de la Guía)'],wed:'Define preguntas de negocio: churn, LTV por segmento y un A/B test de una campaña'},
{en:"En tu conversación semanal, cuenta el proyecto 5 en inglés",l:'k',t:'Proyecto final: SQL en la nube y análisis',tasks:['Modelado en BigQuery con dbt Core: modelos staging y marts con tests (curso gratis dbt Fundamentals, con insignia)','Análisis en Python: cohortes de churn y test del A/B','5 candidaturas'],wed:'Proyecto 5: análisis completo en un notebook limpio'},
{en:"Explica el proyecto final en inglés en 2 minutos y grábalo",l:'k',t:'Proyecto final: dashboard e historia',tasks:['Dashboard en Looker Studio (gratis) conectado a BigQuery: es el Looker que piden las ofertas remotas','Storytelling: problema, hallazgo, recomendación','5 candidaturas','Reto de certificación: insignia de Google Skills «Derive Insights from BigQuery Data» (reto práctico de 45 min, gratis)','Empieza la prueba gratis de 30 días de Alteryx Designer y su guía de preparación del examen Core (no antes, para que no caduque)'],wed:'Proyecto 5: dashboard final',n:'Semana Santa: si pierdes días, se recuperan en el colchón'},
{en:"Escribe la web de portfolio en inglés (o bilingüe)",l:'k',t:'Portfolio web',tasks:['Web de portfolio en GitHub Pages con los 5 proyectos','Informe ejecutivo de 1 página del proyecto final','5 candidaturas','Reto de certificación: examen Alteryx Designer Core (80 preguntas, 2,5 h, a libro abierto, gratis). Pesa en Big Four, auditoría y consultoría financiera'],wed:'Vídeo de 3 minutos presentando el proyecto final',n:'29 mar: Lunes de Pascua, festivo en Cataluña',h:'Hito 5 · Portfolio completo'},
{en:"Practica 10 preguntas típicas de entrevista de data analyst en inglés",l:'k',t:'Entrevistas técnicas',tasks:['SQL en directo: 2 ejercicios medios al día en DataLemur o StrataScratch','Preguntas de caso de negocio: cómo medirías X','10 candidaturas, la mitad internacionales (en inglés en Barcelona o remoto EMEA)'],wed:'Simulacro de prueba técnica para casa (take-home) en 3 horas, entregada en inglés'},
{en:"Simulacro de entrevista completa en inglés (con IA por voz o con tu intercambio)",l:'k',t:'Simulacros y networking',tasks:['2 entrevistas simuladas (con IA o con un conocido)','Busca meetups de datos en Barcelona y ve a uno','10 candidaturas'],wed:'Repasa tus 5 proyectos: cuéntalos en 2 minutos cada uno'},
{en:"Repite el EF SET y actualiza el nivel del CV. Repasa tus 5 proyectos en inglés: un párrafo cada uno",l:'k',t:'Remate y seguimiento',tasks:['IA en el análisis: prepara un ejemplo para contar en entrevista','Revisa el Sheet de candidaturas y ajusta el CV a lo que más piden','10 candidaturas'],wed:'Decide si te presentas a la certificación PL-300 de Power BI (opcional)',h:'Hito 6 · Listo para entrevistas'},
{en:"Mantén 15 minutos al día: pitch, Anki y un podcast",l:'k',t:'Colchón 1',tasks:['Recupera lo que se haya quedado atrás','O prepara la PL-300, o añade Tableau Public al proyecto 3'],wed:'Entrevistas y candidaturas'},
{en:"Mantén 15 minutos al día: pitch, Anki y un podcast",l:'k',t:'Colchón 2',tasks:['Mantén el ritmo de candidaturas y un ejercicio de SQL al día'],wed:'Entrevistas y candidaturas'}];

export const PROYECTOS=[
{c:'g',w:'Semana 2',t:'Los tres grandes bancos del IBEX',d:'Santander, BBVA y CaixaBank con sus cifras reales de 2023 a 2025: eficiencia, peso de los intereses, provisiones y margen neto. Dashboard en Excel.',s:'Excel, tablas dinámicas'},
{c:'b',w:'Semanas 5–7',t:'Fraude en transacciones bancarias',d:'Qué tipos de operación, importes y horas concentran el fraude, y qué reglas lo detectarían antes.',s:'PostgreSQL, CTEs, funciones ventana'},
{c:'a',w:'Semanas 9–10',t:'Riesgo de crédito de una cartera de préstamos',d:'Morosidad por segmento, plazo y propósito del préstamo, con un resumen ejecutivo para un comité de riesgos.',s:'Power BI, DAX, modelo en estrella'},
{c:'r',w:'Semanas 12–13',t:'Rentabilidad y riesgo: EE. UU., Europa y España',d:'S&P 500, Euro Stoxx 50 e IBEX 35: rentabilidad, volatilidad, drawdown y correlaciones; una cartera de ejemplo comparada con los tres índices.',s:'Python, pandas, estadística'},
{c:'k',w:'Semanas 14–17',t:'Neobanco europeo: churn, LTV y A/B test',d:'Proyecto completo de punta a punta y en inglés: datos en la nube, modelos con dbt, análisis, test estadístico, dashboard e informe para dirección.',s:'BigQuery, dbt, SQL, Python, Looker Studio, IA'}];

/** Biblioteca de recursos: clave → [título, url]. */
export const RECURSOS={
coddy:['Coddy: fórmulas de Excel con hojas editables (ES)','https://coddy.tech/docs/es/excel'],
limpiar:['Microsoft: las diez formas de limpiar los datos (ES)','https://support.microsoft.com/es-es/Excel/top-ten-ways-to-clean-your-data'],
espacios:['Microsoft: función ESPACIOS (ES)','https://support.microsoft.com/es-es/office/espacios-funci%C3%B3n-espacios-410388fa-c5df-49c6-b16c-9e5630b479f9'],
dupl:['Microsoft: quitar valores duplicados (ES)','https://support.microsoft.com/es-es/Excel/get-started/filter-for-unique-values-or-remove-duplicate-values'],
formulas:['Microsoft: ejemplos de fórmulas usadas con frecuencia (ES)','https://support.microsoft.com/es-es/Excel/examples-of-commonly-used-formulas'],
xlookup:['Microsoft: XLOOKUP / BUSCARX (EN)','https://support.microsoft.com/excel/functions/xlookup-function'],
xvsv:['Exceljet: XLOOKUP frente a VLOOKUP (EN)','https://exceljet.net/articles/xlookup-vs-vlookup'],
dclean:['DataCamp: limpieza de datos en Excel para principiantes (ES)','https://www.datacamp.com/es/tutorial/data-cleaning-in-excel-a-beginners-guide'],
pivot:['Microsoft: crear una tabla dinámica (ES)','https://support.microsoft.com/es-es/Excel/get-started/create-a-pivottable-to-analyze-worksheet-data'],
pq:['Microsoft: aprender Power Query y Power Pivot (ES)','https://support.microsoft.com/es-es/Excel/learn-to-use-power-query-and-power-pivot-in-excel'],
pqtut:['Microsoft: tutorial importar datos y crear un modelo (ES)','https://support.microsoft.com/es-es/Excel/tutorial-import-data-into-excel-and-create-a-data-model'],
sqlbolt:['SQLBolt: lecciones interactivas de SQL (EN, muy sencillo)','https://sqlbolt.com/'],
pg:['PostgreSQL: descarga','https://www.postgresql.org/download/'],
dbeaver:['DBeaver Community: descarga','https://dbeaver.io/download/'],
mode:['Mode SQL Tutorial: básico e intermedio (EN)','https://mode.com/sql-tutorial'],
modeadv:['Mode SQL Tutorial: SQL avanzado (EN)','https://mode.com/sql-tutorial/intro-to-advanced-sql'],
modewin:['Mode: funciones ventana (EN)','https://mode.com/sql-tutorial/sql-window-functions'],
lemurwin:['DataLemur: funciones ventana con ejercicios (EN)','https://datalemur.com/sql-tutorial/sql-aggregate-window-functions'],
pgex:['PostgreSQL Exercises: ejercicios en el navegador (EN)','https://pgexercises.com/'],
lemurq:['DataLemur: preguntas reales de entrevista SQL (EN)','https://datalemur.com/questions'],
strata:['StrataScratch: ejercicios de entrevista (EN)','https://www.stratascratch.com/'],
paysim:['Kaggle: dataset PaySim de transacciones con fraude','https://www.kaggle.com/datasets/ealaxi/paysim1'],
mspbi:['Microsoft Learn: rutas de Power BI (ES)','https://learn.microsoft.com/es-es/training/powerplatform/power-bi'],
daxguide:['DAX Guide: referencia de funciones DAX (EN)','https://dax.guide/'],
sqlbi:['SQLBI: curso gratuito Introducing DAX en vídeo (EN)','https://www.sqlbi.com/p/introducing-dax-video-course/'],
lending:['Kaggle: dataset de préstamos Lending Club','https://www.kaggle.com/datasets/wordsforthewise/lending-club'],
kpandas:['Kaggle Learn: Pandas, curso práctico gratuito con certificado (EN)','https://www.kaggle.com/learn/pandas'],
p10:['pandas: 10 minutes to pandas (EN)','https://pandas.pydata.org/docs/user_guide/10min.html'],
kviz:['Kaggle Learn: Data Visualization (EN)','https://www.kaggle.com/learn/data-visualization'],
khan:['Khan Academy: estadística y probabilidad (ES)','https://es.khanacademy.org/math/statistics-probability'],
statquest:['StatQuest: vídeos cortos de estadística (EN con subtítulos)','https://www.youtube.com/@statquest'],
seeing:['Seeing Theory: estadística visual e interactiva (EN)','https://seeing-theory.brown.edu/'],
yfin:['yfinance: datos de bolsa en Python','https://pypi.org/project/yfinance/'],
bq:['Google: BigQuery sandbox gratuito (EN)','https://cloud.google.com/bigquery/docs/sandbox'],
ksql:['Kaggle Learn: Intro to SQL en BigQuery (EN)','https://www.kaggle.com/learn/intro-to-sql'],
ghpages:['GitHub Pages: tu web de portfolio gratis','https://pages.github.com/'],
pl300:['Microsoft: certificación PL-300 Power BI Data Analyst (ES)','https://learn.microsoft.com/es-es/credentials/certifications/data-analyst-associate/'],
bbc:['BBC Learning English: 6 Minute English (podcast)','https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'],
anki:['Anki: descarga para escritorio','https://apps.ankiweb.net/'],
saylor6:['Saylor Academy: PRDV006 Spreadsheets II, examen gratis (EN)','https://learn.saylor.org/course/PRDV006'],
saylor7:['Saylor Academy: PRDV007 Spreadsheets III, examen gratis (EN)','https://learn.saylor.org/course/PRDV007'],
bus204:['Saylor Academy: BUS204 Business Statistics, examen gratis (EN)','https://learn.saylor.org/mod/page/view.php?id=88774'],
hrsql:['HackerRank: certificado SQL (Basic), gratis (EN)','https://www.hackerrank.com/skills-verification/sql_basic'],
hrsql2:['HackerRank: certificado SQL (Intermediate), gratis (EN)','https://www.hackerrank.com/skills-verification/sql_intermediate'],
fccdb:['freeCodeCamp: certificación Relational Databases (EN)','https://freecodecamp.org/news/freecodecamps-new-relational-databases-certification-is-now-live'],
gskills:['Google Skills: insignia Derive Insights from BigQuery Data (EN)','https://www.skills.google/course_templates/623'],
fccpy:['freeCodeCamp: Data Analysis with Python, 5 proyectos con certificado (EN)','https://www.freecodecamp.org/news/python-curriculum-is-live/'],
cs250:['Saylor Academy: CS250 Python for Data Science, examen gratis (EN)','https://learn.saylor.org/course/CS250'],
alteryx:['Alteryx: guía del examen Designer Core (EN)','https://community.alteryx.com/t5/Exam-Prep/Core-Certification-Exam-Prep-Guide/ta-p/409403'],
efset:['EF SET: test de inglés gratis de 50 min con certificado para CV y LinkedIn (EN)','https://www.efset.org/ef-set-50'],
tandem:['Tandem: intercambio de idiomas desde el móvil','https://tandem.net/'],
dbtf:['dbt Learn: curso gratis dbt Fundamentals, con insignia (EN)','https://learn.getdbt.com/courses/dbt-fundamentals'],
lstudio:['Looker Studio: dashboards gratis conectados a BigQuery (EN)','https://lookerstudio.google.com/'],
remoteok:['Remote OK: ofertas remotas (busca «data analyst»)','https://remoteok.com/'],
wwr:['We Work Remotely: ofertas remotas','https://weworkremotely.com/'],
remotive:['Remotive: ofertas remotas de datos','https://remotive.com/remote-jobs/data'],
wellfound:['Wellfound: startups que contratan en remoto','https://wellfound.com/jobs']};

/** Recursos de cada semana (mismo orden que SEMANAS). */
export const RECURSOS_SEMANA=[['coddy','limpiar','espacios','dupl','formulas','xlookup'],['pivot','pq','pqtut','xvsv','saylor6'],['sqlbolt','pg','dbeaver','bbc'],['sqlbolt','mode','lemurq','saylor7'],['modeadv','pgex','hrsql'],['modewin','lemurwin','paysim','fccdb','bq','ksql'],['lemurq','strata','hrsql2'],['mspbi','pqtut','tandem'],['daxguide','sqlbi','lending'],['mspbi'],['kpandas','p10','fccpy'],['kviz','khan','statquest','yfin','bus204','fccpy','efset'],['statquest','seeing','khan','bus204','cs250'],['bq','ksql','remoteok','remotive','wellfound'],['bq','dbtf','kpandas'],['lstudio','gskills'],['ghpages','alteryx'],['lemurq','strata','wwr'],['lemurq','strata'],['pl300','efset'],['pl300'],['lemurq']];

/** Biblioteca agrupada por fase, para la página de recursos. */
export const BIBLIOTECA = [
  ['g', 'Excel', ['coddy','limpiar','espacios','dupl','formulas','xlookup','xvsv','dclean','pivot','pq','pqtut']],
  ['b', 'SQL', ['sqlbolt','mode','modeadv','modewin','lemurwin','pgex','lemurq','strata','pg','dbeaver']],
  ['a', 'Power BI', ['mspbi','daxguide','sqlbi','pl300']],
  ['r', 'Python y estadística', ['kpandas','p10','kviz','khan','statquest','seeing','yfin']],
  ['k', 'Nube, portfolio e inglés', ['bq','ksql','ghpages','bbc','anki']],
  ['a', 'Certificaciones gratuitas', ['saylor6','saylor7','hrsql','hrsql2','fccdb','pl300','fccpy','bus204','cs250','gskills','alteryx']],
  ['k', 'Empleo remoto internacional', ['efset','tandem','remoteok','wwr','remotive','wellfound']],
  ['b', 'Stack de empresa internacional', ['bq','ksql','dbtf','lstudio']],
  ['k', 'Datasets de los proyectos', ['paysim','lending','yfin']],
];

/** La semana tipo (regla 20/80). */
export const RUTINA = [
  ['Lun', '1 h PC', 'Concepto nuevo de la semana + ejercicios guiados'],
  ['Mar', '1 h PC', 'Ejercicios sin ayuda (la IA solo para revisar después)'],
  ['Mié', '3 h PC', 'Proyecto de portfolio: 2 bloques de 75 min con pausa'],
  ['Jue', '1 h PC', 'Segundo concepto o ampliación del primero'],
  ['Vie', '1 h PC', 'Reto cronometrado (25 min) + apuntes en tu repo'],
  ['Sáb', '1 h PC', 'Repaso, README del proyecto, LinkedIn'],
  ['Dom', 'Libre', 'Descanso. Solo móvil si te apetece'],
  ['Diario', 'Móvil', 'Inglés en las horas muertas (15–20 min) y una tarea ligera de datos (5–15 min)'],
];

/** Semanas con contenido detallado (cuaderno día a día). Añade aquí el número al crear semana-NN.js. */
export const SEMANAS_DETALLADAS = [1, 2, 3, 4, 5, 6];
