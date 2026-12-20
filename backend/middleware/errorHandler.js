function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(', ') });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid resource ID format' });
  }

  console.error(err);
  return res.status(err.statusCode || 500).json({
    error: err.message || 'Internal server error',
  });
}

module.exports = errorHandler;