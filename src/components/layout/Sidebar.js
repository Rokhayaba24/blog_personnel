import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="col-lg-2 sidebar d-none d-lg-block">
      <nav className="nav flex-column">
        <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/dashboard">
          <i className="bi bi-house-fill"></i>Tableau de bord
        </NavLink>
        <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/articles">
          <i className="bi bi-file-earmark-text"></i>Mes articles
        </NavLink>
        <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/articles/new">
          <i className="bi bi-plus-circle"></i>Nouvel article
        </NavLink>
        <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/friends">
          <i className="bi bi-people"></i>Amis
        </NavLink>
        <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/search">
          <i className="bi bi-search"></i>Rechercher
        </NavLink>
        <hr />
        <button className="nav-link text-danger border-0 bg-transparent text-start" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right"></i>Déconnexion
        </button>
      </nav>
    </div>
  );
}
