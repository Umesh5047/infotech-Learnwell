import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  Clock,
  Users,
  Globe,
  Check,
  ChevronDown,
  PlayCircle,
  CheckCircle2,
  ClipboardCheck,
  ArrowLeft,
} from 'lucide-react';
import { getAllLessons, getCourseById } from '../data/courses';
import { useApp } from '../context/AppContext';
import CourseThumbnail from '../components/CourseThumbnail';
import ProgressBar from '../components/ProgressBar';

export default function CourseDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    isEnrolled,
    enrollInCourse,
    isLessonComplete,
    getCourseProgress,
    quizAttempts,
  } = useApp();

  const course = id ? getCourseById(id) : undefined;
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  if (!course) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Course not found</h1>
        <p className="text-sm text-slate-600 mb-6">
          The course you are looking for may have moved or does not exist.
        </p>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Courses
        </Link>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const progress = getCourseProgress(course.id);
  const allLessons = getAllLessons(course);
  const firstLessonId = allLessons[0]?.id;
  const nextIncompleteLesson = allLessons.find((l) => !isLessonComplete(course.id, l.id)) ?? allLessons[0];
  const quizAttempt = quizAttempts[course.id];

  const isModuleOpen = (moduleId: string, idx: number) =>
    openModules[moduleId] !== undefined ? openModules[moduleId] : idx === 0;

  const toggleModule = (moduleId: string, idx: number) => {
    setOpenModules((prev) => ({
      ...prev,
      [moduleId]: !isModuleOpen(moduleId, idx),
    }));
  };

  const handlePrimaryAction = () => {
    if (!enrolled) {
      enrollInCourse(course.id);
      navigate(`/learn/${course.id}/${firstLessonId}`);
    } else {
      navigate(`/learn/${course.id}/${nextIncompleteLesson?.id ?? firstLessonId}`);
    }
  };

  return (
    <div className="animate-fade-up">
      {/* Dark Slate Course Header */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav className="text-xs text-slate-400 mb-5 flex items-center gap-2" aria-label="Breadcrumb">
            <Link to="/courses" className="hover:text-white transition-colors">
              Courses
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/courses?category=${encodeURIComponent(course.category)}`}
              className="hover:text-white transition-colors"
            >
              {course.category}
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-blue-300 mb-2.5">
                {course.category} · {course.level} · Updated {course.updatedAt}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                {course.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mb-6">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-medium text-white tabular-nums">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  {course.rating.toFixed(1)}
                  <span className="text-slate-400 font-normal">
                    ({course.reviewCount.toLocaleString()} reviews)
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Users className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  {course.enrolledCount.toLocaleString()} students
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <Clock className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  {course.durationLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  {course.language}
                </span>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-xl border border-slate-200 overflow-hidden shadow-xl">
                <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                  <CourseThumbnail course={course} />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-2 mb-4">
                    <span className="font-mono tabular-nums text-2xl font-bold text-slate-900">
                      {enrolled ? 'Enrolled' : course.price === 0 ? 'Free' : `$${course.price}`}
                    </span>
                    <span className="text-xs text-slate-500">
                      {allLessons.length} lessons · Quiz & certificate
                    </span>
                  </div>

                  {enrolled && (
                    <div className="mb-4 pb-4 border-b border-slate-100">
                      <ProgressBar
                        value={progress.percentage}
                        label={`${progress.completed} of ${progress.total} lessons completed`}
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrimaryAction}
                      className="w-full py-3 px-4 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
                    >
                      {enrolled
                        ? progress.percentage === 100
                          ? 'Review Course Lessons'
                          : 'Continue Learning'
                        : 'Enroll Now — Start Learning'}
                    </button>

                    <Link
                      to={`/quiz/${course.id}`}
                      className="w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <ClipboardCheck className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      {quizAttempt
                        ? `Retake Assessment (Best: ${quizAttempt.score}%)`
                        : 'Take Assessment Quiz'}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8 space-y-12">
            {/* Learning Outcomes */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                What you will learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-6 rounded-xl bg-white border border-slate-200">
                {course.learningOutcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Course curriculum
                </h2>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  {course.modules.length} modules · {allLessons.length} lessons · {course.durationLabel}
                </span>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                {course.modules.map((mod, idx) => {
                  const open = isModuleOpen(mod.id, idx);
                  return (
                    <div key={mod.id}>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id, idx)}
                        aria-expanded={open}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/70 hover:bg-slate-50 transition-colors text-left"
                      >
                        <div>
                          <p className="text-xs font-mono text-slate-500 mb-0.5">
                            Module {idx + 1}
                          </p>
                          <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                            {mod.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs text-slate-500 font-mono tabular-nums">
                            {mod.lessons.length} {mod.lessons.length === 1 ? 'lesson' : 'lessons'}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                              open ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      {open && (
                        <ul className="divide-y divide-slate-100">
                          {mod.lessons.map((lesson) => {
                            const done = isLessonComplete(course.id, lesson.id);
                            return (
                              <li key={lesson.id}>
                                <Link
                                  to={`/learn/${course.id}/${lesson.id}`}
                                  className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-blue-50/40 transition-colors"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    {done ? (
                                      <CheckCircle2
                                        className="w-4 h-4 text-emerald-700 shrink-0"
                                        aria-label="Completed"
                                      />
                                    ) : (
                                      <PlayCircle
                                        className="w-4 h-4 text-slate-400 shrink-0"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span className="text-sm text-slate-800 truncate">
                                      {lesson.title}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-3 shrink-0 text-xs">
                                    {lesson.isPreview && !enrolled && (
                                      <span className="text-blue-700 font-medium">Preview</span>
                                    )}
                                    <span className="font-mono tabular-nums text-slate-500">
                                      {lesson.duration}
                                    </span>
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prerequisites */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Prerequisites</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                {course.prerequisites.map((pre) => (
                  <li key={pre}>{pre}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Instructor Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 lg:sticky lg:top-24">
              <p className="text-xs font-medium text-slate-500 mb-4">Instructor</p>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-full bg-slate-900 text-white font-semibold text-sm flex items-center justify-center shrink-0">
                  {course.instructor.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-slate-900 truncate">
                    {course.instructor.name}
                  </h3>
                  <p className="text-xs text-slate-600 truncate">
                    {course.instructor.role}, {course.instructor.company}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {course.instructor.bio}
              </p>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center">
                <div>
                  <p className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                    {course.instructor.rating.toFixed(1)}
                  </p>
                  <p className="text-xs text-slate-500">Rating</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                    {course.instructor.studentsCount}
                  </p>
                  <p className="text-xs text-slate-500">Students</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                    {course.instructor.coursesCount}
                  </p>
                  <p className="text-xs text-slate-500">Courses</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
