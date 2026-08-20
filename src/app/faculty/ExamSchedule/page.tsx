"use client";
import React from 'react';
import DashboardCard from '@/components/Faculty/ExamSchedule/DashboardCard';
import { ArrowLeftIcon, SearchCalendarIcon, SettingsIcon } from '@/components/Faculty/ExamSchedule/icons';
import './ExamSchedule.css';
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
      
      <button
        onClick={handleBackClick}
        className="fixed top-6 left-6 sm:top-8 sm:left-8 z-20 group flex items-center gap-3 text-slate-400 hover:text-cyan-300 transition-colors duration-300 cursor-pointer"
        aria-label="Go back"
      >
        <div className="w-10 h-10 p-2 bg-slate-900/50 backdrop-blur-sm border-2 border-slate-600 group-hover:border-cyan-400 group-hover:bg-cyan-400/10 rounded-full transition-all duration-300">
          <ArrowLeftIcon />
        </div>
      </button>

      <main className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-8 font-sans">
        <div className="w-full max-w-5xl bg-slate-900/50 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 animate-slide-in-up">
          
          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-100">
              EXAM SCHEDULE
            </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <DashboardCard
              icon={<SearchCalendarIcon />}
              title="View schedule"
              description="View the Exam schedules For All Department and Years"
              onClick={() => handleCardClick('View schedule')}
            />
            <DashboardCard
              icon={<SettingsIcon />}
              title="Change Schedules"
              description="Change All Department and Years Schedules"
              onClick={() => handleCardClick('Change Schedules')}
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default App;