"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import LeftPanel from "./LeftPanel";
import CameraScanner from "./CameraScanner";
import TopRightDatePicker from "./TopRightDatePicker";
import { db } from "@/utils/firebase/firebaseconfig";
import {
  getDocs,
  query,
  where,
  collection,
  updateDoc,
} from "firebase/firestore";
import { Student, DailyStudentAttendance } from "@/app/ScanPage/page";

interface ScannerPageProps {
  onLogout: () => void;
  studentData: Student[];
}

const ScannerPage: React.FC<ScannerPageProps> = ({ onLogout, studentData }) => {
  const [scanStatus, setScanStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [student, setStudent] = useState<Student | null>(null);
  const [lastScannedStudent, setLastScannedStudent] = useState<{
    name: string;
    regNo: string;
    time: string;
    session: string;
  } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(
    () => new Date().toISOString().split("T")[0]
  );
  const [selectedTime, setSelectedTime] = useState<string>(() => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
  });

  // Find student by barcode or register number
  const fetchStudentData = useCallback(
    (scannedCode: string): Student | null => {
      const cleanCode = (scannedCode || "").trim().toLowerCase();
      const foundStudent = studentData.find(
        (s) =>
          (s.barcode && s.barcode.trim().toLowerCase() === cleanCode) ||
          (s.registerNumber &&
            s.registerNumber.trim().toLowerCase() === cleanCode)
      );
      return foundStudent || null;
    },
    [studentData]
  );

  // Play subtle beep sound on successful scan
  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = "sine";
      oscillator.frequency.value = 880; // A5 note
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.15);
    } catch (e) {
      // audioContext not allowed before user interaction, ignore
    }
  };

  // Handle barcode scan (from camera, hardware scanner, or manual input)
  const handleBarcodeScanned = useCallback(
    async (scannedBarcode: string) => {
      if (scanStatus === "loading") return;

      setScanStatus("loading");
      setStudent(null);

      const fetchedStudent = fetchStudentData(scannedBarcode);

      if (!fetchedStudent) {
        setScanStatus("error");
        setTimeout(() => setScanStatus("idle"), 2500);
        return;
      }

      playBeep();
      const [hours] = selectedTime.split(":").map(Number);
      const date = new Date(selectedDate);
      const dateKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

      const attendanceArray = [
        ...(fetchedStudent.attendance?.[dateKey] || Array(8).fill(false)),
      ];

      const isMorning = hours < 13;
      if (isMorning) {
        // Morning periods: 0-4
        for (let i = 0; i < 5; i++) {
          attendanceArray[i] = true;
        }
      } else {
        // Afternoon/Evening periods: 5-7
        for (let i = 5; i < 8; i++) {
          attendanceArray[i] = true;
        }
      }

      const studentDailyAttendance: DailyStudentAttendance = {
        id: fetchedStudent.uid,
        name: fetchedStudent.name,
        registerNumber: fetchedStudent.registerNumber,
        attendance: attendanceArray,
      };

      const collecEmail =
        localStorage.getItem("schoolEmail") || "admin@gmail.com";
      setStudent(fetchedStudent);
      setLastScannedStudent({
        name: fetchedStudent.name,
        regNo: fetchedStudent.registerNumber,
        time: selectedTime,
        session: isMorning ? "Morning Session" : "Afternoon Session",
      });

      try {
        const studentRef = collection(db, collecEmail);
        const q = query(
          studentRef,
          where("regNo", "==", studentDailyAttendance.registerNumber)
        );
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docToUpdate = querySnapshot.docs[0];
          await updateDoc(docToUpdate.ref, {
            [`attendance.${dateKey}`]: studentDailyAttendance.attendance,
          });
        }

        setScanStatus("success");
      } catch (error) {
        console.error("Error saving attendance:", error);
        setScanStatus("error");
      }

      setTimeout(() => {
        setScanStatus("idle");
        setStudent(null);
      }, 3000);
    },
    [scanStatus, fetchStudentData, selectedDate, selectedTime]
  );

  // Listen to hardware barcode scanner keyboard emulation
  useEffect(() => {
    let buffer: string[] = [];
    let timeoutId: number | undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if typing in input field
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (timeoutId) clearTimeout(timeoutId);

      if (e.key === "Enter") {
        if (buffer.length > 0) {
          handleBarcodeScanned(buffer.join(""));
        }
        buffer = [];
        return;
      }

      if (e.key.length === 1) {
        buffer.push(e.key);
      }

      timeoutId = window.setTimeout(() => {
        buffer = [];
      }, 100);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [handleBarcodeScanned]);

  return (
    <main className="relative flex flex-col lg:flex-row w-screen min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Top Action Bar */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
        <Link
          href="/"
          className="px-4 py-2 rounded-xl font-semibold text-slate-300 hover:text-white text-xs bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 backdrop-blur-md shadow-lg transition-all"
        >
          ← Home
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="px-4 py-2 rounded-xl font-semibold text-rose-300 hover:text-rose-100 text-xs bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/50 backdrop-blur-md shadow-lg transition-all"
        >
          Log Out
        </button>
      </div>

      <TopRightDatePicker
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedTime={selectedTime}
        onTimeChange={setSelectedTime}
      />

      {/* Left Panel: Status & Last Scanned Card */}
      <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen flex flex-col items-center justify-center p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950/30 pt-24 lg:pt-12">
        <LeftPanel
          scanStatus={scanStatus}
          studentName={student?.name || null}
        />

        {lastScannedStudent && (
          <div className="mt-6 w-full max-w-lg bg-slate-900/70 border border-cyan-500/20 rounded-xl p-4 backdrop-blur-sm shadow-lg flex items-center justify-between text-xs animate-fadeInUp">
            <div>
              <p className="text-slate-400">Last Scanned:</p>
              <p className="text-cyan-300 font-bold text-sm">
                {lastScannedStudent.name} ({lastScannedStudent.regNo})
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold mb-1">
                {lastScannedStudent.session}
              </span>
              <p className="text-slate-400">{lastScannedStudent.time}</p>
            </div>
          </div>
        )}
      </div>

      {/* Right Panel: Live Camera Viewfinder & Manual Input */}
      <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen flex flex-col items-center justify-center p-6 md:p-12 bg-gradient-to-bl from-slate-950 via-slate-900 to-indigo-950/30">
        <div className="w-full max-w-lg mb-4 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Live ID Card Scanner
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Camera & Barcode Scanner
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Point camera at student ID barcode or type Reg No manually below
          </p>
        </div>

        <CameraScanner
          onScanSuccess={handleBarcodeScanned}
          isScanningActive={scanStatus === "idle"}
        />
      </div>
    </main>
  );
};

export default ScannerPage;
