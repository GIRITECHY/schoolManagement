"use client";
export const dynamic = "force-dynamic";
import React, { useState, useEffect } from "react";
import AttendanceTable from "./TodayAttendance";
import "./TodayAttendance.css";
import { useSearchParams } from "next/navigation";
import { Student, DailyStudentAttendance } from "./types";
import { db } from "@/utils/firebase/firebaseconfig";
import {
  getDocs,
  query,
  where,
  collection,
  updateDoc,
} from "firebase/firestore";

const App: React.FC = () => {
  const [students, setStudentsList] = useState<Student[]>([]);
  const currentDate =new Date() ;
  const day = currentDate.getDate();
  const month = currentDate.getMonth() + 1; // Add 1 for the actual month number
  const year = currentDate.getFullYear();

  const [dailyAttendance, setDailyAttendance] = useState<
    DailyStudentAttendance[]
  >([]);
  const searchParams = useSearchParams();
  const currentYear = searchParams.get("year");
  const currentDepartment = searchParams.get("department");
  const currentSection = searchParams.get("section");

  useEffect(() => {
    const fetchAndSetStudents = async () => {
      const collecEmail = localStorage.getItem("facultySchoolEmail");
      if (!collecEmail) {
        console.error("Faculty school email not found in localStorage.");
        return;
      }

      try {
        const q = query(
          collection(db, collecEmail),
          where("role", "==", "student")
        );

        const querySnapshot = await getDocs(q);

        const fetchedItems: Student[] = querySnapshot.docs.map((doc, index) => {
          const data = doc.data();
          return {
            id: index + 1, // Consider using a more stable ID if available
            name: data.studentName as string,
            registerNumber: data.regNo as string,
            attendance: data.attendance || {},
            uid: doc.id as string,
            department:data.department as string,
            section:data.section as string,
            studentYear:data.studentYear as string,
          };
        });
        const filteredStudents = fetchedItems.filter(student => {
          return (
            student.department === currentDepartment &&
            student.section === currentSection &&
            student.studentYear === currentYear
          );
        });
        setStudentsList(filteredStudents);
      } catch (error) {
        console.error("Error fetching students:", error);
      } 
    };

    fetchAndSetStudents();
  }, []);

  useEffect(() => {
    const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;

    const attendanceForDay = students.map((student) => ({
      id: student.id,
      name: student.name,
      registerNumber: student.registerNumber,
      attendance: student.attendance[dateKey] || Array(8).fill(false),
    }));

    setDailyAttendance(attendanceForDay);
  }, [students, year, month, day]);

  const handleAttendanceChange = (studentId: number, periodIndex: number) => {
    setDailyAttendance((prevAttendance) =>
      prevAttendance.map((student) => {
        if (student.id === studentId) {
          const newPeriods = [...student.attendance];
          // Determine the new state based on the clicked checkbox
          const isChecking = !newPeriods[periodIndex];

          // Rule 1: Clicking Period 1 toggles the whole morning session (P1-P5)
          if (periodIndex === 0) {
            for (let i = 0; i <= 4; i++) {
              newPeriods[i] = isChecking;
            }
          }
          // Rule 2: Clicking Period 6 toggles the whole afternoon session (P6-P8)
          else if (periodIndex === 5) {
            for (let i = 5; i <= 7; i++) {
              newPeriods[i] = isChecking;
            }
          }
          // Rule 3: Clicking any other period toggles only that period
          else {
            newPeriods[periodIndex] = isChecking;
          }

          return { ...student, attendance: newPeriods };
        }
        return student;
      })
    );
  };

  const handleSave = async () => {
    console.log(`Saving attendance for ${currentDate.toDateString()}`);
    console.log(dailyAttendance);

    const collecEmail = localStorage.getItem("facultySchoolEmail");
    if (!collecEmail) {
      console.error("Faculty school email not found in localStorage.");
      return;
    }

    const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;

    try {
      for (const studentAttendance of dailyAttendance) {
        const studentRef = collection(db, collecEmail);
        const q = query(
          studentRef,
          where("regNo", "==", studentAttendance.registerNumber)
        );
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docToUpdate = querySnapshot.docs[0];
          await updateDoc(docToUpdate.ref, {
            [`attendance.${dateKey}`]: studentAttendance.attendance,
          });
        }
      }
      alert("Attendance saved successfully!");
    } catch (error) {
      console.error("Error saving attendance:", error);
      alert("Failed to save attendance.");
    }
  };

  const monthName = currentDate.toLocaleString("en-US", { month: "long" });

  // Calculate summary stats
  const totalStudents = dailyAttendance.length;

  // A student is 'present' if they attended at least one period.
  const presentStudents = dailyAttendance.filter((student) =>
    student.attendance.some((isPresent) => isPresent)
  ).length;
  const absentStudents = totalStudents - presentStudents;

  // Calculate attendance percentage based on the number of present students
  const attendancePercentage =
    totalStudents > 0 ? (presentStudents / totalStudents) * 100 : 0;

  const getPerformance = () => {
    if (attendancePercentage > 90) {
      return {
        status: "EXCELLENT",
        cardClass: "bg-green-500/20 border-green-400/50",
        textClass: "text-green-400",
      };
    }
    if (attendancePercentage >= 70) {
      return {
        status: "GOOD",
        cardClass: "bg-yellow-500/20 border-yellow-400/50",
        textClass: "text-yellow-400",
      };
    }
    return {
      status: "BAD",
      cardClass: "bg-red-500/20 border-red-400/50",
      textClass: "text-red-400",
    };
  };

  const performance = getPerformance();

  return (
    <div className="min-h-screen text-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="relative mb-8 text-center">
          <button
            onClick={() => window.history.back()}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-700/50 transition-colors duration-200"
            aria-label="Go back"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div>
            <h1
              className="text-4xl sm:text-5xl font-bold text-white pb-2"
              style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.3)" }}
            >
              TODAY ATTENDENCE
            </h1>
          </div>
        </header>

        <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 text-center mb-6">
          <p className="text-2xl font-bold text-teal-400">{`${day} ${monthName} ${year}`}</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end sm:items-start gap-6 mb-6">
          <div className="flex flex-col items-stretch sm:items-end gap-2 w-full sm:w-auto">
            <div>
              <button
                onClick={handleSave}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-teal-400/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-teal-500"
                aria-label="Save attendance data"
              >
                Save Attendance
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6 text-center">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
            <p className="text-2xl font-bold text-white">{totalStudents}</p>
            <p className="text-sm text-gray-400">Total Students</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
            <p className="text-2xl font-bold text-green-400">
              {presentStudents}
            </p>
            <p className="text-sm text-gray-400">Present Students</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
            <p className="text-2xl font-bold text-red-400">{absentStudents}</p>
            <p className="text-sm text-gray-400">Absent Students</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
            <p className="text-2xl font-bold text-teal-400">
              {attendancePercentage.toFixed(2)}%
            </p>
            <p className="text-sm text-gray-400">Attendance %</p>
          </div>
          <div className={`rounded-xl p-4 border ${performance.cardClass}`}>
            <p className={`text-2xl font-bold ${performance.textClass}`}>
              {performance.status}
            </p>
            <p className="text-sm text-gray-400">Performance</p>
          </div>
        </div>

        <AttendanceTable
          dailyAttendance={dailyAttendance}
          onAttendanceChange={handleAttendanceChange}
        />
      </div>
    </div>
  );
};

import { Suspense } from "react";

const TodayAttendanceWrapper: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <App />
    </Suspense>
  );
};

export default TodayAttendanceWrapper;

