"use client";
import React from 'react';
import DashboardCard from '@/components/ChooseStudent/DashboardCard';
import { UsersIcon, UserPlusIcon, ArrowLeftIcon } from '@/components/ChooseStudent/icons';
import './ChooseStudent.css';
const App: React.FC = () => {
  const handleCardClick = (title: string) => {
  };

  const handleBackClick = () => {
    
  };

  return (
    <>
      <div className="animated-bg"></div>
      <main className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-8 font-sans">
        <div className="w-full max-w-5xl bg-slate-900/50 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 animate-slide-in-up">
          
          <header className="relative flex items-center justify-between mb-10">
            <a href='/admin'>
            <button
              onClick={handleBackClick}
              className="group flex items-center gap-3 text-slate-400 hover:text-cyan-300 transition-colors duration-300 cursor-pointer"
              aria-label="Go back"
            >
              <div className="w-10 h-10 p-2 border-2 border-slate-600 group-hover:border-cyan-400 group-hover:bg-cyan-400/10 rounded-full transition-all duration-300">
                <ArrowLeftIcon />
              </div>
            </button>
            </a>
            <div className="text-center absolute left-1/2 -translate-x-1/2">
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-100">
                  Student Portal
                </h1>
                <p className="text-slate-400 text-lg">
                  Next-Gen Management Interface
                </p>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <a href='/admin/ChooseStudent/StudentDetails'>
            <DashboardCard
              icon={<UsersIcon />}
              title="View / Edit Student"
              description="Browse, search, and manage existing student profiles and records."
              onClick={() => handleCardClick('View / Edit Student')}
            /></a>
            <a href='/admin/ChooseStudent/StudentForm'>
            <DashboardCard
              icon={<UserPlusIcon />}
              title="Add Student"
              description="Enroll a new student by filling out their details and assigning them to courses."
              onClick={() => handleCardClick('Add Student')}
            />
            </a>
          </div>
        </div>
      </main>
    </>
  );
};

export default App;
