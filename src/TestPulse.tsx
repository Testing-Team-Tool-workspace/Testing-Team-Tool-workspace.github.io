import React from 'react';

// Animated QA verification badge: a precision shield & checkmark with a subtle
// verification pulse ring for Testing Team headers and section banners. Decorative only.
export default function TestPulse({ className = '' }: { className?: string }) {
  return (
    <span className={`test-pulse ${className}`} aria-hidden="true">
      <svg viewBox="0 0 22 20" width="22" height="20" className="test-pulse-svg">
        <path
          d="M11 2 L18.5 5 V10.2 C18.5 14.3 15.2 17.5 11 19 C6.8 17.5 3.5 14.3 3.5 10.2 V5 Z"
          className="test-pulse-shield"
        />
        <path d="M7.6 10.4 L10.0 12.8 L14.6 7.8" className="test-pulse-check" />
      </svg>
      <span className="test-pulse-ring" />
    </span>
  );
}
