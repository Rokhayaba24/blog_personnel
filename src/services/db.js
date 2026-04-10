// ============================================================
// db.js — couche de données locale (localStorage)
// À remplacer par des appels axios vers votre API REST
// ============================================================

const KEYS = {
  users:       'blog_users',
  articles:    'blog_articles',
  friendships: 'blog_friendships',
  comments:    'blog_comments',
};

function get(key)       { return JSON.parse(localStorage.getItem(key) || '[]'); }
function set(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

// ---------- USERS ----------
export const userService = {
  getAll: ()          => get(KEYS.users),
  findById: (id)      => get(KEYS.users).find(u => u.id === id),
  findByUsername: (u) => get(KEYS.users).find(x => x.username === u),

  register: ({ fullname, username, password }) => {
    const users = get(KEYS.users);
    if (users.find(u => u.username === username)) throw new Error('Nom d\'utilisateur déjà pris.');
    const user = { id: Date.now(), fullname, username, password };
    set(KEYS.users, [...users, user]);
    return user;
  },

  login: ({ username, password }) => {
    const user = get(KEYS.users).find(u => u.username === username && u.password === password);
    if (!user) throw new Error('Identifiants incorrects.');
    return user;
  },
};

// ---------- ARTICLES ----------
export const articleService = {
  getAll: ()       => get(KEYS.articles),
  getById: (id)    => get(KEYS.articles).find(a => a.id === id),
  getByAuthor: (authorId) => get(KEYS.articles).filter(a => a.authorId === authorId),

  // Articles visibles pour un utilisateur (les siens + amis publics non bloqués)
  getFeed: (userId) => {
    const articles    = get(KEYS.articles);
    const friendships = get(KEYS.friendships);

    const friendIds = friendships
      .filter(f => f.status === 'confirmed' && (f.from === userId || f.to === userId))
      .map(f => f.from === userId ? f.to : f.from);

    const blockedIds = friendships
      .filter(f => f.status === 'blocked' && f.from === userId)
      .map(f => f.to);

    return articles
      .filter(a => {
        if (a.authorId === userId) return true;
        if (friendIds.includes(a.authorId) && a.visibility === 'public' && !blockedIds.includes(a.authorId)) return true;
        return false;
      })
      .sort((a, b) => b.id - a.id);
  },

  create: ({ authorId, title, content, visibility, comments }) => {
    const articles = get(KEYS.articles);
    const article = { id: Date.now(), authorId, title, content, visibility, comments };
    set(KEYS.articles, [...articles, article]);
    return article;
  },

  update: (id, data) => {
    const articles = get(KEYS.articles);
    const idx = articles.findIndex(a => a.id === id);
    if (idx === -1) throw new Error('Article introuvable.');
    articles[idx] = { ...articles[idx], ...data };
    set(KEYS.articles, articles);
    return articles[idx];
  },

  delete: (id) => {
    set(KEYS.articles, get(KEYS.articles).filter(a => a.id !== id));
    set(KEYS.comments, get(KEYS.comments).filter(c => c.articleId !== id));
  },
};

// ---------- FRIENDSHIPS ----------
export const friendshipService = {
  getAll: () => get(KEYS.friendships),

  getForUser: (userId) =>
    get(KEYS.friendships).filter(f => f.from === userId || f.to === userId),

  getPending: (userId) =>
    get(KEYS.friendships).filter(f => f.status === 'pending' && f.to === userId),

  getConfirmed: (userId) =>
    get(KEYS.friendships).filter(f => f.status === 'confirmed' && (f.from === userId || f.to === userId)),

  getBetween: (a, b) =>
    get(KEYS.friendships).find(f =>
      (f.from === a && f.to === b) || (f.from === b && f.to === a)
    ),

  sendRequest: (fromId, toId) => {
    const all = get(KEYS.friendships);
    const existing = all.find(f => (f.from === fromId && f.to === toId) || (f.from === toId && f.to === fromId));
    if (existing) throw new Error('Relation déjà existante.');
    const fs = { id: Date.now(), from: fromId, to: toId, status: 'pending' };
    set(KEYS.friendships, [...all, fs]);
    return fs;
  },

  accept: (id) => {
    const all = get(KEYS.friendships);
    const idx = all.findIndex(f => f.id === id);
    if (idx === -1) throw new Error('Demande introuvable.');
    all[idx].status = 'confirmed';
    set(KEYS.friendships, all);
    return all[idx];
  },

  reject: (id) => {
    set(KEYS.friendships, get(KEYS.friendships).filter(f => f.id !== id));
  },

  remove: (id) => {
    set(KEYS.friendships, get(KEYS.friendships).filter(f => f.id !== id));
  },

  block: (fromId, toId) => {
    const all = get(KEYS.friendships);
    const idx = all.findIndex(f =>
      (f.from === fromId || f.to === fromId) && (f.from === toId || f.to === toId)
    );
    if (idx !== -1) {
      all[idx] = { ...all[idx], status: 'blocked', from: fromId, to: toId };
      set(KEYS.friendships, all);
    } else {
      set(KEYS.friendships, [...all, { id: Date.now(), from: fromId, to: toId, status: 'blocked' }]);
    }
  },

  unblock: (fromId, toId) => {
    const all = get(KEYS.friendships);
    const idx = all.findIndex(f => f.status === 'blocked' && f.from === fromId && f.to === toId);
    if (idx !== -1) { all[idx].status = 'confirmed'; set(KEYS.friendships, all); }
  },
};

// ---------- COMMENTS ----------
export const commentService = {
  getByArticle: (articleId) =>
    get(KEYS.comments).filter(c => c.articleId === articleId).sort((a, b) => a.id - b.id),

  add: ({ articleId, userId, text }) => {
    const comments = get(KEYS.comments);
    const comment = { id: Date.now(), articleId, userId, text };
    set(KEYS.comments, [...comments, comment]);
    return comment;
  },
};
