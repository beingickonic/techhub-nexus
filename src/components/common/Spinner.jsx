import React from 'react';

const sizeClasses = {
  sm: 'w-5 h-5',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

function SpinnerSvg({ size, className = '' }) {
  return (
    <svg
      className={`animate-spin ${sizeClasses[size] || sizeClasses.md} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export default function Spinner({ size = 'md', fullPage = false, className = '' }) {
  if (fullPage) {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm"
        role="status"
        aria-label="Loading"
      >
        <SpinnerSvg size="lg" className="text-blue-600 dark:text-blue-400" />
        <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300 animate-pulse">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div role="status" aria-label="Loading" className={`inline-flex ${className}`}>
      <SpinnerSvg size={size} className="text-current" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}
