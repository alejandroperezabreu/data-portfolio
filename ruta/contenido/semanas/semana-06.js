// Semana 6 · Funciones ventana y cohortes en SQL; proyecto 2: modelo lleno y patrones de fraude.
// Mismo formato que las semanas anteriores:
//   steps: [minutos, título, subtítulo, H({...})]   → pasos con casilla y desplegable
//   ex:    [título, enunciado, resultado esperado, H({...}) opcional, texto del desplegable opcional]
//   mob:   tareas de móvil (cuentan 5 min cada una)
// Las cifras de tus movimientos salen de ejecutar las consultas en PostgreSQL sobre datos/semana-03/movimientos.sql,
// y las del neobanco, sobre datos/semana-06/neobanco.sql (datos inventados, generados con semilla fija).
// Las de PaySim son las publicadas del dataset (8.213 fraudes: 4.097 TRANSFER y 4.116 CASH_OUT; 16 operaciones marcadas;
// fraude máximo 10.000.000): no se puede redistribuir aquí, así que no se recalculan con script.
import { H, M, enlazador } from '../helpers.js';

const R={
win:['PostgreSQL: tutorial de funciones ventana (EN)','https://www.postgresql.org/docs/current/tutorial-window.html'],
winf:['PostgreSQL: lista de funciones ventana (EN)','https://www.postgresql.org/docs/current/functions-window.html'],
insert:['PostgreSQL: INSERT … SELECT (EN)','https://www.postgresql.org/docs/current/sql-insert.html'],
fccdb:['freeCodeCamp: certificación Relational Databases (EN)','https://freecodecamp.org/news/freecodecamps-new-relational-databases-certification-is-now-live'],
fcclearn:['freeCodeCamp: el currículo, para entrar en la certificación','https://www.freecodecamp.org/learn'],
bq:['Google: BigQuery sandbox gratuito (EN)','https://docs.cloud.google.com/bigquery/docs/sandbox'],
bqwin:['BigQuery: funciones ventana (EN)','https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/window-function-calls'],
lemur:['DataLemur: ejercicios de funciones ventana','https://datalemur.com/sql-tutorial/sql-aggregate-window-functions'],
bbc:['BBC 6 Minute English','https://www.bbc.co.uk/learningenglish/english/features/6-minute-english']};
const a = enlazador(R);

const GUARDA = (dia, ruta) => H({p:[
`En DBeaver, en el editor: <kbd>Ctrl</kbd>+<kbd>A</kbd> y <kbd>Ctrl</kbd>+<kbd>C</kbd>.`,
`En VS Code (o el Bloc de notas), crea <code>${ruta || 'semanas/semana-06/mis-ejercicios/' + dia + '.sql'}</code> y pega.`,
`En la terminal, desde la carpeta del repo: <code>git add .</code>, <code>git commit -m "Semana 6: ${dia}"</code>, <code>git push</code>.`],
ver:`En GitHub ves <code>${ruta || 'semanas/semana-06/mis-ejercicios/' + dia + '.sql'}</code> con tus consultas.`});

