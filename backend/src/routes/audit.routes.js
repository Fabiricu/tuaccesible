/* const { Router } = require('express');
const router = Router();
const { runAudit } = require('../controllers/audit.controller');

router.post('/', runAudit);

module.exports = router; */

const { Router } = require('express');
const router = Router();
const { 
  runAudit, 
  getSessionById, 
  downloadReport, 
  getMetrics 
} = require('../controllers/audit.controller');

// Mapeo correcto de rutas
router.get('/metrics', getMetrics);
router.post('/', runAudit);
router.get('/session/:sessionId', getSessionById);
router.get('/report/:sessionId', downloadReport);

module.exports = router;