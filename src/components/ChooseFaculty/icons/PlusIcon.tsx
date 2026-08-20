import React from 'react';

export const PlusIcon: React.FC = () => (
    <div className="icon-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" className="icon-svg" fill="none" viewBox="0 0 24 24" strokeWidth="2">
            <defs>
                <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: 'var(--color-indigo-300)'}} />
                    <stop offset="100%" style={{stopColor: 'var(--color-indigo-400)'}} />
                </linearGradient>
            </defs>
            <path stroke="url(#icon-gradient)" strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    </div>
);