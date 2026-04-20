const logger = require("../utils/logger");

function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
}

function errorHandler(err, req, res, next) {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  logger.error(err.message, { path: req.originalUrl, stack: err.stack });

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
}

module.exports = {
  notFound,
  errorHandler
};
