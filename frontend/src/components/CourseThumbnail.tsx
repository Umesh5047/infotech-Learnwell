import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Course } from '../types';

interface CourseThumbnailProps {
  course: Course;
  className?: string;
}

function GeometricArtwork({ variant }: { variant?: 'mobile' | 'sql' | 'analytics' }) {
  if (variant === 'mobile') {
    return (
      <div className="w-full h-full bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="mob-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="240" fill="url(#mob-grid)" />
          <rect x="66" y="34" width="84" height="172" rx="14" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="76" y="54" width="64" height="36" rx="4" fill="#1D4ED8" opacity="0.85" />
          <rect x="76" y="102" width="48" height="8" rx="2" fill="#94A3B8" opacity="0.6" />
          <rect x="76" y="118" width="64" height="6" rx="2" fill="#64748B" opacity="0.5" />
          <rect x="76" y="132" width="56" height="6" rx="2" fill="#64748B" opacity="0.4" />
          <rect x="76" y="154" width="64" height="30" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1" />
          <rect x="172" y="24" width="88" height="182" rx="14" fill="#0F172A" stroke="#60A5FA" strokeWidth="1.5" />
          <rect x="184" y="46" width="64" height="58" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="1" />
          <circle cx="216" cy="75" r="14" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M210 75 L215 80 L224 70" fill="none" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="184" y="118" width="64" height="10" rx="2" fill="#E2E8F0" opacity="0.8" />
          <rect x="184" y="136" width="52" height="7" rx="2" fill="#64748B" opacity="0.6" />
          <rect x="184" y="158" width="64" height="28" rx="6" fill="#1D4ED8" />
          <line x1="150" y1="115" x2="172" y2="115" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      </div>
    );
  }

  if (variant === 'sql') {
    return (
      <div className="w-full h-full bg-slate-100 flex items-center justify-center p-6 relative overflow-hidden">
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="sql-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="320" height="240" fill="url(#sql-dots)" />
          <g>
            <rect x="30" y="34" width="112" height="84" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <rect x="30" y="34" width="112" height="22" rx="6" fill="#0F172A" />
            <rect x="42" y="68" width="62" height="6" rx="2" fill="#1D4ED8" />
            <rect x="42" y="82" width="84" height="6" rx="2" fill="#CBD5E1" />
            <rect x="42" y="96" width="70" height="6" rx="2" fill="#CBD5E1" />
          </g>
          <g>
            <rect x="178" y="28" width="112" height="92" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <rect x="178" y="28" width="112" height="22" rx="6" fill="#1D4ED8" />
            <rect x="190" y="62" width="66" height="6" rx="2" fill="#0F172A" opacity="0.7" />
            <rect x="190" y="76" width="82" height="6" rx="2" fill="#CBD5E1" />
            <rect x="190" y="90" width="54" height="6" rx="2" fill="#CBD5E1" />
            <rect x="190" y="104" width="74" height="6" rx="2" fill="#CBD5E1" />
          </g>
          <g>
            <rect x="102" y="138" width="116" height="74" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <rect x="102" y="138" width="116" height="22" rx="6" fill="#334155" />
            <rect x="114" y="172" width="76" height="6" rx="2" fill="#047857" opacity="0.8" />
            <rect x="114" y="186" width="90" height="6" rx="2" fill="#CBD5E1" />
            <rect x="114" y="200" width="60" height="6" rx="2" fill="#CBD5E1" />
          </g>
          <path d="M142 74 C160 74, 160 74, 178 74" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <circle cx="142" cy="74" r="3.5" fill="#1D4ED8" />
          <circle cx="178" cy="74" r="3.5" fill="#1D4ED8" />
          <path d="M86 118 L86 175 L102 175" fill="none" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M234 120 L234 175 L218 175" fill="none" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 3" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#EFF3F9] flex items-center justify-center p-6 relative overflow-hidden">
      <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
        <line x1="36" y1="196" x2="290" y2="196" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="36" y1="40" x2="36" y2="196" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="36" y1="154" x2="290" y2="154" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="36" y1="112" x2="290" y2="112" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="36" y1="70" x2="290" y2="70" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
        <rect x="60" y="138" width="22" height="58" rx="2" fill="#CBD5E1" />
        <rect x="102" y="116" width="22" height="80" rx="2" fill="#94A3B8" />
        <rect x="144" y="102" width="22" height="94" rx="2" fill="#64748B" />
        <rect x="186" y="84" width="22" height="112" rx="2" fill="#3B82F6" />
        <rect x="228" y="64" width="22" height="132" rx="2" fill="#1D4ED8" />
        <path
          d="M44 164 C90 158, 118 118, 160 110 C202 102, 232 92, 276 82"
          fill="none"
          stroke="#047857"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="160" cy="110" r="4" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
        <circle cx="276" cy="82" r="4" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default function CourseThumbnail({ course, className = '' }: CourseThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (course.thumbnail && !imgFailed) {
    return (
      <img
        src={course.thumbnail}
        alt={course.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (course.artworkVariant) {
    return (
      <div className={`w-full h-full ${className}`}>
        <GeometricArtwork variant={course.artworkVariant} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-slate-100 flex flex-col items-center justify-center p-4 text-center ${className}`}
    >
      <BookOpen className="w-7 h-7 text-slate-400 mb-2" aria-hidden="true" />
      <span className="text-xs font-medium text-slate-600 line-clamp-2">{course.category}</span>
    </div>
  );
}
