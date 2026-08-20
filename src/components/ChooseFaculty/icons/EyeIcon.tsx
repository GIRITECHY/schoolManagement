import React from 'react';

export const EyeIcon: React.FC = () => (
    <div className="icon-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" className="icon-svg" fill="none" viewBox="0 0 24 24" strokeWidth="2">
            <defs>
                <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: 'var(--color-indigo-300)'}} />
                    <stop offset="100%" style={{stopColor: 'var(--color-indigo-400)'}} />
                </linearGradient>
            </defs>
            <path stroke="url(#icon-gradient)" strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke="url(#icon-gradient)" strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
    </div>
);