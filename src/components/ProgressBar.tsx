interface ProgressBarProps {
  value: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md';
  tone?: 'accent' | 'success';
}

export default function ProgressBar({
  value,
  label,
  showValue = true,
  size = 'sm',
  tone,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const resolvedTone = tone ?? (clamped === 100 ? 'success' : 'accent');
  const fillClass = resolvedTone === 'success' ? 'bg-emerald-700' : 'bg-blue-700';
  const heightClass = size === 'sm' ? 'h-1.5' : 'h-2.5';

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
          {label ? <span className="text-slate-600 truncate">{label}</span> : <span />}
          {showValue && (
            <span className="font-mono tabular-nums text-slate-700 font-medium shrink-0">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full ${heightClass} bg-slate-200/80 rounded-full overflow-hidden`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Course completion progress'}
      >
        <div
          className={`${heightClass} ${fillClass} rounded-full transition-[width] duration-300 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
