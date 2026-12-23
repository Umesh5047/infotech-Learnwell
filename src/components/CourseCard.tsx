import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Course } from '../types';
import { useApp } from '../context/AppContext';
import CourseThumbnail from './CourseThumbnail';
import ProgressBar from './ProgressBar';

interface CourseCardProps {
  course: Course;
  showProgress?: boolean;
}

export default function CourseCard({ course, showProgress = false }: CourseCardProps) {
  const { isEnrolled, getCourseProgress } = useApp();
  const enrolled = isEnrolled(course.id);
  const progress = getCourseProgress(course.id);

  return (
    <Link
      to={`/courses/${course.id}`}
      className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-[border-color,box-shadow,transform] duration-200 hover:border-slate-300 hover:shadow-sm"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 shrink-0">
        <CourseThumbnail
          course={course}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          <span className="truncate">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{course.level}</span>
        </div>

        <h3 className="text-[16px] font-semibold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors line-clamp-2 mb-2">
          {course.title}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
          {course.shortDescription}
        </p>

        <div className="mt-auto">
          {showProgress && enrolled ? (
            <div className="pt-3 border-t border-slate-100">
              <ProgressBar
                value={progress.percentage}
                label={`${progress.completed} of ${progress.total} lessons`}
              />
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-slate-600 min-w-0">
                <span className="inline-flex items-center gap-1 font-medium text-slate-900 tabular-nums shrink-0">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                  {course.rating.toFixed(1)}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono tabular-nums text-slate-500 shrink-0">
                  {course.durationLabel}
                </span>
              </div>

              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {enrolled ? 'Enrolled' : course.price === 0 ? 'Free' : `$${course.price}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
