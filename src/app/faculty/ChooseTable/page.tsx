"use client";
import React from 'react';
import DashboardCard from '@/components/Faculty/ChooseTable/DashboardCard';
import { ArrowLeftIcon, CalendarIcon, ClockIcon } from '@/components/Faculty/ChooseTable/icons';
import './ChooseTable.css';
const App: React.FC = () => {
  const handleCardClick = (title: string) => {
    alert(`Navigating to ${title}... (Not implemented)`);
  };

  const handleBackClick = () => {
    alert('Back button clicked. (Not implemented)');
  };

  return (
    <>
      <div className="animated-bg"></div>
      <main className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-8 font-sans">
        <div className="w-full max-w-5xl bg-slate-900/50 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 animate-slide-in-up">
          
          <header className="relative flex items-center justify-between mb-10">
            <button
              onClick={handleBackClick}
              className="group flex items-center gap-3 text-slate-400 hover:text-cyan-300 transition-colors duration-300 cursor-pointer"
              aria-label="Go back"
            >
              <div className="w-10 h-10 p-2 border-2 border-slate-600 group-hover:border-cyan-400 group-hover:bg-cyan-400/10 rounded-full transition-all duration-300">
                <ArrowLeftIcon />
              </div>
            </button>
            
            <div className="text-center absolute left-1/2 -translate-x-1/2">
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-100">
                  CHOOSE
                </h1>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <DashboardCard
              icon={<CalendarIcon />}
              title="Academic Calender"
              description="View the academic calendar, including holidays and exam schedules."
              onClick={() => handleCardClick('Academic Calender')}
            />
            <DashboardCard
              icon={<ClockIcon />}
              title="Time table"
              description="Add and view the detailed Student timetable"
              onClick={() => handleCardClick('Time table')}
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default App;