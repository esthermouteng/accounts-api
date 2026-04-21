const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

// POST /api/accounts — Créer un compte
const createAccount = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingAccount = db.accounts.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase()
    );
    if (existingAccount) {
      return res.status(409).json({ error: 'Un compte avec cet email existe déjà.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAccount = {
      id: uuidv4(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      balance: 0,
      currency: 'XAF',
      createdAt: new Date().toISOString()
    };

    db.accounts.push(newAccount);

    const { password: _, ...accountResponse } = newAccount;
    return res.status(201).json({
      message: 'Compte créé avec succès.',
      account: accountResponse
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/accounts — Lister les comptes
const getAccounts = (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    let accounts = db.accounts.map(({ password, ...acc }) => acc);

    if (search) {
      const q = search.toLowerCase();
      accounts = accounts.filter(
        (acc) =>
          acc.name.toLowerCase().includes(q) ||
          acc.email.toLowerCase().includes(q)
      );
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;

    return res.status(200).json({
      total: accounts.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(accounts.length / limitNum),
      accounts: accounts.slice(startIndex, startIndex + limitNum)
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/accounts/:id/balance — Solde du compte
const getBalance = (req, res, next) => {
  try {
    const account = db.accounts.find((acc) => acc.id === req.params.id);
    if (!account) return res.status(404).json({ error: 'Compte introuvable.' });

    return res.status(200).json({
      accountId: account.id,
      name: account.name,
      balance: account.balance,
      currency: account.currency
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/accounts/:id/deposit — Dépôt
const deposit = (req, res, next) => {
  try {
    const { amount, description } = req.body;
    const account = db.accounts.find((acc) => acc.id === req.params.id);
    if (!account) return res.status(404).json({ error: 'Compte introuvable.' });

    account.balance = parseFloat((account.balance + amount).toFixed(2));

    const transaction = {
      id: uuidv4(),
      accountId: account.id,
      type: 'DEPOT',
      amount,
      balanceAfter: account.balance,
      currency: account.currency,
      description: description || 'Dépôt',
      createdAt: new Date().toISOString()
    };
    db.transactions.push(transaction);

    return res.status(200).json({
      message: `Dépôt de ${amount} ${account.currency} effectué avec succès.`,
      transaction,
      newBalance: account.balance
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/accounts/:id/withdraw — Retrait
const withdraw = (req, res, next) => {
  try {
    const { amount, description } = req.body;
    const account = db.accounts.find((acc) => acc.id === req.params.id);
    if (!account) return res.status(404).json({ error: 'Compte introuvable.' });

    if (account.balance < amount) {
      return res.status(400).json({
        error: 'Solde insuffisant.',
        soldeActuel: account.balance,
        currency: account.currency
      });
    }

    account.balance = parseFloat((account.balance - amount).toFixed(2));

    const transaction = {
      id: uuidv4(),
      accountId: account.id,
      type: 'RETRAIT',
      amount,
      balanceAfter: account.balance,
      currency: account.currency,
      description: description || 'Retrait',
      createdAt: new Date().toISOString()
    };
    db.transactions.push(transaction);

    return res.status(200).json({
      message: `Retrait de ${amount} ${account.currency} effectué avec succès.`,
      transaction,
      newBalance: account.balance
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/accounts/:id/transactions — Historique
const getTransactions = (req, res, next) => {
  try {
    const account = db.accounts.find((acc) => acc.id === req.params.id);
    if (!account) return res.status(404).json({ error: 'Compte introuvable.' });

    const { type, page = 1, limit = 10 } = req.query;
    let transactions = db.transactions.filter((t) => t.accountId === req.params.id);

    if (type) {
      transactions = transactions.filter((t) => t.type === type.toUpperCase());
    }

    transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;

    return res.status(200).json({
      accountId: account.id,
      name: account.name,
      total: transactions.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(transactions.length / limitNum),
      transactions: transactions.slice(startIndex, startIndex + limitNum)
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createAccount, getAccounts, getBalance, deposit, withdraw, getTransactions };