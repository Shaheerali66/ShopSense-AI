import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, Sparkles, Eye, EyeOff, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Lightweight "unlock" popup shown when a guest clicks a gated feature.
 * On success it calls onSuccess() so the parent can proceed (e.g. open detail modal).
 */
export default function AuthPromptModal({ onClose, onSuccess }) {
  const [mode, setMode]       = useState('signup'); // 'signup' | 'login'
  const [email, setEmail]     = useState('');
  const [password, setPwd]    = useState('');
  const [name, setName]       = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError]     = useState('');
  const { login, signup, loading } = useAuth();

  const validate = () => {
    if (!email || !password)                               return 'Please fill in all fields.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))       return 'Invalid email address.';
    if (password.length < 6)                              return 'Password must be at least 6 characters.';
    if (mode === 'signup' && !name.trim())                return 'Please enter your name.';
    return null;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    try {
      if (mode === 'login') await login(email, password);
      else                  await signup(name, email, password);
      onSuccess?.();
      onClose();
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 modal-overlay"
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.88, y: 24 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="glass-card w-full max-w-sm p-7 relative shadow-2xl shadow-pink-300/30"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full hover:bg-pink-50 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Lock icon + headline */}
          <div className="text-center mb-6">
            <div className="relative inline-flex mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center shadow-xl shadow-pink-400/40 ai-best-ring">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="font-display font-bold text-xl text-gray-900 mb-1">
              {mode === 'signup' ? 'Unlock Full Product Details' : 'Welcome back'}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              {mode === 'signup'
                ? 'Create a free account to see marketplace details, reviews, FAQs, and direct store links.'
                : 'Log in to access full product details and marketplace links.'}
            </p>
          </div>

          {/* Perks (signup only) */}
          {mode === 'signup' && (
            <div className="mb-5 space-y-2">
              {['Marketplace names & store links', 'Full product specs & FAQs', 'AI-ranked comparison results', 'Unlimited searches'].map(p => (
                <div key={p} className="flex items-center gap-2 text-sm text-gray-600">
                  <ShieldCheck className="w-4 h-4 text-pink-500 flex-shrink-0" />
                  {p}
                </div>
              ))}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="input-base text-sm"
              />
            )}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input-base text-sm"
            />
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="Password (min. 6 chars)"
                value={password}
                onChange={e => setPwd(e.target.value)}
                className="input-base text-sm pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 border border-red-100 text-red-500 text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-sm disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  {mode === 'signup' ? 'Creating account…' : 'Signing in…'}
                </span>
              ) : mode === 'signup' ? '🚀 Create free account' : 'Sign in'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-4">
            {mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setError(''); }}
              className="text-pink-600 font-semibold hover:text-pink-700 transition-colors"
            >
              {mode === 'signup' ? 'Log in' : 'Sign up free'}
            </button>
          </p>

          <p className="text-center text-xs text-gray-300 mt-2">
            Free forever · No credit card required
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
