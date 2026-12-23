import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSE_CATEGORIES } from '../data/courses';
import { UserProfile } from '../types';
import DashboardLayout from '../components/DashboardLayout';
import ProtectedGate from '../components/ProtectedGate';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    isAuthenticated,
    user,
    updateProfile,
    updatePreferences,
    logout,
    stats,
  } = useApp();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');
  const [learningTrack, setLearningTrack] = useState<UserProfile['learningTrack']>('Web Development');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setRole(user.role);
      setLocation(user.location);
      setBio(user.bio);
      setLearningTrack(user.learningTrack);
    }
  }, [user, editing]);

  if (!isAuthenticated || !user) {
    return <ProtectedGate feature="My Profile" />;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({
      name: name.trim(),
      role: role.trim() || 'Learner',
      location: location.trim() || 'Remote',
      bio: bio.trim(),
      learningTrack,
    });
    setEditing(false);
  };

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <DashboardLayout
      title="My profile"
      subtitle="Manage your personal information, learning statistics, and preferences."
      action={
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-red-700 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          Sign Out
        </button>
      }
    >
      <div className="space-y-6">
        {/* Learning Statistics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Courses completed</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.completedCoursesCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Quizzes passed</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.quizzesPassedCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Average quiz score</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.avgQuizScore > 0 ? `${stats.avgQuizScore}%` : '—'}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Total study time</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.totalHoursLearned.toFixed(1)}h
            </p>
          </div>
        </div>

        {/* Profile Information Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
                {user.initials}
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">{user.name}</h2>
                <p className="text-sm text-slate-600">
                  {user.role} · {user.location} · Joined {user.joinedDate}
                </p>
              </div>
            </div>
            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors self-start sm:self-center"
              >
                Edit Profile
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="pt-6 space-y-4 max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prof-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Full name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-blue-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="prof-role" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Role / Headline
                  </label>
                  <input
                    id="prof-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-blue-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prof-location" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Location
                  </label>
                  <input
                    id="prof-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-blue-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="prof-track" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Primary focus track
                  </label>
                  <select
                    id="prof-track"
                    value={learningTrack}
                    onChange={(e) => setLearningTrack(e.target.value as UserProfile['learningTrack'])}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:border-blue-700 focus:outline-none"
                  >
                    {COURSE_CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    <option value="General">General Exploration</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="prof-bio" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Short bio
                </label>
                <textarea
                  id="prof-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm leading-relaxed focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <dl className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="text-xs text-slate-500 mb-1">Email address</dt>
                <dd className="text-slate-900 font-medium">{user.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">Primary focus track</dt>
                <dd className="text-slate-900 font-medium">{user.learningTrack}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500 mb-1">About</dt>
                <dd className="text-slate-700 leading-relaxed max-w-2xl">{user.bio}</dd>
              </div>
            </dl>
          )}
        </div>

        {/* Learning Preferences */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Learning preferences</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Changes are saved automatically in your browser.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-slate-900">Auto-advance on completion</p>
                <p className="text-xs text-slate-500">
                  Move to the next lesson automatically when you mark one complete.
                </p>
              </div>
              <input
                type="checkbox"
                checked={user.preferences.autoplayNext}
                onChange={(e) => updatePreferences({ autoplayNext: e.target.checked })}
                className="w-4 h-4 accent-blue-700"
              />
            </label>

            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-slate-900">Weekly study reminder digest</p>
                <p className="text-xs text-slate-500">
                  Receive a summary preference for your weekly study goals.
                </p>
              </div>
              <input
                type="checkbox"
                checked={user.preferences.emailDigest}
                onChange={(e) => updatePreferences({ emailDigest: e.target.checked })}
                className="w-4 h-4 accent-blue-700"
              />
            </label>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Default playback speed</p>
                <p className="text-xs text-slate-500">Applied when opening lessons in the studio.</p>
              </div>
              <select
                value={user.preferences.defaultPlaybackSpeed}
                onChange={(e) =>
                  updatePreferences({ defaultPlaybackSpeed: Number(e.target.value) })
                }
                aria-label="Default playback speed"
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-mono tabular-nums"
              >
                <option value={1}>1.0x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2.0x</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
