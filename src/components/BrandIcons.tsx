import React from 'react';
import TaskappLogo from './TaskappLogo';

export const BrandIconTaskapp: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <TaskappLogo className={className} />
);

// Brand SVG Icon Definitions for 35+ top modern web apps
export const BrandIconGmail: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 6C2 4.89543 2.89543 4 4 4H7V13L2 9.5V6Z" fill="#4285F4" />
    <path d="M22 6C22 4.89543 21.1046 4 20 4H17V13L22 9.5V6Z" fill="#34A853" />
    <path d="M7 4H17V12L12 15.5L7 12V4Z" fill="#EA4335" />
    <path d="M2 9.5L7 13V20H4C2.89543 20 2 19.1046 2 18V9.5Z" fill="#C5221F" />
    <path d="M22 9.5L17 13V20H20C21.1046 20 22 19.1046 22 18V9.5Z" fill="#188038" />
    <path d="M7 13L12 16.5L17 13V20H7V13Z" fill="#FBBC04" />
  </svg>
);

export const BrandIconGoogleCalendar: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="17" rx="3" fill="#1A73E8" />
    <path d="M3 8H21V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18V8Z" fill="#FFFFFF" />
    <circle cx="8" cy="12" r="1.5" fill="#1A73E8" />
    <circle cx="12" cy="12" r="1.5" fill="#1A73E8" />
    <circle cx="16" cy="12" r="1.5" fill="#1A73E8" />
    <circle cx="8" cy="16" r="1.5" fill="#1A73E8" />
    <circle cx="12" cy="16" r="1.5" fill="#EA4335" />
    <circle cx="16" cy="16" r="1.5" fill="#1A73E8" />
    <rect x="7" y="2" width="2" height="3" rx="1" fill="#EA4335" />
    <rect x="15" y="2" width="2" height="3" rx="1" fill="#EA4335" />
  </svg>
);

export const BrandIconGoogleDrive: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.2 3.5L15.8 3.5L22 14.5L14.4 14.5L8.2 3.5Z" fill="#FFBA00" />
    <path d="M2 14.5L5.8 8L13.4 21L5.8 21L2 14.5Z" fill="#0066DA" />
    <path d="M14.4 14.5L10.6 21L22 21L22 14.5L14.4 14.5Z" fill="#00AC47" />
  </svg>
);

export const BrandIconGoogleMeet: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="5" width="13" height="14" rx="2" fill="#00832D" />
    <path d="M15 9.5L21 6V18L15 14.5V9.5Z" fill="#00AC47" />
    <circle cx="8.5" cy="12" r="2.5" fill="#FFFFFF" />
  </svg>
);

export const BrandIconWhatsApp: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#25D366" />
    <path
      d="M17.5 14.5C17.2 15.3 16 16 15.1 16.2C14.5 16.3 13.7 16.4 11 15.3C7.5 13.8 5.3 10.3 5.1 10.1C5 9.9 3.8 8.3 3.8 6.7C3.8 5.1 4.6 4.3 4.9 4C5.2 3.7 5.6 3.6 6 3.6C6.1 3.6 6.3 3.6 6.4 3.6C6.8 3.6 7 3.6 7.2 4.1C7.5 4.8 8.1 6.3 8.2 6.5C8.3 6.7 8.3 6.9 8.2 7.1C8.1 7.3 8 7.4 7.8 7.6L7.4 8.1C7.2 8.3 7 8.5 7.2 8.9C7.4 9.3 8.1 10.4 9.1 11.3C10.4 12.5 11.5 12.9 11.9 13.1C12.2 13.2 12.5 13.2 12.7 13C13 12.6 13.4 12.1 13.7 11.7C13.9 11.4 14.2 11.5 14.5 11.6C14.8 11.7 16.4 12.5 16.7 12.7C17 12.9 17.2 13 17.3 13.2C17.4 13.5 17.4 14.2 17.5 14.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconTelegram: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#229ED9" />
    <path
      d="M17.5 7L5.5 11.8C4.7 12.1 4.7 12.6 5.3 12.8L8.4 13.8L15.6 9.3C16 9.1 16.3 9.2 16 9.5L10.2 14.7H10.1L10 17.8C10.3 17.8 10.4 17.7 10.6 17.5L12.3 15.9L15.8 18.5C16.4 18.8 16.9 18.6 17.1 17.9L19.4 7.8C19.6 7 19.1 6.6 17.5 7Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconSlack: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.5 10C6.3 10 7 9.3 7 8.5V4.5C7 3.7 6.3 3 5.5 3C4.7 3 4 3.7 4 4.5V8.5C4 9.3 4.7 10 5.5 10Z" fill="#36C5F0" />
    <path d="M8.5 7C9.3 7 10 6.3 10 5.5C10 4.7 9.3 4 8.5 4H4.5C3.7 4 3 4.7 3 5.5C3 6.3 3.7 7 4.5 7H8.5Z" fill="#36C5F0" />
    <path d="M14 5.5C14 4.7 14.7 4 15.5 4C16.3 4 17 4.7 17 5.5V9.5C17 10.3 16.3 11 15.5 11C14.7 11 14 10.3 14 9.5V5.5Z" fill="#2EB67D" />
    <path d="M17 8.5C17 7.7 17.7 7 18.5 7C19.3 7 20 7.7 20 8.5C20 9.3 19.3 10 18.5 10H14.5C13.7 10 13 9.3 13 8.5C13 7.7 13.7 7 14.5 7H18.5Z" fill="#2EB67D" />
    <path d="M18.5 14C17.7 14 17 14.7 17 15.5V19.5C17 20.3 17.7 21 18.5 21C19.3 21 20 20.3 20 19.5V15.5C20 14.7 19.3 14 18.5 14Z" fill="#ECB22E" />
    <path d="M15.5 17C14.7 17 14 17.7 14 18.5C14 19.3 14.7 20 15.5 20H19.5C20.3 20 21 19.3 21 18.5C21 17.7 20.3 17 19.5 17H15.5Z" fill="#ECB22E" />
    <path d="M10 18.5C10 19.3 9.3 20 8.5 20C7.7 20 7 19.3 7 18.5V14.5C7 13.7 7.7 13 8.5 13C9.3 13 10 13.7 10 14.5V18.5Z" fill="#E01E5A" />
    <path d="M7 15.5C7 16.3 6.3 17 5.5 17C4.7 17 4 16.3 4 15.5C4 14.7 4.7 14 5.5 14H9.5C10.3 14 11 14.7 11 15.5C11 16.3 10.3 17 9.5 17H7Z" fill="#E01E5A" />
  </svg>
);

