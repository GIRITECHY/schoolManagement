import React from 'react';

export const ChevronLeftIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="icon-svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
         <defs>
            <linearGradient id="chevron-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: 'var(--color-indigo-400)'}} />
                <stop offset="100%" style={{stopColor: '#a855f7'}} />
            </linearGradient>
        </defs>
        <path stroke="url(#chevron-gradient)" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);