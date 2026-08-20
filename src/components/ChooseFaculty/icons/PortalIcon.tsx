
import React from 'react';

export const PortalIcon: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="portal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a5b4fc'}} />
                <stop offset="100%" style={{stopColor: '#818cf8'}} />
            </linearGradient>
        </defs>
        <path d="M12.3788 2.36133L21.3169 8.0195C21.7243 8.27202 22 8.70884 22 9.18182V14.8182C22 15.2912 21.7243 15.728 21.3169 15.9805L12.3788 21.6387C12.1481 21.7839 11.8519 21.7839 11.6212 21.6387L2.68307 15.9805C2.27568 15.728 2 15.2912 2 14.8182V9.18182C2 8.70884 2.27568 8.27202 2.68307 8.0195L11.6212 2.36133C11.8519 2.21612 12.1481 2.21612 12.3788 2.36133Z" stroke="url(#portal-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 11L12 14L17 11" stroke="url(#portal-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 21.4998V14" stroke="url(#portal-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);