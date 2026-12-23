import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useApp } from '../context/AppContext';
import { QuizAttempt } from '../types';
import ProgressBar from '../components/ProgressBar';

export default function QuizPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { submitQuizAttempt } = useApp();

  const course = courseId ? getCourseById(courseId) : undefined;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizAttempt | null>(null);

  if (!course) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Quiz not found</h1>
        <Link
          to="/quizzes"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Quizzes
        </Link>
      </div>
    );
  }

  const questions = course.quiz.questions;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);
  const activeQuestion = questions[currentIdx];

  const handleSelect = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = () => {
    const attempt = submitQuizAttempt(course.id, answers);
    if (attempt) setResult(attempt);
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIdx(0);
    setResult(null);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 animate-fade-up">
      <Link
        to={`/courses/${course.id}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 mb-5"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to {course.title}
      </Link>

      <div className="mb-8">
        <p className="text-xs text-slate-500 mb-1.5">
          {course.category} · Passing score: {course.quiz.passingScore}% · Est.{' '}
          {course.quiz.estimatedMinutes} min
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{course.quiz.title}</h1>
      </div>

      {result ? (
        <div className="space-y-8">
          {/* Score Summary */}
          <div
            className={`rounded-xl border p-6 sm:p-8 ${
              result.passed
                ? 'bg-emerald-50/60 border-emerald-200'
                : 'bg-amber-50/60 border-amber-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold mb-2">
                  {result.passed ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-900">Assessment Passed</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-amber-700" aria-hidden="true" />
                      <span className="text-amber-900">Review Needed</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-slate-700 max-w-md leading-relaxed">
                  {result.passed
                    ? 'Great work. Your certificate of completion has been unlocked and added to your Certificates page.'
                    : `You scored below the ${course.quiz.passingScore}% passing threshold. Review the explanations below and retake whenever you are ready.`}
                </p>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <p className="font-mono tabular-nums text-4xl font-bold text-slate-900">
                  {result.score}%
                </p>
                <p className="text-xs text-slate-600 font-mono tabular-nums mt-1">
                  {result.correctCount} of {result.totalQuestions} correct
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap gap-3">
              {result.passed && (
                <Link
                  to="/certificates"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 transition-colors"
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  View Certificate
                </Link>
              )}
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Retake Quiz
              </button>
              <Link
                to={`/learn/${course.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                Review Lessons
              </Link>
            </div>
          </div>

          {/* Answer Review */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Answer review</h2>
            {questions.map((q, idx) => {
              const chosen = result.answers[q.id];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="p-5 rounded-xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-label="Correct" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-1" aria-label="Incorrect" />
                    )}
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {idx + 1}. {q.question}
                    </p>
                  </div>
                  <div className="pl-6 space-y-1 text-xs sm:text-sm">
                    <p className={isCorrect ? 'text-emerald-800 font-medium' : 'text-red-700'}>
                      Your answer:{' '}
                      {chosen !== undefined ? q.options[chosen] : 'No answer selected'}
                    </p>
                    {!isCorrect && (
                      <p className="text-emerald-800 font-medium">
                        Correct answer: {q.options[q.correctIndex]}
                      </p>
                    )}
                    <p className="text-slate-600 pt-1 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="mb-6">
            <ProgressBar
              value={progressPct}
              label={`Answered ${answeredCount} of ${questions.length} questions`}
            />
          </div>

          <div className="flex items-center gap-1.5 mb-5 flex-wrap">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Go to question ${idx + 1}`}
                  className={`w-8 h-8 rounded-md font-mono tabular-nums text-xs font-medium border transition-colors ${
                    isCurrent
                      ? 'bg-blue-700 text-white border-blue-700'
                      : isAnswered
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-slate-500 mb-2">
            Question {currentIdx + 1} of {questions.length}
          </p>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug mb-6">
            {activeQuestion.question}
          </h2>

          <div className="space-y-2.5" role="radiogroup" aria-label={activeQuestion.question}>
            {activeQuestion.options.map((option, optIdx) => {
              const selected = answers[activeQuestion.id] === optIdx;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelect(activeQuestion.id, optIdx)}
                  className={`w-full text-left p-4 rounded-lg border flex items-start gap-3 transition-colors ${
                    selected
                      ? 'bg-blue-50 border-blue-700 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border mt-0.5 shrink-0 flex items-center justify-center ${
                      selected ? 'border-blue-700' : 'border-slate-300'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && <span className="w-2 h-2 rounded-full bg-blue-700" />}
                  </span>
                  <span className="text-sm leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Previous
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={answeredCount < questions.length}
                className="px-5 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Submit Quiz
              </button>
            )}
          </div>
          {currentIdx === questions.length - 1 && answeredCount < questions.length && (
            <p className="mt-3 text-right text-xs text-slate-500">
              Answer all {questions.length} questions before submitting ({questions.length - answeredCount} remaining).
            </p>
          )}
        </div>
      )}
    </div>
  );
}
