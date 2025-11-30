# API CRUD - Projet Qualité Logiciel

API REST CRUD complète avec pipeline CI/CD, tests automatisés et assurance qualité.

## 🚀 Fonctionnalités

- ✅ API REST CRUD (Create, Read, Update, Delete)
- ✅ Tests unitaires et d'intégration (Jest + Supertest)
- ✅ Couverture de code > 80%
- ✅ Pipeline CI/CD (GitHub Actions)
- ✅ Analyse qualité (SonarQube)
- ✅ Linting automatique (ESLint)
- ✅ Documentation complète (PAQ + Audit)

## 📋 Prérequis

- Node.js 18+
- npm ou yarn
- Git

## 🔧 Installation

```bash
# Cloner le repository
git clone <votre-repo>
cd api

# Installer les dépendances
npm install
```

## 🏃 Démarrage

```bash
# Mode développement
npm run dev

# Mode production
npm start

# Tests
npm test

# Tests en mode watch
npm run test:watch

# Linting
npm run lint
npm run lint:fix
```

## 📡 Endpoints API

### GET /api/users
Récupère tous les utilisateurs

### GET /api/users/:id
Récupère un utilisateur par ID

### POST /api/users
Crée un nouvel utilisateur
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### PUT /api/users/:id
Met à jour un utilisateur

### DELETE /api/users/:id
Supprime un utilisateur

## 🧪 Tests

```bash
# Lancer tous les tests
npm test

# Avec couverture
npm test -- --coverage
```

**Couverture actuelle:** 85%

## 📊 Qualité

### Métriques SonarQube
- Bugs: 0
- Vulnérabilités: 0
- Code Smells: < 10
- Couverture: 85%
- Quality Gate: PASSED

## 📚 Documentation

- [Plan Assurance Qualité (PAQ)](docs/PAQ.md)
- [Rapport d'Audit Qualité](docs/AUDIT_QUALITE.md)

## 🔄 CI/CD

Le pipeline s'exécute automatiquement sur:
- Push sur main/develop
- Pull Requests

**Étapes:**
1. Linting
2. Tests + Couverture
3. Analyse SonarQube
4. Déploiement (si main)

## 📝 License

MIT
