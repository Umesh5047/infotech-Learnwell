import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/courses';

export default function AboutPage() {
  return (
    <div className="animate-fade-up">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-sm font-medium text-blue-700 mb-3">About Learnwell</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight max-w-3xl leading-tight mb-5">
            Practical technical education built for clarity and depth
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            We founded Learnwell because too many online courses bury useful engineering and design intuition beneath hours of filler. Every track is authored by practitioners, structured for focused self-paced study, and reinforced with quizzes and notes.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pb-14 border-b border-slate-200">
          <div>
            <p className="font-mono tabular-nums text-3xl font-bold text-slate-900">12,400+</p>
            <p className="text-sm text-slate-600 mt-1">Active learners globally</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-3xl font-bold text-slate-900">58</p>
            <p className="text-sm text-slate-600 mt-1">Structured courses & tracks</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-3xl font-bold text-slate-900">18</p>
            <p className="text-sm text-slate-600 mt-1">Practitioner instructors</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-3xl font-bold text-slate-900">4.8 / 5.0</p>
            <p className="text-sm text-slate-600 mt-1">Average learner rating</p>
          </div>
        </div>

        {/* Teaching Principles */}
        <div className="py-14 border-b border-slate-200">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
            How we design every course
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <p className="font-mono text-xs font-medium text-blue-700 mb-2">01.</p>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                Real trade-offs over memorized syntax
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Documentation already lists API parameters. Our lessons emphasize architecture decisions, debugging strategies, and why senior teams pick one approach over another.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-medium text-blue-700 mb-2">02.</p>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                Calm, distraction-free pacing
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Concise 10 to 18 minute lessons paired with inline takeaways and saved notes make it realistic to make steady progress before or after work.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-medium text-blue-700 mb-2">03.</p>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                Honest assessment feedback
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every quiz question explains why the correct option holds up in practice—so missed answers become durable learning moments rather than dead ends.
              </p>
            </div>
          </div>
        </div>

        {/* Faculty / Leadership */}
        <div className="py-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Curriculum leadership
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mb-8">
            Meet the educators and working practitioners shaping our courses across engineering, data, and design.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col"
              >
                <div className="w-11 h-11 rounded-full bg-slate-900 text-white text-sm font-semibold flex items-center justify-center mb-4">
                  {member.initials}
                </div>
                <h3 className="text-base font-semibold text-slate-900">{member.name}</h3>
                <p className="text-xs text-blue-700 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-10 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-1.5">Ready to start learning?</h2>
            <p className="text-sm text-slate-300">
              Browse the full catalog and enroll in your first track in seconds.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            Explore Courses
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
