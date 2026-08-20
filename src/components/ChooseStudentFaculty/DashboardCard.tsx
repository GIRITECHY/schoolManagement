import React from 'react';

interface DashboardCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ icon, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer transition-all duration-300 hover:-translate-y-2"
      // FIX: Cast style object to React.CSSProperties to allow for custom CSS properties.
      style={{'--orange-glow': '#ff4500'} as React.CSSProperties}
    >
      {/* Fiery Hover Glow */}
      <div className="absolute -inset-1 bg-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
           style={{ boxShadow: '0 0 25px 5px var(--orange-glow)' }}>
      </div>
      
      {/* Persistent Neon Border */}
      <div className="relative p-[2px] bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl h-full">
        <div className="bg-slate-900 rounded-[10px] p-6 h-full flex flex-col items-start">
          
          {/* Icon */}
          <div className="mb-4">
            <div className="w-14 h-14 bg-slate-800 border-2 border-cyan-400 rounded-full flex items-center justify-center text-cyan-300 transition-all duration-300 group-hover:shadow-[0_0_15px_#00ffff]">
              <div className="w-8 h-8">
                {icon}
              </div>
            </div>
          </div>

          {/* Title with animated underline */}
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            <span className="relative animated-underline">{title}</span>
          </h2>
          
          {/* Description */}
          <p className="text-slate-400 leading-relaxed flex-grow">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
