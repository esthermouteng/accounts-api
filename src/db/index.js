/**
 * In-memory store — remplace par MongoDB/PostgreSQL en prod.
 */
const db = {
  accounts: [],       // comptes utilisateurs
  transactions: []    // historique des transactions
};

module.exports = db;