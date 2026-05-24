const auditLog = [];

exports.log = (entry) => {
  const record = {
    id: `AUD${String(auditLog.length + 1).padStart(4, "0")}`,
    timestamp: new Date().toISOString(),
    ...entry,
  };
  auditLog.unshift(record);
  if (auditLog.length > 500) auditLog.pop();
  return record;
};

exports.getLog = (filters = {}) => {
  let list = [...auditLog];
  if (filters.action) list = list.filter(l => l.action === filters.action);
  if (filters.resource) list = list.filter(l => l.resource === filters.resource);
  if (filters.userId) list = list.filter(l => l.userId === filters.userId);
  return list;
};

exports.auditMiddleware = (req, res, next) => {
  if (req.method === "GET" || !req.user) return next();
  const originalJson = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode < 400) {
      exports.log({
        userId: req.user.id,
        userName: req.user.name,
        role: req.user.role,
        action: req.method === "POST" ? "CREATE" : req.method === "PATCH" ? "UPDATE" : req.method === "DELETE" ? "DELETE" : req.method,
        resource: req.baseUrl.replace("/api/", ""),
        resourceId: req.params.id || body?.id || null,
        ip: req.ip,
        details: `${req.method} ${req.originalUrl}`,
      });
    }
    return originalJson(body);
  };
  next();
};
