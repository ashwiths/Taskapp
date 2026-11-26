import React from 'react';

// Crisp Vector Brand Badges for Google Chrome & Microsoft Edge
export const ChromeIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#4285F4" strokeWidth="2.2" />
    <circle cx="12" cy="12" r="4.2" fill="#4285F4" />
    <path d="M12 2a10 10 0 0 1 8.66 5L12 12" stroke="#EA4335" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M20.66 7a10 10 0 0 1-5 13.66L12 12" stroke="#FBBC05" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M15.66 20.66a10 10 0 0 1-13.66-5L12 12" stroke="#34A853" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const EdgeIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2C6.48 2 2 6.48 2 12c0 4.14 2.53 7.7 6.13 9.21C7.45 19.8 7 18.23 7 16.5c0-4.14 3.36-7.5 7.5-7.5.83 0 1.62.14 2.37.38C16.48 5.62 14.41 2 12 2z"
      fill="#0078D7"
    />
    <path
      d="M21.92 13.06C21.73 8.04 17.38 4 12 4c-.34 0-.67.02-1 .06 3.12.83 5.5 3.5 5.89 6.78-1.57-.54-3.3-.84-5.1-.84-5.52 0-10 4.48-10 10 0 .68.08 1.34.22 1.97C3.21 20.67 7.37 22 12 22c5.52 0 10-4.48 10-10 0-.32-.03-.63-.08-.94z"
      fill="#00B294"
      opacity="0.85"
    />
  </svg>
);
