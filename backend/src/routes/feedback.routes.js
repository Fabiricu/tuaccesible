const { Router } = require('express');
const router = Router();
const { submitFeedback } = require('../controllers/feedback.controller');

router.post('/', submitFeedback);

module.exports = router;