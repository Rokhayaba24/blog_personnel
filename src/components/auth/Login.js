import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/db';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setError('');
    try {
      const user = userService.login(form);
      login(user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="brand-title">Rokhaya<span>Blog</span></div>
          <p className="text-muted mt-1">Bienvenue ! Connectez-vous pour continuer.</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2" style={{ fontSize: '.9rem' }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Nom d'utilisateur</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="nom_utilisateur"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Mot de passe</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-accent w-100 py-2">
            Se connecter
          </button>
        </form>

        <hr />
        <p className="text-center text-muted mb-0">
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-decoration-none fw-semibold" style={{ color: 'var(--accent)' }}>
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
