/* const { query } = require('../config/db');
const { sanitizeUrl, isSafeUrl } = require('../utils/urlSanitizer');
const { runAxeScan } = require('../services/scanner.service');
const { generateLlmExplanation } = require('../services/ollama.service');
const { generatePdfReport } = require('../services/pdf.service');

const runAudit = async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: true, message: 'La URL es requerida.' });
    }

    const cleanUrl = sanitizeUrl(url);
    if (!(await isSafeUrl(cleanUrl))) {
      return res.status(400).json({ error: true, message: 'URL insegura o interna bloqueada.' });
    }

    // 1. Ejecutar escaneo axe-core en Playwright
    const scanResults = await runAxeScan(cleanUrl);

    // 2. Ejecutar explicación en Ollama
    const explanation = await generateLlmExplanation(scanResults.violations);

    // 3. Persistir sesión de forma anónima
    const dbResult = await query(
      "INSERT INTO sessions (analyzed_url) VALUES ($1) RETURNING id, expires_at",
      [cleanUrl]
    );

    const sessionId = dbResult.rows[0].id;

    // 4. Generar el reporte PDF efímero
    const pdfPath = await generatePdfReport(sessionId, cleanUrl, scanResults.violations, explanation);

    // Actualizar el registro con el path del informe
    await query("UPDATE sessions SET report_path = $1 WHERE id = $2", [pdfPath, sessionId]);

    res.status(201).json({
      error: false,
      message: 'Auditoría completada con éxito.',
      sessionId,
      expiresAt: dbResult.rows[0].expires_at,
      results: scanResults,
      explanation
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { runAudit }; */

const path = require('path');
const fs = require('fs').promises;
const { query } = require('../config/db');
const { sanitizeUrl, isSafeUrl } = require('../utils/urlSanitizer');
const { runAxeScan } = require('../services/scanner.service');
const { generateLlmExplanation } = require('../services/ollama.service');
const { generatePdfReport } = require('../services/pdf.service');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const runAudit = async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: true, message: 'URL requerida.' });
    const cleanUrl = sanitizeUrl(url);
    if (!(await isSafeUrl(cleanUrl))) return res.status(400).json({ error: true, message: 'URL insegura.' });

    const scanResults = await runAxeScan(cleanUrl);
    const explanation = await generateLlmExplanation(scanResults.violations);
    const dbResult = await query("INSERT INTO sessions (analyzed_url) VALUES ($1) RETURNING id", [cleanUrl]);
    const sessionId = dbResult.rows[0].id;
    const pdfPath = await generatePdfReport(sessionId, cleanUrl, scanResults.violations, explanation);
    await query("UPDATE sessions SET report_path = $1 WHERE id = $2", [pdfPath, sessionId]);
    
    res.status(201).json({ error: false, sessionId, results: scanResults, explanation });
  } catch (error) { next(error); }
};

const getSessionById = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    if (!UUID_REGEX.test(sessionId)) return res.status(400).json({ error: true, message: 'UUID inválido.' });
    const result = await query('SELECT * FROM sessions WHERE id = $1', [sessionId]);
    if (result.rowCount === 0) return res.status(404).json({ error: true, message: 'No encontrado.' });
    res.status(200).json({ error: false, data: result.rows[0] });
  } catch (error) { next(error); }
};

const downloadReport = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    const result = await query('SELECT report_path FROM sessions WHERE id = $1', [sessionId]);
    if (result.rowCount === 0 || !result.rows[0].report_path) return res.status(404).json({ error: true, message: 'Reporte no encontrado.' });
    res.download(path.resolve(result.rows[0].report_path));
  } catch (error) { next(error); }
};

const getMetrics = async (req, res, next) => {
  try {
    const result = await query('SELECT COUNT(*) as total FROM sessions');
    res.status(200).json({ error: false, total: result.rows[0].total });
  } catch (error) { next(error); }
};

// EXPORTACIÓN TOTAL: Esto resuelve el error de "undefined"
module.exports = {
  runAudit,
  getSessionById,
  downloadReport,
  getMetrics
};