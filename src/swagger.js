const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Comptes Financiers',
      version: '2.0.0',
      description: `
## API de gestion de comptes financiers

### Fonctionnalités
- ✅ Création de compte
- ✅ Liste des comptes avec pagination
- ✅ Consulter le solde
- ✅ Effectuer un dépôt
- ✅ Effectuer un retrait
- ✅ Historique des transactions
      `
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Local (développement)' },
      { url: 'https://accounts-api-xxxx.onrender.com', description: 'Render (production)' }
    ],
    tags: [
      { name: 'Comptes', description: 'Gestion des comptes utilisateurs' },
      { name: 'Finances', description: 'Dépôt, retrait, solde, historique' }
    ],
    components: {
      schemas: {
        CreateAccountInput: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', minLength: 2, example: 'Jean Dupont' },
            email: { type: 'string', format: 'email', example: 'jean.dupont@email.com' },
            password: { type: 'string', minLength: 8, example: 'motdepasse123' }
          }
        },
        Account: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string', example: 'Jean Dupont' },
            email: { type: 'string', format: 'email' },
            balance: { type: 'number', example: 150000 },
            currency: { type: 'string', example: 'XAF' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        AccountCreatedResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Compte créé avec succès.' },
            account: { $ref: '#/components/schemas/Account' }
          }
        },
        AccountsListResponse: {
          type: 'object',
          properties: {
            total: { type: 'integer', example: 5 },
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            totalPages: { type: 'integer', example: 1 },
            accounts: { type: 'array', items: { $ref: '#/components/schemas/Account' } }
          }
        },
        BalanceResponse: {
          type: 'object',
          properties: {
            accountId: { type: 'string' },
            name: { type: 'string', example: 'Jean Dupont' },
            balance: { type: 'number', example: 150000 },
            currency: { type: 'string', example: 'XAF' }
          }
        },
        TransactionInput: {
          type: 'object',
          required: ['amount'],
          properties: {
            amount: { type: 'number', minimum: 1, maximum: 10000000, example: 50000 },
            description: { type: 'string', example: 'Salaire du mois' }
          }
        },
        Transaction: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            accountId: { type: 'string', format: 'uuid' },
            type: { type: 'string', enum: ['DEPOT', 'RETRAIT'] },
            amount: { type: 'number', example: 50000 },
            balanceAfter: { type: 'number', example: 200000 },
            currency: { type: 'string', example: 'XAF' },
            description: { type: 'string', example: 'Salaire du mois' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        TransactionResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Dépôt de 50000 XAF effectué avec succès.' },
            transaction: { $ref: '#/components/schemas/Transaction' },
            newBalance: { type: 'number', example: 200000 }
          }
        },
        TransactionsListResponse: {
          type: 'object',
          properties: {
            accountId: { type: 'string' },
            name: { type: 'string' },
            total: { type: 'integer', example: 12 },
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            totalPages: { type: 'integer', example: 2 },
            transactions: { type: 'array', items: { $ref: '#/components/schemas/Transaction' } }
          }
        },
        ValidationError: {
          type: 'object',
          properties: {
            errors: { type: 'array', items: { type: 'string' } }
          }
        },
        ConflictError: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Un compte avec cet email existe déjà.' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);