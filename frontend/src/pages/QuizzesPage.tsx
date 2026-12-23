import { Link } from 'react-router-dom';
import { ClipboardCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { COURSES } from '../data/courses';
import { useApp } from '../context/AppContext';
import DashboardLayout from '../components/DashboardLayout';

export default function QuizzesPage() {
  const { quizAttempts } = useApp();

  return (
    <DashboardLayout
      title="Assessments & quizzes"
      subtitle="Score 70% or higher on any course assessment to unlock its completion certificate."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {COURSES.map((course) => {
          const attempt = quizAttempts[course.id];
          return (
            <div
              key={course.id}
              className="flex flex-col justify-between p-5 bg-white border border-slate-200 rounded-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>{course.category}</span>
                  <span className="font-mono tabular-nums">
                    {course.quiz.questions.length} questions · {course.quiz.estimatedMinutes} min
                  </span>
                </div>
                <h2 className="text-base font-semibold text-slate-900 mb-1.5">
                  {course.quiz.title}
                </h2>
                <p className="text-sm text-slate-600 mb-4">{course.title}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                {attempt ? (
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    {attempt.passed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                        <span className="text-emerald-800 font-mono tabular-nums">
                          Passed · {attempt.score}%
                        </span>
                      </>
                    ) : (
                      <>
                        <ClipboardCheck className="w-4 h-4 text-amber-700" aria-hidden="true" />
                        <span className="text-amber-800 font-mono tabular-nums">
                          Best · {attempt.score}%
                        </span>
                      </>
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-slate-500">Not attempted yet</span>
                )}

                <Link
                  to={`/quiz/${course.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
                >
                  {attempt ? 'Retake Quiz' : 'Start Quiz'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
