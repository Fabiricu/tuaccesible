const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR LOG] ${err.stack || err.message}`);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: true,
    message: err.message || 'Error interno del servidor.',
  });
};

module.exports = errorHandler;