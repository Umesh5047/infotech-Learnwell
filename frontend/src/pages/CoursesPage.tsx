import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { COURSE_CATEGORIES, COURSES } from '../data/courses';
import { CourseCategory, CourseLevel } from '../types';
import CourseCard from '../components/CourseCard';

type SortOption = 'popular' | 'rating' | 'shortest' | 'title';

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CourseCategory | 'All') || 'All';

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'All'>(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && COURSE_CATEGORIES.some((c) => c.name === paramCat)) {
      setSelectedCategory(paramCat as CourseCategory);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryClick = (category: CourseCategory | 'All') => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSortBy('popular');
    setSearchParams({}, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COURSES.filter((course) => {
      if (selectedCategory !== 'All' && course.category !== selectedCategory) return false;
      if (selectedLevel !== 'All' && course.level !== selectedLevel) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === 'popular') {
      sorted.sort((a, b) => b.enrolledCount - a.enrolledCount);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else if (sortBy === 'shortest') {
      sorted.sort((a, b) => a.durationHours - b.durationHours);
    } else {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [query, selectedCategory, selectedLevel, sortBy]);

  const hasActiveFilters =
    query.trim().length > 0 || selectedCategory !== 'All' || selectedLevel !== 'All';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 animate-fade-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Course catalog</h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          Search across software engineering, data science, product design, cloud infrastructure, and analytics.
        </p>
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, topic, or instructor..."
            aria-label="Search courses"
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex gap-3">
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value as CourseLevel | 'All')}
            aria-label="Filter by difficulty level"
            className="px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-blue-700 focus:outline-none"
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort courses"
            className="px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-blue-700 focus:outline-none"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="shortest">Shortest First</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 border-b border-slate-200"
        role="tablist"
        aria-label="Filter by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'All'}
          onClick={() => handleCategoryClick('All')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'All'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          All Categories
        </button>
        {COURSE_CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.name}
            onClick={() => handleCategoryClick(cat.name)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === cat.name
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-4 mb-6 text-sm text-slate-600">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-slate-900">{filteredCourses.length}</span>{' '}
          {filteredCourses.length === 1 ? 'course' : 'courses'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-blue-700 hover:text-blue-800"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Course Grid or Empty State */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} showProgress />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center">
          <h2 className="text-lg font-semibold text-slate-900 mb-1.5">No matching courses found</h2>
          <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
            Try adjusting your search keywords, selecting a different level, or browsing all categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
          >
            Show All Courses
          </button>
        </div>
      )}
    </div>
  );
}
