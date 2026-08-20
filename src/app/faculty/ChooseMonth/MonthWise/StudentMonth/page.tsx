"use client";
import React, { useState, useEffect } from 'react';
import AttendanceTable from '@/components/Faculty/ChooseMonth/MonthWise/StudentMonth/StudentMonth';
import './StudentMonth.css';

// Added types for improved type safety
interface Student {
  id: number;
  name: string;
  registerNumber: string;
  attendance: AttendanceRecord;
}

type AttendanceRecord = {
  [date: string]: boolean[];
};

// Dummy data dictionary for students with register numbers and specific attendance records
const students: Student[] = [
  { 
    id: 1, 
    name: 'Arjun Kumar', 
    registerNumber: '310124104001',
    attendance: {
      '2025-01-01': [true, false, false, true, true, false, true, true],
      '2025-01-02': [true, true, true, true, true, true, true, true],
      '2025-01-10': [true, true, true, true, false, false, true, true],
      '2025-02-03': [true, true, false, true, true, true, true, true],
    }
  },
  { 
    id: 2, 
    name: 'Priya Sharma', 
    registerNumber: '310124104002',
    attendance: {
      '2025-01-01': [true, true, true, true, true, true, true, true],
      '2025-01-03': [true, true, false, false, true, true, false, false],
      '2025-01-08': [true, true, true, true, true, true, true, true],
      '2025-01-15': [false, true, true, true, true, true, true, false],
    }
  },
  { id: 3, name: 'Rohan Gupta', registerNumber: '310124104003', attendance: {} },
  { id: 4, name: 'Anjali Singh', registerNumber: '310124104004', attendance: {} },
  { 
    id: 5, 
    name: 'Vikram Patel', 
    registerNumber: '310124104005',
    attendance: {
        '2025-01-20': [true, true, true, true, true, true, true, true],
        '2025-01-21': [true, true, true, true, true, true, true, true],
        '2025-01-22': [true, true, true, true, true, true, true, true],
    }
  },
  { id: 6, name: 'Suresh Kumar', registerNumber: '310124104027', attendance: {} },
];


