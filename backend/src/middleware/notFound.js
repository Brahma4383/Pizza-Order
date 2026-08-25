const AppError = require('../utils/AppError');

function notFound(req, res, next) {
  next(new AppError(`Route ${req.method} ${req.originalUrl} does not exist.`, 404));
}

module.exports = notFound;
