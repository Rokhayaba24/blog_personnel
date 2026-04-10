import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { friendshipService } from '../../services/db';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (currentUser) {
      const pending = friendshipService.getPending(currentUser.id);
      setPendingCount(pending.length);
    }
  }, [currentUser]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom px-3">
      <Link className="navbar-brand" to="/dashboard">
        <i className="bi bi-journal-richtext me-2"></i>RokhayaBlog
      </Link>

      <button
        className="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto align-items-center gap-2">
          <li className="nav-item">
            <Link className="nav-link" to="/dashboard">
              <i className="bi bi-house me-1"></i>Accueil
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/friends">
              <i className="bi bi-people me-1"></i>Amis
              {pendingCount > 0 && <span className="notif-dot"></span>}
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/articles">
              <i className="bi bi-file-text me-1"></i>Articles
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/search">
              <i className="bi bi-search me-1"></i>Rechercher
            </Link>
          </li>
          <li className="nav-item">
            <span className="nav-link text-white-50">
              <i className="bi bi-person-circle me-1"></i>
              {currentUser?.fullname}
            </span>
          </li>
          <li className="nav-item">
            <button
              className="btn btn-sm btn-outline-light px-3 ms-2"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right me-1"></i>Déconnexion
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