export const BrandIconDiscord: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#5865F2" />
    <path
      d="M17.8 6.5C16.6 6 15.4 5.6 14.1 5.4C14 5.7 13.8 6.1 13.7 6.4C12.3 6.2 10.9 6.2 9.5 6.4C9.4 6.1 9.2 5.7 9.1 5.4C7.8 5.6 6.6 6 5.4 6.5C3.2 9.8 2.6 13 2.9 16.2C4.4 17.3 5.8 18 7.3 18.4C7.6 17.9 8 17.4 8.2 16.8C7.7 16.6 7.2 16.4 6.8 16.1C6.9 16 7 15.9 7.1 15.8C10 17.1 13.2 17.1 16.1 15.8C16.2 15.9 16.3 16 16.4 16.1C16 16.4 15.5 16.6 15 16.8C15.2 17.4 15.6 17.9 15.9 18.4C17.4 18 18.8 17.3 20.3 16.2C20.7 12.5 19.6 9.3 17.8 6.5ZM8.5 14.2C7.6 14.2 7 13.4 7 12.5C7 11.6 7.6 10.8 8.5 10.8C9.4 10.8 10 11.6 10 12.5C10 13.4 9.4 14.2 8.5 14.2ZM14.7 14.2C13.8 14.2 13.2 13.4 13.2 12.5C13.2 11.6 13.8 10.8 14.7 10.8C15.6 10.8 16.2 11.6 16.2 12.5C16.2 13.4 15.6 14.2 14.7 14.2Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconOutlook: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="7" y="5" width="14" height="14" rx="2" fill="#0078D4" />
    <path d="M14 5L21 10.5V19H7V5H14Z" fill="#106EBE" />
    <path d="M7 5L14 10.5L21 5H7Z" fill="#2886DE" />
    <rect x="3" y="7" width="9" height="10" rx="1.5" fill="#004578" />
    <circle cx="7.5" cy="12" r="2.5" fill="#FFFFFF" />
  </svg>
);

export const BrandIconTeams: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="4" fill="#5059C9" />
    <path d="M12 8H17V10H15.5V16H13.5V10H12V8Z" fill="#FFFFFF" />
    <circle cx="8" cy="9" r="2" fill="#7B83EB" />
    <path d="M5.5 16C5.5 13.5 10.5 13.5 10.5 16H5.5Z" fill="#7B83EB" />
  </svg>
);

export const BrandIconLinkedIn: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path
      d="M5.5 7C6.3 7 7 6.3 7 5.5C7 4.7 6.3 4 5.5 4C4.7 4 4 4.7 4 5.5C4 6.3 4.7 7 5.5 7ZM4 9H7V20H4V9ZM14.5 9C12.8 9 12 9.9 11.6 10.5V9H8.5V20H11.5V14.5C11.5 13.1 12.5 12 13.9 12C15.2 12 15.5 13 15.5 14.5V20H18.5V14C18.5 11 17 9 14.5 9Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconGitHub: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#181717" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 3C7.03 3 3 7.03 3 12C3 15.98 5.58 19.35 9.16 20.54C9.61 20.62 9.77 20.35 9.77 20.11C9.77 19.9 9.76 19.19 9.76 18.34C7.26 18.88 6.73 17.13 6.73 17.13C6.32 16.09 5.73 15.81 5.73 15.81C4.91 15.26 5.79 15.27 5.79 15.27C6.7 15.33 7.18 16.2 7.18 16.2C7.98 17.58 9.29 17.18 9.8 16.95C9.88 16.37 10.11 15.97 10.37 15.75C8.37 15.52 6.27 14.75 6.27 11.31C6.27 10.33 6.62 9.53 7.19 8.91C7.1 8.68 6.79 7.76 7.28 6.53C7.28 6.53 8.03 6.29 9.75 7.45C10.47 7.25 11.24 7.15 12 7.15C12.76 7.15 13.53 7.25 14.25 7.45C15.96 6.29 16.72 6.53 16.72 6.53C17.21 7.76 16.9 8.68 16.81 8.91C17.38 9.53 17.72 10.33 17.72 11.31C17.72 14.76 15.61 15.51 13.6 15.74C13.93 16.02 14.22 16.57 14.22 17.42C14.22 18.63 14.21 19.61 14.21 19.91C14.21 20.15 14.37 20.43 14.83 20.34C18.41 19.15 21 15.78 21 11.8C21 6.93 16.97 3 12 3Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconGitLab: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21L16.5 7H7.5L12 21Z" fill="#E24329" />
    <path d="M12 21L7.5 7H2L12 21Z" fill="#FC6D26" />
    <path d="M2 7L1 10C0.9 10.3 1 10.7 1.3 10.9L12 21L2 7Z" fill="#FCA326" />
    <path d="M2 7H7.5L5.5 1C5.4 0.7 5 0.7 4.9 1L2 7Z" fill="#E24329" />
    <path d="M12 21L16.5 7H22L12 21Z" fill="#FC6D26" />
    <path d="M22 7L23 10C23.1 10.3 23 10.7 22.7 10.9L12 21L22 7Z" fill="#FCA326" />
    <path d="M22 7H16.5L18.5 1C18.6 0.7 19 0.7 19.1 1L22 7Z" fill="#E24329" />
  </svg>
);

