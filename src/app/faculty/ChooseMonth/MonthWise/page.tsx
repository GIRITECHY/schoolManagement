"use client";
export const dynamic = "force-dynamic";
import React, { useRef, useState } from 'react';
import AttendanceTable, { AttendanceTableHandle } from '@/components/Faculty/ChooseMonth/MonthWise/AttendanceTable';
import './MonthWise.css';
import { useSearchParams } from 'next/navigation';
const App: React.FC = () => {
  const attendanceTableRef = useRef<AttendanceTableHandle>(null);
  const [isSaving, setIsSaving] = useState(false);
  const searchParams = useSearchParams();
  const handleSaveClick = async () => {
    if (attendanceTableRef.current) {
      setIsSaving(true);
      try {
        await attendanceTableRef.current.save();
        // A success notification could be shown here in a real app
      } catch (error) {
        // An error notification could be shown here
        console.error("Save failed in App component:", error);
      } finally {
        setIsSaving(false);
      }
    }
  };
  const yearSelected = searchParams.get("year") as string;
  const departmentSelected = searchParams.get("department") as string;
  const sectionSelected = searchParams.get("section") as string;
  return (
    <div className="h-screen flex flex-col bg-gray-900 text-gray-200 font-sans bg-gradient-to-br from-gray-900 to-slate-800">
      <header className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-700 shadow-lg shrink-0">
        <div className="flex-1">
          <a href='/faculty/ChooseMonth'><button className="text-gray-400 hover:text-white transition-colors" aria-label="Go back">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button></a>
        </div>
        <div className="flex-1 text-center">
          <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Month Attendance
          </h1>
        </div>
        <div className="flex-1 flex justify-end">
           <button 
              onClick={handleSaveClick}
              disabled={isSaving}
              className="bg-teal-500 hover:bg-teal-400 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-md shadow-teal-500/30 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSaving ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                'Save Attendance'
              )}
            </button>
        </div>
      </header>
      <main className="flex-grow overflow-hidden p-6 sm:p-8">
        <AttendanceTable yearSelected={yearSelected} departmentSelected={departmentSelected} sectionSelected={sectionSelected} ref={attendanceTableRef} />
      </main>
      <footer className="text-center p-3 text-gray-500 text-sm border-t border-gray-700 shrink-0">
        <p></p>
      </footer>
    </div>
  );
};

import { Suspense } from "react";

const FacultyMonthWiseWrapper: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <App />
    </Suspense>
  );
};

export default FacultyMonthWiseWrapper;