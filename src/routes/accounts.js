const express = require('express');
const router = express.Router();
const {
  createAccount,
  getAccounts,
  getBalance,
  deposit,
  withdraw,
  getTransactions
} = require('../controllers/accountController');
const { validateCreateAccount, validateTransaction } = require('../middleware/validators');

/**
 * @swagger
 * /api/accounts:
 *   post:
 *     summary: Créer un nouveau compte
 *     tags: [Comptes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateAccountInput'
 *           examples:
 *             exemple1:
 *               summary: Exemple standard
 *               value:
 *                 name: Jean Dupont
 *                 email: jean.dupont@email.com
 *                 password: motdepasse123
 *     responses:
 *       201:
 *         description: Compte créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AccountCreatedResponse'
 *       400:
 *         description: Données invalides
 *       409:
 *         description: Email déjà utilisé
 */
router.post('/', validateCreateAccount, createAccount);

/**
 * @swagger
 * /api/accounts:
 *   get:
 *     summary: Lister tous les comptes
 *     tags: [Comptes]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Rechercher par nom ou email
 *     responses:
 *       200:
 *         description: Liste paginée des comptes
 */
router.get('/', getAccounts);

/**
 * @swagger
 * /api/accounts/{id}/balance:
 *   get:
 *     summary: Afficher le solde d'un compte
 *     tags: [Finances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du compte
 *     responses:
 *       200:
 *         description: Solde récupéré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BalanceResponse'
 *       404:
 *         description: Compte introuvable
 */
router.get('/:id/balance', getBalance);

/**
 * @swagger
 * /api/accounts/{id}/deposit:
 *   post:
 *     summary: Effectuer un dépôt
 *     tags: [Finances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TransactionInput'
 *           examples:
 *             depot:
 *               summary: Dépôt de 50 000 XAF
 *               value:
 *                 amount: 50000
 *                 description: Salaire du mois
 *     responses:
 *       200:
 *         description: Dépôt effectué avec succès
 *       400:
 *         description: Montant invalide
 *       404:
 *         description: Compte introuvable
 */
router.post('/:id/deposit', validateTransaction, deposit);

/**
 * @swagger
 * /api/accounts/{id}/withdraw:
 *   post:
 *     summary: Effectuer un retrait
 *     tags: [Finances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TransactionInput'
 *           examples:
 *             retrait:
 *               summary: Retrait de 10 000 XAF
 *               value:
 *                 amount: 10000
 *                 description: Courses alimentaires
 *     responses:
 *       200:
 *         description: Retrait effectué avec succès
 *       400:
 *         description: Solde insuffisant ou montant invalide
 *       404:
 *         description: Compte introuvable
 */
router.post('/:id/withdraw', validateTransaction, withdraw);

/**
 * @swagger
 * /api/accounts/{id}/transactions:
 *   get:
 *     summary: Historique des transactions
 *     tags: [Finances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [DEPOT, RETRAIT]
 *         description: Filtrer par type
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Historique récupéré avec succès
 *       404:
 *         description: Compte introuvable
 */
router.get('/:id/transactions', getTransactions);

module.exports = router;