export const BrandIconChatGPT: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#10A37F" />
    <path
      d="M17.8 11.2C17.6 9.4 16.2 8 14.4 7.8C14.1 7.2 13.6 6.7 13 6.4C11.5 5.5 9.6 5.8 8.4 7.1C7.4 7.2 6.5 7.8 6 8.7C5 10.2 5.2 12.1 6.3 13.3C6.2 14.1 6.5 14.9 7.1 15.5C8 16.5 9.5 17 10.8 16.6C11.2 17.1 11.8 17.5 12.5 17.7C14.1 18.2 15.8 17.5 16.7 16.1C17.4 15.7 18 15 18.2 14.1C18.7 12.6 18.3 11.6 17.8 11.2ZM12.7 16.7C12.3 16.7 12 16.5 11.8 16.2L12.5 15.8C12.6 15.7 12.8 15.7 12.9 15.7C13.6 15.7 14.1 15.2 14.1 14.5V12.9L14.7 13.2C15.5 13.7 15.7 14.7 15.3 15.5C14.8 16.3 13.8 16.7 12.7 16.7ZM7.2 12.5C7 11.7 7.4 10.8 8.2 10.3L9.6 9.5V10.3C9.6 11 10.1 11.6 10.8 11.6H12.2L11.5 12C10.8 12.4 10.5 13.4 10.9 14.2L9.5 13.4C8.6 12.9 8.1 12 8.1 11L7.2 12.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconClaude: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#D97706" />
    <path
      d="M13.2 4.5H10.8L9.2 10.1L4.5 11.6V13.8L9.8 14.7L11.2 19.5H13.4L14.5 14.4L19.5 13.2V11.2L14.4 10L13.2 4.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconPerplexity: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#20B2AA" />
    <path d="M12 4V20M4 12H20M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const BrandIconNotion: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="5" fill="#FFFFFF" />
    <path
      d="M4.5 5.5L7.5 5.2C8.3 5.1 8.7 5.5 9 6.2L15.2 15.2V6.5L13.2 6.2C13 5.6 13.4 5.2 14.1 5.2L19.2 5C19.8 5 20 5.4 19.8 6.1L19.2 7V17.8C19.2 18.5 18.6 18.8 17.9 18.8L14.9 19C14.1 19 13.6 18.6 13.2 17.9L7 8.9V17.6L9.2 18C9.5 18.5 9.1 19 8.2 19L4.2 19.2C3.6 19.2 3.4 18.8 3.6 18.1L4.5 17.2V5.5Z"
      fill="#000000"
    />
  </svg>
);

export const BrandIconLinear: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#5E6AD2" />
    <path d="M3.5 12C3.5 7.3 7.3 3.5 12 3.5L20.5 12L12 20.5C7.3 20.5 3.5 16.7 3.5 12Z" fill="#FFFFFF" fillOpacity="0.2" />
    <path d="M7 12L12 7L17 12L12 17L7 12Z" fill="#FFFFFF" />
  </svg>
);

export const BrandIconJira: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="5" fill="#0052CC" />
    <path d="M12 4L17 9L12 14L7 9L12 4Z" fill="#FFFFFF" fillOpacity="0.9" />
    <path d="M12 10L17 15L12 20L7 15L12 10Z" fill="#2684FF" />
  </svg>
);

export const BrandIconTrello: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="5" fill="#0079BF" />
    <rect x="5" y="5" width="5.5" height="12" rx="1.5" fill="#FFFFFF" />
    <rect x="13.5" y="5" width="5.5" height="8" rx="1.5" fill="#FFFFFF" />
  </svg>
);

export const BrandIconAsana: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#151922" />
    <circle cx="12" cy="7.5" r="3.5" fill="#F06A6A" />
    <circle cx="6.5" cy="15.5" r="3.5" fill="#F06A6A" />
    <circle cx="17.5" cy="15.5" r="3.5" fill="#F06A6A" />
  </svg>
);

export const BrandIconFigma: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1E1E1E" />
    <path d="M8.5 4H12V8H8.5C7.4 8 6.5 7.1 6.5 6C6.5 4.9 7.4 4 8.5 4Z" fill="#F24E1E" />
    <path d="M12 4H15.5C16.6 4 17.5 4.9 17.5 6C17.5 7.1 16.6 8 15.5 8H12V4Z" fill="#FF7262" />
    <path d="M12 8H15.5C16.6 8 17.5 8.9 17.5 10C17.5 11.1 16.6 12 15.5 12H12V8Z" fill="#1ABCFE" />
    <path d="M8.5 12C9.6 12 10.5 11.1 10.5 10C10.5 8.9 9.6 8 8.5 8C7.4 8 6.5 8.9 6.5 10C6.5 11.1 7.4 12 8.5 12Z" fill="#A259FF" />
    <path d="M8.5 12H12V16H8.5C7.4 16 6.5 15.1 6.5 14C6.5 12.9 7.4 12 8.5 12Z" fill="#0ACF83" />
  </svg>
);

