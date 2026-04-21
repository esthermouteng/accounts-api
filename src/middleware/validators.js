const validateCreateAccount = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Le nom doit contenir au moins 2 caractères.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Adresse email invalide.');
  }

  if (!password || password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères.');
  }

  if (errors.length > 0) return res.status(400).json({ errors });
  next();
};

const validateTransaction = (req, res, next) => {
  const { amount } = req.body;
  const errors = [];

  if (amount === undefined || amount === null) {
    errors.push('Le montant est requis.');
  } else if (typeof amount !== 'number' || isNaN(amount)) {
    errors.push('Le montant doit être un nombre.');
  } else if (amount <= 0) {
    errors.push('Le montant doit être supérieur à 0.');
  } else if (amount > 10_000_000) {
    errors.push('Le montant ne peut pas dépasser 10 000 000.');
  }

  if (errors.length > 0) return res.status(400).json({ errors });
  next();
};

module.exports = { validateCreateAccount, validateTransaction };