import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  CertificateRecord,
  ContactMessage,
  EnrollmentRecord,
  QuizAttempt,
  ToastItem,
  UserPreferences,
  UserProfile,
} from '../types';
import { COURSES, getAllLessons, getCourseById } from '../data/courses';

const STORAGE_KEY = 'learnwell_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  enrollments: EnrollmentRecord[];
  completedLessons: Record<string, string[]>; // courseId -> lessonIds
  lessonNotes: Record<string, string>; // `${courseId}:${lessonId}` -> note text
  quizAttempts: Record<string, QuizAttempt>; // courseId -> best/latest attempt
  certificates: CertificateRecord[];
  contactMessages: ContactMessage[];
}

const DEFAULT_PREFERENCES: UserPreferences = {
  weeklyGoalHours: 6,
  autoplayNext: true,
  emailDigest: true,
  defaultPlaybackSpeed: 1,
};

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function generateCredentialCode(courseId: string): string {
  const prefix = courseId
    .split('-')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 3);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  const year = new Date().getFullYear();
  return `LW-${year}-${prefix}-${rand}`;
}

export const DEMO_USER: UserProfile = {
  name: 'Jordan Rivera',
  email: 'jordan.rivera@learnwell.edu',
  role: 'Frontend Developer',
  location: 'Seattle, WA',
  bio: 'Building clean web interfaces and strengthening my TypeScript, SQL, and product design fundamentals one focused session at a time.',
  joinedDate: 'September 2026',
  learningTrack: 'Web Development',
  initials: 'JR',
  preferences: { ...DEFAULT_PREFERENCES },
};

const INITIAL_DEMO_STATE: Omit<PersistedState, 'isAuthenticated' | 'user' | 'contactMessages'> = {
  enrollments: [
    {
      courseId: 'react-typescript-architecture',
      enrolledAt: '2026-10-12T10:00:00Z',
      lastAccessedAt: '2026-12-22T18:30:00Z',
      lastLessonId: 'l1-3',
    },
    {
      courseId: 'product-design-systems',
      enrolledAt: '2026-11-04T14:20:00Z',
      lastAccessedAt: '2026-12-20T09:15:00Z',
      lastLessonId: 'ux-2-1',
    },
    {
      courseId: 'modern-sql-postgres',
      enrolledAt: '2026-09-20T08:00:00Z',
      lastAccessedAt: '2026-12-01T16:45:00Z',
      lastLessonId: 'sql-1-2',
    },
  ],
  completedLessons: {
    'react-typescript-architecture': ['l1-1', 'l1-2'],
    'product-design-systems': ['ux-1-1', 'ux-1-2'],
    'modern-sql-postgres': ['sql-1-1', 'sql-1-2'],
  },
  lessonNotes: {
    'react-typescript-architecture:l1-2':
      'Key reminder: model async UI as a discriminated union ({ status: "loading" | "error" | "success" }) so impossible states cannot happen.',
  },
  quizAttempts: {
    'modern-sql-postgres': {
      courseId: 'modern-sql-postgres',
      score: 100,
      correctCount: 3,
      totalQuestions: 3,
      passed: true,
      completedAt: '2026-12-01T17:00:00Z',
      answers: { sq1: 0, sq2: 1, sq3: 1 },
    },
  },
  certificates: [
    {
      id: 'cert-sql-initial',
      credentialCode: 'LW-2026-MSP-84K2',
      courseId: 'modern-sql-postgres',
      courseTitle: 'Modern SQL & Relational Database Design',
      instructorName: 'Rachel Alvarez',
      studentName: 'Jordan Rivera',
      issuedAt: 'December 1, 2026',
      score: 100,
      durationLabel: '9h 30m',
    },
  ],
};

const EMPTY_STATE: PersistedState = {
  isAuthenticated: false,
  user: null,
  ...INITIAL_DEMO_STATE,
  contactMessages: [],
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      isAuthenticated: Boolean(parsed.isAuthenticated),
      user: parsed.user ?? null,
      enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : INITIAL_DEMO_STATE.enrollments,
      completedLessons: parsed.completedLessons ?? INITIAL_DEMO_STATE.completedLessons,
      lessonNotes: parsed.lessonNotes ?? INITIAL_DEMO_STATE.lessonNotes,
      quizAttempts: parsed.quizAttempts ?? INITIAL_DEMO_STATE.quizAttempts,
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : INITIAL_DEMO_STATE.certificates,
      contactMessages: Array.isArray(parsed.contactMessages) ? parsed.contactMessages : [],
    };
  } catch {
    return EMPTY_STATE;
  }
}

