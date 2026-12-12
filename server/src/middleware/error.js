export function notFound(req, res, next) {
  res
    .status(404)
    .json({ success: false, message: `Route not found: ${req.originalUrl}`, errors: [] });
}

export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.values(error.errors).map((item) => item.message),
    });
  }
  if (error.code === 11000) {
    return res.status(409).json({ success: false, message: 'Duplicate value', errors: [] });
  }
  res.status(statusCode).json({
    success: false,
    message:
      process.env.NODE_ENV === 'production' && statusCode === 500
        ? 'An unexpected error occurred'
        : error.message,
    errors: error.errors || [],
  });
}
