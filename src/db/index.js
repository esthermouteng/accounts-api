/**
 * In-memory store — remplace par MongoDB/PostgreSQL en prod.
 *
 * Pour connecter une vraie base de données, voir README.md section "Base de données".
 */
const db = {
  accounts: []
};

module.exports = db;
