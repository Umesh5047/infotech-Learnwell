import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { COURSE_CATEGORIES, COURSES, TESTIMONIALS } from '../data/courses';
import { GENERATED_IMAGES } from '../data/images';
import CourseCard from '../components/CourseCard';

export default function HomePage() {
  const [heroImgError, setHeroImgError] = useState(false);
  const featuredCourses = COURSES.filter((c) => c.featured).slice(0, 4);

  return (
    <div className="animate-fade-up">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-3">
                Structured online learning for working professionals
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold text-slate-900 leading-[1.1] tracking-tight mb-5">
                Build real engineering, data, and design fluency
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Short, practical courses taught by practitioners. Study at your own pace with interactive lesson notes, graded assessments, and verifiable certificates of completion.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors whitespace-nowrap"
                >
                  Explore Courses
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Create Free Account
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                {!heroImgError ? (
                  <img
                    src={GENERATED_IMAGES.heroWorkspace}
                    alt="Sunlit modern study workspace with laptop and notebook"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-500">
                    <BookOpen className="w-10 h-10 mb-3 text-slate-400" aria-hidden="true" />
                    <p className="text-sm font-medium">Learnwell Learning Workspace</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column proof strip below hero split */}
          <div className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
                58
              </p>
              <p className="text-sm text-slate-600 mt-1">Structured tracks & courses</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
                12,400+
              </p>
              <p className="text-sm text-slate-600 mt-1">Active learners in 2026</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
                4.8 / 5.0
              </p>
              <p className="text-sm text-slate-600 mt-1">Average learner rating</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
                86%
              </p>
              <p className="text-sm text-slate-600 mt-1">First-attempt quiz pass rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Featured courses</h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              High-demand tracks updated for current industry tooling and standards.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            View all courses
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Popular Learning Categories */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Browse by discipline
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Select a learning category to filter courses directly in the catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURSE_CATEGORIES.map((category) => (
              <Link
                key={category.name}
                to={`/courses?category=${encodeURIComponent(category.name)}`}
                className="group p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="text-[15px] font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {category.name}
                  </h3>
                  <span className="font-mono tabular-nums text-xs text-slate-500 shrink-0">
                    {category.courseCount}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Learnwell */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Built for retention, not passive binge-watching
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Every course follows a disciplined format designed around clear explanations, active note-taking, and verified mastery checks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-8 border-t border-slate-200">
          <div>
            <p className="font-mono tabular-nums text-xs font-medium text-blue-700 mb-2">01.</p>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Practitioner-led curricula
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every lesson is authored by engineers, designers, and analysts actively shipping production work—focused on real trade-offs over toy demos.
            </p>
          </div>

          <div>
            <p className="font-mono tabular-nums text-xs font-medium text-blue-700 mb-2">02.</p>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Integrated notes & pacing
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Capture timestamped takeaways alongside each lesson, set weekly study goals, and track exact completion progress across every enrolled course.
            </p>
          </div>

          <div>
            <p className="font-mono tabular-nums text-xs font-medium text-blue-700 mb-2">03.</p>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Graded quizzes & certificates
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Reinforce concepts with multiple-choice assessments and detailed answer explanations. Pass at 70% or higher to unlock a printable certificate.
            </p>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Outcomes from learners
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              How professionals applied Learnwell coursework directly to their day-to-day roles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-slate-50/40"
              >
                <blockquote className="text-sm text-slate-700 leading-relaxed mb-6">
                  “{item.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 pt-4 border-t border-slate-200/80">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