export const BrandIconCanva: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="url(#canva_grad)" />
    <defs>
      <linearGradient id="canva_grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00C4CC" />
        <stop offset="1" stopColor="#7D2AE8" />
      </linearGradient>
    </defs>
    <path d="M15.5 9.5C14.5 8.5 13 8 11.5 8.5C9.5 9.2 8.5 11.5 9 13.5C9.5 15.5 11.5 16.5 13.5 16C15 15.5 15.8 14.5 16.2 13.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const BrandIconX: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#000000" />
    <path
      d="M18.2 4H15.8L12.5 8.8L9.2 4H4.5L9.6 11.4L4 19.5H6.4L10 14.3L13.7 19.5H18.5L13.1 11.8L18.2 4ZM7.3 5.7H8.7L16.2 17.8H14.8L7.3 5.7Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconInstagram: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="url(#ig_grad)" />
    <defs>
      <linearGradient id="ig_grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFDC80" />
        <stop offset="0.3" stopColor="#F56040" />
        <stop offset="0.6" stopColor="#E1306C" />
        <stop offset="1" stopColor="#833AB4" />
      </linearGradient>
    </defs>
    <rect x="5" y="5" width="14" height="14" rx="4" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="16" cy="8" r="1" fill="#FFFFFF" />
  </svg>
);

export const BrandIconReddit: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#FF4500" />
    <path
      d="M17.8 11.5C17.3 11.5 16.9 11.8 16.7 12.2C15.6 11.5 14.1 11 12.5 11L13.4 7L16 7.6C16.1 8.2 16.6 8.6 17.2 8.6C17.9 8.6 18.5 8 18.5 7.3C18.5 6.6 17.9 6 17.2 6C16.8 6 16.4 6.2 16.2 6.5L13.1 5.8C12.9 5.8 12.7 5.9 12.6 6.1L11.5 11C9.8 11 8.3 11.5 7.2 12.2C7 11.8 6.6 11.5 6.1 11.5C5.4 11.5 4.8 12.1 4.8 12.8C4.8 13.3 5.1 13.7 5.5 13.9C5.4 14.2 5.4 14.4 5.4 14.6C5.4 17 8.4 18.9 12 18.9C15.6 18.9 18.6 17 18.6 14.6C18.6 14.4 18.6 14.2 18.5 13.9C18.9 13.7 19.2 13.3 19.2 12.8C19.2 12.1 18.6 11.5 17.8 11.5ZM9.2 14.5C8.6 14.5 8.2 14 8.2 13.5C8.2 13 8.6 12.5 9.2 12.5C9.8 12.5 10.2 13 10.2 13.5C10.2 14 9.7 14.5 9.2 14.5ZM14.4 16.6C13.7 17.1 12.8 17.2 12 17.2C11.2 17.2 10.3 17.1 9.6 16.6C9.4 16.4 9.4 16.1 9.6 15.9C9.8 15.7 10.1 15.7 10.3 15.9C10.8 16.2 11.4 16.3 12 16.3C12.6 16.3 13.2 16.2 13.7 15.9C13.9 15.7 14.2 15.7 14.4 15.9C14.6 16.1 14.6 16.4 14.4 16.6ZM14.8 14.5C14.2 14.5 13.8 14 13.8 13.5C13.8 13 14.2 12.5 14.8 12.5C15.4 12.5 15.8 13 15.8 13.5C15.8 14 15.4 14.5 14.8 14.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconYouTube: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF0000" />
    <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="#FFFFFF" />
  </svg>
);

export const BrandIconSpotify: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#1DB954" />
    <path
      d="M16.5 15.5C16.3 15.8 15.9 15.9 15.6 15.7C13 14.1 9.7 13.8 5.7 14.7C5.3 14.8 5 14.5 4.9 14.2C4.8 13.8 5.1 13.5 5.4 13.4C9.8 12.4 13.5 12.8 16.4 14.6C16.7 14.7 16.8 15.1 16.5 15.5ZM17.7 12.8C17.4 13.2 16.9 13.3 16.5 13.1C13.5 11.2 9 10.7 5.4 11.8C4.9 11.9 4.5 11.6 4.3 11.2C4.2 10.7 4.5 10.3 4.9 10.1C9.1 8.8 14 9.4 17.5 11.6C17.9 11.8 18 12.3 17.7 12.8ZM17.9 9.9C14.3 7.8 8.3 7.6 4.8 8.7C4.2 8.9 3.6 8.5 3.5 8C3.3 7.4 3.7 6.8 4.2 6.6C8.3 5.4 14.9 5.6 19 8.1C19.5 8.4 19.7 9.1 19.4 9.6C19.1 10.1 18.4 10.2 17.9 9.9Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconNetflix: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="5" fill="#141414" />
    <path d="M6.5 4H9.5V20H6.5V4Z" fill="#E50914" />
    <path d="M14.5 4H17.5V20H14.5V4Z" fill="#E50914" />
    <path d="M6.5 4L17.5 20H14.5L6.5 5V4Z" fill="#B81D24" />
  </svg>
);

export const BrandIconTwitch: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="5" fill="#9146FF" />
    <path d="M5 4L3 9V19H7V22L10 19H13L19 13V4H5ZM17 12L14 15H11L8.5 17.5V15H6V6H17V12Z" fill="#FFFFFF" />
    <rect x="14" y="8" width="2" height="4" fill="#FFFFFF" />
    <rect x="10" y="8" width="2" height="4" fill="#FFFFFF" />
  </svg>
);

export const BrandIconPinterest: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#BD081C" />
    <path
      d="M12 4C7.6 4 4 7.6 4 12C4 15.4 6.1 18.3 9.1 19.5C9 18.9 9 17.8 9.1 17.2L9.9 13.9C9.7 13.5 9.6 13 9.6 12.4C9.6 11 10.4 10 11.4 10C12.3 10 12.7 10.7 12.7 11.4C12.7 12.3 12.1 13.6 11.8 14.8C11.5 15.9 12.4 16.8 13.5 16.8C15.6 16.8 17.1 14.6 17.1 11.4C17.1 8.6 15.1 6.6 12.2 6.6C8.9 6.6 6.9 9.1 6.9 11.8C6.9 12.8 7.3 13.9 7.8 14.5C7.9 14.6 7.9 14.7 7.9 14.9L7.6 16.1C7.5 16.3 7.4 16.4 7.2 16.3C5.9 15.7 5.1 13.8 5.1 11.7C5.1 7.9 7.8 4.5 13 4.5C17.2 4.5 20.4 7.5 20.4 11.5C20.4 15.7 17.8 19 14 19C12.8 19 11.6 18.4 11.2 17.6L10.5 20.3C10.2 21.4 9.4 22.7 8.9 23.5C9.9 23.8 10.9 24 12 24C18.6 24 24 18.6 24 12C24 5.4 18.6 4 12 4Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconZoom: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#2D8CFF" />
    <rect x="4" y="8" width="11" height="8" rx="2" fill="#FFFFFF" />
    <path d="M15 10.5L19 7.5V16.5L15 13.5V10.5Z" fill="#FFFFFF" />
  </svg>
);

