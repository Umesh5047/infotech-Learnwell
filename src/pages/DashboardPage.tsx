import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES, getAllLessons, getCourseById } from '../data/courses';
import DashboardLayout from '../components/DashboardLayout';
import ProtectedGate from '../components/ProtectedGate';
import ProgressBar from '../components/ProgressBar';
import CourseThumbnail from '../components/CourseThumbnail';
import CourseCard from '../components/CourseCard';

export default function DashboardPage() {
  const {
    isAuthenticated,
    user,
    enrollments,
    getCourseProgress,
    updatePreferences,
    stats,
  } = useApp();

  if (!isAuthenticated || !user) {
    return <ProtectedGate feature="your Student Dashboard" />;
  }

  const sortedEnrollments = [...enrollments].sort(
    (a, b) => new Date(b.lastAccessedAt).getTime() - new Date(a.lastAccessedAt).getTime()
  );

  const recentEnrollment = sortedEnrollments[0];
  const recentCourse = recentEnrollment ? getCourseById(recentEnrollment.courseId) : undefined;
  const recentProgress = recentCourse ? getCourseProgress(recentCourse.id) : null;
  const recentLesson =
    recentCourse && recentEnrollment
      ? getAllLessons(recentCourse).find((l) => l.id === recentEnrollment.lastLessonId) ??
        getAllLessons(recentCourse)[0]
      : undefined;

  const enrolledIds = new Set(enrollments.map((e) => e.courseId));
  const recommendedCourses = COURSES.filter((c) => !enrolledIds.has(c.id)).slice(0, 3);

  const weeklyGoal = user.preferences.weeklyGoalHours;
  const weeklyPct = weeklyGoal > 0 ? Math.min(100, Math.round((stats.totalHoursLearned / weeklyGoal) * 100)) : 0;

  return (
    <DashboardLayout
      title={`Welcome back, ${user.name.split(' ')[0]}`}
      subtitle={`${user.role} · Track: ${user.learningTrack}`}
      action={
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors whitespace-nowrap"
        >
          Browse Courses
        </Link>
      }
    >
      <div className="space-y-8">
        {/* 4-Metric Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Enrolled courses</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.enrolledCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Lessons completed</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.completedLessonsCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Hours learned</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.totalHoursLearned.toFixed(1)}h
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500 mb-1">Certificates earned</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {stats.certificatesCount}
            </p>
          </div>
        </div>

        {/* Recently Accessed + Weekly Goal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {recentCourse && recentLesson && recentProgress ? (
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-56 aspect-[16/10] sm:aspect-auto shrink-0 bg-slate-100 overflow-hidden">
                <CourseThumbnail course={recentCourse} />
              </div>
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Recently accessed</p>
                  <h2 className="text-lg font-bold text-slate-900 leading-snug mb-1.5">
                    {recentCourse.title}
                  </h2>
                  <p className="text-sm text-slate-600 mb-4 truncate">
                    Next up: {recentLesson.title}
                  </p>
                  <ProgressBar
                    value={recentProgress.percentage}
                    label={`${recentProgress.completed} of ${recentProgress.total} lessons`}
                  />
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <Link
                    to={`/learn/${recentCourse.id}/${recentLesson.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    <PlayCircle className="w-4 h-4" aria-hidden="true" />
                    Resume Lesson
                  </Link>
                  <Link
                    to={`/courses/${recentCourse.id}`}
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
                  >
                    Curriculum
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-start justify-center">
              <h2 className="text-lg font-semibold text-slate-900 mb-1">Start your first course</h2>
              <p className="text-sm text-slate-600 mb-4">
                Browse the catalog to enroll and track your progress here.
              </p>
              <Link
                to="/courses"
                className="px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800"
              >
                Explore Catalog
              </Link>
            </div>
          )}

          {/* Weekly Study Goal */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 mb-1">Weekly study target</h2>
              <p className="text-xs text-slate-500 mb-4">
                {stats.totalHoursLearned.toFixed(1)} of {weeklyGoal} hours logged across completed lessons.
              </p>
              <ProgressBar value={weeklyPct} showValue={true} size="md" />
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100">
              <label
                htmlFor="weekly-goal-range"
                className="flex items-center justify-between text-xs text-slate-600 mb-2"
              >
                <span>Target hours / week</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {weeklyGoal}h
                </span>
              </label>
              <input
                id="weekly-goal-range"
                type="range"
                min={1}
                max={20}
                value={weeklyGoal}
                onChange={(e) => updatePreferences({ weeklyGoalHours: Number(e.target.value) })}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-bold text-slate-900">Your enrolled courses</h2>
            <Link
              to="/my-courses"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
            >
              View all
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sortedEnrollments.slice(0, 3).map((enr) => {
              const course = getCourseById(enr.courseId);
              if (!course) return null;
              return <CourseCard key={course.id} course={course} showProgress />;
            })}
          </div>
        </div>

        {/* Recommended Courses */}
        {recommendedCourses.length > 0 && (
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-lg font-bold text-slate-900">Recommended next</h2>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
              >
                Full catalog
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommendedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
