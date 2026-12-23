import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto print:hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              Learnwell
            </Link>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-xs">
              Practical, structured courses built by working engineers, designers, and analysts.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Learning</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/courses" className="hover:text-slate-900 transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Web+Development" className="hover:text-slate-900 transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Data+Science" className="hover:text-slate-900 transition-colors">
                  Data Science
                </Link>
              </li>
              <li>
                <Link to="/courses?category=UI%2FUX+Design" className="hover:text-slate-900 transition-colors">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Cloud+%26+DevOps" className="hover:text-slate-900 transition-colors">
                  Cloud & DevOps
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Student Workspace</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/dashboard" className="hover:text-slate-900 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/my-courses" className="hover:text-slate-900 transition-colors">
                  My Courses
                </Link>
              </li>
              <li>
                <Link to="/quizzes" className="hover:text-slate-900 transition-colors">
                  Assessments & Quizzes
                </Link>
              </li>
              <li>
                <Link to="/certificates" className="hover:text-slate-900 transition-colors">
                  Certificates
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-slate-900 transition-colors">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Company</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/about" className="hover:text-slate-900 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-slate-900 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-slate-900 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-slate-900 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Learnwell Education. All rights reserved.</p>
          <p>Client-side demo · Progress saved locally in your browser</p>
        </div>
      </div>
    </footer>
  );
}
