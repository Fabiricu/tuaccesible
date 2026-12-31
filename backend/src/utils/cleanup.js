const fs = require('fs').promises;
const path = require('path');
const { query } = require('../config/db');

const performCleanup = async () => {
  console.log('[CLEANUP WORKER] Ejecutando purga programada de informes y sesiones...');
  try {
    const expiredSessions = await query(
      "SELECT id, report_path FROM sessions WHERE expires_at < NOW() AND report_path IS NOT NULL"
    );

    for (const session of expiredSessions.rows) {
      if (session.report_path) {
        const absolutePath = path.resolve(session.report_path);
        await fs.unlink(absolutePath).catch(() => {});
        console.log(`[CLEANUP] Archivo físico eliminado: ${session.id}.pdf`);
      }
    }

    const result = await query("DELETE FROM sessions WHERE expires_at < NOW()");
    console.log(`[CLEANUP SUCCESS] Purga completa. Registros removidos: ${result.rowCount}`);
  } catch (error) {
    console.error('[CLEANUP WORKER ERROR] Falló la ejecución automática:', error.message);
  }
};

module.exports = performCleanup;