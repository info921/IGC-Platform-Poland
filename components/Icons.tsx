import React from 'react';

export const DiamondIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 9L12 22L22 9L12 2Z" fill="url(#blue-gradient)" stroke="white" strokeWidth="0.5"/>
    <path d="M2 9L22 9" stroke="white" strokeOpacity="0.5" strokeWidth="0.5"/>
    <path d="M12 2L12 22" stroke="white" strokeOpacity="0.5" strokeWidth="0.5"/>
    <path d="M7 5.5L17 5.5" stroke="white" strokeOpacity="0.3" strokeWidth="0.5"/>
    <defs>
      <linearGradient id="blue-gradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#60A5FA" />
        <stop offset="1" stopColor="#2563EB" />
      </linearGradient>
    </defs>
  </svg>
);

export const CoinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" fill="url(#gold-gradient)" stroke="#B45309" strokeWidth="2" />
    <circle cx="50" cy="50" r="35" fill="none" stroke="#B45309" strokeWidth="1" strokeDasharray="4 2"/>
    <text x="50" y="55" fontFamily="serif" fontSize="24" fontWeight="bold" fill="#78350F" textAnchor="middle">IGC</text>
    <defs>
      <linearGradient id="gold-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FCD34D" />
        <stop offset="0.5" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
  </svg>
);

export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
     <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="url(#red-gradient)" />
     <defs>
       <linearGradient id="red-gradient" x1="0" y1="0" x2="100%" y2="100%">
         <stop offset="0%" stopColor="#ec4899" />
         <stop offset="100%" stopColor="#db2777" />
       </linearGradient>
     </defs>
  </svg>
);
