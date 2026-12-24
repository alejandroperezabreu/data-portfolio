-- Semana 6 · Plan B del miércoles: crear el modelo del proyecto 2 y llenarlo desde p2.paysim_raw.
-- Es la «solución posible» de la semana 4. Si tu diseño es otro, usa el tuyo y adapta los nombres.
-- Ejecútalo entero en DBeaver con Alt+X. Tarda unos minutos: son 6,3 millones de filas.
-- Si ya tenías estas tablas vacías de la semana 4, este script las borra y las crea de nuevo.

DROP TABLE IF EXISTS p2.transacciones;
DROP TABLE IF EXISTS p2.cuentas;
DROP TABLE IF EXISTS p2.tipos_operacion;

CREATE TABLE p2.tipos_operacion (
  tipo TEXT PRIMARY KEY
);

CREATE TABLE p2.cuentas (
  id_cuenta   TEXT PRIMARY KEY,
  tipo_cuenta CHAR(1) NOT NULL          -- C = cliente, M = comercio
);

CREATE TABLE p2.transacciones (
  id_transaccion        BIGSERIAL PRIMARY KEY,
  step                  INTEGER NOT NULL,
  tipo                  TEXT NOT NULL REFERENCES p2.tipos_operacion,
  importe               NUMERIC(14,2) NOT NULL,
  cuenta_origen         TEXT NOT NULL REFERENCES p2.cuentas,
  cuenta_destino        TEXT NOT NULL REFERENCES p2.cuentas,
  saldo_origen_antes    NUMERIC(14,2),
  saldo_origen_despues  NUMERIC(14,2),
  saldo_destino_antes   NUMERIC(14,2),
  saldo_destino_despues NUMERIC(14,2),
  es_fraude             BOOLEAN NOT NULL,
  marcada_fraude        BOOLEAN NOT NULL
);

-- 1. Catálogo de tipos de operación (5 filas)
INSERT INTO p2.tipos_operacion (tipo)
SELECT DISTINCT type FROM p2.paysim_raw;

-- 2. Cuentas: todas las de origen y todas las de destino, sin repetir (UNION quita duplicados)
INSERT INTO p2.cuentas (id_cuenta, tipo_cuenta)
SELECT name_orig, LEFT(name_orig, 1) FROM p2.paysim_raw
UNION
SELECT name_dest, LEFT(name_dest, 1) FROM p2.paysim_raw;

-- 3. Transacciones: una por fila del CSV; los 0/1 pasan a verdadero/falso
INSERT INTO p2.transacciones (step, tipo, importe, cuenta_origen, cuenta_destino,
  saldo_origen_antes, saldo_origen_despues, saldo_destino_antes, saldo_destino_despues,
  es_fraude, marcada_fraude)
SELECT step, type, amount, name_orig, name_dest,
  oldbalance_orig, newbalance_orig, oldbalance_dest, newbalance_dest,
  is_fraud = 1, is_flagged_fraud = 1
FROM p2.paysim_raw;

-- Comprobaciones: 5 tipos, 6362620 transacciones y los mismos fraudes que en la tabla en bruto
SELECT (SELECT COUNT(*) FROM p2.tipos_operacion) AS tipos,
       (SELECT COUNT(*) FROM p2.transacciones) AS transacciones,
       (SELECT COUNT(*) FROM p2.transacciones WHERE es_fraude) AS fraudes_modelo,
       (SELECT SUM(is_fraud) FROM p2.paysim_raw) AS fraudes_raw;