interface AppContextValue {
  isAuthenticated: boolean;
  user: UserProfile | null;
  enrollments: EnrollmentRecord[];
  completedLessons: Record<string, string[]>;
  lessonNotes: Record<string, string>;
  quizAttempts: Record<string, QuizAttempt>;
  certificates: CertificateRecord[];
  contactMessages: ContactMessage[];
  toasts: ToastItem[];
  login: (email: string, password: string) => { ok: boolean; error?: string };
  loginAsDemo: () => void;
  signup: (payload: {
    name: string;
    email: string;
    password: string;
    learningTrack: UserProfile['learningTrack'];
  }) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<Omit<UserProfile, 'initials' | 'preferences'>>) => void;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  enrollInCourse: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  markCourseAccessed: (courseId: string, lessonId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => boolean;
  isLessonComplete: (courseId: string, lessonId: string) => boolean;
  getCourseProgress: (courseId: string) => {
    completed: number;
    total: number;
    percentage: number;
  };
  saveLessonNote: (courseId: string, lessonId: string, text: string) => void;
  getLessonNote: (courseId: string, lessonId: string) => string;
  submitQuizAttempt: (courseId: string, answers: Record<string, number>) => QuizAttempt | null;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'sentAt'>) => void;
  notify: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
  stats: {
    enrolledCount: number;
    completedCoursesCount: number;
    completedLessonsCount: number;
    totalHoursLearned: number;
    quizzesPassedCount: number;
    avgQuizScore: number;
    certificatesCount: number;
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, type: ToastItem['type'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const login = useCallback(
    (email: string, password: string) => {
      if (!email.trim() || !password.trim()) {
        return { ok: false, error: 'Please enter both your email and password.' };
      }
      const normalized = email.trim().toLowerCase();
      setState((prev) => {
        const displayName =
          prev.user && prev.user.email.toLowerCase() === normalized
            ? prev.user.name
            : normalized.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        const nextUser: UserProfile =
          prev.user && prev.user.email.toLowerCase() === normalized
            ? prev.user
            : {
                ...DEMO_USER,
                name: displayName,
                email: normalized,
                initials: makeInitials(displayName),
              };
        return {
          ...prev,
          isAuthenticated: true,
          user: nextUser,
        };
      });
      notify('Signed in successfully. Welcome back.');
      return { ok: true };
    },
    [notify]
  );

  const loginAsDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: prev.user ?? DEMO_USER,
    }));
    notify('Signed in as demo student Jordan Rivera.', 'info');
  }, [notify]);

  const signup = useCallback(
    (payload: {
      name: string;
      email: string;
      password: string;
      learningTrack: UserProfile['learningTrack'];
    }) => {
      const cleanName = payload.name.trim();
      const cleanEmail = payload.email.trim().toLowerCase();
      if (!cleanName || !cleanEmail || payload.password.length < 6) {
        return { ok: false, error: 'Please complete all required fields.' };
      }
      const newUser: UserProfile = {
        name: cleanName,
        email: cleanEmail,
        role: 'Learner',
        location: 'Remote',
        bio: `Focused on building practical skills in ${payload.learningTrack}.`,
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        learningTrack: payload.learningTrack,
        initials: makeInitials(cleanName),
        preferences: { ...DEFAULT_PREFERENCES },
      };
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        user: newUser,
        certificates: prev.certificates.map((c) => ({ ...c, studentName: cleanName })),
      }));
      notify(`Account created. Welcome to Learnwell, ${cleanName.split(' ')[0]}.`);
      return { ok: true };
    },
    [notify]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    notify('You have been signed out.', 'info');
  }, [notify]);

  const updateProfile = useCallback(
    (updates: Partial<Omit<UserProfile, 'initials' | 'preferences'>>) => {
      setState((prev) => {
        if (!prev.user) return prev;
        const nextName = updates.name?.trim() || prev.user.name;
        const nextUser: UserProfile = {
          ...prev.user,
          ...updates,
          name: nextName,
          initials: makeInitials(nextName),
        };
        return {
          ...prev,
          user: nextUser,
          certificates: prev.certificates.map((cert) => ({
            ...cert,
            studentName: nextName,
          })),
        };
      });
      notify('Profile updated.');
    },
    [notify]
  );

  const updatePreferences = useCallback(
    (updates: Partial<UserPreferences>) => {
      setState((prev) => {
        if (!prev.user) return prev;
        return {
          ...prev,
          user: {
            ...prev.user,
            preferences: { ...prev.user.preferences, ...updates },
          },
        };
      });
      notify('Learning preferences saved.', 'info');
    },
    [notify]
  );

  const isEnrolled = useCallback(
    (courseId: string) => state.enrollments.some((e) => e.courseId === courseId),
    [state.enrollments]
  );

  const enrollInCourse = useCallback(
    (courseId: string) => {
      const course = getCourseById(courseId);
      if (!course) return;
      const allLessons = getAllLessons(course);
      const firstLessonId = allLessons[0]?.id ?? '';
      let added = false;

      setState((prev) => {
        if (prev.enrollments.some((e) => e.courseId === courseId)) return prev;
        added = true;
        return {
          ...prev,
          enrollments: [
            {
              courseId,
              enrolledAt: new Date().toISOString(),
              lastAccessedAt: new Date().toISOString(),
              lastLessonId: firstLessonId,
            },
            ...prev.enrollments,
          ],
        };
      });
      if (added) {
        notify(`Enrolled in ${course.title}.`);
      }
    },
    [notify]
  );

  const markCourseAccessed = useCallback((courseId: string, lessonId: string) => {
    setState((prev) => {
      const exists = prev.enrollments.some((e) => e.courseId === courseId);
      const now = new Date().toISOString();
      if (!exists) {
        return {
          ...prev,
          enrollments: [
            {
              courseId,
              enrolledAt: now,
              lastAccessedAt: now,
              lastLessonId: lessonId,
            },
            ...prev.enrollments,
          ],
        };
      }
      return {
        ...prev,
        enrollments: prev.enrollments.map((e) =>
          e.courseId === courseId ? { ...e, lastAccessedAt: now, lastLessonId: lessonId } : e
        ),
      };
    });
  }, []);

  const isLessonComplete = useCallback(
    (courseId: string, lessonId: string) =>
      Boolean(state.completedLessons[courseId]?.includes(lessonId)),
    [state.completedLessons]
  );

  const toggleLessonComplete = useCallback(
    (courseId: string, lessonId: string) => {
      let nowCompleted = false;
      setState((prev) => {
        const current = prev.completedLessons[courseId] ?? [];
        const exists = current.includes(lessonId);
        nowCompleted = !exists;
        const nextList = exists ? current.filter((id) => id !== lessonId) : [...current, lessonId];
        return {
          ...prev,
          completedLessons: {
            ...prev.completedLessons,
            [courseId]: nextList,
          },
        };
      });
      notify(nowCompleted ? 'Lesson marked as completed.' : 'Lesson marked incomplete.', 'info');
      return nowCompleted;
    },
    [notify]
  );

  const getCourseProgress = useCallback(
    (courseId: string) => {
      const course = getCourseById(courseId);
      if (!course) return { completed: 0, total: 0, percentage: 0 };
      const allLessons = getAllLessons(course);
      const total = allLessons.length;
      const doneSet = new Set(state.completedLessons[courseId] ?? []);
      const completed = allLessons.filter((l) => doneSet.has(l.id)).length;
      const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
      return { completed, total, percentage };
    },
    [state.completedLessons]
  );

  const saveLessonNote = useCallback((courseId: string, lessonId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      lessonNotes: {
        ...prev.lessonNotes,
        [`${courseId}:${lessonId}`]: text,
      },
    }));
  }, []);

  const getLessonNote = useCallback(
    (courseId: string, lessonId: string) => state.lessonNotes[`${courseId}:${lessonId}`] ?? '',
    [state.lessonNotes]
  );

  const submitQuizAttempt = useCallback(
    (courseId: string, answers: Record<string, number>): QuizAttempt | null => {
      const course = getCourseById(courseId);
      if (!course) return null;
      const questions = course.quiz.questions;
      const totalQuestions = questions.length;
      const correctCount = questions.reduce(
        (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      );
      const score = Math.round((correctCount / totalQuestions) * 100);
      const passed = score >= course.quiz.passingScore;
      const attempt: QuizAttempt = {
        courseId,
        score,
        correctCount,
        totalQuestions,
        passed,
        completedAt: new Date().toISOString(),
        answers,
      };

      setState((prev) => {
        const previousAttempt = prev.quizAttempts[courseId];
        const bestAttempt =
          !previousAttempt || attempt.score >= previousAttempt.score ? attempt : previousAttempt;

        let nextCerts = prev.certificates;
        if (passed) {
          const existingCert = prev.certificates.find((c) => c.courseId === courseId);
          const studentName = prev.user?.name ?? DEMO_USER.name;
          if (!existingCert) {
            nextCerts = [
              {
                id: `cert-${courseId}-${Date.now()}`,
                credentialCode: generateCredentialCode(courseId),
                courseId,
                courseTitle: course.title,
                instructorName: course.instructor.name,
                studentName,
                issuedAt: new Date().toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                }),
                score,
                durationLabel: course.durationLabel,
              },
              ...prev.certificates,
            ];
          } else if (score > existingCert.score) {
            nextCerts = prev.certificates.map((c) =>
              c.courseId === courseId ? { ...c, score, studentName } : c
            );
          }
        }

        // Auto-enroll on quiz pass if not already enrolled
        const hasEnrollment = prev.enrollments.some((e) => e.courseId === courseId);
        const firstLessonId = getAllLessons(course)[0]?.id ?? '';
        const nextEnrollments = hasEnrollment
          ? prev.enrollments
          : [
              {
                courseId,
                enrolledAt: new Date().toISOString(),
                lastAccessedAt: new Date().toISOString(),
                lastLessonId: firstLessonId,
              },
              ...prev.enrollments,
            ];

        return {
          ...prev,
          enrollments: nextEnrollments,
          quizAttempts: {
            ...prev.quizAttempts,
            [courseId]: bestAttempt,
          },
          certificates: nextCerts,
        };
      });

      if (passed) {
        notify(`Quiz passed (${score}%). Your certificate is ready in Certificates.`);
      } else {
        notify(`Quiz submitted (${score}%). Review the explanations and try again.`, 'info');
      }

      return attempt;
    },
    [notify]
  );

  const addContactMessage = useCallback(
    (msg: Omit<ContactMessage, 'id' | 'sentAt'>) => {
      const record: ContactMessage = {
        ...msg,
        id: `msg-${Date.now()}`,
        sentAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        contactMessages: [record, ...prev.contactMessages],
      }));
      notify('Message sent. Our team typically replies within one business day.');
    },
    [notify]
  );

  const stats = useMemo(() => {
    const enrolledCount = state.enrollments.length;
    let completedLessonsCount = 0;
    let totalMinutesLearned = 0;
    let completedCoursesCount = 0;

    COURSES.forEach((course) => {
      const allLessons = getAllLessons(course);
      const doneSet = new Set(state.completedLessons[course.id] ?? []);
      let courseDone = 0;
      allLessons.forEach((lesson) => {
        if (doneSet.has(lesson.id)) {
          courseDone += 1;
          completedLessonsCount += 1;
          totalMinutesLearned += lesson.durationMinutes;
        }
      });
      if (allLessons.length > 0 && courseDone === allLessons.length) {
        completedCoursesCount += 1;
      }
    });

    const attemptList = Object.values(state.quizAttempts);
    const quizzesPassedCount = attemptList.filter((a) => a.passed).length;
    const avgQuizScore =
      attemptList.length > 0
        ? Math.round(attemptList.reduce((sum, a) => sum + a.score, 0) / attemptList.length)
        : 0;

    return {
      enrolledCount,
      completedCoursesCount,
      completedLessonsCount,
      totalHoursLearned: Math.round((totalMinutesLearned / 60) * 10) / 10,
      quizzesPassedCount,
      avgQuizScore,
      certificatesCount: state.certificates.length,
    };
  }, [state.enrollments, state.completedLessons, state.quizAttempts, state.certificates]);

  const value: AppContextValue = {
    isAuthenticated: state.isAuthenticated,
    user: state.user,
    enrollments: state.enrollments,
    completedLessons: state.completedLessons,
    lessonNotes: state.lessonNotes,
    quizAttempts: state.quizAttempts,
    certificates: state.certificates,
    contactMessages: state.contactMessages,
    toasts,
    login,
    loginAsDemo,
    signup,
    logout,
    updateProfile,
    updatePreferences,
    enrollInCourse,
    isEnrolled,
    markCourseAccessed,
    toggleLessonComplete,
    isLessonComplete,
    getCourseProgress,
    saveLessonNote,
    getLessonNote,
    submitQuizAttempt,
    addContactMessage,
    notify,
    dismissToast,
    stats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
