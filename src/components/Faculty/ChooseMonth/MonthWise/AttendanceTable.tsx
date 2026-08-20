"use client";
import React, { useState, useEffect, useMemo, useCallback, forwardRef, useImperativeHandle } from 'react';
import type { Student } from './types';
import Controls from './Controls';
import { fetchAttendanceData, saveAttendanceData } from './attendanceApi';
import { collection, query, where, getDocs, updateDoc } from "firebase/firestore";
import { db } from "@/utils/firebase/firebaseconfig";
export interface AttendanceTableHandle {
  save: () => Promise<void>;
}
interface AttendanceTableProps {
  yearSelected: string;
  departmentSelected: string;
  sectionSelected: string;
}
// Helper to format a date into a 'YYYY-MM-DD' key
const formatDateKey = (year: number, month: number, day: number): string => {
  const m = (month + 1).toString().padStart(2, '0');
  const d = day.toString().padStart(2, '0');
  return `${year}-${m}-${d}`;
};

const AttendanceTable = forwardRef<AttendanceTableHandle,  AttendanceTableProps>((props, ref) => {
  const [students, setStudents] = useState<Student[]>([]);
  // Set initial date to September 2025 to match the static data
  const [selectedDate, setSelectedDate] = useState(new Date('2025-09-01'));
  const [holidays, setHolidays] = useState<Map<number, string>>(new Map());
  const [isLoading, setIsLoading] = useState(true);

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const yearSelected = props.yearSelected as string;
  const departmentSelected = props.departmentSelected as string;
  const sectionSelected = props.sectionSelected as string;
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchAttendanceData(year, month,yearSelected,departmentSelected,sectionSelected);

        // Explicitly set Sunday attendance to all false to ensure data integrity,
        // fulfilling the requirement to treat Sundays as non-working days.
        const cleanedData = data.map(student => {
          const newStudent = { ...student, attendance: { ...student.attendance } };
          for (const dateKey in newStudent.attendance) {
            const [y, m, d] = dateKey.split('-').map(Number);
            // Note: JS Date month is 0-indexed, so m-1
            const date = new Date(y, m - 1, d);
            if (date.getDay() === 0) { // 0 = Sunday
                newStudent.attendance[dateKey] = Array(8).fill(false);
            }
          }
          return newStudent;
        });

        setStudents(cleanedData);
        // Reset custom holidays when month/year changes
        setHolidays(new Map<number, string>());
      } catch (error) {
        console.error("Failed to fetch attendance data:", error);
        alert("Failed to load attendance data. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [year, month]);

  const handleAttendanceChange = useCallback((studentId: string, day: number, session: 'morning' | 'afternoon') => {
    setStudents(prevStudents =>
      prevStudents.map(student => {
        if (student.id === studentId) {
          const dateKey = formatDateKey(year, month, day);
          const newAttendance = { ...student.attendance };
          // If a student has no record for this day, start with a default (absent)
          const dayAttendance = [...(newAttendance[dateKey] || Array(8).fill(false))];
          
          const isMorning = session === 'morning';
          const sessionSlice = isMorning ? dayAttendance.slice(0, 5) : dayAttendance.slice(5);
          const isCurrentlyPresent = sessionSlice.some(p => p);
          const newSessionStatus = !isCurrentlyPresent;

          const start = isMorning ? 0 : 5;
          const end = isMorning ? 5 : 8;
          for (let i = start; i < end; i++) {
            dayAttendance[i] = newSessionStatus;
          }

          newAttendance[dateKey] = dayAttendance;
          return { ...student, attendance: newAttendance };
        }
        return student;
      })
    );
  }, [year, month]);
  
  const handleAddHoliday = useCallback((day: number, name: string) => {
    setHolidays(prevHolidays => {
      const newHolidays = new Map(prevHolidays);
      newHolidays.set(day, name);
      return newHolidays;
    });

    const dateKey = formatDateKey(year, month, day);
    setStudents(prevStudents =>
      prevStudents.map(student => {
        const newAttendance = { ...student.attendance };
        newAttendance[dateKey] = Array(8).fill(false);
        return { ...student, attendance: newAttendance };
      })
    );
  }, [year, month]);

  const handleRemoveHoliday = useCallback((day: number) => {
    setHolidays(prevHolidays => {
      const newHolidays = new Map(prevHolidays);
      newHolidays.delete(day);
      return newHolidays;
    });

    // When removing a holiday, we don't automatically mark everyone present.
    // We can clear the entry, letting it revert to its original state or default.
    // For simplicity here, we'll just clear it. A more complex system might
    // revert to a previous state.
    const dateKey = formatDateKey(year, month, day);
     setStudents(prevStudents =>
      prevStudents.map(student => {
        const newAttendance = { ...student.attendance };
        // This will make it render the default (empty) state.
        delete newAttendance[dateKey]; 
        return { ...student, attendance: newAttendance };
      })
    );
  }, [year, month]);

  const totalWorkingDays = useMemo(() => {
    const nonWorkingDays = new Set<number>();
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      if (currentDate.getDay() === 0) { // Sundays
        nonWorkingDays.add(day);
      }
    }
    holidays.forEach((_, day) => {
      nonWorkingDays.add(day);
    });
    return daysInMonth - nonWorkingDays.size;
  }, [daysInMonth, year, month, holidays]);

  const monthPerformancePercentage = useMemo(() => {
    if (students.length === 0 || totalWorkingDays <= 0) {
        return 0;
    }

    const totalPossibleSessions = totalWorkingDays * students.length * 2;
    if (totalPossibleSessions === 0) return 0;
    
    let attendedSessions = 0;
    students.forEach(student => {
        for(let day = 1; day <= daysInMonth; day++) {
            const currentDate = new Date(year, month, day);
            const isSunday = currentDate.getDay() === 0;
            const isHoliday = holidays.has(day);

            if (!isSunday && !isHoliday) {
                const dateKey = formatDateKey(year, month, day);
                const dayAttendance = student.attendance[dateKey];
                if (dayAttendance) {
                    if (dayAttendance.slice(0, 5).some(p => p)) attendedSessions++; // Morning
                    if (dayAttendance.slice(5).some(p => p)) attendedSessions++; // Afternoon
                }
            }
        }
    });

    return (attendedSessions / totalPossibleSessions) * 100;
  }, [students, totalWorkingDays, daysInMonth, year, month, holidays]);

  const handleSave = async () => {
    try {
      const collecEmail = localStorage.getItem("facultySchoolEmail");
      if (!collecEmail) {
        console.error("Faculty school email not found in localStorage.");
        return;
      }

      for (const studentAttendance of students) {
        const studentRef = collection(db, collecEmail);

        // find student by regNo (or id)
        const q = query(studentRef, where("regNo", "==", studentAttendance.id)); // Assuming student.id is regNo
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docToUpdate = querySnapshot.docs[0];

          // Update the attendance for the entire month
          await updateDoc(docToUpdate.ref, {
            attendance: studentAttendance.attendance,
          });
        }
      }

      alert("Attendance saved successfully!");
    } catch (error) {
      alert('Failed to save attendance data. Please check the console for details.');
      throw error;
    }
  };

  useImperativeHandle(ref, () => ({
    save: handleSave,
  }));

  const dateHeaders = useMemo(() => Array.from({ length: daysInMonth }, (_, i) => i + 1), [daysInMonth]);
  
  const renderVerticalTable = () => (
    <table className="w-full text-sm text-left text-gray-300 table-fixed border-collapse">
        <thead className="text-xs text-cyan-300 uppercase bg-gray-800 sticky top-0 z-20">
            <tr>
                <th scope="col" rowSpan={2} className="w-24 p-3 sticky left-0 z-30 bg-gray-800 border-r border-b border-gray-700 align-middle">Date</th>
                {students.map(student => (
                    <th key={student.id} scope="col" colSpan={2} className="w-32 p-2 text-center border-b border-l border-gray-700 align-middle">
                        <div className="font-semibold whitespace-nowrap">{student.name}</div>
                        <div className="font-mono text-xs text-gray-400 normal-case">{student.id}</div>
                    </th>
                ))}
            </tr>
            <tr>
                {students.map(student => (
                     <React.Fragment key={`${student.id}-ma`}>
                        <th scope="col" className="w-16 p-2 text-center border-b border-l border-gray-700">M</th>
                        <th scope="col" className="w-16 p-2 text-center border-b border-l border-gray-700">A</th>
                      </React.Fragment>
                ))}
            </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
            {dateHeaders.map(day => {
                const currentDate = new Date(year, month, day);
                const isSunday = currentDate.getDay() === 0;
                const isCustomHoliday = holidays.has(day);

                if (isSunday || isCustomHoliday) {
                    const holidayName = isSunday ? 'SUNDAY' : holidays.get(day)?.toUpperCase() || 'HOLIDAY';
                    let holidayRowClasses = "bg-gray-700/60";
                    if (isCustomHoliday) {
                        holidayRowClasses += " transition-colors cursor-pointer group hover:bg-red-800/50";
                    }
                    
                    return (
                        <tr 
                            key={day} 
                            className={holidayRowClasses}
                            onClick={isCustomHoliday ? () => handleRemoveHoliday(day) : undefined}
                            title={isCustomHoliday ? `Click to remove '${holidays.get(day)}' holiday` : undefined}
                        >
                             <td className="p-3 font-bold sticky left-0 z-10 bg-gray-700/60 border-r border-gray-700 group-hover:bg-red-800/50 transition-colors">{day}</td>
                             <td colSpan={students.length * 2} className="text-center p-3">
                                 <span className="font-semibold text-yellow-300 text-xs tracking-wider">{holidayName}</span>
                                 {isCustomHoliday && (
                                    <span className="ml-2 text-gray-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity">(remove)</span>
                                 )}
                             </td>
                        </tr>
                    )
                }

                return (
                    <tr key={day} className="hover:bg-gray-700/50 group">
                        <td className="p-3 font-bold sticky left-0 z-10 bg-gray-800 border-r border-gray-700 group-hover:bg-gray-700 transition-colors">{day}</td>
                        {students.map(student => {
                            const dateKey = formatDateKey(year, month, day);
                            const dayAttendance = student.attendance[dateKey];
                            
                            // If attendance data for the day doesn't exist, treat as absent by default
                            const isMorningPresent = dayAttendance ? dayAttendance.slice(0, 5).some(p => p) : false;
                            const isAfternoonPresent = dayAttendance ? dayAttendance.slice(5).some(p => p) : false;

                            return (
                                 <React.Fragment key={`${student.id}-${day}`}>
                                    <td className="text-center p-3 border-l border-gray-700">
                                      <input
                                        type="checkbox"
                                        checked={isMorningPresent}
                                        onChange={() => handleAttendanceChange(student.id, day, 'morning')}
                                        className="w-4 h-4 rounded bg-gray-600 border-gray-500 cursor-pointer align-middle accent-cyan-500 focus:ring-2 focus:ring-cyan-400"
                                        aria-label={`Student ${student.id} day ${day} morning`}
                                      />
                                    </td>
                                    <td className="text-center p-3 border-l border-gray-700">
                                      <input
                                        type="checkbox"
                                        checked={isAfternoonPresent}
                                        onChange={() => handleAttendanceChange(student.id, day, 'afternoon')}
                                        className="w-4 h-4 rounded bg-gray-600 border-gray-500 cursor-pointer align-middle accent-yellow-500 focus:ring-2 focus:ring-yellow-400"
                                        aria-label={`Student ${student.id} day ${day} afternoon`}
                                      />
                                    </td>
                                </React.Fragment>
                            )
                        })}
                    </tr>
                )
            })}
        </tbody>
        <tfoot className="sticky bottom-0 z-20 bg-gray-800">
            <tr>
                <th scope="row" className="p-3 font-bold text-cyan-300 uppercase sticky left-0 z-30 bg-gray-800 border-r border-t border-gray-700">
                    Total
                </th>
                {students.map(student => {
                    const totalDays = dateHeaders.reduce((acc, day) => {
                        const currentDate = new Date(year, month, day);
                        const isSunday = currentDate.getDay() === 0;
                        const isHoliday = isSunday || holidays.has(day);
                        if (isHoliday) return acc;
                        
                        const dateKey = formatDateKey(year, month, day);
                        const dayAttendance = student.attendance[dateKey];
                        if (!dayAttendance) return acc;

                        let dailyTotal = 0;
                        if (dayAttendance.slice(0, 5).some(p => p)) dailyTotal += 0.5;
                        if (dayAttendance.slice(5).some(p => p)) dailyTotal += 0.5;
                        return acc + dailyTotal;
                    }, 0);

                    const performanceRatio = totalWorkingDays > 0 ? (totalDays / totalWorkingDays) : 0;
                    const totalPillColor = performanceRatio >= 0.9 
                      ? 'bg-green-500/20 text-green-300' 
                      : performanceRatio >= 0.7
                      ? 'bg-yellow-500/20 text-yellow-300' 
                      : 'bg-red-500/20 text-red-300';

                    return (
                        <td key={`${student.id}-total`} colSpan={2} className="p-2 text-center font-bold text-lg border-l border-t border-gray-700">
                            <span className={`px-3 py-1 rounded-full text-sm ${totalPillColor}`}>
                                {totalDays}
                            </span>
                        </td>
                    );
                })}
            </tr>
        </tfoot>
    </table>
  );

  return (
    <div className="h-full flex flex-col shadow-2xl shadow-cyan-500/10 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 overflow-hidden">
      <Controls 
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onAddHoliday={handleAddHoliday}
        onRemoveHoliday={handleRemoveHoliday}
        daysInMonth={daysInMonth}
        holidays={holidays}
        totalWorkingDays={totalWorkingDays}
        monthPerformancePercentage={monthPerformancePercentage}
      />
      <div className="flex-grow overflow-auto relative">
        {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/80 z-50">
                <div className="text-center">
                    <svg className="animate-spin h-10 w-10 text-cyan-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-lg font-semibold text-gray-300">Loading Attendance Data...</p>
                </div>
            </div>
        ) : renderVerticalTable()}
      </div>
    </div>
  );
});

export default AttendanceTable;