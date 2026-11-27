import React from 'react';

export interface TaskappLogoProps {
  className?: string;
  size?: number;
}

export const TaskappLogo: React.FC<TaskappLogoProps> = ({
  className = 'w-6 h-6',
  size,
}) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="taskappLogoBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0E172A" />
        <stop offset="100%" stopColor="#030712" />
      </linearGradient>
      <linearGradient id="taskappLogoPrimary" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#8B5CF6" />
      </linearGradient>
      <linearGradient id="taskappLogoAccent" x1="20" y1="48" x2="44" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>

    {/* Dark Luxury Squircle Background */}
    <rect
      x="2"
      y="2"
      width="60"
      height="60"
      rx="16"
      fill="url(#taskappLogoBg)"
      stroke="url(#taskappLogoPrimary)"
      strokeWidth="1.8"
      strokeOpacity="0.45"
    />

    {/* Radial Glow Behind Monogram */}
    <circle cx="32" cy="28" r="18" fill="#3B82F6" fillOpacity="0.22" />

    {/* Taskbar Top Shelf / Crossbar of 'T' */}
    <rect x="12" y="15" width="40" height="9" rx="4.5" fill="url(#taskappLogoPrimary)" />

    {/* Vertical Core Stem of 'T' */}
    <rect x="27.5" y="21" width="9" height="23" rx="4.5" fill="url(#taskappLogoPrimary)" />

    {/* Windows Taskbar App Indicator Accent Pip */}
    <rect x="25" y="48" width="14" height="3" rx="1.5" fill="url(#taskappLogoAccent)" />
  </svg>
);

export default TaskappLogo;
