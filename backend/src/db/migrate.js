const fs = require('fs');
const path = require('path');
const { pool, checkConnection } = require('../config/db');

const runMigration = async () => {
  console.log('[MIGRATION] Ejecutando DDL en PostgreSQL...');
  if (!(await checkConnection())) process.exit(1);

  try {
    const sqlScript = fs.readFileSync(path.join(__dirname, 'init.sql'), 'utf-8');
    await pool.query(sqlScript);
    console.log('[MIGRATION SUCCESS] Tablas e índices inicializados correctamente.');
  } catch (error) {
    console.error('[MIGRATION ERROR] Error al ejecutar el script DDL:', error.message);
  } finally {
    await pool.end();
  }
};

runMigration();