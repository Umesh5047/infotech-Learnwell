import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Subtitles,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  RotateCcw,
  RotateCw,
  ArrowLeft,
  Check,
  Copy,
} from 'lucide-react';
import { getAllLessons, getCourseById } from '../data/courses';
import { useApp } from '../context/AppContext';
import CourseThumbnail from '../components/CourseThumbnail';
import ProgressBar from '../components/ProgressBar';

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function LearningPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId?: string }>();
  const navigate = useNavigate();
  const {
    user,
    isLessonComplete,
    toggleLessonComplete,
    markCourseAccessed,
    getCourseProgress,
    getLessonNote,
    saveLessonNote,
    notify,
  } = useApp();

  const course = courseId ? getCourseById(courseId) : undefined;
  const allLessons = useMemo(() => (course ? getAllLessons(course) : []), [course]);

  const currentIndex = useMemo(() => {
    if (!lessonId) return 0;
    const found = allLessons.findIndex((l) => l.id === lessonId);
    return found >= 0 ? found : 0;
  }, [allLessons, lessonId]);

  const currentLesson = allLessons[currentIndex];
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  // Simulated video player state
  const totalSeconds = currentLesson ? currentLesson.durationMinutes * 60 : 600;
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [speed, setSpeed] = useState(user?.preferences.defaultPlaybackSpeed ?? 1);
  const [activeTab, setActiveTab] = useState<'overview' | 'notes'>('overview');
  const [noteText, setNoteText] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Sync current lesson access & notes when switching lessons
  useEffect(() => {
    if (course && currentLesson) {
      markCourseAccessed(course.id, currentLesson.id);
      setNoteText(getLessonNote(course.id, currentLesson.id));
      setElapsed(0);
      setIsPlaying(false);
    }
  }, [course?.id, currentLesson?.id, markCourseAccessed, getLessonNote]);

  // Simulated playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + speed >= totalSeconds) {
          setIsPlaying(false);
          return totalSeconds;
        }
        return prev + speed;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, speed, totalSeconds]);

  if (!course || !currentLesson) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Lesson not found</h1>
        <p className="text-sm text-slate-600 mb-6">
          This course or lesson could not be loaded.
        </p>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Browse Courses
        </Link>
      </div>
    );
  }

  const completed = isLessonComplete(course.id, currentLesson.id);
  const progress = getCourseProgress(course.id);
  const videoProgressPct = totalSeconds > 0 ? Math.min(100, (elapsed / totalSeconds) * 100) : 0;

  const handleNoteChange = (value: string) => {
    setNoteText(value);
    saveLessonNote(course.id, currentLesson.id, value);
  };

  const handleCopyCode = async () => {
    if (!currentLesson.codeExample) return;
    try {
      await navigator.clipboard.writeText(currentLesson.codeExample.code);
      setCopiedCode(true);
      notify('Code snippet copied.', 'info');
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      notify('Unable to copy automatically.', 'error');
    }
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const idx = speeds.indexOf(speed);
    setSpeed(speeds[(idx + 1) % speeds.length]);
  };

  const handleMarkAndAdvance = () => {
    const nowDone = toggleLessonComplete(course.id, currentLesson.id);
    if (nowDone && user?.preferences.autoplayNext && nextLesson) {
      navigate(`/learn/${course.id}/${nextLesson.id}`);
    }
  };

  return (
    <div className="bg-canvas min-h-[calc(100vh-4rem)] animate-fade-up">
      {/* Compact Learning Top Sub-bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={`/courses/${course.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Course Details
            </Link>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <p className="text-xs sm:text-sm font-medium text-slate-900 truncate">
              {course.title}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {progress.completed}/{progress.total} completed ({progress.percentage}%)
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Zone Studio */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Player + Lesson Controls + Notes */}
          <div className="lg:col-span-8 space-y-5">
            {/* Video Player Stage */}
            <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shadow-sm">
              <div className="relative aspect-video w-full overflow-hidden">
                <CourseThumbnail
                  course={course}
                  className={`opacity-45 transition-transform duration-700 ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/30" />

                {/* Top Lesson Meta inside stage */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-slate-200">
                  <span className="truncate font-medium">
                    Lesson {currentIndex + 1} of {allLessons.length} · {currentLesson.moduleTitle}
                  </span>
                  <span className="font-mono tabular-nums shrink-0">{currentLesson.duration}</span>
                </div>

                {/* Center Play/Pause Affordance */}
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause lesson video' : 'Play lesson video'}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-slate-900" aria-hidden="true" />
                  ) : (
                    <Play className="w-6 h-6 fill-slate-900 ml-0.5" aria-hidden="true" />
                  )}
                </button>

                {/* Simulated Captions */}
                {captionsOn && (
                  <div className="absolute bottom-16 left-4 right-4 flex justify-center pointer-events-none">
                    <p className="max-w-xl bg-slate-950/85 text-white text-xs sm:text-sm text-center px-3.5 py-1.5 rounded-md">
                      {isPlaying
                        ? currentLesson.keyTakeaways[
                            Math.min(
                              currentLesson.keyTakeaways.length - 1,
                              Math.floor((videoProgressPct / 100) * currentLesson.keyTakeaways.length)
                            )
                          ]
                        : currentLesson.title}
                    </p>
                  </div>
                )}

                {/* Bottom Player Controls */}
                <div className="absolute bottom-0 inset-x-0 px-4 pb-3 pt-6 bg-gradient-to-t from-slate-950 to-transparent">
                  {/* Scrubber */}
                  <div className="mb-2.5 flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={totalSeconds}
                      value={elapsed}
                      onChange={(e) => setElapsed(Number(e.target.value))}
                      aria-label="Lesson video progress"
                      className="w-full h-1.5 accent-blue-500 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 text-white">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="p-1 hover:text-blue-300 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setElapsed((s) => Math.max(0, s - 15))}
                        aria-label="Rewind 15 seconds"
                        className="p-1 hover:text-blue-300 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setElapsed((s) => Math.min(totalSeconds, s + 15))}
                        aria-label="Forward 15 seconds"
                        className="p-1 hover:text-blue-300 transition-colors"
                      >
                        <RotateCw className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                        className="p-1 hover:text-blue-300 transition-colors"
                      >
                        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                      <span className="font-mono tabular-nums text-xs text-slate-300">
                        {formatTime(elapsed)} / {formatTime(totalSeconds)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={cycleSpeed}
                        aria-label={`Playback speed ${speed}x`}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-xs font-mono tabular-nums transition-colors"
                      >
                        {speed}x
                      </button>
                      <button
                        type="button"
                        onClick={() => setCaptionsOn((c) => !c)}
                        aria-label={captionsOn ? 'Hide captions' : 'Show captions'}
                        aria-pressed={captionsOn}
                        className={`p-1 rounded transition-colors ${
                          captionsOn ? 'text-blue-300' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Subtitles className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson Title + Primary Controls */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    {currentLesson.moduleTitle} · Lesson {currentIndex + 1}
                  </p>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {currentLesson.title}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={handleMarkAndAdvance}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    completed
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {completed ? 'Completed' : 'Mark as Completed'}
                </button>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-6 border-b border-slate-200 mt-4 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`pb-2.5 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'overview'
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Overview & Takeaways
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('notes')}
                  className={`pb-2.5 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'notes'
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Personal Notes
                </button>
              </div>

              {activeTab === 'overview' ? (
                <div className="space-y-5">
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {currentLesson.summary}
                  </p>

                  <div>
                    <h2 className="text-sm font-semibold text-slate-900 mb-2.5">Key takeaways</h2>
                    <ul className="space-y-2">
                      {currentLesson.keyTakeaways.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {currentLesson.codeExample && (
                    <div className="rounded-lg border border-slate-200 overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 text-slate-300 text-xs font-mono border-b border-slate-800">
                        <span>{currentLesson.codeExample.label}</span>
                        <button
                          type="button"
                          onClick={handleCopyCode}
                          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                        >
                          {copiedCode ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          {copiedCode ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="p-4 bg-slate-950 text-slate-100 text-xs font-mono leading-relaxed overflow-x-auto">
                        <code>{currentLesson.codeExample.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <label htmlFor="lesson-note" className="block text-sm font-medium text-slate-800 mb-2">
                    Your notes for this lesson
                  </label>
                  <textarea
                    id="lesson-note"
                    rows={6}
                    value={noteText}
                    onChange={(e) => handleNoteChange(e.target.value)}
                    placeholder="Jot down key concepts, questions to revisit, or code reminders..."
                    className="w-full p-3.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 leading-relaxed focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Saved automatically in your browser for this lesson.
                  </p>
                </div>
              )}

              {/* Previous / Next Navigation */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                {prevLesson ? (
                  <Link
                    to={`/learn/${course.id}/${prevLesson.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    Previous Lesson
                  </Link>
                ) : (
                  <span />
                )}

                {nextLesson ? (
                  <Link
                    to={`/learn/${course.id}/${nextLesson.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                  >
                    Next Lesson
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    to={`/quiz/${course.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    Take Course Quiz
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Zone: Lesson Sidebar */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20">
            <div className="p-5 border-b border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">Course content</h2>
              <ProgressBar
                value={progress.percentage}
                label={`${progress.completed} of ${progress.total} lessons complete`}
                size="md"
              />
            </div>

            <div className="max-h-[520px] overflow-y-auto divide-y divide-slate-200">
              {course.modules.map((mod, mIdx) => (
                <div key={mod.id}>
                  <div className="px-5 py-3 bg-slate-50">
                    <p className="text-xs font-medium text-slate-500">Module {mIdx + 1}</p>
                    <p className="text-sm font-semibold text-slate-900">{mod.title}</p>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {mod.lessons.map((lesson) => {
                      const active = lesson.id === currentLesson.id;
                      const done = isLessonComplete(course.id, lesson.id);
                      return (
                        <li key={lesson.id}>
                          <Link
                            to={`/learn/${course.id}/${lesson.id}`}
                            className={`flex items-start gap-3 px-5 py-3 text-sm transition-colors ${
                              active
                                ? 'bg-blue-50 text-blue-900 font-medium'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {done ? (
                              <CheckCircle2
                                className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                                aria-label="Completed"
                              />
                            ) : (
                              <Circle
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  active ? 'text-blue-700' : 'text-slate-300'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <span className="flex-1 min-w-0 leading-snug">{lesson.title}</span>
                            <span className="font-mono tabular-nums text-xs text-slate-500 shrink-0 mt-0.5">
                              {lesson.duration}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50">
              <Link
                to={`/quiz/${course.id}`}
                className="w-full py-2.5 px-4 rounded-lg bg-white border border-slate-200 text-sm font-medium text-slate-900 hover:bg-slate-100 transition-colors inline-flex items-center justify-center gap-2"
              >
                <ClipboardCheck className="w-4 h-4 text-blue-700" aria-hidden="true" />
                Open Assessment Quiz
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
