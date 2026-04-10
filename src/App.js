import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/auth/PrivateRoute';
import ToastContainer from './components/layout/ToastContainer';
import { useToast } from './hooks/useToast';

// impotation des pages et composants
import Login          from './components/auth/Login'; // Import Login component
import Register       from './components/auth/Register'; // Import Register component
import DashboardPage  from './pages/DashboardPage'; // import page daccueil avec les articles de l'utilisateur et de ses amis
import ArticlesPage   from './pages/ArticlesPage';
import ArticleFormPage from './pages/ArticleFormPage';
import FriendsPage    from './pages/FriendsPage';
import SearchPage     from './pages/SearchPage';

function AppRoutes() {
  const { toasts, showToast } = useToast();

  return (
    <>
      <ToastContainer toasts={toasts} />
      <Routes>
        {/* Auth */}
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected */}
        <Route path="/dashboard" element={
          <PrivateRoute><DashboardPage showToast={showToast} /></PrivateRoute>
        } />
        <Route path="/articles" element={
          <PrivateRoute><ArticlesPage showToast={showToast} /></PrivateRoute>
        } />
        <Route path="/articles/new" element={
          <PrivateRoute><ArticleFormPage showToast={showToast} /></PrivateRoute>
        } />
        <Route path="/articles/edit/:id" element={
          <PrivateRoute><ArticleFormPage showToast={showToast} /></PrivateRoute>
        } />
        <Route path="/friends" element={
          <PrivateRoute><FriendsPage showToast={showToast} /></PrivateRoute>
        } />
        <Route path="/search" element={
          <PrivateRoute><SearchPage showToast={showToast} /></PrivateRoute>
        } />

        {/* Redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