const App: React.FC = () => {
  // Default to Jan 2025 to show the pre-filled data
  const [currentDate, setCurrentDate] = useState(new Date('2025-01-15'));
  const [selectedStudentId, setSelectedStudentId] = useState(students[0].id);
  const [attendance, setAttendance] = useState<(boolean[] | string)[]>([]);
  const [customHolidays, setCustomHolidays] = useState<{date: string, name: string}[]>([]);
  const [selectedHolidayDate, setSelectedHolidayDate] = useState<string>('');
  const [holidayName, setHolidayName] = useState<string>('');


  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const studentData = students.find(s => s.id === selectedStudentId);
    if (!studentData) return;

    const monthAttendance = Array.from({ length: daysInMonth }, (_, dayIndex) => {
      const day = dayIndex + 1;
      const date = new Date(year, month, day);

      // Format date as YYYY-MM-DD to match keys in the student data
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      const customHoliday = customHolidays.find(h => h.date === dateKey);
      
      if (date.getDay() === 0) { // Sunday
        return 'SUNDAY';
      }

      if (customHoliday) { // Custom Holiday
        return customHoliday.name;
      }

      // Use predefined attendance if it exists, otherwise default to all absent
      return studentData.attendance[dateKey] || Array(8).fill(false);
    });
    
    setAttendance(monthAttendance);
  }, [currentDate, selectedStudentId, customHolidays]);

  const handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newDate = new Date(currentDate);
    newDate.setDate(1); // Avoid issues with months having different numbers of days
    newDate.setMonth(parseInt(event.target.value, 10));
    setCurrentDate(newDate);
    setCustomHolidays([]); // Reset holidays on month change
    setSelectedHolidayDate('');
    setHolidayName('');
  };

  const handleYearChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(currentDate);
    const year = parseInt(event.target.value, 10);
    if (!isNaN(year) && year >= 2000 && year <= 2100) {
      newDate.setFullYear(year);
      setCurrentDate(newDate);
      setCustomHolidays([]); // Reset holidays on year change
      setSelectedHolidayDate('');
      setHolidayName('');
    }
  };
  
  const handleStudentChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedStudentId(parseInt(event.target.value, 10));
  };
  
  const handleAttendanceChange = (newAttendance: (boolean[] | string)[]) => {
    setAttendance(newAttendance);
  };

  const handleSave = () => {
    console.log(`Saving attendance for student ID: ${selectedStudentId}`);
    console.log(attendance);
    // In a real application, you would send this data to a backend API
    alert('Attendance data for the current view has been logged to the console.');
  };

  const handleAddHoliday = () => {
    if (selectedHolidayDate) {
      if (customHolidays.some(h => h.date === selectedHolidayDate)) {
        // Remove the holiday if it already exists
        setCustomHolidays(customHolidays.filter(h => h.date !== selectedHolidayDate));
      } else {
        // Add the holiday
        const name = holidayName.trim() || 'Holiday';
        setCustomHolidays([...customHolidays, { date: selectedHolidayDate, name }].sort((a,b) => a.date.localeCompare(b.date)));
      }
      setSelectedHolidayDate(''); // Reset dropdown after action
      setHolidayName('');
    }
  };

  const handleRemoveHoliday = (holidayToRemoveDate: string) => {
    setCustomHolidays(customHolidays.filter(h => h.date !== holidayToRemoveDate));
  };

  const monthName = currentDate.toLocaleString('en-US', { month: 'long' });
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const selectedStudent = students.find(s => s.id === selectedStudentId);

  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i,
    name: new Date(0, i).toLocaleString('en-US', { month: 'long' })
  }));

  // Calculate summary stats
  const workingDaysAttendance = attendance.filter((day): day is boolean[] => Array.isArray(day));
  
  const totalDays = workingDaysAttendance.length;
  const totalPeriods = totalDays * 8;
  
  const presentPeriods = workingDaysAttendance.flat().filter(Boolean).length;
  const absentPeriods = totalPeriods - presentPeriods;
  const attendancePercentage = totalPeriods > 0 ? ((presentPeriods / totalPeriods) * 100) : 0;

  // A day is 'present' if the student attended the first period.
  const presentDays = workingDaysAttendance.filter(day => day[0]).length;
  const absentDays = totalDays - presentDays;

  const getPerformance = () => {
    if (attendancePercentage > 90) {
      return { status: 'EXCELLENT', cardClass: 'bg-green-500/20 border-green-400/50', textClass: 'text-green-400' };
    }
    if (attendancePercentage >= 70) {
      return { status: 'GOOD', cardClass: 'bg-yellow-500/20 border-yellow-400/50', textClass: 'text-yellow-400' };
    }
    return { status: 'BAD', cardClass: 'bg-red-500/20 border-red-400/50', textClass: 'text-red-400' };
  };

  const performance = getPerformance();
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthDaysOptions = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dateObj = new Date(year, month, day);
    const dateValue = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const customHoliday = customHolidays.find(h => h.date === dateValue);
    return {
      value: dateValue,
      label: dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
      isSunday: dateObj.getDay() === 0,
      holidayName: customHoliday?.name,
    };
  });

  const isSelectedDateCustomHoliday = selectedHolidayDate && customHolidays.some(h => h.date === selectedHolidayDate);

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
              Register Number: {selectedStudent?.registerNumber} - {monthName} {year}
            </p>
          </div>
        </header>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-6 mb-6">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4">
            <div>
              <label htmlFor="student-select" className="sr-only">Select Student</label>
              <select
                id="student-select"
                value={selectedStudentId}
                onChange={handleStudentChange}
                className="bg-gray-800/80 border border-gray-600 text-white text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500 block w-full p-2.5"
                aria-label="Select student by register number"
              >
                {students.map(student => (
                  <option key={student.id} value={student.id}>{student.registerNumber}</option>
                ))}
              </select>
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
            <div className="flex items-center gap-2">
                <label htmlFor="holiday-select" className="sr-only">Select a date to mark as holiday</label>
                <select
                    id="holiday-select"
                    value={selectedHolidayDate}
                    onChange={(e) => {
                      setSelectedHolidayDate(e.target.value);
                      if (!e.target.value) setHolidayName('');
                    }}
                    className="bg-gray-800/80 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    aria-label="Select a date to mark as holiday"
                >
                    <option value="">Other holidays...</option>
                    {monthDaysOptions.map(day => (
                        <option 
                        key={day.value} 
                        value={day.value}
                        disabled={day.isSunday}
                        className="disabled:text-gray-500"
                        >
                        {day.label} {day.isSunday ? '(Sun)' : ''} {day.holidayName ? `(${day.holidayName})` : ''}
                        </option>
                    ))}
                </select>
                {selectedHolidayDate && !isSelectedDateCustomHoliday && (
                    <input
                        type="text"
                        value={holidayName}
                        onChange={(e) => setHolidayName(e.target.value)}
                        placeholder="Holiday Name"
                        className="bg-gray-800/80 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                        aria-label="Enter holiday name"
                    />
                )}
                <button
                    onClick={handleAddHoliday}
                    disabled={!selectedHolidayDate}
                    className={`font-bold py-2.5 px-4 rounded-lg transition-colors duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed ${
                      isSelectedDateCustomHoliday
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                    aria-label={isSelectedDateCustomHoliday ? 'Remove selected date from holidays' : 'Mark selected date as holiday'}
                >
                    {isSelectedDateCustomHoliday ? 'Remove' : 'Add'}
                </button>
            </div>
          </div>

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

        {customHolidays.length > 0 && (
          <div className="mb-6 p-4 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">Custom Holidays for {monthName}</h3>
            <div className="flex flex-wrap gap-2">
              {customHolidays.map(holiday => {
                const holidayDate = new Date(holiday.date + 'T00:00:00');
                return (
                  <div key={holiday.date} className="flex items-center bg-gray-800/80 rounded-full px-3 py-1 text-sm font-medium">
                    <span>{holidayDate.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}: {holiday.name}</span>
                    <button 
                      onClick={() => handleRemoveHoliday(holiday.date)}
                      className="ml-2 text-red-400 hover:text-red-500 transition-colors duration-200"
                      aria-label={`Remove holiday for ${holidayDate.toLocaleDateString('en-US')}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-6 text-center">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-white">{totalDays}</p>
                <p className="text-sm text-gray-400">Total Days</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-white">{totalPeriods}</p>
                <p className="text-sm text-gray-400">Total Periods</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-green-400">{presentDays}</p>
                <p className="text-sm text-gray-400">Present Days</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-red-400">{absentDays}</p>
                <p className="text-sm text-gray-400">Absent Days</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-green-400">{presentPeriods}</p>
                <p className="text-sm text-gray-400">Present Periods</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-red-400">{absentPeriods}</p>
                <p className="text-sm text-gray-400">Absent Periods</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <p className="text-2xl font-bold text-teal-400">{attendancePercentage.toFixed(2)}%</p>
                <p className="text-sm text-gray-400">Attendance %</p>
            </div>
            <div className={`rounded-xl p-4 border ${performance.cardClass}`}>
                <p className={`text-2xl font-bold ${performance.textClass}`}>{performance.status}</p>
                <p className="text-sm text-gray-400">Performance</p>
            </div>
        </div>
        
        <AttendanceTable currentDate={currentDate} attendance={attendance} onAttendanceChange={handleAttendanceChange} />

      </div>
    </div>
  );
};

export default App;
