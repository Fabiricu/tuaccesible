const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const apiLimiter = require('./middlewares/rateLimiter');

const app = express();

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || env.corsOrigins.includes(origin) || env.corsOrigins.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error(`[CORS Error] El origen ${origin} no está autorizado.`));
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(apiLimiter);

if (env.nodeEnv === 'development') {
  app.use((req, res, next) => {
    console.log(`[HTTP LOG] ${req.method} -> ${req.originalUrl} | Fecha: ${new Date().toISOString()}`);
    next();
  });
}

app.disable('x-powered-by');

app.use('/api/v1', routes);

app.use((req, res) => res.status(404).json({ error: true, message: 'El endpoint de destino no existe.' }));
app.use(errorHandler);

module.exports = app;