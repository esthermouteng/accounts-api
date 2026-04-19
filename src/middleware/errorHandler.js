const errorHandler = (err, req, res, next) => {
  console.error('Erreur:', err.message);

  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? 'Erreur interne du serveur.' : err.message;

  res.status(statusCode).json({ error: message });
};

module.exports = { errorHandler };
