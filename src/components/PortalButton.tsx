import React from 'react';

interface PortalButtonProps {
    icon: React.ReactNode;
    label: string;
    to?: string;
    className?: string;
}

const PortalButton: React.FC<PortalButtonProps> = ({ icon, label, to = '#', className }) => {
    return (
        <a href={to} className={`bg-gray-800/50 backdrop-blur-sm border border-cyan-400/20 rounded-2xl p-4 flex flex-col items-center justify-center text-center text-white font-medium hover:bg-cyan-400/20 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] aspect-video ${className}`}>
            <div className="flex-grow flex items-center justify-center">
                {icon}
            </div>
            <span className="text-sm mt-2 flex-shrink-0">{label}</span>
        </a>
    );
};

export default PortalButton;
