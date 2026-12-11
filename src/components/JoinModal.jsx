import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../data/interactupData';

// Firebase Auth is not yet configured in this React project.
// To enable real member login matching https://www.interactup.in/, configure
// VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, and VITE_FIREBASE_PROJECT_ID.
const IS_AUTH_CONFIGURED = false;

export default function JoinModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authNotice, setAuthNotice] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setAuthNotice('');
      return;
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!IS_AUTH_CONFIGURED) {
      setAuthNotice(
        'Member authentication cannot be verified yet because Firebase Auth is not configured in this build. Set up Firebase Authentication (Email/Password) and Firestore credentials to enable real member sign-in.'
      );
      return;
    }
  };

  return (
    <div
      id="login-modal"
      className="fixed inset-0 z-50 bg-on-surface/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex items-center justify-center min-h-full p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="bg-surface-card text-on-surface-card border border-outline rounded-lg max-w-md w-full p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between border-b border-outline pb-3 gap-3">
            <div>
              <h2 id="login-modal-title" className="font-headline font-bold text-title-lg text-on-surface">
                InteractUp Member Login
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                Sign in with your InteractUp member credentials to unlock your Growth Dashboard.
              </p>
            </div>
            <button
              id="close-login-btn"
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card text-on-surface border border-outline hover:bg-surface-muted shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <form id="login-form" className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="member-email" className="block font-label text-label-md text-on-surface mb-1">
                InteractUp Email
              </label>
              <input
                id="member-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@interactup.in"
                className="w-full rounded border border-outline bg-surface px-3 py-2 text-body-sm text-on-surface focus:border-primary focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="member-password" className="block font-label text-label-md text-on-surface mb-1">
                Password
              </label>
              <input
                id="member-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded border border-outline bg-surface px-3 py-2 text-body-sm text-on-surface focus:border-primary focus:ring-primary"
              />
            </div>

            {authNotice && (
              <div
                role="status"
                className="p-3 rounded bg-secondary-container text-on-secondary-container border border-outline font-body text-body-sm"
              >
                {authNotice}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              Sign In to Member Dashboard
            </button>
          </form>

          <div className="pt-3 border-t border-outline flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-on-surface-variant">
              Want to try the public tools?
            </span>
            <Link
              to={ROUTE_PATHS.growthDashboard}
              onClick={onClose}
              className="font-label text-label-md text-primary hover:underline shrink-0"
            >
              Open Growth Portal →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