export const BrandIconStripe: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#635BFF" />
    <path
      d="M10.8 10.5C9.6 10.2 9.1 9.8 9.1 9.1C9.1 8.3 9.9 7.8 11.2 7.8C12.8 7.8 14.1 8.4 14.9 8.8L15.6 6.5C14.7 6.1 13.1 5.6 11.2 5.6C8.2 5.6 6.3 7.2 6.3 9.6C6.3 12.9 10.6 12.3 10.6 13.9C10.6 14.8 9.6 15.3 8.3 15.3C6.7 15.3 4.9 14.5 4 13.9L3.3 16.3C4.3 16.9 6.2 17.5 8.3 17.5C11.5 17.5 13.5 15.8 13.5 13.4C13.5 9.9 10.8 10.5 10.8 10.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconVercel: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#000000" />
    <path d="M12 4L21 20H3L12 4Z" fill="#FFFFFF" />
  </svg>
);

export const BrandIconSupabase: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1C1C1C" />
    <path
      d="M13.2 21.6C12.7 22.3 11.5 21.9 11.6 21.1L12.7 13.8H4.6C3.9 13.8 3.5 13 3.9 12.5L12.4 2.4C12.9 1.7 14.1 2.1 14 2.9L12.9 10.2H21C21.7 10.2 22.1 11 21.7 11.5L13.2 21.6Z"
      fill="#3ECF8E"
    />
  </svg>
);

export const BrandIconTwitter: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1DA1F2" />
    <path
      d="M20 7.2c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.5.7-2.4.9-.7-.7-1.7-1.2-2.8-1.2-2.1 0-3.9 1.8-3.9 3.9 0 .3 0 .6.1.9-3.3-.2-6.1-1.7-8-4.1-.3.6-.5 1.3-.5 2 0 1.3.7 2.5 1.8 3.2-.6 0-1.2-.2-1.8-.5v.1c0 1.9 1.3 3.4 3.1 3.8-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.7 3.7 2.7-1.4 1.1-3.1 1.7-5 1.7-.3 0-.7 0-1-.1 1.8 1.1 3.9 1.8 6.1 1.8 7.3 0 11.3-6.1 11.3-11.3v-.5c.8-.6 1.4-1.3 1.9-2.1z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconFacebook: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1877F2" />
    <path
      d="M16.5 12.5H14V20H10.5V12.5H9V9.8H10.5V8.2C10.5 6.3 11.6 4.5 14.5 4.5H16.8V7.2H15.1C14.2 7.2 14 7.6 14 8.3V9.8H16.7L16.5 12.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconTikTok: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#010101" />
    <path
      d="M16.8 8.1c-.8-.5-1.4-1.3-1.6-2.2-.1-.4-.1-.7-.1-1.1h-2.9v11.4c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-1.2 1-2.2 2.2-2.2.3 0 .5 0 .8.1V11c-.3 0-.5-.1-.8-.1-2.8 0-5.1 2.3-5.1 5.1s2.3 5.1 5.1 5.1 5.1-2.3 5.1-5.1V9.9c1.1.8 2.5 1.3 3.9 1.3V8.3c-.8 0-1.6-.1-2.2-.2z"
      fill="#00F2FE"
    />
    <path
      d="M16.2 7.7c-.8-.5-1.4-1.3-1.6-2.2-.1-.4-.1-.7-.1-1.1h-2.3v11.4c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-1.2 1-2.2 2.2-2.2.3 0 .5 0 .8.1V11.5c-.3 0-.5-.1-.8-.1-2.8 0-5.1 2.3-5.1 5.1s2.3 5.1 5.1 5.1 5.1-2.3 5.1-5.1V9.9c1.1.8 2.5 1.3 3.9 1.3V8.3c-.7.1-1.4-.2-2-.6z"
      fill="#FE2C55"
    />
  </svg>
);

export const BrandIconUber: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#000000" />
    <circle cx="12" cy="12" r="7.5" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M12 4.5V12H19.5" stroke="#FFFFFF" strokeWidth="2.5" />
  </svg>
);

export const BrandIconAirbnb: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#FF5A5F" />
    <path
      d="M12 3.5c-2.4 0-4.3 4.1-4.3 7.8 0 2.8 1.4 5.3 3.4 6.8.5.4 1.3.4 1.8 0 2-1.5 3.4-4 3.4-6.8 0-3.7-1.9-7.8-4.3-7.8zm0 10.2c-1.3 0-2.4-1.1-2.4-2.4s1.1-2.4 2.4-2.4 2.4 1.1 2.4 2.4-1.1 2.4-2.4 2.4z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconAmazon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#131921" />
    <path d="M6 14.5c3.5 2.5 8.5 2.5 12 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
    <path d="M16.5 13.5l2 1.5-2.2 1" fill="#FF9900" />
    <path d="M9.5 8c0 2 1.5 3.5 3.5 3.5s2.5-.8 2.5-2.2V7.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const BrandIconApple: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#000000" />
    <path
      d="M15.5 12.8c0-2 1.6-3 1.7-3.1-1.1-.4-2.4-1.2-2.4-.7 0-1.4.4-1.8.4-.4 0-1-.4-1.6-.4-1.4 0-2.8 1.1-2.8 3.3 0 2.1 1.9 6 3.7 6 .6 0 .9-.4 1.6-.4.7 0 .9.4 1.6.4 1.7 0 2.6-2.5 2.6-2.5-.1 0-1.9-.8-1.9-2.9zm-1.8-6.1c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.2 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.2-1.1z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandIconGemini: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#131314" />
    <path
      d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z"
      fill="url(#gemini_grad)"
    />
    <defs>
      <linearGradient id="gemini_grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1BA1E3" />
        <stop offset="0.5" stopColor="#5B76F6" />
        <stop offset="1" stopColor="#E26CA5" />
      </linearGradient>
    </defs>
  </svg>
);

