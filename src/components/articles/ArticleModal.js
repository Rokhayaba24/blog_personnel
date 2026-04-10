import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userService, commentService } from '../../services/db';

export default function ArticleModal({ article, onClose }) {
  const { currentUser } = useAuth();
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  const author = article ? userService.findById(article.authorId) : null;

  useEffect(() => {
    if (article && article.comments === 'yes') {
      setComments(commentService.getByArticle(article.id));
    }
  }, [article]);

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    commentService.add({ articleId: article.id, userId: currentUser.id, text: commentText });
    setComments(commentService.getByArticle(article.id));
    setCommentText('');
  };

  if (!article) return null;

  return (
    <div
      className="modal fade show d-block"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0" style={{ borderRadius: '14px', overflow: 'hidden' }}>
          <div
            className="modal-header"
            style={{ background: 'linear-gradient(135deg,var(--primary),var(--surface))', color: '#fff', border: 'none' }}
          >
            <h5 className="modal-title" style={{ fontFamily: "'Playfair Display', serif" }}>
              {article.title}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>

          <div className="modal-body p-4">
            <div className="d-flex gap-2 mb-2 flex-wrap">
              {article.visibility === 'public'
                ? <span className="badge-pub"><i className="bi bi-globe2 me-1"></i>Public</span>
                : <span className="badge-priv"><i className="bi bi-lock me-1"></i>Privé</span>
              }
              {article.comments === 'yes'
                ? <span className="badge-com"><i className="bi bi-chat me-1"></i>Commentaires activés</span>
                : <span className="badge-priv"><i className="bi bi-chat-slash me-1"></i>Commentaires désactivés</span>
              }
            </div>

            <p className="text-muted small mb-3">
              <i className="bi bi-person me-1"></i>
              {author ? author.fullname : 'Inconnu'} · {new Date(article.id).toLocaleDateString('fr-FR')}
            </p>

            <div style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
              {article.content}
            </div>

            {article.comments === 'yes' && (
              <>
                <hr />
                <h6 style={{ fontFamily: "'Playfair Display', serif" }}>
                  Commentaires ({comments.length})
                </h6>

                <div className="mb-3">
                  {comments.length === 0 && (
                    <p className="text-muted small">Aucun commentaire pour l'instant.</p>
                  )}
                  {comments.map(c => {
                    const u = userService.findById(c.userId);
                    return (
                      <div key={c.id} className="d-flex gap-2 mb-2 align-items-start">
                        <div
                          className="user-avatar"
                          style={{ width: '32px', height: '32px', fontSize: '.8rem', flexShrink: 0 }}
                        >
                          {u ? u.fullname[0].toUpperCase() : '?'}
                        </div>
                        <div className="bg-light rounded p-2 flex-grow-1">
                          <div className="fw-semibold small">{u ? u.fullname : 'Inconnu'}</div>
                          <div style={{ fontSize: '.9rem' }}>{c.text}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ajouter un commentaire..."
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddComment()}
                  />
                  <button className="btn btn-accent" onClick={handleAddComment}>
                    <i className="bi bi-send"></i>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
