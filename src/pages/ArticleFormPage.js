import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';
import { articleService } from '../services/db';

export default function ArticleFormPage({ showToast }) {
  const { currentUser } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    content: '',
    visibility: 'public',
    comments: 'yes',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const article = articleService.getById(parseInt(id));
      if (!article || article.authorId !== currentUser.id) {
        navigate('/articles');
        return;
      }
      setForm({
        title:      article.title,
        content:    article.content,
        visibility: article.visibility,
        comments:   article.comments,
      });
    }
  }, [id, isEdit, currentUser, navigate]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.content.trim()) {
      setError('Veuillez remplir le titre et le contenu.');
      return;
    }
    if (isEdit) {
      articleService.update(parseInt(id), form);
      showToast('Article modifié avec succès !');
    } else {
      articleService.create({ authorId: currentUser.id, ...form });
      showToast('Article publié avec succès !');
    }
    navigate('/articles');
  };

  return (
    <Layout>
      <div className="card p-4" style={{ maxWidth: '700px' }}>
        <h3 className="section-title">{isEdit ? 'Modifier l\'article' : 'Nouvel article'}</h3>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Titre</label>
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="Titre de l'article"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Contenu</label>
            <textarea
              name="content"
              className="form-control"
              rows={9}
              placeholder="Écrivez votre article ici..."
              value={form.content}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row g-3 mb-4">
            <div className="col-sm-6">
              <label className="form-label fw-semibold">Visibilité</label>
              <select name="visibility" className="form-select" value={form.visibility} onChange={handleChange}>
                <option value="public">🌐 Public</option>
                <option value="private">🔒 Privé</option>
              </select>
            </div>
            <div className="col-sm-6">
              <label className="form-label fw-semibold">Commentaires</label>
              <select name="comments" className="form-select" value={form.comments} onChange={handleChange}>
                <option value="yes">💬 Autorisés</option>
                <option value="no">🚫 Désactivés</option>
              </select>
            </div>
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-accent px-4">
              <i className="bi bi-save me-2"></i>{isEdit ? 'Enregistrer' : 'Publier'}
            </button>
            <button type="button" className="btn btn-outline-secondary px-4" onClick={() => navigate('/articles')}>
              Annuler
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
