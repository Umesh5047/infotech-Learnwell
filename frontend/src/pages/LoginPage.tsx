import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginAsDemo } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const result = login(email, password);
    if (result.ok) {
      navigate('/dashboard');
    } else {
      setErrors({ form: result.error });
    }
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setErrors({ email: 'Enter a valid email address to receive reset instructions.' });
      return;
    }
    setErrors({});
    setResetSent(true);
  };

  const handleDemo = () => {
    loginAsDemo();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 animate-fade-up">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        {forgotMode ? (
          <div>
            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setResetSent(false);
                setErrors({});
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to sign in
            </button>

            <h1 className="text-2xl font-bold text-slate-900 mb-1.5">Reset your password</h1>
            <p className="text-sm text-slate-600 mb-6">
              Enter the email linked to your account and we will simulate sending a password reset link.
            </p>

            {resetSent ? (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-emerald-900">
                  <p className="font-semibold mb-1">Reset instructions sent</p>
                  <p className="text-emerald-800">
                    If an account exists for <span className="font-medium">{resetEmail}</span>, a reset link would arrive shortly. Since this is a browser-only demo, you can sign in using any 6+ character password.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="reset-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Email address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.email ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
                >
                  Send Reset Link
                </button>
              </form>
            )}
          </div>
        ) : (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1.5">Sign in to Learnwell</h1>
            <p className="text-sm text-slate-600 mb-6">
              Continue your courses, review notes, and track certificates.
            </p>

            {errors.form && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errors.form}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan.rivera@learnwell.edu"
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                    errors.email ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                  }`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="block text-sm font-medium text-slate-800">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setForgotMode(true);
                      setErrors({});
                    }}
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`w-full px-3.5 py-2.5 pr-10 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.password ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                Sign In
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
              <div className="flex-1 border-t border-slate-200" />
              <span>or</span>
              <div className="flex-1 border-t border-slate-200" />
            </div>

            <button
              type="button"
              onClick={handleDemo}
              className="w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-sm font-medium hover:bg-slate-100 transition-colors"
            >
              Continue as Demo Student
            </button>

            <p className="mt-6 text-center text-sm text-slate-600">
              Don’t have an account?{' '}
              <Link to="/signup" className="text-blue-700 font-medium hover:underline">
                Create one
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
