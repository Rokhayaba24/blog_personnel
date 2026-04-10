import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ArticleCard from '../components/articles/ArticleCard';
import ArticleModal from '../components/articles/ArticleModal';
import { useAuth } from '../context/AuthContext';
import { articleService } from '../services/db';

export default function ArticlesPage({ showToast }) {
  const { currentUser } = useAuth();
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const navigate = useNavigate();

  const load = () => setArticles(articleService.getByAuthor(currentUser.id).sort((a, b) => b.id - a.id));

  useEffect(() => { load(); }, [currentUser]);

  const handleDelete = (id) => {
    if (!window.confirm('Supprimer cet article ?')) return;
    articleService.delete(id);
    showToast('Article supprimé.');
    load();
  };

  const handleEdit = (article) => {
    navigate('/articles/edit/' + article.id);
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="section-title mb-0">Mes Articles</h3>
        <button className="btn btn-accent" onClick={() => navigate('/articles/new')}>
          <i className="bi bi-plus-lg me-2"></i>Nouvel article
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="text-center text-muted py-5">
          <i className="bi bi-file-earmark-text" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '.5rem' }}></i>
          Aucun article. Créez votre premier !
        </div>
      ) : (
        <div className="row g-3">
          {articles.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              onView={setSelectedArticle}
              onEdit={handleEdit}
              onDelete={handleDelete}
              showActions={true}
            />
          ))}
        </div>
      )}

      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </Layout>
  );
}
