import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSE_CATEGORIES } from '../data/courses';
import { UserProfile } from '../types';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [learningTrack, setLearningTrack] = useState<UserProfile['learningTrack']>('Web Development');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const passwordStrength = (() => {
    if (!password) return { score: 0, label: '' };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    const labels = ['Too short', 'Fair', 'Good', 'Strong', 'Very strong'];
    return { score, label: labels[score] };
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const res = signup({ name, email, password, learningTrack });
    if (res.ok) {
      navigate('/dashboard');
    } else if (res.error) {
      setErrors({ form: res.error });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 animate-fade-up">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1.5">Create your account</h1>
        <p className="text-sm text-slate-600 mb-6">
          Start enrolling in courses and tracking progress locally in your browser.
        </p>

        {errors.form && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="signup-name" className="block text-sm font-medium text-slate-800 mb-1.5">
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                errors.name ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
              }`}
            />
            {errors.name && <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="signup-email" className="block text-sm font-medium text-slate-800 mb-1.5">
              Email address
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex.morgan@example.com"
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                errors.email ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
              }`}
            />
            {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="signup-track" className="block text-sm font-medium text-slate-800 mb-1.5">
              Primary learning interest
            </label>
            <select
              id="signup-track"
              value={learningTrack}
              onChange={(e) => setLearningTrack(e.target.value as UserProfile['learningTrack'])}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {COURSE_CATEGORIES.map((cat) => (
                <option key={cat.name} value={cat.name}>
                  {cat.name}
                </option>
              ))}
              <option value="General">General Exploration</option>
            </select>
          </div>

          <div>
            <label htmlFor="signup-password" className="block text-sm font-medium text-slate-800 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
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
            {password && (
              <div className="mt-2 flex items-center justify-between gap-3">
                <div className="flex-1 grid grid-cols-4 gap-1">
                  {[1, 2, 3, 4].map((seg) => (
                    <div
                      key={seg}
                      className={`h-1 rounded-full ${
                        passwordStrength.score >= seg
                          ? passwordStrength.score >= 3
                            ? 'bg-emerald-600'
                            : passwordStrength.score === 2
                              ? 'bg-amber-500'
                              : 'bg-red-500'
                          : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-500 shrink-0">{passwordStrength.label}</span>
              </div>
            )}
            {errors.password && <p className="mt-1.5 text-xs text-red-700">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="signup-confirm" className="block text-sm font-medium text-slate-800 mb-1.5">
              Confirm password
            </label>
            <input
              id="signup-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                errors.confirmPassword ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
              }`}
            />
            {errors.confirmPassword && (
              <p className="mt-1.5 text-xs text-red-700">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
