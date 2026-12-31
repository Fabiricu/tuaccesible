const { checkConnection } = require('../config/db');

const getStatus = async (req, res, next) => {
  try {
    const dbHealthy = await checkConnection();
    res.status(dbHealthy ? 200 : 503).json({
      service: 'TuAccesible API',
      status: dbHealthy ? 'UP' : 'DEGRADED',
      timestamp: new Date().toISOString(),
      database: dbHealthy ? 'CONNECTED' : 'DISCONNECTED',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStatus };