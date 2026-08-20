import React from 'react';

// --- Component: RightPanel ---
const RightPanel: React.FC = () => {
  return (
    <div className="w-1/2 h-full flex flex-col items-center justify-center p-12 bg-gradient-to-bl from-gray-800/50 to-gray-900/50">
      <div className="
        w-full max-w-lg h-80 bg-gray-900/80 backdrop-blur-sm rounded-xl flex items-center justify-center
        border-2 transition-all duration-500 relative overflow-hidden
        animate-pulse-glow
      ">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-cyan-400/80 shadow-[0_0_10px_2px_theme(colors.cyan.400)] animate-scan-line" />
        <div className="transition-opacity duration-300 opacity-30">
          <img 
            src="./barcodeIMG.png" 
            alt="Barcode Scanner"
            className="w-48 h-48 object-contain"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(RightPanel);