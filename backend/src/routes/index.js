const { Router } = require('express');
const router = Router();

router.use('/health', require('./health.routes'));
router.use('/audit', require('./audit.routes'));
router.use('/feedback', require('./feedback.routes'));

module.exports = router;