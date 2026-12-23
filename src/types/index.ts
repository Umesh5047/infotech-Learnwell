export type CourseCategory =
  | 'Web Development'
  | 'Data Science'
  | 'UI/UX Design'
  | 'Cloud & DevOps'
  | 'AI & Machine Learning'
  | 'Mobile Development'
  | 'Databases & SQL'
  | 'Product & Analytics';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Instructor {
  name: string;
  role: string;
  company: string;
  bio: string;
  initials: string;
  coursesCount: number;
  studentsCount: string;
  rating: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g. "12:40"
  durationMinutes: number;
  summary: string;
  keyTakeaways: string[];
  codeExample?: {
    language: string;
    label: string;
    code: string;
  };
  isPreview?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  durationHours: number;
  durationLabel: string;
  updatedAt: string;
  language: string;
  price: number; // 0 for Free, or numeric price
  featured?: boolean;
  thumbnail?: string;
  artworkVariant?: 'mobile' | 'sql' | 'analytics';
  instructor: Instructor;
  learningOutcomes: string[];
  prerequisites: string[];
  modules: CourseModule[];
  quiz: {
    title: string;
    passingScore: number; // percentage
    estimatedMinutes: number;
    questions: QuizQuestion[];
  };
}

export interface UserPreferences {
  weeklyGoalHours: number;
  autoplayNext: boolean;
  emailDigest: boolean;
  defaultPlaybackSpeed: number;
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  location: string;
  bio: string;
  joinedDate: string;
  learningTrack: CourseCategory | 'General';
  initials: string;
  preferences: UserPreferences;
}

export interface QuizAttempt {
  courseId: string;
  score: number; // percentage 0-100
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  completedAt: string;
  answers: Record<string, number>;
}

export interface CertificateRecord {
  id: string;
  credentialCode: string;
  courseId: string;
  courseTitle: string;
  instructorName: string;
  studentName: string;
  issuedAt: string;
  score: number;
  durationLabel: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  sentAt: string;
}

export interface EnrollmentRecord {
  courseId: string;
  enrolledAt: string;
  lastAccessedAt: string;
  lastLessonId: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}
