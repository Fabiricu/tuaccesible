const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 Minutos
  max: 50, // Límite de 50 peticiones por ventana de IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: true,
    message: 'Demasiadas solicitudes desde esta IP. Por favor intente más tarde.'
  }
});

module.exports = apiLimiter;