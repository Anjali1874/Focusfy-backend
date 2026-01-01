const router = require('express').Router();
const { createSession, appendMetric, getMetrics } = require('../controllers/sessionController');
const { checkAuth } = require('../middleware/auth');

router.post('/', checkAuth, createSession);
router.post('/:id/metrics', checkAuth, appendMetric);
router.get('/:id/metrics', checkAuth, getMetrics);

module.exports = router;