const DAYS=[
{id:'lun',n:'Lunes',d:'11 ene',h:'1 h',hito:'Rankings',
goal:'Numerar y ordenar filas dentro de grupos con ROW_NUMBER, RANK y DENSE_RANK: el «top 3 de cada categoría».',
note:`<h3>Apunte: funciones ventana, calcular sin agrupar</h3>
<ul><li><b>Una función ventana calcula sobre un grupo de filas, pero no las junta en una.</b> GROUP BY te deja una fila por grupo; una ventana te deja todas las filas y le añade a cada una el cálculo de su grupo.</li>
<li><b>Se reconoce por <code>OVER (…)</code>:</b> <code>ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY gasto DESC)</code>. <code>PARTITION BY</code> dice cuáles son los grupos (como un GROUP BY que no agrupa) y <code>ORDER BY</code>, en qué orden se recorren.</li>
<li><b>Tres formas de numerar:</b> <code>ROW_NUMBER</code> da 1, 2, 3, 4 aunque haya empates; <code>RANK</code> da 1, 2, 2, 4 (los empatados comparten puesto y se salta el siguiente); <code>DENSE_RANK</code> da 1, 2, 2, 3 (sin saltos).</li>
<li><b>No se puede filtrar en el WHERE por una ventana</b>, porque el WHERE va antes. Se calcula en una CTE y se filtra fuera: <code>WITH r AS (…) SELECT * FROM r WHERE puesto &lt;= 3;</code>.</li>
<li><b>Es la pregunta más típica de las pruebas técnicas de SQL</b> («el producto más vendido de cada tienda», «la última compra de cada cliente»). Esta semana la vas a hacer muchas veces.</li></ul>`,
steps:[
[5,'Lee el apunte','Fíjate en la diferencia entre ROW_NUMBER, RANK y DENSE_RANK cuando hay empates.'],
[15,'Tu primer ROW_NUMBER: los gastos más caros','Una numeración para todas las filas, sin grupos.',H({p:[
`Comprueba que sigue tu tabla: <code>SELECT COUNT(*) FROM movimientos;</code> debe dar 373. Si no, ejecuta <code>ruta/datos/semana-03/movimientos.sql</code> con <kbd>Alt</kbd>+<kbd>X</kbd>.`,
`Los 5 gastos más caros sin contar el alquiler:<br><code>SELECT ROW_NUMBER() OVER (ORDER BY gasto DESC) AS puesto, fecha, comercio, gasto FROM movimientos WHERE tipo = 'Gasto' AND comercio &lt;&gt; 'Alquiler' ORDER BY puesto LIMIT 5;</code>`,
`Fíjate: el <code>ORDER BY</code> de dentro del <code>OVER</code> decide la numeración; el de fuera, cómo se ve el resultado.`],
ver:`El puesto 1 es Endesa, <b>146.26</b> (15 de enero), y luego Zara <b>118.48</b>, Zara <b>112.53</b>, Endesa <b>109.84</b> y Zara <b>105.34</b>.`,
err:[`«syntax error at or near OVER»: te faltan los paréntesis de <code>ROW_NUMBER()</code>. Van vacíos, pero van.`],
xl:`es <code>=JERARQUIA.EQV(O2;O:O)</code>, pero sin tener que ordenar la hoja.`})],
[20,'El top 3 de cada categoría','PARTITION BY: la numeración vuelve a empezar en cada grupo.',H({p:[
`<code>WITH r AS (SELECT categoria, fecha, comercio, gasto, ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY gasto DESC) AS puesto FROM movimientos WHERE tipo = 'Gasto') SELECT * FROM r WHERE puesto &lt;= 3 ORDER BY categoria, puesto;</code>`,
`Prueba a poner <code>WHERE puesto &lt;= 3</code> dentro de la CTE, en vez de fuera. Lee el error: es el que más verás esta semana.`,
`Mira Vivienda: los tres puestos son 850 y las fechas pueden salirte distintas cada vez. Con empates, ROW_NUMBER elige al azar quién va primero.`],
ver:`<b>27</b> filas: 9 categorías por 3. En Supermercado salen los tres de Mercadona (<b>79.61</b>, <b>79.45</b> y <b>78.93</b>) y en Restaurantes, Bar Pepe <b>47.73</b> y <b>47.02</b> y Glovo <b>46.77</b>.`,
err:[`«column "puesto" does not exist»: has filtrado por la ventana en el WHERE de la misma consulta. El WHERE va antes que la ventana: fíltralo fuera de la CTE.`,
`Salen más de 3 por categoría: has puesto RANK en vez de ROW_NUMBER y hay empates (en Suscripciones el gimnasio vale siempre 49.90).`],
xl:`en Excel harías un filtro por categoría y ordenarías de mayor a menor, una categoría cada vez.`})],
[10,'RANK frente a DENSE_RANK con empates','Los comercios por número de compras.',H({p:[
`<code>SELECT comercio, COUNT(*) AS compras, RANK() OVER (ORDER BY COUNT(*) DESC) AS rk, DENSE_RANK() OVER (ORDER BY COUNT(*) DESC) AS drk, ROW_NUMBER() OVER (ORDER BY COUNT(*) DESC) AS rn FROM movimientos WHERE tipo = 'Gasto' GROUP BY comercio ORDER BY compras DESC;</code>`,
`Una ventana puede ir sobre un <code>COUNT(*)</code> de un GROUP BY: primero se agrupa y después se calcula la ventana.`],
ver:`Mercadona <b>54</b> y Bonpreu <b>37</b>. Bar Pepe y Glovo empatan con <b>35</b>: los dos tienen RANK 3, y Renfe (26) tiene RANK <b>5</b> pero DENSE_RANK <b>4</b>. ROW_NUMBER les da 3 y 4 a Bar Pepe y Glovo, en cualquier orden.`})],
[10,'Guarda tus consultas e importa las tarjetas','Primero el .sql al repo; luego Anki.',H({p:[
`Copia tus consultas a <code>semanas/semana-06/mis-ejercicios/lunes.sql</code> y súbelo: <code>git add .</code>, <code>git commit -m "Semana 6: lunes"</code>, <code>git push</code>.`,
`Haz <code>git pull</code> y en Anki de escritorio: ${M('Archivo › Importar')} › <code>ruta/datos/semana-06/anki/tarjetas_semana6.txt</code>.`,
`Repasa las 10 de hoy y sincroniza.`]})]],
ex:[['Ejercicio 1: escríbelo tú','<ol><li>El gasto más caro de cada mes, sin contar Vivienda: ¿qué comercio gana más meses?</li><li>Con RANK: el mes con más gasto de cada categoría. ¿Cuántas filas salen y por qué?</li><li>Con DENSE_RANK: los dos comercios con más gasto de cada categoría.</li></ol>',
'1: 11 filas; Zara gana 5 meses (febrero, abril, mayo, julio y agosto), Amazon 3 y Endesa 2. 2: 29 filas: las 7 categorías normales dan 1 cada una, pero Suscripciones y Vivienda empatan los 11 meses (75.88 y 850) y RANK los deja todos en el puesto 1. 3: 15 filas (Salud, Transferencias y Vivienda solo tienen un comercio); en Compras, Amazon 1114.34 y Zara 1104.42.',
H({p:[`1: <code>WITH r AS (SELECT mes, comercio, gasto, ROW_NUMBER() OVER (PARTITION BY mes ORDER BY gasto DESC) AS rn FROM movimientos WHERE tipo = 'Gasto' AND categoria &lt;&gt; 'Vivienda') SELECT mes, comercio, gasto FROM r WHERE rn = 1 ORDER BY mes;</code>`,
`2: <code>WITH m AS (SELECT categoria, mes, SUM(gasto) AS g FROM movimientos WHERE tipo = 'Gasto' GROUP BY categoria, mes), r AS (SELECT *, RANK() OVER (PARTITION BY categoria ORDER BY g DESC) AS rk FROM m) SELECT * FROM r WHERE rk = 1 ORDER BY categoria;</code>`,
`3: <code>WITH c AS (SELECT categoria, comercio, SUM(gasto) AS g FROM movimientos WHERE tipo = 'Gasto' GROUP BY categoria, comercio), r AS (SELECT *, DENSE_RANK() OVER (PARTITION BY categoria ORDER BY g DESC) AS dr FROM c) SELECT * FROM r WHERE dr &lt;= 2 ORDER BY categoria, dr;</code>`]}),'Ver las consultas']],
mob:[`Inglés: lee el tutorial de funciones ventana de PostgreSQL hasta el primer ejemplo (está en los recursos)`,'Anki: los dos mazos']},

{id:'mar',n:'Martes',d:'12 ene',h:'1 h',hito:'Acumulados',
goal:'Calcular totales acumulados, el peso de cada parte en el total, la variación contra el mes anterior y medias móviles.',
note:`<h3>Apunte: SUM() OVER, LAG y ventanas móviles</h3>
<ul><li><b>Acumulado:</b> <code>SUM(gasto) OVER (ORDER BY mes)</code> suma desde el primer mes hasta el de cada fila. Es el «en lo que va de año» (YTD) de cualquier informe financiero.</li>
<li><b>Peso en el total:</b> <code>SUM(gasto) OVER ()</code>, con el paréntesis vacío, es el total de todas las filas. Dividir entre él da el porcentaje de cada una.</li>
<li><b>Contra el mes anterior:</b> <code>LAG(gasto) OVER (ORDER BY mes)</code> trae el valor de la fila de antes; <code>LEAD</code>, el de la siguiente. Restar da la variación mensual (MoM, month over month).</li>
<li><b>Media móvil:</b> <code>AVG(gasto) OVER (ORDER BY mes ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)</code> es la media de este mes y los dos anteriores. Suaviza los picos.</li>
<li><b>Cuidado con el WHERE:</b> la ventana solo ve las filas que han pasado el WHERE. Si filtras meses antes de acumular, el acumulado empieza en el primer mes que dejas.</li></ul>`,
steps:[
[5,'Lee el apunte','Fíjate en la diferencia entre OVER (ORDER BY mes) y OVER ().'],
[15,'Gasto acumulado del año','El «en lo que va de año».',H({p:[
`<code>WITH g AS (SELECT mes, SUM(gasto) AS gasto FROM movimientos GROUP BY mes) SELECT mes, gasto, SUM(gasto) OVER (ORDER BY mes) AS acumulado FROM g ORDER BY mes;</code>`,
`Lo mismo con tu saldo: cambia <code>SUM(gasto)</code> por <code>SUM(importe)</code> en la CTE (ingresos en positivo y gastos en negativo) y llama a la columna <code>saldo</code>.`],
ver:`El acumulado de noviembre es <b>22884.72</b>, tu gasto total de siempre, y en mayo pasa de 10.000 (<b>10679.73</b>). El saldo acumulado baja hasta <b>23.96</b> en mayo, salta a <b>1198.58</b> en junio con la paga extra y acaba en <b>1996.02</b>.`,
err:[`El acumulado es igual al gasto de cada mes: te falta el <code>ORDER BY mes</code> dentro del OVER, o has puesto <code>PARTITION BY mes</code>.`],
xl:`es la columna de «acumulado» con <code>=SUMA($B$2:B2)</code> arrastrada hacia abajo.`})],
[15,'Peso de cada categoría en el total','SUM() OVER () con el paréntesis vacío.',H({p:[
`<code>SELECT categoria, SUM(gasto) AS gasto, ROUND(SUM(gasto) / SUM(SUM(gasto)) OVER () * 100, 1) AS pct FROM movimientos WHERE tipo = 'Gasto' GROUP BY categoria ORDER BY gasto DESC;</code>`,
`<code>SUM(SUM(gasto)) OVER ()</code> se lee de dentro afuera: el SUM de dentro es el del GROUP BY (gasto de cada categoría) y el de fuera, la ventana que los suma todos.`,
`Ahora, el peso de cada comercio dentro de su categoría: cambia a <code>GROUP BY categoria, comercio</code> y pon <code>OVER (PARTITION BY categoria)</code>.`],
ver:`Vivienda <b>40.9</b> %, Supermercado <b>22.6</b> %, Compras <b>9.7</b> % y Restaurantes <b>9.1</b> %; Salud y Transferencias, <b>1.0</b> % cada una. Dentro de Supermercado, Mercadona se lleva el <b>52.2</b> %.`,
err:[`Todas las filas dan 100: has puesto <code>PARTITION BY categoria</code> en la consulta agrupada solo por categoría. Cada partición tiene una sola fila.`],
xl:`es el «% del total general» de la tabla dinámica (${M('Mostrar valores como › % del total general')}).`})],
[15,'Contra el mes anterior y media móvil','LAG y una ventana de 3 filas.',H({p:[
`Variación mensual:<br><code>WITH g AS (SELECT mes, SUM(gasto) AS gasto FROM movimientos GROUP BY mes) SELECT mes, gasto, LAG(gasto) OVER (ORDER BY mes) AS anterior, gasto - LAG(gasto) OVER (ORDER BY mes) AS variacion, ROUND((gasto - LAG(gasto) OVER (ORDER BY mes)) / LAG(gasto) OVER (ORDER BY mes) * 100, 1) AS var_pct FROM g ORDER BY mes;</code>`,
`Media móvil de 3 meses:<br><code>WITH g AS (SELECT mes, SUM(gasto) AS gasto FROM movimientos GROUP BY mes) SELECT mes, gasto, ROUND(AVG(gasto) OVER (ORDER BY mes ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS media_3m FROM g ORDER BY mes;</code>`],
ver:`Enero no tiene mes anterior: sale vacío (NULL). La mayor bajada es agosto, <b>-414.99</b> (<b>-17.7</b> %), y la mayor subida, julio, <b>219.88</b>. La media móvil de julio es <b>2291.16</b> y la de noviembre, <b>1928.97</b>: el gasto se ha calmado en otoño.`,
err:[`La media móvil de enero y febrero sale «rara»: es normal, solo tiene 1 y 2 meses detrás. Se puede dejar o quitar esas filas fuera de la CTE.`],
xl:`LAG es mirar la celda de arriba: <code>=B3-B2</code>.`})],
[10,'Guarda y sube','Tu archivo martes.sql al repo.',GUARDA('martes')]],
ex:[['Ejercicio 2: escríbelo tú','<ol><li>El gasto acumulado de Supermercado y de Restaurantes mes a mes, cada uno por su lado. ¿Cuánto llevan en junio?</li><li>¿En qué mes subió más el gasto en Restaurantes respecto al anterior?</li><li>Con LEAD: ¿cada cuántos días vas a Mercadona de media? ¿Y cuál es el hueco más largo?</li></ol>',
'1: en junio, Supermercado 3159.99 y Restaurantes 1241.92 (en noviembre, 5168.02 y 2078.14). 2: julio, +174.67. 3: cada 5.9 días de media; el hueco más largo, 24 días.',
H({p:[`1: <code>WITH g AS (SELECT categoria, mes, SUM(gasto) AS gasto FROM movimientos GROUP BY categoria, mes), a AS (SELECT categoria, mes, gasto, SUM(gasto) OVER (PARTITION BY categoria ORDER BY mes) AS acumulado FROM g) SELECT * FROM a WHERE categoria IN ('Supermercado', 'Restaurantes') ORDER BY categoria, mes;</code> Fíjate en que el filtro de categorías va fuera: si lo pones en la CTE da lo mismo, pero filtrar meses dentro rompería el acumulado.`,
`2: <code>WITH g AS (SELECT mes, SUM(gasto) AS g FROM movimientos WHERE categoria = 'Restaurantes' GROUP BY mes) SELECT mes, g, g - LAG(g) OVER (ORDER BY mes) AS subida FROM g ORDER BY subida DESC NULLS LAST LIMIT 1;</code>`,
`3: <code>WITH m AS (SELECT fecha, LEAD(fecha) OVER (ORDER BY fecha, id_movimiento) AS siguiente FROM movimientos WHERE comercio = 'Mercadona') SELECT ROUND(AVG(siguiente - fecha), 1) AS media_dias, MAX(siguiente - fecha) AS max_dias FROM m;</code>`]}),'Ver las consultas']],
mob:[`Inglés: un episodio de BBC 6 Minute English`,'Anki: los dos mazos']},

{id:'mie',n:'Miércoles',d:'13 ene',h:'3 h',hito:'Patrones',
goal:'Llenar el modelo del proyecto 2 con los 6,3 millones de operaciones y encontrar los patrones del fraude por tipo, importe y hora.',
note:`<h3>Apunte: del dato en bruto al modelo, y del modelo a los hallazgos</h3>
<ul><li><b>Dos bloques de 75 minutos con una pausa de 15.</b> El primero, cargar el modelo; el segundo, buscar patrones.</li>
<li><b><code>INSERT INTO tabla (…) SELECT …</code></b> llena una tabla con el resultado de una consulta. Así pasas de <code>p2.paysim_raw</code> (el CSV tal cual) a tu modelo de la semana 4: cuentas, tipos de operación y transacciones.</li>
<li><b>El orden importa por las claves ajenas:</b> primero los catálogos (tipos y cuentas) y después las transacciones, que los apuntan.</li>
<li><b>La hora del día:</b> en PaySim cada <code>step</code> es una hora de un mes simulado (1 a 744). <code>(step - 1) % 24</code> da la hora, de 0 a 23. El <code>%</code> es el resto de la división.</li>
<li><b>Un patrón se cuenta con una tasa, no con un número de fraudes.</b> Si de madrugada hay pocos fraudes pero casi ninguna operación normal, la tasa es altísima: eso es lo que interesa a quien diseña las reglas.</li></ul>`,
steps:[
[10,'Calentamiento','Tres consultas de lunes y martes, sin mirar.',H({p:[
`El gasto más barato de cada categoría, con ROW_NUMBER.`,
`El gasto acumulado de Transporte mes a mes.`,
`El peso de cada tipo (Gasto e Ingreso) en el número total de movimientos, con <code>COUNT(*) OVER ()</code>.`],
ver:`Transporte acaba en <b>1563.45</b>. Los gastos son <b>354</b> de 373 movimientos: el <b>94.9</b> %.`})],
[45,'Llena el modelo del proyecto 2','INSERT … SELECT desde la tabla en bruto.',H({p:[
`Abre tu <code>proyectos/P2-fraude-transacciones/modelo.sql</code> de la semana 4. Si tus tablas ya existen en el esquema p2 y están vacías, úsalas. Si no, o si tu diseño no tiene las mismas columnas, ejecuta el plan B <code>ruta/datos/semana-06/p2_modelo.sql</code> (crea las tablas y las llena) y salta al paso 5.`,
`Tipos de operación: <code>INSERT INTO p2.tipos_operacion (tipo) SELECT DISTINCT type FROM p2.paysim_raw;</code>`,
`Cuentas, las de origen y las de destino sin repetir (UNION quita los duplicados):<br><code>INSERT INTO p2.cuentas (id_cuenta, tipo_cuenta) SELECT name_orig, LEFT(name_orig, 1) FROM p2.paysim_raw UNION SELECT name_dest, LEFT(name_dest, 1) FROM p2.paysim_raw;</code><br>Tarda unos minutos: son más de 12 millones de nombres a comparar. No lo canceles.`,
`Transacciones, con los 0 y 1 pasados a verdadero o falso:<br><code>INSERT INTO p2.transacciones (step, tipo, importe, cuenta_origen, cuenta_destino, saldo_origen_antes, saldo_origen_despues, saldo_destino_antes, saldo_destino_despues, es_fraude, marcada_fraude) SELECT step, type, amount, name_orig, name_dest, oldbalance_orig, newbalance_orig, oldbalance_dest, newbalance_dest, is_fraud = 1, is_flagged_fraud = 1 FROM p2.paysim_raw;</code>`,
`Comprueba que no se ha perdido nada:<br><code>SELECT (SELECT COUNT(*) FROM p2.tipos_operacion) AS tipos, (SELECT COUNT(*) FROM p2.transacciones) AS transacciones, (SELECT COUNT(*) FROM p2.transacciones WHERE es_fraude) AS fraudes, (SELECT COUNT(*) FROM p2.cuentas WHERE tipo_cuenta = 'M') AS comercios;</code>`],
ver:`<b>5</b> tipos, <b>6362620</b> transacciones y <b>8213</b> fraudes, igual que en la tabla en bruto. El número de cuentas y de comercios es tuyo: apúntalo en el script como comentario.`,
err:[`«duplicate key value violates unique constraint "cuentas_pkey"»: has usado UNION ALL (no quita duplicados) o ya habías cargado algunas cuentas. Vacía la tabla con <code>TRUNCATE p2.cuentas CASCADE;</code> y repite.`,
`«insert or update on table "transacciones" violates foreign key constraint»: has cargado las transacciones antes que las cuentas o los tipos. Respeta el orden.`,
`«column "es_fraude" is of type boolean but expression is of type smallint»: te falta el <code>= 1</code> detrás de <code>is_fraud</code>.`,
`Si lo ejecutas dos veces, tendrás el doble de transacciones: <code>TRUNCATE p2.transacciones;</code> y vuelve a cargar solo esa.`,
`Más ayuda: ${a('insert')}.`]})],
[15,'Guarda el script de carga','Pieza reproducible número 4 del proyecto.',H({p:[
`Junta los tres INSERT y la comprobación (con su resultado en un comentario) en <code>proyectos/P2-fraude-transacciones/sql/04_modelo_carga.sql</code>.`,
`<code>git add .</code>, <code>git commit -m "P2: load the data model from the raw table"</code>, <code>git push</code>.`]})],
[15,'Pausa','Levántate, bebe agua y no mires pantallas.'],
[25,'Patrón 1: la hora del día','Tasa de fraude por hora, con un ranking de horas.',H({p:[
`Desde hoy consultas tu modelo, no la tabla en bruto. <code>COUNT(*) FILTER (WHERE es_fraude)</code> cuenta solo las filas que cumplen la condición; <code>es_fraude::int</code> convierte verdadero o falso en 1 o 0.`,
`<code>SELECT (step - 1) % 24 AS hora, COUNT(*) AS operaciones, COUNT(*) FILTER (WHERE es_fraude) AS fraudes, ROUND(AVG(es_fraude::int) * 100, 2) AS tasa_fraude_pct FROM p2.transacciones GROUP BY hora ORDER BY hora;</code>`,
`Las 5 horas con más tasa, con RANK:<br><code>WITH h AS (SELECT (step - 1) % 24 AS hora, ROUND(AVG(es_fraude::int) * 100, 2) AS tasa_fraude_pct FROM p2.transacciones GROUP BY hora) SELECT hora, tasa_fraude_pct, RANK() OVER (ORDER BY tasa_fraude_pct DESC) AS puesto FROM h ORDER BY puesto LIMIT 5;</code>`,
`Escribe debajo, como comentario, tu conclusión en una frase: ¿a qué horas hay más fraude y por qué?`],
ver:`<b>24</b> filas. Los fraudes por hora son bastante parecidos de una hora a otra, pero las operaciones normales caen de noche, así que las horas con más tasa deberían ser de madrugada. Tus números exactos son tuyos: apúntalos.`,
err:[`La hora va de 1 a 24, o el 0 no aparece: has puesto <code>step % 24</code>. Con <code>(step - 1) % 24</code> el step 1 es la hora 0.`,
`«function avg(boolean) does not exist»: te falta el <code>::int</code> detrás de <code>es_fraude</code>.`]})],
[25,'Patrón 2: el importe y la cuenta vaciada','Tramos con CASE y una comparación de saldos.',H({p:[
`Solo en los dos tipos donde hay fraude, por tramos de importe:<br><code>SELECT CASE WHEN importe &lt; 10000 THEN '1. Menos de 10 mil' WHEN importe &lt; 100000 THEN '2. 10 mil a 100 mil' WHEN importe &lt; 1000000 THEN '3. 100 mil a 1 millón' ELSE '4. 1 millón o más' END AS tramo, COUNT(*) AS operaciones, COUNT(*) FILTER (WHERE es_fraude) AS fraudes, ROUND(AVG(es_fraude::int) * 100, 2) AS tasa_fraude_pct FROM p2.transacciones WHERE tipo IN ('TRANSFER', 'CASH_OUT') GROUP BY tramo ORDER BY tramo;</code>`,
`¿Los fraudes vacían la cuenta de origen? Compara el importe con el saldo de antes:<br><code>SELECT es_fraude, COUNT(*) AS operaciones, ROUND(AVG(CASE WHEN importe = saldo_origen_antes THEN 1 ELSE 0 END) * 100, 1) AS pct_vacia_cuenta FROM p2.transacciones WHERE tipo IN ('TRANSFER', 'CASH_OUT') GROUP BY es_fraude;</code>`,
`El fraude más grande: <code>SELECT MAX(importe) FROM p2.transacciones WHERE es_fraude;</code>`],
ver:`Ningún fraude pasa de <b>10000000.00</b>: en PaySim los fraudes muy grandes se parten en trozos de 10 millones. Si el % de cuentas vaciadas es mucho más alto en los fraudes que en las normales, tienes una regla candidata: «alerta si la operación vacía la cuenta». Apunta tus porcentajes.`})],
[20,'Patrón 3: el peso de cada tipo y la regla actual','Una ventana sobre el total y la tasa de detección.',H({p:[
`<code>SELECT tipo, COUNT(*) FILTER (WHERE es_fraude) AS fraudes, ROUND(COUNT(*) FILTER (WHERE es_fraude) * 100.0 / SUM(COUNT(*) FILTER (WHERE es_fraude)) OVER (), 1) AS pct_de_los_fraudes FROM p2.transacciones GROUP BY tipo ORDER BY fraudes DESC;</code>`,
`¿Cuántos fraudes caza la regla que ya existe (marcar transferencias de más de 200.000)?<br><code>SELECT COUNT(*) FILTER (WHERE es_fraude) AS fraudes, COUNT(*) FILTER (WHERE marcada_fraude) AS marcadas, COUNT(*) FILTER (WHERE es_fraude AND marcada_fraude) AS acertadas, ROUND(COUNT(*) FILTER (WHERE es_fraude AND marcada_fraude) * 100.0 / NULLIF(COUNT(*) FILTER (WHERE es_fraude), 0), 2) AS tasa_deteccion_pct FROM p2.transacciones;</code>`],
ver:`TRANSFER <b>4097</b> fraudes (<b>49.9</b> %) y CASH_OUT <b>4116</b> (<b>50.1</b> %); los otros tres, 0. La regla actual solo marca <b>16</b> operaciones; las 16 son fraude (precisión del 100 %), pero solo caza el <b>0.19</b> % de los fraudes. Ese es el titular del proyecto: la regla no sirve y hay que proponer otra.`})],
[20,'Guarda los patrones y anótalos en el README','Tres hallazgos con su consulta.',H({p:[
`Guarda las consultas de los tres patrones, con tus conclusiones en comentarios, en <code>proyectos/P2-fraude-transacciones/sql/05_patrones.sql</code>.`,
`En el README, en <code>## Findings so far</code>, añade en inglés una línea por patrón, con su número. Por ejemplo: <code>- The current rule flags only 16 transactions: it catches 0.19% of fraud cases.</code>`,
`<code>git add .</code>, <code>git commit -m "P2: fraud patterns by type, amount and hour"</code>, <code>git push</code>.`],
ver:`En GitHub, la carpeta <code>sql/</code> del proyecto 2 tiene 5 scripts numerados y el README, al menos 4 hallazgos.`})]],
ex:[],
mob:['Inglés: escribe en inglés tu hallazgo de la hora del día (una frase). Va al README','Anki: los dos mazos']},

{id:'jue',n:'Jueves',d:'14 ene',h:'1 h',hito:'Cohortes',
goal:'Construir una tabla de cohortes: de los clientes que llegaron cada mes, cuántos siguen activos 1, 2 y 3 meses después.',
note:`<h3>Apunte: análisis de cohortes</h3>
<ul><li><b>Una cohorte es un grupo de clientes que empezó a la vez</b>, normalmente el mismo mes. Se siguen juntos en el tiempo.</li>
<li><b>La tabla de cohortes</b> tiene una fila por cohorte y una columna por «mes desde el alta» (0, 1, 2…). En cada casilla, el % de la cohorte que sigue activo. Es la forma estándar de medir la retención y su contrario, el churn (abandono).</li>
<li><b>Por qué no basta un total:</b> si cada mes llegan más clientes, los activos totales suben aunque cada grupo se vaya yendo. La cohorte lo destapa.</li>
<li><b>En SQL son tres pasos:</b> la cohorte de cada cliente, los meses en que tuvo actividad y el cruce de las dos. La ventana <code>FIRST_VALUE</code> trae el tamaño inicial de cada cohorte para sacar el %.</li>
<li><b>Hoy usas un neobanco inventado:</b> 300 clientes y sus pagos con tarjeta de enero a junio. Es el ensayo del proyecto 5 (churn y LTV de un neobanco).</li></ul>`,
steps:[
[5,'Lee el apunte y carga el neobanco','Dos tablas nuevas.',H({p:[
`En DBeaver, abre <code>ruta/datos/semana-06/neobanco.sql</code> y ejecútalo entero con <kbd>Alt</kbd>+<kbd>X</kbd>.`,
`Comprueba: <code>SELECT COUNT(*) FROM neo_clientes;</code> y <code>SELECT COUNT(*) FROM neo_pagos;</code>`],
ver:`<b>300</b> clientes y <b>2044</b> pagos. Clientes por canal: App <b>153</b>, Web <b>93</b> y Referido <b>54</b>.`})],
[10,'Paso 1: la cohorte de cada cliente','El mes del alta.',H({p:[
`<code>SELECT DATE_TRUNC('month', fecha_alta)::date AS cohorte, COUNT(*) AS clientes FROM neo_clientes GROUP BY cohorte ORDER BY cohorte;</code>`],
ver:`6 cohortes, de enero a junio, con <b>40</b>, <b>45</b>, <b>50</b>, <b>55</b>, <b>60</b> y <b>50</b> clientes.`})],
[25,'Pasos 2 y 3: la tabla de cohortes','Tres CTEs y una ventana.',H({p:[
`Escríbela por partes y ejecuta cada CTE sola antes de seguir:<br><code>WITH cohortes AS (SELECT id_cliente, DATE_TRUNC('month', fecha_alta)::date AS cohorte FROM neo_clientes),</code><br><code>actividad AS (SELECT DISTINCT id_cliente, DATE_TRUNC('month', fecha)::date AS mes FROM neo_pagos),</code><br><code>cruce AS (SELECT c.cohorte, (EXTRACT(YEAR FROM a.mes) - EXTRACT(YEAR FROM c.cohorte)) * 12 + EXTRACT(MONTH FROM a.mes) - EXTRACT(MONTH FROM c.cohorte) AS mes_n, COUNT(*) AS activos FROM actividad a JOIN cohortes c ON a.id_cliente = c.id_cliente GROUP BY c.cohorte, mes_n)</code><br><code>SELECT cohorte, mes_n, activos, ROUND(activos * 100.0 / FIRST_VALUE(activos) OVER (PARTITION BY cohorte ORDER BY mes_n), 1) AS retencion_pct FROM cruce ORDER BY cohorte, mes_n;</code>`,
`<code>mes_n</code> es «meses desde el alta»: 0 es el mes en que se dio de alta, 1 el siguiente…`,
`<code>DISTINCT</code> en actividad es clave: un cliente con 5 pagos en un mes cuenta como 1 activo.`],
ver:`<b>21</b> filas (enero tiene 6 meses de historia y junio, 1). La cohorte de enero: <b>100</b>, <b>62.5</b>, <b>45.0</b>, <b>37.5</b>, <b>25.0</b> y <b>25.0</b> %. La de marzo retiene mejor: <b>78.0</b> % al mes 1 y <b>50.0</b> % al mes 3.`,
err:[`Las retenciones pasan de 100: te falta el <code>DISTINCT</code> en la CTE de actividad y cuentas pagos, no clientes.`,
`Todas salen al 100 %: tienes <code>PARTITION BY cohorte, mes_n</code>. Solo va la cohorte.`,
`«division by zero» o retenciones a 0: has dividido enteros. El <code>100.0</code> con decimal lo evita.`],
xl:`es una tabla dinámica con la cohorte en filas, el mes desde el alta en columnas y «% del total de la fila».`})],
[10,'Lee la tabla como un analista','Tres frases que irían en un informe.',H({p:[
`Escribe debajo de la consulta, en comentarios: 1) cuánto se pierde de media el primer mes; 2) si las cohortes recientes retienen mejor o peor que enero; 3) qué le preguntarías al equipo de producto.`,
`Opcional: pega el resultado en Excel para la web y dale formato condicional (${M('Inicio › Formato condicional › Escalas de color')}). Así se presentan las cohortes en las empresas.`]})],
[10,'Guarda y sube','Tu archivo jueves.sql al repo.',GUARDA('jueves')]],
ex:[['Ejercicio 3: escríbelo tú','<ol><li>Retención al mes 1 por canal (App, Web, Referido), solo con clientes dados de alta antes de junio (los de junio aún no tienen mes 1).</li><li>¿Cuántos clientes distintos pagaron algo en junio?</li><li>Gasto con tarjeta de la cohorte de enero mes a mes y acumulado. ¿Cuánto llevan en junio?</li></ol>',
'1: Referido 81.0 % (34 de 42), App 72.1 % (93 de 129) y Web 67.1 % (53 de 79): los clientes referidos son los más fieles. 2: 176. 3: acumulado en junio 17486.07 (enero 5982.47, y baja cada mes porque se van yendo clientes).',
H({p:[`1: <code>WITH c AS (SELECT id_cliente, canal, DATE_TRUNC('month', fecha_alta)::date AS cohorte FROM neo_clientes WHERE fecha_alta &lt; '2026-06-01'), a AS (SELECT DISTINCT id_cliente, DATE_TRUNC('month', fecha)::date AS mes FROM neo_pagos) SELECT c.canal, COUNT(DISTINCT c.id_cliente) AS clientes, COUNT(DISTINCT a.id_cliente) AS activos_mes1, ROUND(COUNT(DISTINCT a.id_cliente) * 100.0 / COUNT(DISTINCT c.id_cliente), 1) AS pct FROM c LEFT JOIN a ON a.id_cliente = c.id_cliente AND a.mes = c.cohorte + INTERVAL '1 month' GROUP BY c.canal ORDER BY pct DESC;</code>`,
`2: <code>SELECT COUNT(DISTINCT id_cliente) FROM neo_pagos WHERE fecha &gt;= '2026-06-01';</code>`,
`3: <code>WITH p AS (SELECT DATE_TRUNC('month', p.fecha)::date AS mes, SUM(p.importe) AS gasto FROM neo_pagos p JOIN neo_clientes c ON c.id_cliente = p.id_cliente WHERE c.fecha_alta &lt; '2026-02-01' GROUP BY mes) SELECT mes, gasto, SUM(gasto) OVER (ORDER BY mes) AS acumulado FROM p ORDER BY mes;</code>`]}),'Ver las consultas']],
mob:['Inglés: busca «cohort retention table» y mira una imagen de ejemplo','Anki: los dos mazos']},

{id:'vie',n:'Viernes',d:'15 ene',h:'1 h',hito:'Reto',
goal:'Demostrarte con reloj que sabes usar funciones ventana y cohortes.',
note:`<h3>Apunte: cómo atacar una pregunta de ventana con reloj</h3>
<ul><li><b>¿Me piden una fila por grupo o todas las filas con algo añadido?</b> Una por grupo: GROUP BY. Todas con algo añadido (puesto, acumulado, anterior): ventana.</li>
<li><b>«El primero / el último / el top N de cada…»</b> = ROW_NUMBER con PARTITION BY en una CTE y filtro fuera.</li>
<li><b>«Acumulado», «en lo que va de año»</b> = SUM() OVER (ORDER BY …). <b>«Contra el mes anterior»</b> = LAG. <b>«% del total»</b> = SUM() OVER ().</li></ul>`,
steps:[
[5,'Lee el apunte','Tres preguntas, tres patrones.'],
[25,'Reto cronometrado: ejercicio 4','Sin IA y sin mirar soluciones. Si una pregunta te bloquea más de 4 minutos, pasa a la siguiente.',H({p:[
`Abre un editor nuevo y escribe <code>-- Reto semana 6</code> en la primera línea.`,
`Para cada pregunta, escribe <code>-- 1</code>, <code>-- 2</code>… y debajo tu consulta. Apunta la respuesta en el mismo comentario.`,
`La 7 es del neobanco y la 8, de tu modelo del proyecto 2.`,
`Temporizador de 25 minutos y adelante.`]})],
[15,'Corrige con las soluciones','Entiende cada fallo y vuelve a escribir la consulta sin mirar.',H({p:[
`Abre <code>ruta/datos/semana-06/soluciones_reto_viernes.txt</code>. Tiene la respuesta y la consulta de cada pregunta.`,
`Si tu consulta es distinta pero da el mismo resultado, está bien.`]})],
[10,'Guarda y sube','Tu reto al repo.',GUARDA('viernes')],
[5,'Cuenta tus ejercicios','Para el hito 2 (60 ejercicios de SQL la semana que viene).',H({p:[
`Suma los de esta semana a tu <code>contador.txt</code> de la semana 5 y guárdalo en <code>semanas/semana-06/mis-ejercicios/contador.txt</code>.`,
`Si te faltan, haz 3 ejercicios de funciones ventana en ${a('lemur')} el fin de semana.`],
ver:`Si has hecho todos los de las semanas 3 a 6, ya pasas de 60: el hito de la semana 7 está en el bolsillo.`})]],
ex:[['Ejercicio 4: reto de 8 consultas en 25 minutos','<ol><li>¿Cuál es el segundo gasto más caro en Supermercado?</li><li>Con RANK, ¿en qué puesto queda Renfe por número de gastos? ¿Y con DENSE_RANK?</li><li>¿En qué mes el gasto acumulado del año pasa de 10.000 €?</li><li>¿Qué mes tuvo la mayor bajada de gasto respecto al anterior, y de cuánto?</li><li>¿Qué % de tu gasto total se va en Restaurantes?</li><li>¿Cuál es la media móvil de 3 meses del gasto en julio?</li><li>Neobanco: ¿qué % de la cohorte de febrero sigue activo 2 meses después?</li><li>Proyecto 2: ¿cuántas operaciones marca la regla actual y qué % de los fraudes caza?</li></ol>',
'Las soluciones están en soluciones_reto_viernes.txt. Objetivo: 6 de 8.',
H({p:[`<b>1 y 2</b>: ROW_NUMBER y RANK, como el lunes.`,`<b>3 a 6</b>: SUM() OVER, LAG, SUM() OVER () y AVG con ROWS BETWEEN, como el martes.`,`<b>7</b>: la tabla de cohortes del jueves.`,`<b>8</b>: la última consulta del miércoles.`]}),'Ver pistas (sin soluciones)']],
mob:['Inglés: un episodio de BBC 6 Minute English']},

{id:'sab',n:'Sábado',d:'16 ene',h:'1 h',hito:'fCC',
goal:'Arrancar la certificación gratuita Relational Databases de freeCodeCamp: entorno listo y primer taller hecho.',
note:`<h3>Apunte: qué es freeCodeCamp Relational Databases</h3>
<ul><li><b>Una certificación gratuita</b> de PostgreSQL, Bash y Git trabajando en una terminal de Linux, como en un equipo de datos de verdad.</li>
<li><b>Cómo se consigue:</b> haces sus talleres (guiados), entregas 5 proyectos de certificación y luego un examen de 50 preguntas en su aplicación de exámenes (se descarga en el PC; un intento por semana).</li>
<li><b>Dónde se trabaja:</b> no en el navegador de freeCodeCamp, sino en una máquina Linux: GitHub Codespaces (la más fácil, con tu cuenta de GitHub), tu propio PC o Ona. La página te deja elegir.</li>
<li><b>Ritmo:</b> hoy, el entorno y el primer taller. Los demás, en los huecos de las próximas semanas: no corre prisa, va en el CV cuando la tengas.</li></ul>`,
steps:[
[5,'Lee el apunte','Fíjate en que hay que entregar 5 proyectos antes del examen.'],
[15,'Entra en la certificación','Cuenta de freeCodeCamp y primer taller.',H({p:[
`Ve a ${a('fcclearn')} e inicia sesión (${M('Sign in')}); si no tienes cuenta, créala gratis con tu correo o con GitHub.`,
`Busca la certificación <b>Relational Databases</b> en la lista y ábrela.`,
`Abre el primer taller de la lista y lee las instrucciones de cómo empezar: te ofrece las opciones para abrir la máquina Linux.`,
`Elige <b>GitHub Codespaces</b> y entra con tu cuenta de GitHub (la de alejandroperezabreu).`],
ver:`Una pestaña nueva con VS Code en el navegador y una terminal de Linux abajo.`,
err:[`Si la página te pide algo distinto de lo que pone aquí (freeCodeCamp cambia a veces), sigue sus instrucciones: mandan ellas. La entrada del blog de la certificación lo explica: ${a('fccdb')}.`,
`Si Codespaces te pide un método de pago: no hace falta. Las cuentas personales de GitHub tienen horas gratis cada mes; no actives nada de pago.`]})],
[30,'Haz el primer taller','Paso a paso, con la extensión que te guía dentro de VS Code.',H({p:[
`Sigue la guía que se abre en el panel lateral: cada paso te dice qué escribir en la terminal y se pone en verde cuando lo has hecho bien.`,
`Ve despacio y lee cada paso entero: casi todos los atascos son una letra mal escrita.`,
`Si no terminas hoy, no pasa nada: el progreso se guarda mientras no borres el codespace.`],
ver:`Los primeros pasos del taller en verde.`,
err:[`La guía no comprueba tus pasos: guarda con <kbd>Ctrl</kbd>+<kbd>S</kbd> si estás editando un archivo, o vuelve a escribir el comando en la terminal de abajo (no en otra).`,
`Si se queda colgada, recarga la pestaña del codespace. Si sigue igual, busca tu error en el foro de freeCodeCamp: casi siempre alguien ha tenido el mismo.`]})],
[5,'Para el codespace al terminar','Para no gastar horas gratis.',H({p:[
`En ${M('github.com › tu foto › Your codespaces')}, en el tuyo, ${M('… › Stop codespace')}.`,
`Apunta en <code>semanas/semana-06/mis-ejercicios/fcc.txt</code> qué taller has hecho y hasta dónde llegaste. Súbelo con git.`]})],
[5,'Marca la semana 6 como completada','Llevas 4 semanas de SQL: la próxima cierras el proyecto 2.']],
ex:[],
mob:['Inglés: lee en voz alta 3 pasos del taller de freeCodeCamp','Anki: los dos mazos']},

{id:'dom',n:'Domingo',d:'17 ene',h:'Libre',hito:'Descanso',
goal:'Descansar. Si te apetece, opcional: repetir 5 consultas de la semana en BigQuery. La semana que viene: cierre del proyecto 2 y HackerRank SQL Intermediate.',
note:`<h3>Opcional: tus funciones ventana en BigQuery</h3>
<ul><li><b>BigQuery es el almacén de datos de Google</b> y sale en muchas ofertas remotas. El sandbox es gratis y sin tarjeta: 10 GB de almacenamiento y 1 TB de consultas al mes, y las tablas se borran solas a los 60 días.</li>
<li><b>El SQL es casi igual:</b> las funciones ventana se escriben igual. Cambian los nombres de tabla (<code>\`proyecto.dataset.tabla\`</code>, entre comillas invertidas) y algunas funciones de fecha.</li></ul>`,
steps:[
[10,'Abre el sandbox y sube tus movimientos','Opcional. Con tu cuenta de Google.',H({p:[
`Ve a ${a('bq')} y pulsa el enlace para abrir BigQuery Studio. Elige tu país, acepta las condiciones y crea un proyecto (por ejemplo, <code>ruta-datos</code>).`,
`En el panel Explorer, en los tres puntos de tu proyecto: ${M('Crear conjunto de datos')} (Create dataset), con el nombre <code>ruta</code>.`,
`En los tres puntos de <code>ruta</code>: ${M('Crear tabla')} (Create table). Origen: ${M('Subir')} (Upload), el archivo <code>ruta/datos/semana-03/movimientos_limpios.csv</code>, formato CSV. Nombre de la tabla: <code>movimientos</code>. Esquema: ${M('Detección automática')} (Auto detect).`,
`En ${M('Opciones avanzadas')} (Advanced options): delimitador de campo <b>punto y coma</b> (si no sale en la lista, ${M('Personalizado')} y escribe <code>;</code>) y ${M('Filas de encabezado que se omitirán')} (Header rows to skip) = 1. Pulsa ${M('Crear tabla')}.`],
ver:`La tabla <code>movimientos</code> con 373 filas en su pestaña ${M('Detalles')} (Details).`,
err:[`Error de columnas o todo en una sola columna: el delimitador sigue siendo la coma. Borra la tabla y créala con punto y coma.`,
`Si te pide activar la facturación para subir el archivo, déjalo: es opcional. Las consultas también se pueden practicar con los datos públicos de <code>bigquery-public-data</code>.`]})],
[20,'Repite 5 consultas de la semana','Y fíjate en qué cambia.',H({p:[
`Pulsa ${M('Redactar consulta nueva')} (Compose new query). Sustituye <code>movimientos</code> por <code>\`ruta-datos.ruta.movimientos\`</code> (con el id de tu proyecto) en cada consulta.`,
`Repite: el top 3 de cada categoría (lunes), el acumulado del año, el % por categoría, LAG contra el mes anterior y la media móvil (martes).`,
`Antes de ejecutar, mira arriba a la derecha cuántos datos va a procesar (KB). En BigQuery se paga por datos leídos; aquí no llegas ni de lejos al límite.`],
ver:`Los mismos números que en PostgreSQL: 27 filas en el top 3, acumulado final <b>22884.72</b>, Vivienda <b>40.9</b> %. Si salen muchos decimales, rodea el cálculo con <code>ROUND(…, 2)</code>.`,
err:[`«Table name … missing dataset»: te falta el proyecto y el conjunto de datos delante del nombre de la tabla.`,
`Ayuda: ${a('bqwin')}.`]})]],
ex:[],mob:['Opcional: Anki 5 minutos, solo si te apetece']}];

