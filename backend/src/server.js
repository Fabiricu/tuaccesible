const app = require('./app');
const env = require('./config/env');
const { checkConnection, pool } = require('./config/db');
const performCleanup = require('./utils/cleanup');

const start = async () => {
  await checkConnection();

  const server = app.listen(env.port, () => {
    console.log(`[SYSTEM] Servidor API de TuAccesible corriendo en puerto ${env.port} (${env.nodeEnv})`);
  });

  // Ejecución diaria del worker asincrónico para limpieza TTL de 3 días
  const PURGE_INTERVAL = 24 * 60 * 60 * 1000;
  const workerId = setInterval(performCleanup, PURGE_INTERVAL);

  const gracefulShutdown = async () => {
    console.log('\n[SYSTEM SHUTDOWN] Apagando el servidor con gracia...');
    clearInterval(workerId);
    server.close(async () => {
      await pool.end();
      console.log('[SYSTEM SHUTDOWN OK] Recursos de conexión liberados.');
      process.exit(0);
    });
  };

  process.on('SIGINT', gracefulShutdown);
  process.on('SIGTERM', gracefulShutdown);
};

start();