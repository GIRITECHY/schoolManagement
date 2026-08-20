"use client";
export const dynamic = "force-dynamic";
import React, { useState, useEffect } from 'react';
import AttendanceTable from '@/components/student/monthwise/AttendanceTable';
import './monthwise.css';
import { useSearchParams } from "next/navigation";
import { getDoc, setDoc, doc } from "firebase/firestore";
import { db } from "@/utils/firebase/firebaseconfig";
// Hardcoded data for a single student
type AttendanceRecord = {
  [date: string]: boolean[];
};
interface StudentDetailsDB{
  id: Number;
  studentName : string;
  regNo: string;
  attendance: AttendanceRecord;
}
interface StudentDetails { 
  id: Number;
  name: string; 
  registerNumber: string;
  attendance:  AttendanceRecord;
};
const initialStudentData: StudentDetails = {
  id: 1,
  name: '',
  registerNumber: '',
  attendance: {},
};

const App: React.FC = () => {
  // Default to Jan 2025 to show the pre-filled data
  const [currentDate, setCurrentDate] = useState(new Date('2025-01-15'));
  const [student, setStudent] = useState<StudentDetails>(initialStudentData);
  const [attendance, setAttendance] = useState<boolean[][]>([]);
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");
  const [collecEmail, setCollecEmail] = useState<string | null>(null);
  useEffect(()=>{
      setCollecEmail(localStorage.getItem("studentSchoolEmail"));
      console.log(collecEmail);
    });
    if (!currentUID) {
      setStudent(initialStudentData);
    }
    useEffect(() => {
      const fetchItems = async () => {
        try {
          const docRef = doc(db, String(collecEmail), String(currentUID));
          const docSnap = await getDoc(docRef);
          const data = docSnap.data() as StudentDetailsDB;
          console.log("Document data:", data);
          setStudent({
            id: 1,
            name: data?.studentName as string,
            registerNumber: data?.regNo as string,
            attendance: data?.attendance as AttendanceRecord,
          });
        } catch (error) {
          console.error("Error fetching faculty:", error);
        }
      };
      fetchItems();
      }, [collecEmail]);
  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const studentData = student; // Directly use the single student data

    const monthAttendance = Array.from({ length: daysInMonth }, (_, dayIndex) => {
      const day = dayIndex + 1;
      // Format date as YYYY-MM-DD to match keys in the student data
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      // Use predefined attendance if it exists, otherwise default to all absent
      return studentData.attendance[dateKey] || Array(8).fill(false);
    });
    
    setAttendance(monthAttendance);
  }, [currentDate]);

  const handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(parseInt(event.target.value, 10));
    setCurrentDate(newDate);
  };

  const handleYearChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(currentDate);
    const year = parseInt(event.target.value, 10);
    if (!isNaN(year) && year >= 2000 && year <= 2100) {
      newDate.setFullYear(year);
      setCurrentDate(newDate);
    }
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();


  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i,
    name: new Date(0, i).toLocaleString('default', { month: 'long' })
  }));

  // Calculate summary stats
  let workingDays = 0;
  let presentDays = 0;
  let absentDays = 0;
  let presentPeriods = 0;

  for (let dayIndex = 0; dayIndex < daysInMonth; dayIndex++) {
    const date = new Date(year, month, dayIndex + 1);
    if (date.getDay() !== 0) { // Not a Sunday
      workingDays++;
      const dayAttendance = attendance[dayIndex];
      if (dayAttendance) {
        // A day is present if the first period is attended
        if (dayAttendance[0]) {
          presentDays++;
        } else {
          absentDays++;
        }
        presentPeriods += dayAttendance.filter(Boolean).length;
      } else {
        // if no attendance data for a working day, it's all absent.
        absentDays++;
      }
    }
  }

  const totalPeriods = workingDays * 8;
  const absentPeriods = totalPeriods - presentPeriods;
  const attendancePercentage = totalPeriods > 0 ? ((presentPeriods / totalPeriods) * 100).toFixed(2) : '0.00';

  // Determine performance
  let performance = 'BAD';
  let performanceClasses = {
    container: 'bg-red-500/20 border-red-400/50',
    text: 'text-red-400'
  };

  const percentageNum = parseFloat(attendancePercentage);
  if (percentageNum >= 90) {
    performance = 'EXCELLENT';
    performanceClasses = {
      container: 'bg-teal-500/20 border-teal-400/50',
      text: 'text-teal-400'
    };
  } else if (percentageNum >= 70) {
    performance = 'GOOD';
    performanceClasses = {
      container: 'bg-blue-500/20 border-blue-400/50',
      text: 'text-blue-400'
    };
  }


  return (
    <div className="min-h-screen text-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="relative mb-8 text-center">
           <button
            onClick={() => window.history.back()}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-700/50 transition-colors duration-200"
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white pb-2" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.3)' }}>
              Month Wise Attendance
            </h1>
            <p className="mt-2 text-lg text-gray-200">
              {monthName} {year}
            </p>
          </div>
        </header>

        <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
          <div>
            <label htmlFor="register-number-display" className="sr-only">Register Number</label>
            <div
              id="register-number-display"
              className="bg-gray-800/80 border border-gray-600 text-white text-sm rounded-lg block w-40 p-2.5 text-center"
              aria-label="Register Number"
            >
              {student.registerNumber}
            </div>
          </div>
          <div>
            <label htmlFor="month-select" className="sr-only">Select Month</label>
            <select
              id="month-select"
              value={currentDate.getMonth()}
              onChange={handleMonthChange}
              className="bg-gray-800/80 border border-gray-600 text-white text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500 block w-full p-2.5"
              aria-label="Select month"
            >
              {months.map(m => (
                <option key={m.value} value={m.value}>{m.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="year-input" className="sr-only">Enter Year</label>
            <input
              id="year-input"
              type="number"
              value={year}
              onChange={handleYearChange}
              className="bg-gray-800/80 border border-gray-600 text-white text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500 block w-40 p-2.5"
              aria-label="Enter year"
              min="2000"
              max="2100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-center">
          <div className="bg-green-500/20 backdrop-blur-sm p-4 rounded-xl border border-green-400/50">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Present Days</h3>
            <p className="text-3xl font-bold text-green-400">{presentDays}</p>
          </div>
          <div className="bg-red-500/20 backdrop-blur-sm p-4 rounded-xl border border-red-400/50">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Absent Days</h3>
            <p className="text-3xl font-bold text-red-400">{absentDays}</p>
          </div>
           <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Total Days</h3>
            <p className="text-3xl font-bold text-white">{workingDays}</p>
          </div>
          <div className="bg-teal-500/20 backdrop-blur-sm p-4 rounded-xl border border-teal-400/50">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Attendance %</h3>
            <p className="text-3xl font-bold text-teal-400">{attendancePercentage}%</p>
          </div>
          <div className="bg-green-500/20 backdrop-blur-sm p-4 rounded-xl border border-green-400/50">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Present Periods</h3>
            <p className="text-3xl font-bold text-green-400">{presentPeriods}</p>
          </div>
           <div className="bg-red-500/20 backdrop-blur-sm p-4 rounded-xl border border-red-400/50">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Absent Periods</h3>
            <p className="text-3xl font-bold text-red-400">{absentPeriods}</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700">
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Total Periods</h3>
            <p className="text-3xl font-bold text-white">{totalPeriods}</p>
          </div>
           <div className={`backdrop-blur-sm p-4 rounded-xl border ${performanceClasses.container}`}>
            <h3 className="text-sm font-semibold text-gray-400 uppercase">Performance</h3>
            <p className={`text-3xl font-bold ${performanceClasses.text}`}>{performance}</p>
          </div>
        </div>


        <main>
          <AttendanceTable 
            currentDate={currentDate} 
            attendance={attendance} 
          />
        </main>
      </div>
    </div>
  );
};

import { Suspense } from "react";

const StudentMonthwiseWrapper: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <App />
    </Suspense>
  );
};

export default StudentMonthwiseWrapper;