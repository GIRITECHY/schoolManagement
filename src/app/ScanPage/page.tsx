"use client";
import React, { useState, useEffect } from 'react';
import LoginPage from '@/components/ScanPage/LoginPage';
import ScannerPage from '@/components/ScanPage/ScannerPage';
import './ScanPage.css';
import { db } from "@/utils/firebase/firebaseconfig";
import { query, where, collection, onSnapshot } from "firebase/firestore";

// --- Types ---
export interface Student {
  barcode: string;
  name: string;
  registerNumber: string;
  attendance: AttendanceRecord;
  uid: string;
}

type AttendanceRecord = {
  [date: string]: boolean[];
};

export interface DailyStudentAttendance {
  id: string;
  name: string;
  registerNumber: string;
  attendance: boolean[];
}

// --- Main App Component ---
const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentDatabase, setStudentDatabase] = useState<Student[]>([]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStudentDatabase([]); // clear on logout
  };

  useEffect(() => {
    if (!isLoggedIn) return;

    const collecEmail = localStorage.getItem("schoolEmail");
    if (!collecEmail) {
      handleLogout();
      return;
    }

    const q = query(
      collection(db, collecEmail),
      where("role", "==", "student")
    );

    // ✅ Real-time listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedItems: Student[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          barcode: data.barcode as string,
          registerNumber: data.regNo as string,
          name: data.studentName as string,
          uid: doc.id,
          attendance: data.attendance || {},
        };
      });
      setStudentDatabase(fetchedItems);
    }, (error) => {
      console.error("Error in student snapshot:", error);
    });

    // Cleanup on unmount or logout
    return () => unsubscribe();

  }, [isLoggedIn]);

  return (
    <div className="w-screen h-screen text-white font-sans">
      {isLoggedIn ? (
        <ScannerPage onLogout={handleLogout} studentData={studentDatabase} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
