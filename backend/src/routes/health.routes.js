const { Router } = require('express');
const router = Router();
const { getStatus } = require('../controllers/health.controller');

router.get('/', getStatus);

module.exports = router;