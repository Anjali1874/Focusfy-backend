// lightweight in-memory session store (could be migrated to Mongo)
const sessions = {};

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function createSession(req, res) {
  const { duration } = req.body || {};
  const id = makeId();
  sessions[id] = {
    id,
    userId: req.user.id,
    duration: duration || 0,
    createdAt: new Date().toISOString(),
    metrics: [],
  };
  res.json({ sessionId: id });
}

function appendMetric(req, res) {
  const id = req.params.id;
  const session = sessions[id];
  if (!session) return res.status(404).json({ error: 'session_not_found' });
  if (session.userId !== req.user.id) return res.status(403).json({ error: 'forbidden' });
  const sample = req.body || {};
  sample.ts = sample.ts || Date.now();
  session.metrics.push(sample);
  res.json({ ok: true });
}

function getMetrics(req, res) {
  const id = req.params.id;
  const session = sessions[id];
  if (!session) return res.status(404).json({ error: 'session_not_found' });
  if (session.userId !== req.user.id) return res.status(403).json({ error: 'forbidden' });
  res.json({ sessionId: id, metrics: session.metrics, meta: { createdAt: session.createdAt, duration: session.duration } });
}

module.exports = { createSession, appendMetric, getMetrics };