// Comprehensive list of preset apps with categories & authentic icons
export interface PresetAppItem {
  id: string;
  name: string;
  url: string;
  category: 'Communication' | 'Productivity' | 'AI & Dev' | 'Social & Media' | 'Design & Tools';
  color: string;
  iconComponent?: React.FC<{ className?: string }>;
  iconUrl?: string;
  defaultProfiles?: { label: string; color: string }[];
}

export const COMPREHENSIVE_PRESET_APPS: PresetAppItem[] = [
  // --- Communication ---
  {
    id: 'gmail',
    name: 'Gmail',
    url: 'https://mail.google.com',
    category: 'Communication',
    color: '#EA4335',
    iconComponent: BrandIconGmail,
    defaultProfiles: [
      { label: 'personal.user@gmail.com', color: '#3B82F6' },
      { label: 'work.corp@gmail.com', color: '#10B981' },
    ],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Web',
    url: 'https://web.whatsapp.com',
    category: 'Communication',
    color: '#25D366',
    iconComponent: BrandIconWhatsApp,
    defaultProfiles: [
      { label: 'Personal Number (+1 555-0192)', color: '#10B981' },
      { label: 'Business Hotline (+1 555-0841)', color: '#F59E0B' },
    ],
  },
  {
    id: 'telegram',
    name: 'Telegram Web',
    url: 'https://web.telegram.org',
    category: 'Communication',
    color: '#229ED9',
    iconComponent: BrandIconTelegram,
    defaultProfiles: [
      { label: 'Personal Telegram (@handle)', color: '#06B6D4' },
      { label: 'Work Channels (@corp_desk)', color: '#3B82F6' },
    ],
  },
  {
    id: 'slack',
    name: 'Slack',
    url: 'https://app.slack.com',
    category: 'Communication',
    color: '#ECB22E',
    iconComponent: BrandIconSlack,
    defaultProfiles: [
      { label: 'Startup Workspace (HQ)', color: '#EC4899' },
      { label: 'Client Collaboration Hub', color: '#F59E0B' },
    ],
  },
  {
    id: 'discord',
    name: 'Discord',
    url: 'https://discord.com/app',
    category: 'Communication',
    color: '#5865F2',
    iconComponent: BrandIconDiscord,
    defaultProfiles: [
      { label: 'Gaming / Community ID', color: '#8B5CF6' },
      { label: 'Dev Server Moderator', color: '#3B82F6' },
    ],
  },
  {
    id: 'outlook',
    name: 'Microsoft Outlook',
    url: 'https://outlook.live.com',
    category: 'Communication',
    color: '#0078D4',
    iconComponent: BrandIconOutlook,
    defaultProfiles: [
      { label: 'user@outlook.com', color: '#3B82F6' },
      { label: 'office365@enterprise.com', color: '#10B981' },
    ],
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    url: 'https://teams.microsoft.com',
    category: 'Communication',
    color: '#6264A7',
    iconComponent: BrandIconTeams,
    defaultProfiles: [
      { label: 'Internal Org Workspace', color: '#8B5CF6' },
      { label: 'External Guest Tenant', color: '#06B6D4' },
    ],
  },

  // --- Productivity ---
  {
    id: 'taskapp',
    name: 'Taskapp',
    url: 'https://taskapp.local',
    category: 'Productivity',
    color: '#3B82F6',
    iconComponent: BrandIconTaskapp,
    defaultProfiles: [
      { label: 'Personal Studio', color: '#3B82F6' },
      { label: 'Work Workspace', color: '#10B981' },
    ],
  },
  {
    id: 'gcal',
    name: 'Google Calendar',
    url: 'https://calendar.google.com',
    category: 'Productivity',
    color: '#1A73E8',
    iconComponent: BrandIconGoogleCalendar,
    defaultProfiles: [
      { label: 'Personal Schedule', color: '#3B82F6' },
      { label: 'Client Meetings & Work', color: '#EF4444' },
    ],
  },
  {
    id: 'gdrive',
    name: 'Google Drive',
    url: 'https://drive.google.com',
    category: 'Productivity',
    color: '#FFBA00',
    iconComponent: BrandIconGoogleDrive,
    defaultProfiles: [
      { label: 'Personal Drive (15 GB)', color: '#F59E0B' },
      { label: 'Company Shared Drive', color: '#10B981' },
    ],
  },
  {
    id: 'notion',
    name: 'Notion',
    url: 'https://www.notion.so',
    category: 'Productivity',
    color: '#FFFFFF',
    iconComponent: BrandIconNotion,
    defaultProfiles: [
      { label: 'Life Dashboard & Notes', color: '#94A3B8' },
      { label: 'Team Wiki & Roadmap', color: '#3B82F6' },
    ],
  },
  {
    id: 'linear',
    name: 'Linear',
    url: 'https://linear.app',
    category: 'Productivity',
    color: '#5E6AD2',
    iconComponent: BrandIconLinear,
    defaultProfiles: [
      { label: 'Product Sprint Team', color: '#8B5CF6' },
      { label: 'Open Source Backlog', color: '#06B6D4' },
    ],
  },
  {
    id: 'jira',
    name: 'Jira',
    url: 'https://jira.atlassian.com',
    category: 'Productivity',
    color: '#0052CC',
    iconComponent: BrandIconJira,
    defaultProfiles: [
      { label: 'Engineering Board', color: '#3B82F6' },
      { label: 'Support & Ops Tickets', color: '#F59E0B' },
    ],
  },
  {
    id: 'trello',
    name: 'Trello',
    url: 'https://trello.com',
    category: 'Productivity',
    color: '#0079BF',
    iconComponent: BrandIconTrello,
    defaultProfiles: [
      { label: 'Personal Kanban', color: '#06B6D4' },
      { label: 'Marketing Pipeline', color: '#10B981' },
    ],
  },
  {
    id: 'asana',
    name: 'Asana',
    url: 'https://app.asana.com',
    category: 'Productivity',
    color: '#F06A6A',
    iconComponent: BrandIconAsana,
    defaultProfiles: [
      { label: 'Cross-functional Projects', color: '#EF4444' },
      { label: 'Daily To-Do List', color: '#EC4899' },
    ],
  },

  // --- AI & Dev ---
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    category: 'AI & Dev',
    color: '#10A37F',
    iconComponent: BrandIconChatGPT,
    defaultProfiles: [
      { label: 'Personal Pro Subscription', color: '#10B981' },
      { label: 'Team Enterprise Workspace', color: '#3B82F6' },
    ],
  },
  {
    id: 'claude',
    name: 'Claude AI',
    url: 'https://claude.ai',
    category: 'AI & Dev',
    color: '#D97706',
    iconComponent: BrandIconClaude,
    defaultProfiles: [
      { label: 'Coding & Research (@anthropic)', color: '#F59E0B' },
      { label: 'Writing & Strategy', color: '#8B5CF6' },
    ],
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    url: 'https://www.perplexity.ai',
    category: 'AI & Dev',
    color: '#20B2AA',
    iconComponent: BrandIconPerplexity,
    defaultProfiles: [
      { label: 'Deep Research Pro', color: '#06B6D4' },
      { label: 'Quick Fact Check', color: '#10B981' },
    ],
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com',
    category: 'AI & Dev',
    color: '#8B5CF6',
    iconComponent: BrandIconGitHub,
    defaultProfiles: [
      { label: 'Personal Open Source (@user)', color: '#8B5CF6' },
      { label: 'Work Enterprise (@corp-org)', color: '#3B82F6' },
    ],
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    url: 'https://gitlab.com',
    category: 'AI & Dev',
    color: '#FC6D26',
    iconComponent: BrandIconGitLab,
    defaultProfiles: [
      { label: 'Self-hosted DevOps Instance', color: '#F59E0B' },
      { label: 'Cloud Repositories', color: '#EF4444' },
    ],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    url: 'https://vercel.com',
    category: 'AI & Dev',
    color: '#FFFFFF',
    iconComponent: BrandIconVercel,
    defaultProfiles: [
      { label: 'Hobby Deployments', color: '#94A3B8' },
      { label: 'Production Enterprise Team', color: '#3B82F6' },
    ],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    url: 'https://supabase.com/dashboard',
    category: 'AI & Dev',
    color: '#3ECF8E',
    iconComponent: BrandIconSupabase,
    defaultProfiles: [
      { label: 'Production DB Cluster', color: '#10B981' },
      { label: 'Staging / Local Emulators', color: '#F59E0B' },
    ],
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    url: 'https://gemini.google.com',
    category: 'AI & Dev',
    color: '#4E80EE',
    iconComponent: BrandIconGemini,
    defaultProfiles: [
      { label: 'user.personal@gmail.com', color: '#4E80EE' },
      { label: 'work.corp@google.com', color: '#10B981' },
    ],
  },

  // --- Social & Media ---
  {
    id: 'twitter_classic',
    name: 'Twitter (Classic)',
    url: 'https://twitter.com',
    category: 'Social & Media',
    color: '#1DA1F2',
    iconComponent: BrandIconTwitter,
    defaultProfiles: [
      { label: '@personal_handle', color: '#1DA1F2' },
      { label: '@creator_account', color: '#06B6D4' },
    ],
  },
  {
    id: 'x_twitter',
    name: 'X (Twitter)',
    url: 'https://x.com',
    category: 'Social & Media',
    color: '#38BDF8',
    iconComponent: BrandIconX,
    defaultProfiles: [
      { label: 'Personal Tech Handle', color: '#3B82F6' },
      { label: 'Company Brand Announcement', color: '#06B6D4' },
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://facebook.com',
    category: 'Social & Media',
    color: '#1877F2',
    iconComponent: BrandIconFacebook,
    defaultProfiles: [
      { label: 'Personal Friends & Family', color: '#1877F2' },
      { label: 'Business Ads & Page Admin', color: '#3B82F6' },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com',
    category: 'Social & Media',
    color: '#00F2FE',
    iconComponent: BrandIconTikTok,
    defaultProfiles: [
      { label: 'Personal FYP Viewer', color: '#00F2FE' },
      { label: 'Creator Studio Channel', color: '#FE2C55' },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    category: 'Social & Media',
    color: '#E1306C',
    iconComponent: BrandIconInstagram,
    defaultProfiles: [
      { label: 'Personal Photo Feed', color: '#EC4899' },
      { label: 'Brand / Creator Account', color: '#F59E0B' },
    ],
  },
  {
    id: 'reddit',
    name: 'Reddit',
    url: 'https://www.reddit.com',
    category: 'Social & Media',
    color: '#FF4500',
    iconComponent: BrandIconReddit,
    defaultProfiles: [
      { label: 'Main Feed (Tech / Programming)', color: '#EF4444' },
      { label: 'Gaming & Memes Alt', color: '#F59E0B' },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://youtube.com',
    category: 'Social & Media',
    color: '#FF0000',
    iconComponent: BrandIconYouTube,
    defaultProfiles: [
      { label: 'Personal Premium Account', color: '#EF4444' },
      { label: 'Creator Studio Channel', color: '#3B82F6' },
    ],
  },
  {
    id: 'spotify',
    name: 'Spotify Web',
    url: 'https://open.spotify.com',
    category: 'Social & Media',
    color: '#1DB954',
    iconComponent: BrandIconSpotify,
    defaultProfiles: [
      { label: 'Personal Daily Mix', color: '#10B981' },
      { label: 'Family Duo / Shared Plan', color: '#06B6D4' },
    ],
  },
  {
    id: 'netflix',
    name: 'Netflix',
    url: 'https://www.netflix.com',
    category: 'Social & Media',
    color: '#E50914',
    iconComponent: BrandIconNetflix,
    defaultProfiles: [
      { label: 'Personal Watchlist', color: '#EF4444' },
      { label: 'Family Profile', color: '#8B5CF6' },
    ],
  },
  {
    id: 'twitch',
    name: 'Twitch',
    url: 'https://www.twitch.tv',
    category: 'Social & Media',
    color: '#9146FF',
    iconComponent: BrandIconTwitch,
    defaultProfiles: [
      { label: 'Viewer Subscriptions', color: '#8B5CF6' },
      { label: 'Broadcaster Streamer ID', color: '#EC4899' },
    ],
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    url: 'https://www.pinterest.com',
    category: 'Social & Media',
    color: '#BD081C',
    iconComponent: BrandIconPinterest,
    defaultProfiles: [
      { label: 'Design Moodboards & Architecture', color: '#EF4444' },
      { label: 'Lifestyle Inspiration', color: '#EC4899' },
    ],
  },

  // --- Design & Tools ---
  {
    id: 'figma',
    name: 'Figma',
    url: 'https://www.figma.com',
    category: 'Design & Tools',
    color: '#F24E1E',
    iconComponent: BrandIconFigma,
    defaultProfiles: [
      { label: 'Personal UI/UX Portfolio', color: '#EC4899' },
      { label: 'Design System Enterprise', color: '#3B82F6' },
    ],
  },
  {
    id: 'canva',
    name: 'Canva',
    url: 'https://www.canva.com',
    category: 'Design & Tools',
    color: '#00C4CC',
    iconComponent: BrandIconCanva,
    defaultProfiles: [
      { label: 'Social Graphics (Pro)', color: '#06B6D4' },
      { label: 'Brand Templates Team', color: '#8B5CF6' },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com',
    category: 'Design & Tools',
    color: '#0A66C2',
    iconComponent: BrandIconLinkedIn,
    defaultProfiles: [
      { label: 'Executive Professional Profile', color: '#3B82F6' },
      { label: 'Recruiting / Talent Manager', color: '#10B981' },
    ],
  },
  {
    id: 'gmeet',
    name: 'Google Meet',
    url: 'https://meet.google.com',
    category: 'Design & Tools',
    color: '#00832D',
    iconComponent: BrandIconGoogleMeet,
    defaultProfiles: [
      { label: 'user.personal@gmail.com', color: '#10B981' },
      { label: 'founder@company.com', color: '#3B82F6' },
    ],
  },
  {
    id: 'zoom',
    name: 'Zoom Web',
    url: 'https://zoom.us',
    category: 'Design & Tools',
    color: '#2D8CFF',
    iconComponent: BrandIconZoom,
    defaultProfiles: [
      { label: 'Client Video Rooms', color: '#3B82F6' },
      { label: 'Internal Standup Calls', color: '#06B6D4' },
    ],
  },
  {
    id: 'stripe',
    name: 'Stripe Dashboard',
    url: 'https://dashboard.stripe.com',
    category: 'Design & Tools',
    color: '#635BFF',
    iconComponent: BrandIconStripe,
    defaultProfiles: [
      { label: 'Live Production Payments', color: '#8B5CF6' },
      { label: 'Test Mode Sandbox', color: '#F59E0B' },
    ],
  },
  {
    id: 'uber',
    name: 'Uber',
    url: 'https://m.uber.com',
    category: 'Design & Tools',
    color: '#000000',
    iconComponent: BrandIconUber,
    defaultProfiles: [
      { label: 'Personal Rides & Eats', color: '#3B82F6' },
      { label: 'Uber for Business Corporate', color: '#10B981' },
    ],
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    url: 'https://www.airbnb.com',
    category: 'Design & Tools',
    color: '#FF5A5F',
    iconComponent: BrandIconAirbnb,
    defaultProfiles: [
      { label: 'Guest Vacation Booking', color: '#FF5A5F' },
      { label: 'Host Dashboard & Listings', color: '#F59E0B' },
    ],
  },
  {
    id: 'amazon',
    name: 'Amazon',
    url: 'https://www.amazon.com',
    category: 'Design & Tools',
    color: '#FF9900',
    iconComponent: BrandIconAmazon,
    defaultProfiles: [
      { label: 'Personal Prime Orders', color: '#FF9900' },
      { label: 'Seller Central Dashboard', color: '#3B82F6' },
    ],
  },
  {
    id: 'apple',
    name: 'Apple iCloud',
    url: 'https://www.icloud.com',
    category: 'Design & Tools',
    color: '#A2AAAD',
    iconComponent: BrandIconApple,
    defaultProfiles: [
      { label: 'personal.appleid@icloud.com', color: '#A2AAAD' },
      { label: 'developer@apple.corp', color: '#3B82F6' },
    ],
  },
];

