const router = require("express").Router();
const { getLog } = require("../services/audit");
const { AUDIT_LOG } = require("../data/seed");

router.get("/", (req, res) => {
  const { action, resource, userId, limit = 50 } = req.query;
  let list = [...AUDIT_LOG, ...getLog({ action, resource, userId })];
  const seen = new Set();
  list = list.filter(l => { if (seen.has(l.id)) return false; seen.add(l.id); return true; });
  list.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  if (action) list = list.filter(l => l.action === action);
  if (resource) list = list.filter(l => l.resource === resource);
  if (userId) list = list.filter(l => l.userId === userId);
  res.json({ count: list.length, logs: list.slice(0, +limit) });
});

router.get("/stats", (req, res) => {
  const actions = {};
  AUDIT_LOG.forEach(l => { actions[l.action] = (actions[l.action] || 0) + 1; });
  res.json({ totalEvents: AUDIT_LOG.length, byAction: actions, last24h: AUDIT_LOG.length });
});

module.exports = router;
