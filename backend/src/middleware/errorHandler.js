/* eslint-disable no-unused-vars */
function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode && error.statusCode >= 400 ? error.statusCode : 500;

  if (statusCode >= 500) {
    console.error('[error]', error);
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Something went wrong. Please try again.' : error.message,
    ...(error.details ? { errors: error.details } : {}),
  });
}

module.exports = errorHandler;
