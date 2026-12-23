import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ArrowRight, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/courses';
import { CertificateRecord } from '../types';
import DashboardLayout from '../components/DashboardLayout';
import CertificateModal from '../components/CertificateModal';
import ProgressBar from '../components/ProgressBar';

export default function CertificatesPage() {
  const { certificates, getCourseProgress, quizAttempts } = useApp();
  const [activeCert, setActiveCert] = useState<CertificateRecord | null>(null);

  const earnedCourseIds = new Set(certificates.map((c) => c.courseId));
  const pendingCourses = COURSES.filter((c) => !earnedCourseIds.has(c.id)).slice(0, 4);

  return (
    <DashboardLayout
      title="Certificates"
      subtitle="View, copy credential IDs, or print PDF copies of your completed course certificates."
    >
      <div className="space-y-10">
        {/* Earned Certificates */}
        <div>
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Earned certificates ({certificates.length})
          </h2>

          {certificates.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <Award className="w-8 h-8 text-slate-400 mx-auto mb-3" aria-hidden="true" />
              <p className="text-base font-semibold text-slate-900 mb-1">
                No certificates earned yet
              </p>
              <p className="text-sm text-slate-600 mb-5 max-w-md mx-auto">
                Pass any course assessment quiz with 70% or higher to automatically unlock your certificate.
              </p>
              <Link
                to="/quizzes"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800"
              >
                Explore Quizzes
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono tabular-nums text-xs text-slate-500">
                        {cert.credentialCode}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-1.5">
                      {cert.courseTitle}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Awarded to <span className="font-medium text-slate-900">{cert.studentName}</span> · {cert.issuedAt}
                    </p>
                    <p className="text-xs font-mono tabular-nums text-emerald-800 font-medium mt-2">
                      Score: {cert.score}% · Duration: {cert.durationLabel}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">Instructor: {cert.instructorName}</span>
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      View & Print
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Next Certificates to Unlock */}
        <div>
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Available to earn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingCourses.map((course) => {
              const progress = getCourseProgress(course.id);
              const attempt = quizAttempts[course.id];
              return (
                <div
                  key={course.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      {course.category} · {course.durationLabel}
                    </p>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-3">
                      {course.title}
                    </h3>
                    <ProgressBar
                      value={progress.percentage}
                      label={`Lessons: ${progress.completed}/${progress.total}`}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 text-xs pt-2">
                    <span className="text-slate-500 font-mono tabular-nums">
                      {attempt
                        ? `Best quiz: ${attempt.score}% (need ${course.quiz.passingScore}%)`
                        : `Pass quiz at ${course.quiz.passingScore}%`}
                    </span>
                    <Link
                      to={`/quiz/${course.id}`}
                      className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
                    >
                      Take Quiz
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {activeCert && (
        <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
      )}
    </DashboardLayout>
  );
}
