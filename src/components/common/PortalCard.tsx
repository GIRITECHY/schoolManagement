import React from "react";

export interface PortalCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  to: string;
  color: "blue" | "green" | "purple" | "pink";
}

const colorSchemes = {
  blue: {
    cardBg: "bg-slate-900/80 hover:bg-slate-800/90 border-cyan-500/30 hover:border-cyan-400 shadow-cyan-950/50",
    iconBg: "bg-cyan-500/10 border border-cyan-500/30",
    iconText: "text-cyan-400",
    button: "bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 shadow-cyan-600/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]",
  },
  green: {
    cardBg: "bg-slate-900/80 hover:bg-slate-800/90 border-emerald-500/30 hover:border-emerald-400 shadow-emerald-950/50",
    iconBg: "bg-emerald-500/10 border border-emerald-500/30",
    iconText: "text-emerald-400",
    button: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-600/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]",
  },
  purple: {
    cardBg: "bg-slate-900/80 hover:bg-slate-800/90 border-purple-500/30 hover:border-purple-400 shadow-purple-950/50",
    iconBg: "bg-purple-500/10 border border-purple-500/30",
    iconText: "text-purple-400",
    button: "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-600/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]",
  },
  pink: {
    cardBg: "bg-slate-900/80 hover:bg-slate-800/90 border-pink-500/30 hover:border-pink-400 shadow-pink-950/50",
    iconBg: "bg-pink-500/10 border border-pink-500/30",
    iconText: "text-pink-400",
    button: "bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 shadow-pink-600/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.25)]",
  },
};

export const PortalCard: React.FC<PortalCardProps> = ({
  icon,
  title,
  description,
  to,
  color,
}) => {
  const scheme = colorSchemes[color];

  return (
    <div
      className={`group relative rounded-2xl shadow-xl p-8 flex flex-col items-center text-center transform hover:-translate-y-2 transition-all duration-300 ease-out border backdrop-blur-md ${scheme.cardBg} ${scheme.glow}`}
    >
      <div
        className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 ${scheme.iconBg}`}
      >
        <div className={`w-10 h-10 flex items-center justify-center ${scheme.iconText}`}>
          {icon}
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mt-6 mb-2 tracking-wide group-hover:text-cyan-300 transition-colors duration-200">
        {title}
      </h3>

      <p className="text-slate-300 mb-6 text-sm flex-grow leading-relaxed">
        {description}
      </p>

      <a
        href={to}
        className={`w-full py-3 px-4 rounded-xl text-white font-bold tracking-wider shadow-lg transition-all duration-300 hover:shadow-xl active:scale-[0.98] ${scheme.button}`}
        aria-label={`Login to ${title}`}
        role="button"
      >
        ENTER PORTAL
      </a>
    </div>
  );
};

export default PortalCard;
