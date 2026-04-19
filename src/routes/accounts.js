const express = require('express');
const router = express.Router();
const { createAccount, getAccounts } = require('../controllers/accountController');
const { validateCreateAccount } = require('../middleware/validators');

// POST /api/accounts - Créer un compte
router.post('/', validateCreateAccount, createAccount);

// GET /api/accounts - Lister les comptes
router.get('/', getAccounts);

module.exports = router;
