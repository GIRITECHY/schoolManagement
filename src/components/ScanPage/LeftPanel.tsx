import React from 'react';

// --- Component: LeftPanel ---
interface LeftPanelProps {
  scanStatus: 'idle' | 'loading' | 'success' | 'error';
  studentName: string | null;
}

const LeftPanel: React.FC<LeftPanelProps> = ({ scanStatus, studentName }) => {

  const statusContent: Record<typeof scanStatus, React.ReactNode> = {
    idle: (
      <span className="text-3xl text-cyan-500/80 font-medium tracking-widest animate-pulse">
        SCAN YOUR ID
      </span>
    ),
    loading: (
      <span className="text-3xl text-yellow-400/80 font-medium tracking-widest animate-pulse">
        PLEASE WAIT...
      </span>
    ),
    success: (
      <div className="animate-fade-in text-center">
        <h2 className="text-5xl font-bold text-cyan-300 tracking-wider [text-shadow:0_0_10px_theme(colors.cyan.300/0.5)]">
          WELCOME
        </h2>
        <p className="mt-4 text-3xl text-gray-300 font-medium">{studentName}</p>
      </div>
    ),
    error: (
       <div className="animate-fade-in text-center">
        <h2 className="text-4xl font-bold text-red-400 tracking-wider [text-shadow:0_0_10px_theme(colors.red.400/0.5)]">
          NOT FOUND
        </h2>
        <p className="mt-2 text-lg text-gray-500">Please try again.</p>
      </div>
    )
  };

  return (
    <div className="w-1/2 h-full flex flex-col items-center justify-center p-12 border-r border-gray-700 bg-gradient-to-br from-gray-800/50 to-gray-900/50">
      <div className="w-full max-w-lg h-80 bg-gray-900/80 backdrop-blur-sm rounded-xl flex items-center justify-center text-center border-2 border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.2)] transition-all duration-300">
        {statusContent[scanStatus]}
      </div>
    </div>
  );
};

export default LeftPanel;