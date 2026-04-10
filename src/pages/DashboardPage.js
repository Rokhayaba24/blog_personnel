import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import ArticleCard from '../components/articles/ArticleCard';
import ArticleModal from '../components/articles/ArticleModal';
import { useAuth } from '../context/AuthContext';
import { articleService } from '../services/db';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const [feed, setFeed] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    setFeed(articleService.getFeed(currentUser.id));
  }, [currentUser]);

  return (
    <Layout>
      <div className="dash-header">
        <h2 className="mb-1">Bonjour, {currentUser.fullname} !</h2>
        <p className="mb-0 opacity-75">Voici les derniers articles de vos amis et les vôtres.</p>
      </div>

      {feed.length === 0 ? (
        <div className="text-center text-muted py-5">
          <i className="bi bi-newspaper" style={{ fontSize: '2.5rem', display: 'block', marginBottom: '.5rem' }}></i>
          Aucun article pour l'instant. Ajoutez des amis ou créez votre premier article !
        </div>
      ) : (
        <div className="row g-3">
          {feed.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              onView={setSelectedArticle}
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
