import React from "react";

export interface PortalLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}

export const PortalLayout: React.FC<PortalLayoutProps> = ({
  title,
  subtitle,
  children,
  maxWidth = "max-w-md",
}) => {
  return (
    <div className="bg-[#0b141a] min-h-screen flex items-center justify-center p-4 selection:bg-[#4fdee5] selection:text-[#0b141a]">
      <div className={`relative w-full ${maxWidth}`}>
        <div className="relative w-full bg-[#11222d] border border-[#4fdee5]/20 rounded-[16px] p-8 md:p-12 shadow-2xl shadow-cyan-950/50">
          <div className="text-center mb-8">
            <h1 className="text-white text-3xl font-extrabold tracking-wider bg-gradient-to-r from-sky-400 to-[#4fdee5] bg-clip-text text-transparent">
              {title}
            </h1>
            {subtitle && (
              <h2 className="text-slate-300 text-lg font-medium tracking-wider mt-2">
                {subtitle}
              </h2>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default PortalLayout;
