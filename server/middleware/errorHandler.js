function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err.name === 'CastError') {
    res.status(400).json({ success: false, message: 'Invalid application id.' });
    return;
  }

  if (err.name === 'ValidationError') {
    const errors = {};
    Object.entries(err.errors).forEach(([field, detail]) => {
      errors[field] = detail.message;
    });
    res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields.',
      errors,
    });
    return;
  }

  if (err.type === 'entity.parse.failed') {
    res.status(400).json({ success: false, message: 'Request body must be valid JSON.' });
    return;
  }

  const statusCode = err.statusCode || 500;
  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Something went wrong. Please try again.' : err.message,
  });
}

module.exports = errorHandler;
