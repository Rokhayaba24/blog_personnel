# Blog Personnel — React + Bootstrap

Projet de blog personnel développé avec **React 18**, **React Router v6**, **Bootstrap 5** et **React Bootstrap**.

## Structure du projet

```
blog-personnel/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.js          # Formulaire de connexion
│   │   │   ├── Register.js       # Formulaire d'inscription
│   │   │   └── PrivateRoute.js   # Protection des routes
│   │   ├── layout/
│   │   │   ├── Navbar.js         # Barre de navigation
│   │   │   ├── Sidebar.js        # Menu latéral
│   │   │   ├── Layout.js         # Wrapper avec sidebar
│   │   │   └── ToastContainer.js # Notifications
│   │   ├── articles/
│   │   │   ├── ArticleCard.js    # Carte d'article
│   │   │   └── ArticleModal.js   # Modal de lecture + commentaires
│   │   └── friends/
│   │       └── FriendCard.js     # Carte d'ami
│   ├── context/
│   │   └── AuthContext.js        # Contexte d'authentification
│   ├── hooks/
│   │   └── useToast.js           # Hook pour les notifications
│   ├── pages/
│   │   ├── DashboardPage.js      # Tableau de bord (fil d'actu)
│   │   ├── ArticlesPage.js       # Liste de mes articles
│   │   ├── ArticleFormPage.js    # Créer / modifier un article
│   │   ├── FriendsPage.js        # Gestion des amis
│   │   └── SearchPage.js         # Recherche d'utilisateurs
│   ├── services/
│   │   └── db.js                 # Couche de données (localStorage)
│   ├── App.js                    # Routeur principal
│   ├── index.js                  # Point d'entrée
│   └── index.css                 # Styles globaux
└── package.json
```

## Installation et démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm start
```

L'application sera disponible sur **http://localhost:3000**

## Fonctionnalités

| Fonctionnalité              | Détail |
|-----------------------------|--------|
| Inscription                 | Nom complet, nom d'utilisateur, mot de passe |
| Connexion                   | Authentification par username + mot de passe |
| Tableau de bord             | Fil d'articles personnel + amis |
| Créer un article            | Titre, contenu, visibilité (public/privé), commentaires (oui/non) |
| Modifier / Supprimer        | Gestion complète de ses propres articles |
| Commentaires                | Sur les articles qui les autorisent |
| Demande d'amitié            | Envoyer, accepter, refuser |
| Gestion des amis            | Supprimer, bloquer, débloquer |
| Recherche                   | Par nom ou nom d'utilisateur |
| Visibilité                  | Articles privés = auteur seulement / publics = amis aussi |

## Connexion à un vrai backend (API REST)

Les données sont actuellement stockées en **localStorage** via `src/services/db.js`.

Pour connecter une vraie API (Node.js, Django, Laravel, etc.), il suffit de remplacer chaque méthode de `db.js` par un appel **axios** :

```js
// Exemple : remplacer userService.login() par :
login: async ({ username, password }) => {
  const { data } = await axios.post('/api/auth/login', { username, password });
  return data.user;
}
```

## Technologies utilisées

- **React 18** — bibliothèque UI
- **React Router v6** — navigation SPA
- **Bootstrap 5.3** — styles et composants CSS
- **React Bootstrap** — composants Bootstrap en React
- **Bootstrap Icons** — icônes
- **Axios** — requêtes HTTP (prêt à l'emploi)
- **localStorage** — persistance des données (mode démo)