const COLS=[
['neo_clientes.id_cliente','identificador del cliente','VARCHAR(5)','N0001 a N0300'],
['neo_clientes.fecha_alta','día en que abrió la cuenta','DATE','de enero a junio de 2026; su mes es la cohorte'],
['neo_clientes.canal','cómo llegó','TEXT','App, Web o Referido'],
['neo_pagos.id_pago','identificador del pago','INTEGER','1 a 2044'],
['neo_pagos.id_cliente','quién paga','VARCHAR(5)','clave ajena a neo_clientes'],
['neo_pagos.fecha','día del pago con tarjeta','DATE','un cliente es «activo» en un mes si tiene algún pago'],
['neo_pagos.importe','importe del pago','NUMERIC(8,2)','en euros'],
['p2.transacciones','tu modelo del proyecto 2','—','las columnas de paysim_raw con nombres en español; es_fraude y marcada_fraude son BOOLEAN']];

const CHEAT=[
['ROW_NUMBER() OVER (…)','Numerar filas: 1, 2, 3, 4','JERARQUIA (sin empates)','ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY gasto DESC)'],
['RANK() / DENSE_RANK()','Puesto con empates: 1, 2, 2, 4 / 1, 2, 2, 3','JERARQUIA.EQV','RANK() OVER (ORDER BY COUNT(*) DESC)'],
['PARTITION BY','Los grupos de la ventana (sin agrupar filas)','Un filtro por grupo','OVER (PARTITION BY categoria …)'],
['Top N de cada grupo','Ventana en una CTE y filtro fuera','—','WITH r AS (…) SELECT * FROM r WHERE puesto &lt;= 3;'],
['SUM(x) OVER (ORDER BY …)','Total acumulado (YTD)','=SUMA($B$2:B2)','SUM(gasto) OVER (ORDER BY mes)'],
['SUM(x) OVER ()','Total de todas las filas, para el % del total','% del total general','gasto / SUM(gasto) OVER () * 100'],
['LAG(x) / LEAD(x)','Valor de la fila anterior / siguiente','La celda de arriba / abajo','gasto - LAG(gasto) OVER (ORDER BY mes)'],
['ROWS BETWEEN 2 PRECEDING AND CURRENT ROW','Ventana móvil de 3 filas','PROMEDIO de 3 celdas arrastrado','AVG(gasto) OVER (ORDER BY mes ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)'],
['FIRST_VALUE(x) OVER (…)','El primer valor de la ventana','—','FIRST_VALUE(activos) OVER (PARTITION BY cohorte ORDER BY mes_n)'],
['COUNT(*) FILTER (WHERE …)','Contar solo lo que cumple una condición','CONTAR.SI','COUNT(*) FILTER (WHERE es_fraude)'],
['INSERT INTO t (…) SELECT …','Llenar una tabla con una consulta','Copiar y pegar valores','INSERT INTO p2.tipos_operacion (tipo) SELECT DISTINCT type FROM p2.paysim_raw;'],
['x % 24','Resto de la división (la hora del día)','RESIDUO','(step - 1) % 24'],
['Cohort / retention / churn','Cohorte / retención / abandono','—','—']];

