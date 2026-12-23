import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProtectedGate({ feature }: { feature: string }) {
  const { loginAsDemo } = useApp();

  return (
    <div className="max-w-lg mx-auto px-4 py-16 sm:py-24 text-center animate-fade-up">
      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto mb-5">
        <Lock className="w-5 h-5 text-slate-700" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Sign in to access {feature}
      </h1>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
        Your enrollments, lesson progress, notes, and certificates are stored safely in this browser. Sign in, create a free local account, or try the pre-populated demo profile.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={loginAsDemo}
          className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors whitespace-nowrap"
        >
          Continue as Demo Student
        </button>
        <Link
          to="/login"
          className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          Sign In
        </Link>
      </div>
      <p className="mt-5 text-xs text-slate-500">
        New to Learnwell?{' '}
        <Link to="/signup" className="text-blue-700 font-medium hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
