const { Pool } = require('pg');
const env = require('./env');

const pool = new Pool(env.db);

pool.on('error', (err) => {
  console.error('[DATABASE ERROR] Error inesperado en el cliente inactivo:', err.message);
});

const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    if (env.nodeEnv === 'development') {
      console.log(`[QUERY] ${text} | Tiempo: ${Date.now() - start}ms | Filas: ${res.rowCount}`);
    }
    return res;
  } catch (error) {
    console.error(`[QUERY ERROR] Falló la consulta: "${text}"`, error.message);
    throw error;
  }
};

const checkConnection = async () => {
  try {
    const res = await pool.query('SELECT NOW() AS current_time');
    console.log(`[DATABASE OK] PostgreSQL conectado. Hora del servidor: ${res.rows[0].current_time}`);
    return true;
  } catch (error) {
    console.error('[DATABASE FAIL] No se pudo conectar a PostgreSQL:', error.message);
    return false;
  }
};

module.exports = {
  pool,
  query,
  checkConnection,
};