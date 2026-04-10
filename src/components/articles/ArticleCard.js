import React from 'react';
import { userService } from '../../services/db';

export default function ArticleCard({ article, onView, onEdit, onDelete, showActions = false }) {
  const author = userService.findById(article.authorId);
  const date = new Date(article.id).toLocaleDateString('fr-FR');
  const preview = article.content.length > 150
    ? article.content.substring(0, 150) + '...'
    : article.content;

  return (
    <div className="col-md-6 col-xl-4">
      <div className="card h-100 p-3">
        <div className="d-flex gap-2 mb-2 flex-wrap">
          {article.visibility === 'public'
            ? <span className="badge-pub"><i className="bi bi-globe2 me-1"></i>Public</span>
            : <span className="badge-priv"><i className="bi bi-lock me-1"></i>Privé</span>
          }
          {article.comments === 'yes' && (
            <span className="badge-com"><i className="bi bi-chat me-1"></i>Commentaires</span>
          )}
        </div>

        <h5
          className="card-title cursor-pointer"
          style={{ fontFamily: "'Playfair Display', serif" }}
          onClick={() => onView && onView(article)}
        >
          {article.title}
        </h5>

        <p className="text-muted small mb-2">
          <i className="bi bi-person me-1"></i>
          {author ? author.fullname : 'Inconnu'} · {date}
        </p>

        <p className="text-secondary small mb-2" style={{ flex: 1 }}>{preview}</p>

        <button
          className="btn btn-link text-decoration-none p-0 fw-semibold text-start"
          style={{ color: 'var(--accent)', fontSize: '.9rem' }}
          onClick={() => onView && onView(article)}
        >
          Lire la suite →
        </button>

        {showActions && (
          <div className="d-flex gap-2 mt-3">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => onEdit && onEdit(article)}
            >
              <i className="bi bi-pencil me-1"></i>Modifier
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete && onDelete(article.id)}
            >
              <i className="bi bi-trash me-1"></i>Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
