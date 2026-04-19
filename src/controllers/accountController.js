const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

// POST /api/accounts
const createAccount = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const existingAccount = db.accounts.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase()
    );
    if (existingAccount) {
      return res.status(409).json({ error: 'Un compte avec cet email existe déjà.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAccount = {
      id: uuidv4(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };

    db.accounts.push(newAccount);

    // Return without password
    const { password: _, ...accountResponse } = newAccount;

    return res.status(201).json({
      message: 'Compte créé avec succès.',
      account: accountResponse
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/accounts
const getAccounts = (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;

    let accounts = db.accounts.map(({ password, ...acc }) => acc);

    // Optional search by name or email
    if (search) {
      const q = search.toLowerCase();
      accounts = accounts.filter(
        (acc) =>
          acc.name.toLowerCase().includes(q) ||
          acc.email.toLowerCase().includes(q)
      );
    }

    // Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    const paginatedAccounts = accounts.slice(startIndex, endIndex);

    return res.status(200).json({
      total: accounts.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(accounts.length / limitNum),
      accounts: paginatedAccounts
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createAccount, getAccounts };
