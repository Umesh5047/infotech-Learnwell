import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, ClipboardCheck, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAllLessons, getCourseById } from '../data/courses';
import DashboardLayout from '../components/DashboardLayout';
import ProtectedGate from '../components/ProtectedGate';
import CourseThumbnail from '../components/CourseThumbnail';
import ProgressBar from '../components/ProgressBar';

type FilterTab = 'all' | 'in_progress' | 'completed';

export default function MyCoursesPage() {
  const { isAuthenticated, enrollments, getCourseProgress, certificates } = useApp();
  const [filter, setFilter] = useState<FilterTab>('all');

  if (!isAuthenticated) {
    return <ProtectedGate feature="My Courses" />;
  }

  const enriched = enrollments
    .map((enr) => {
      const course = getCourseById(enr.courseId);
      if (!course) return null;
      const progress = getCourseProgress(course.id);
      const cert = certificates.find((c) => c.courseId === course.id);
      return { enr, course, progress, cert };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => new Date(b.enr.lastAccessedAt).getTime() - new Date(a.enr.lastAccessedAt).getTime());

  const visible = enriched.filter((item) => {
    if (filter === 'completed') return item.progress.percentage === 100;
    if (filter === 'in_progress') return item.progress.percentage < 100;
    return true;
  });

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Enrolled', count: enriched.length },
    {
      id: 'in_progress',
      label: 'In Progress',
      count: enriched.filter((i) => i.progress.percentage < 100).length,
    },
    {
      id: 'completed',
      label: 'Completed',
      count: enriched.filter((i) => i.progress.percentage === 100).length,
    },
  ];

  return (
    <DashboardLayout
      title="My courses"
      subtitle="Track lesson completion across every enrolled course."
      action={
        <Link
          to="/courses"
          className="inline-flex items-center px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          Find More Courses
        </Link>
      }
    >
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
              filter === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center">
          <h2 className="text-lg font-semibold text-slate-900 mb-1.5">
            No courses in this view
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            {filter === 'completed'
              ? 'Finish all lessons inside a course to see it listed here.'
              : 'Explore the catalog to enroll in a new course.'}
          </p>
          <Link
            to="/courses"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map(({ enr, course, progress, cert }) => {
            const firstLesson = getAllLessons(course)[0];
            const resumeLessonId = enr.lastLessonId || firstLesson?.id;
            const lastDate = new Date(enr.lastAccessedAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });

            return (
              <div
                key={course.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row"
              >
                <Link
                  to={`/courses/${course.id}`}
                  className="sm:w-52 aspect-[16/10] sm:aspect-auto shrink-0 bg-slate-100 overflow-hidden"
                >
                  <CourseThumbnail course={course} />
                </Link>

                <div className="flex-1 p-5 flex flex-col justify-between gap-4 min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                      <span>
                        {course.category} · {course.level} · {course.instructor.name}
                      </span>
                      <span className="font-mono tabular-nums">Last viewed {lastDate}</span>
                    </div>
                    <Link
                      to={`/courses/${course.id}`}
                      className="text-lg font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                    >
                      {course.title}
                    </Link>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="flex-1 max-w-md">
                      <ProgressBar
                        value={progress.percentage}
                        label={`${progress.completed} of ${progress.total} lessons completed`}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Link
                        to={`/learn/${course.id}/${resumeLessonId}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {progress.percentage === 100 ? 'Review' : 'Resume'}
                      </Link>
                      <Link
                        to={`/quiz/${course.id}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        Quiz
                      </Link>
                      {cert && (
                        <Link
                          to="/certificates"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium hover:bg-emerald-100 transition-colors whitespace-nowrap"
                        >
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          Certificate
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
