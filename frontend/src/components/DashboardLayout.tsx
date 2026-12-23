import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  Award,
  User,
  Compass,
} from 'lucide-react';

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'My Courses', to: '/my-courses', icon: BookOpen },
  { label: 'Quizzes', to: '/quizzes', icon: ClipboardCheck },
  { label: 'Certificates', to: '/certificates', icon: Award },
  { label: 'Profile', to: '/profile', icon: User },
];

export default function DashboardLayout({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-56 shrink-0 lg:sticky lg:top-24">
          <nav
            className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0 border-b lg:border-b-0 border-slate-200"
            aria-label="Workspace navigation"
          >
            {SIDEBAR_ITEMS.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {label}
              </NavLink>
            ))}

            <div className="hidden lg:block my-3 border-t border-slate-200" />
            <Link
              to="/courses"
              className="hidden lg:flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              Browse Catalog
            </Link>
          </nav>
        </aside>

        {/* Main Workspace Content */}
        <div className="flex-1 min-w-0 w-full animate-fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1.5 text-sm sm:text-base text-slate-600">{subtitle}</p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
