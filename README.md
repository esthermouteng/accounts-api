# 🚀 API Comptes — Node.js

API REST simple pour créer et lister des comptes utilisateurs. Prête à déployer sur **Render**.

---

## Endpoints

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/` | Infos API |
| `POST` | `/api/accounts` | Créer un compte |
| `GET` | `/api/accounts` | Lister les comptes |

---

## Exemples de requêtes

### Créer un compte
```http
POST /api/accounts
Content-Type: application/json

{
  "name": "Jean Dupont",
  "email": "jean@exemple.com",
  "password": "motdepasse123"
}
```

**Réponse 201 :**
```json
{
  "message": "Compte créé avec succès.",
  "account": {
    "id": "uuid-...",
    "name": "Jean Dupont",
    "email": "jean@exemple.com",
    "createdAt": "2026-04-19T10:00:00.000Z"
  }
}
```

### Lister les comptes
```http
GET /api/accounts?page=1&limit=10&search=jean
```

**Réponse 200 :**
```json
{
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1,
  "accounts": [...]
}
```

---

## Lancer en local

```bash
npm install
npm run dev   # développement (nodemon)
npm start     # production
```

---

## Déploiement sur Render

1. Pousse le code sur **GitHub** (repo public ou privé)
2. Va sur [render.com](https://render.com) → **New → Web Service**
3. Connecte ton repo GitHub
4. Configure :
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Environment** : `Node`
   - **Plan** : Free
5. Clique **Create Web Service** → Render déploie automatiquement ✅

> ⚠️ Sur le plan gratuit de Render, les données en mémoire sont perdues au redémarrage.  
> Pour persister les données, connecte une base de données (voir section ci-dessous).

---

## Base de données (optionnel)

Le fichier `src/db/index.js` utilise un store **en mémoire** pour la simplicité.

Pour passer à **MongoDB** :
1. `npm install mongoose`
2. Ajoute la variable d'env `MONGODB_URI` dans Render
3. Remplace `src/db/index.js` par une connexion Mongoose

Pour passer à **PostgreSQL** :
1. `npm install pg`
2. Ajoute la variable d'env `DATABASE_URL` dans Render
3. Crée les tables avec le schéma approprié