// Tarjetas de repaso de cada clase: 5 de datos y 5 de inglés por día, ya hechas.
const TARJETAS={
lun:{datos:[
['¿Qué hace una función ventana que no hace GROUP BY?','Calcula sobre un grupo de filas pero deja todas las filas, cada una con el cálculo de su grupo.'],
['ROW_NUMBER, RANK y DENSE_RANK con un empate en el 2.º puesto','ROW_NUMBER: 1, 2, 3, 4. RANK: 1, 2, 2, 4. DENSE_RANK: 1, 2, 2, 3.'],
['¿Para qué sirve PARTITION BY?','Para decir los grupos de la ventana: la numeración o el cálculo vuelve a empezar en cada uno.'],
['El top 3 de cada categoría en SQL','<code>WITH r AS (SELECT …, ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY gasto DESC) AS puesto FROM …) SELECT * FROM r WHERE puesto &lt;= 3;</code>'],
['«column "puesto" does not exist» al filtrar una ventana','El WHERE va antes que la ventana: calcúlala en una CTE y filtra fuera.']],
en:[
['We <b>ranked</b> merchants by number of purchases.','Hemos ordenado los comercios por número de compras.'],
['Two merchants are <b>tied</b> in third place.','Dos comercios empatan en el tercer puesto.'],
['I need the <b>top three</b> expenses in each category.','Necesito los tres gastos más caros de cada categoría.'],
['A window function keeps every <b>row</b>.','Una función ventana mantiene todas las filas.'],
['This is a <b>common interview question</b>.','Es una pregunta típica de entrevista.']]},

mar:{datos:[
['Total acumulado en SQL','<code>SUM(gasto) OVER (ORDER BY mes)</code>'],
['% de cada fila sobre el total','<code>gasto / SUM(gasto) OVER () * 100</code>: con OVER () vacío, la ventana es todo.'],
['¿Qué hace LAG?','Trae el valor de la fila anterior: <code>gasto - LAG(gasto) OVER (ORDER BY mes)</code> es la variación mensual.'],
['Media móvil de 3 meses','<code>AVG(gasto) OVER (ORDER BY mes ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)</code>'],
['¿Por qué un WHERE de meses puede romper un acumulado?','Porque la ventana solo ve las filas que pasan el WHERE: el acumulado empezaría en el primer mes que dejas.']],
en:[
['<b>Year-to-date</b> spending reached 22,884 euros.','El gasto en lo que va de año llegó a 22.884 euros.'],
['Housing <b>accounts for</b> 41% of total spending.','La vivienda supone el 41 % del gasto total.'],
['Spending <b>dropped</b> 17.7% <b>month over month</b> in August.','El gasto bajó un 17,7 % respecto al mes anterior en agosto.'],
['The <b>moving average</b> smooths out the peaks.','La media móvil suaviza los picos.'],
['Our <b>running balance</b> ended the year at almost 2,000 euros.','Nuestro saldo acumulado terminó el año en casi 2.000 euros.']]},

mie:{datos:[
['Llenar una tabla con el resultado de una consulta','<code>INSERT INTO p2.tipos_operacion (tipo) SELECT DISTINCT type FROM p2.paysim_raw;</code>'],
['¿En qué orden se cargan tablas con claves ajenas?','Primero los catálogos (cuentas, tipos) y después la tabla que los apunta (transacciones).'],
['UNION frente a UNION ALL','UNION quita los duplicados; UNION ALL los deja (y es más rápido).'],
['La hora del día en PaySim','<code>(step - 1) % 24</code>, de 0 a 23. <code>%</code> es el resto de la división.'],
['PaySim: ¿qué tal funciona la regla is_flagged_fraud?','Marca 16 operaciones, todas fraude (precisión 100 %), pero solo caza el 0,19 % de los 8.213 fraudes.']],
en:[
['I <b>populated</b> the data model from the raw table.','He llenado el modelo de datos desde la tabla en bruto.'],
['Fraud is <b>evenly spread</b> across hours, but normal activity drops at night.','El fraude está repartido por igual entre las horas, pero la actividad normal cae de noche.'],
['Most fraudulent transfers <b>drain</b> the account.','La mayoría de las transferencias fraudulentas vacían la cuenta.'],
['The current rule <b>catches</b> only 0.19% of fraud.','La regla actual solo caza el 0,19 % del fraude.'],
['We need a better <b>detection rule</b>.','Necesitamos una regla de detección mejor.']]},

jue:{datos:[
['¿Qué es una cohorte?','Un grupo de clientes que empezó a la vez (normalmente el mismo mes) y se sigue junto en el tiempo.'],
['¿Qué muestra una tabla de cohortes?','Una fila por cohorte y una columna por mes desde el alta, con el % de la cohorte que sigue activo.'],
['¿Por qué DISTINCT en la CTE de actividad?','Para contar clientes activos, no pagos: un cliente con 5 pagos en un mes es 1 activo.'],
['¿Para qué FIRST_VALUE en la tabla de cohortes?','Para traer a cada fila el tamaño inicial de su cohorte (mes 0) y sacar el %.'],
['Neobanco: retención al mes 1 por canal','Referido 81,0 %, App 72,1 % y Web 67,1 %.']],
en:[
['The January <b>cohort</b> kept 62.5% of its customers after one month.','La cohorte de enero mantuvo el 62,5 % de sus clientes al mes.'],
['<b>Retention</b> drops fastest in the first month.','La retención cae más rápido el primer mes.'],
['<b>Churn</b> is the share of customers who leave.','El churn es la proporción de clientes que se van.'],
['<b>Referred</b> customers are the most loyal.','Los clientes que llegan referidos son los más fieles.'],
['Total active users can grow while each cohort <b>shrinks</b>.','Los usuarios activos totales pueden crecer mientras cada cohorte se reduce.']]},

vie:{datos:[
['¿Una fila por grupo o todas las filas con algo añadido?','Una por grupo: GROUP BY. Todas con algo añadido (puesto, acumulado, anterior): ventana.'],
['«El último movimiento de cada comercio»','<code>ROW_NUMBER() OVER (PARTITION BY comercio ORDER BY fecha DESC)</code> en una CTE y <code>WHERE rn = 1</code> fuera.'],
['«En lo que va de año»','<code>SUM(x) OVER (ORDER BY mes)</code>'],
['«Contra el mes anterior»','<code>LAG(x) OVER (ORDER BY mes)</code>'],
['«Qué % del total»','<code>x / SUM(x) OVER () * 100</code>']],
en:[
['I solved six <b>out of</b> eight questions.','He resuelto seis de ocho preguntas.'],
['I <b>timed</b> myself: 25 minutes.','Me he cronometrado: 25 minutos.'],
['Which month had the <b>largest drop</b>?','¿Qué mes tuvo la mayor bajada?'],
['I <b>double-checked</b> the result against a known total.','He comprobado el resultado con un total conocido.'],
['Window functions are now <b>second nature</b>.','Las funciones ventana ya me salen solas.']]},

sab:{datos:[
['freeCodeCamp Relational Databases: ¿qué hay que hacer?','Talleres guiados, 5 proyectos de certificación y un examen de 50 preguntas (un intento por semana).'],
['¿Dónde se hacen los talleres de freeCodeCamp Relational Databases?','En una máquina Linux: GitHub Codespaces, tu PC u Ona. No en el editor del navegador de freeCodeCamp.'],
['¿Por qué parar el codespace al terminar?','Porque las horas gratis de GitHub Codespaces se gastan mientras está encendido.'],
['Bash','El intérprete de comandos de Linux: la terminal donde escribes <code>ls</code>, <code>cd</code> o <code>psql</code>.'],
['psql','El cliente de PostgreSQL en la terminal (lo que hace DBeaver, pero en texto).']],
en:[
['I set up a <b>cloud development environment</b>.','He preparado un entorno de desarrollo en la nube.'],
['The <b>terminal</b> is where you type commands.','La terminal es donde escribes comandos.'],
['Each step turns green when you <b>get it right</b>.','Cada paso se pone en verde cuando lo haces bien.'],
['I <b>stopped</b> the codespace to save free hours.','He parado el codespace para ahorrar horas gratis.'],
['The certification is <b>free of charge</b>.','La certificación es gratuita.']]}};

