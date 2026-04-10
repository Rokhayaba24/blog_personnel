import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { userService } from '../../services/db';

export default function Register() {
  const [form, setForm] = useState({ fullname: '', username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setError('');
    if (form.password.length < 4) {
      setError('Le mot de passe doit contenir au moins 4 caractères.');
      return;
    }
    try {
      userService.register(form);
      navigate('/login', { state: { message: 'Compte créé avec succès ! Connectez-vous.' } });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="brand-title">Rokhaya<span>Blog</span></div>
          <p className="text-muted mt-1">Créez votre compte gratuitement</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2" style={{ fontSize: '.9rem' }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Nom complet</label>
            <input
              type="text"
              name="fullname"
              className="form-control"
              placeholder="Prénom Nom"
              value={form.fullname}
              onChange={handleChange}
              required
            />
          </div>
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
              placeholder="Min. 4 caractères"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-accent w-100 py-2">
            Créer mon compte
          </button>
        </form>

        <hr />
        <p className="text-center text-muted mb-0">
          Déjà un compte ?{' '}
          <Link to="/login" className="text-decoration-none fw-semibold" style={{ color: 'var(--accent)' }}>
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
