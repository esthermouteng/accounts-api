const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const accountRoutes = require('./routes/accounts');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Sécurité — contentSecurityPolicy désactivé pour Swagger UI
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());

// 2. Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Trop de requêtes, réessayez dans 15 minutes.' }
});
app.use(limiter);

// 3. Swagger UI — DOIT être avant le handler 404
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'API Comptes — Docs',
  customCss: '.swagger-ui .topbar { background-color: #1a1a2e; }',
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    filter: true
  }
}));

// Spec JSON brute (import Postman/Insomnia)
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// 4. Routes métier
app.get('/', (req, res) => {
  res.json({
    message: 'API Comptes - v2.0.0',
    docs: `https://accounts-api-2gli.onrender.com/api-docs`,
    endpoints: {
      'POST /api/accounts': 'Créer un compte',
      'GET /api/accounts': 'Lister tous les comptes',
      'GET /api/accounts/:id/balance': 'Solde du compte',
      'POST /api/accounts/:id/deposit': 'Effectuer un dépôt',
      'POST /api/accounts/:id/withdraw': 'Effectuer un retrait',
      'GET /api/accounts/:id/transactions': 'Historique des transactions'
    }
  });
});

app.use('/api/accounts', accountRoutes);

// 5. Handler 404 — TOUJOURS en dernier
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// 6. Gestionnaire d'erreurs — TOUJOURS après le 404
app.use(errorHandler);

app.listen(PORT, () => {
  console.log('Serveur démarré sur le port ' + PORT);
  console.log('Swagger UI : http://localhost:' + PORT + '/api-docs');
});

module.exports = app;