export default {
  num: 6,
  titulo: 'Funciones ventana y cohortes en SQL; proyecto 2: modelo lleno y patrones de fraude',
  resumen: 'Unas 8 horas. Lunes y martes, funciones ventana con tus movimientos: rankings y top 3 de cada grupo, acumulados, % del total, contra el mes anterior y medias móviles. El miércoles llenas el modelo del proyecto 2 con los 6,3 millones de operaciones y encuentras los patrones del fraude por tipo, importe y hora. El jueves, una tabla de cohortes con un neobanco inventado. Viernes, reto. Sábado, arrancas la certificación gratuita Relational Databases de freeCodeCamp. Domingo libre, con BigQuery opcional.',
  entregables: [
    'Modelo del proyecto 2 lleno (6.362.620 transacciones) y sql/04_modelo_carga.sql',
    'Proyecto 2: sql/05_patrones.sql y 3 hallazgos nuevos en el README (en inglés)',
    'Tabla de cohortes del neobanco con tus conclusiones',
    'Tus consultas en semanas/semana-06/mis-ejercicios',
    'Reto del viernes resuelto (al menos 6 de 8)',
    'freeCodeCamp Relational Databases: entorno listo y primer taller empezado',
  ],
  archivos: [
    ['neobanco.sql', 'datos/semana-06/neobanco.sql', 'El jueves: 300 clientes y 2.044 pagos de un neobanco inventado, para las cohortes'],
    ['p2_modelo.sql', 'datos/semana-06/p2_modelo.sql', 'Plan B del miércoles: crea el modelo del proyecto 2 y lo llena desde p2.paysim_raw'],
    ['Tarjetas de cada clase', 'datos/semana-06/anki/tarjetas_semana6.txt', '5 de datos y 5 de inglés por clase, para importar en Anki (Archivo › Importar)'],
    ['Soluciones del reto', 'datos/semana-06/soluciones_reto_viernes.txt', 'No lo abras hasta terminar el reto del viernes'],
  ],
  antes: `<p><b>Ritmo normal:</b> 1 hora de lunes a sábado y 3 horas el miércoles. El domingo, libre.</p>
<p><b>Necesitas:</b> tu tabla <code>movimientos</code> (semana 3) y <code>p2.paysim_raw</code> cargada (semana 5). Si no cargaste PaySim, usa el plan B de la semana 5 antes del miércoles.</p>
<p><b>Novedad: funciones ventana.</b> Es lo que separa un SQL básico de uno de analista: rankings, acumulados, variaciones y cohortes. Son las preguntas más típicas de las pruebas técnicas.</p>
<p><b>Proyecto 2:</b> el miércoles pasas los datos en bruto a tu modelo de la semana 4 y respondes la pregunta del proyecto: ¿dónde, cuándo y cómo se concentra el fraude? Sale un titular claro para el README.</p>
<p><b>Certificación:</b> el sábado arrancas freeCodeCamp Relational Databases (gratis). Se termina con calma en las próximas semanas.</p>
<div class="files">
<div><code>neobanco.sql</code><br>clientes y pagos para las cohortes del jueves</div>
<div><code>p2_modelo.sql</code><br>plan B para el modelo del proyecto 2</div>
<div><code>anki/</code><br>las tarjetas de cada clase</div>
<div><code>soluciones_reto_viernes.txt</code><br>no lo abras hasta el viernes</div>
</div>
<p style="margin-top:12px">Al final del cuaderno tienes el <a href="#columnas" data-scroll>mapa de columnas</a> del neobanco.</p>`,
  R,
  dias: DAYS,
  tarjetas: TARJETAS,
  columnas: {
    intro: 'Las tablas del neobanco del jueves (datos inventados) y una nota sobre tu modelo del proyecto 2.',
    cabecera: ['Columna', 'Qué guarda', 'Tipo', 'Notas'],
    filas: COLS,
  },
  chuleta: {
    intro: 'Lo nuevo de la semana, con su equivalente en Excel.',
    cabecera: ['SQL', 'Para qué', 'En Excel', 'Ejemplo'],
    filas: CHEAT,
  },
};
