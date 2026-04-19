const validateCreateAccount = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  // Name
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Le nom doit contenir au moins 2 caractères.');
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Adresse email invalide.');
  }

  // Password
  if (!password || password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = { validateCreateAccount };
