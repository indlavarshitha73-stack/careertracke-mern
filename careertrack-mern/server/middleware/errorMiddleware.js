export function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(err, req, res, next) {
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const message = err.name === "ValidationError"
    ? Object.values(err.errors).map(e => e.message).join(", ")
    : err.name === "CastError" ? "Invalid application ID" : err.message;
  res.status(status).json({ success: false, message: message || "Internal server error" });
}
