import React from 'react';

export default function FriendCard({ user, isBlocked, onBlock, onUnblock, onRemove }) {
  return (
    <div className="col-md-4">
      <div className="card p-3 d-flex flex-row align-items-center gap-3">
        <div className="user-avatar">
          {user.fullname[0].toUpperCase()}
        </div>
        <div className="flex-grow-1">
          <div className="fw-semibold">{user.fullname}</div>
          <div className="text-muted small">@{user.username}</div>
          {isBlocked && <span className="badge bg-danger mt-1">Bloqué</span>}
        </div>
        <div className="dropdown">
          <button className="btn btn-sm btn-outline-secondary" data-bs-toggle="dropdown">
            <i className="bi bi-three-dots-vertical"></i>
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            {isBlocked ? (
              <li>
                <button className="dropdown-item text-success" onClick={onUnblock}>
                  <i className="bi bi-unlock me-2"></i>Débloquer
                </button>
              </li>
            ) : (
              <li>
                <button className="dropdown-item text-warning" onClick={onBlock}>
                  <i className="bi bi-slash-circle me-2"></i>Bloquer
                </button>
              </li>
            )}
            <li>
              <button className="dropdown-item text-danger" onClick={onRemove}>
                <i className="bi bi-person-dash me-2"></i>Supprimer
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
