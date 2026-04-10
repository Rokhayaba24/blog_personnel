import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';
import { userService, friendshipService } from '../services/db';

export default function SearchPage({ showToast }) {
  const { currentUser } = useAuth();
  const [query, setQuery]     = useState('');
  const [results, setResults] = useState([]);

  const search = (q) => {
    setQuery(q);
    if (!q.trim()) { setResults([]); return; }
    const found = userService.getAll().filter(u =>
      u.id !== currentUser.id &&
      (u.username.toLowerCase().includes(q.toLowerCase()) ||
       u.fullname.toLowerCase().includes(q.toLowerCase()))
    );
    setResults(found);
  };

  const getRelation = (userId) => {
    return friendshipService.getBetween(currentUser.id, userId);
  };

  const handleSendRequest = (userId) => {
    try {
      friendshipService.sendRequest(currentUser.id, userId);
      showToast('Demande d\'ami envoyée !');
      search(query);
    } catch (err) {
      showToast(err.message, 'danger');
    }
  };

  const handleAccept = (fsId) => {
    friendshipService.accept(fsId);
    showToast('Demande acceptée !');
    search(query);
  };

  const renderButton = (user) => {
    const fs = getRelation(user.id);
    if (!fs) {
      return (
        <button className="btn btn-sm btn-accent" onClick={() => handleSendRequest(user.id)}>
          <i className="bi bi-person-plus me-1"></i>Ajouter
        </button>
      );
    }
    if (fs.status === 'pending' && fs.from === currentUser.id) {
      return (
        <button className="btn btn-sm btn-outline-secondary" disabled>
          <i className="bi bi-hourglass me-1"></i>En attente
        </button>
      );
    }
    if (fs.status === 'pending' && fs.to === currentUser.id) {
      return (
        <button className="btn btn-sm btn-success" onClick={() => handleAccept(fs.id)}>
          <i className="bi bi-check me-1"></i>Accepter
        </button>
      );
    }
    if (fs.status === 'confirmed') {
      return (
        <button className="btn btn-sm btn-outline-success" disabled>
          <i className="bi bi-people-fill me-1"></i>Ami
        </button>
      );
    }
    if (fs.status === 'blocked') {
      return (
        <button className="btn btn-sm btn-outline-danger" disabled>
          <i className="bi bi-slash-circle me-1"></i>Bloqué
        </button>
      );
    }
    return null;
  };

  return (
    <Layout>
      <h3 className="section-title">Rechercher des utilisateurs</h3>

      <div className="input-group mb-4" style={{ maxWidth: '480px' }}>
        <span className="input-group-text bg-white">
          <i className="bi bi-search text-muted"></i>
        </span>
        <input
          type="text"
          className="form-control border-start-0"
          placeholder="Rechercher par nom ou nom d'utilisateur..."
          value={query}
          onChange={e => search(e.target.value)}
        />
        {query && (
          <button className="btn btn-outline-secondary" onClick={() => search('')}>
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>

      {query && results.length === 0 && (
        <div className="text-muted text-center py-4">
          <i className="bi bi-person-x" style={{ fontSize: '2rem', display: 'block', marginBottom: '.5rem' }}></i>
          Aucun utilisateur trouvé pour « {query} »
        </div>
      )}

      <div className="row g-3">
        {results.map(user => (
          <div key={user.id} className="col-md-4">
            <div className="card p-3 d-flex flex-row align-items-center gap-3">
              <div className="user-avatar">{user.fullname[0].toUpperCase()}</div>
              <div className="flex-grow-1">
                <div className="fw-semibold">{user.fullname}</div>
                <div className="text-muted small">@{user.username}</div>
              </div>
              {renderButton(user)}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
