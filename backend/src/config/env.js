const dotenv = require('dotenv');
dotenv.config();

const requiredEnvVars = ['PORT', 'DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'];
requiredEnvVars.forEach((key) => {
  if (!process.env[key]) {
    console.error(`[FATAL ERROR] Falta la variable de entorno crítica: ${key}`);
    process.exit(1);
  }
});

const rawCors = process.env.CORS_ORIGIN || 'http://localhost:5173';
const corsOrigins = rawCors.split(',').map((origin) => origin.trim());

module.exports = {
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigins,
  ollamaUrl: process.env.OLLAMA_URL || 'http://localhost:11434',
  llmModel: process.env.LLM_MODEL || 'gemma2',
  db: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    max: parseInt(process.env.DB_MAX_CONNECTIONS, 10) || 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  },
};