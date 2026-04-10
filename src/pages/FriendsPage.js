import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../components/layout/Layout';
import FriendCard from '../components/friends/FriendCard';
import { useAuth } from '../context/AuthContext';
import { userService, friendshipService } from '../services/db';

export default function FriendsPage({ showToast }) {
  const { currentUser } = useAuth();
  const [pending, setPending]     = useState([]);
  const [confirmed, setConfirmed] = useState([]);

  const load = useCallback(() => {
    const pend = friendshipService.getPending(currentUser.id).map(f => ({
      ...f,
      user: userService.findById(f.from),
    })).filter(f => f.user);

    const conf = friendshipService.getConfirmed(currentUser.id).map(f => {
      const uid = f.from === currentUser.id ? f.to : f.from;
      return { ...f, user: userService.findById(uid) };
    }).filter(f => f.user);

    setPending(pend);
    setConfirmed(conf);
  }, [currentUser]);

  useEffect(() => { load(); }, [load]);

  const handleAccept = (fid) => {
    friendshipService.accept(fid);
    showToast('Demande acceptée !');
    load();
  };

  const handleReject = (fid) => {
    friendshipService.reject(fid);
    showToast('Demande refusée.', 'danger');
    load();
  };

  const handleRemove = (fid) => {
    if (!window.confirm('Supprimer cet ami ?')) return;
    friendshipService.remove(fid);
    showToast('Ami supprimé.');
    load();
  };

  const handleBlock = (userId) => {
    friendshipService.block(currentUser.id, userId);
    showToast('Utilisateur bloqué.', 'danger');
    load();
  };

  const handleUnblock = (userId) => {
    friendshipService.unblock(currentUser.id, userId);
    showToast('Utilisateur débloqué.');
    load();
  };

  const isBlocked = (userId) => {
    const fs = friendshipService.getBetween(currentUser.id, userId);
    return fs && fs.status === 'blocked' && fs.from === currentUser.id;
  };

  return (
    <Layout>
      {/* Demandes en attente */}
      {pending.length > 0 && (
        <div className="mb-4">
          <h5 className="section-title">
            <i className="bi bi-envelope-open me-2"></i>
            Demandes reçues
            <span className="badge bg-danger ms-2" style={{ fontSize: '.75rem' }}>{pending.length}</span>
          </h5>
          <div className="row g-3 mb-3">
            {pending.map(f => (
              <div key={f.id} className="col-md-4">
                <div className="card p-3 d-flex flex-row align-items-center gap-3">
                  <div className="user-avatar">{f.user.fullname[0].toUpperCase()}</div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{f.user.fullname}</div>
                    <div className="text-muted small">@{f.user.username}</div>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-success" onClick={() => handleAccept(f.id)} title="Accepter">
                      <i className="bi bi-check-lg"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleReject(f.id)} title="Refuser">
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <hr />
        </div>
      )}

      {/* Liste d'amis */}
      <h3 className="section-title">
        <i className="bi bi-people me-2"></i>Mes Amis
        <span className="text-muted fw-normal ms-2" style={{ fontSize: '1rem' }}>({confirmed.length})</span>
      </h3>

      {confirmed.length === 0 ? (
        <div className="text-center text-muted py-5">
          <i className="bi bi-people" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '.5rem' }}></i>
          Aucun ami pour l'instant. Utilisez la recherche pour trouver des utilisateurs !
        </div>
      ) : (
        <div className="row g-3">
          {confirmed.map(f => (
            <FriendCard
              key={f.id}
              user={f.user}
              isBlocked={isBlocked(f.user.id)}
              onBlock={() => handleBlock(f.user.id)}
              onUnblock={() => handleUnblock(f.user.id)}
              onRemove={() => handleRemove(f.id)}
            />
          ))}
        </div>
      )}
    </Layout>
  );
}
