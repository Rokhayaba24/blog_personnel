import React from 'react';

export default function ToastContainer({ toasts }) {
  return (
    <div style={{ position: 'fixed', top: '80px', right: '20px', zIndex: 9999, minWidth: '260px' }}>
      {toasts.map(t => (
        <div
          key={t.id}
          className={`alert alert-${t.type === 'success' ? 'success' : 'danger'} d-flex align-items-center gap-2 mb-2 shadow-sm`}
          style={{ fontSize: '.9rem', borderRadius: '10px', border: 'none' }}
        >
          <i className={`bi ${t.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill'}`}></i>
          {t.message}
        </div>
      ))}
    </div>
  );
}
