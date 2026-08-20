import React from 'react';
import { DailyStudentAttendance } from './types';

const PERIOD_COLUMNS = [
  'Period 1', 'Period 2', 'Period 3', 'Period 4', 
  'Period 5', 'Period 6', 'Period 7', 'Period 8'
];

interface AttendanceTableProps {
  dailyAttendance: DailyStudentAttendance[];
  onAttendanceChange: (studentId: number, periodIndex: number) => void;
}

const AttendanceTable: React.FC<AttendanceTableProps> = ({ dailyAttendance, onAttendanceChange }) => {

  const checkedCheckboxStyle = {
    backgroundImage: `url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e")`,
  };

  return (
    <div className="overflow-x-auto bg-gray-900/50 backdrop-blur-sm shadow-2xl rounded-xl border border-gray-700">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase tracking-wider bg-gray-800">
          <tr>
            <th rowSpan={2} scope="colgroup" className="px-4 py-4 text-center align-middle sticky top-0 bg-gray-800 z-10 border-b border-white/30 border-r border-white/30">
              Register No
            </th>
            <th rowSpan={2} scope="colgroup" className="px-4 py-4 text-center align-middle sticky top-0 bg-gray-800 z-10 border-b border-white/30 border-r border-white/30">
              Name
            </th>
            <th colSpan={5} scope="colgroup" className="px-4 py-3 text-center sticky top-0 bg-gray-800 border-b border-white/30 border-r border-white/30">
              Morning
            </th>
            <th colSpan={3} scope="colgroup" className="px-4 py-3 text-center sticky top-0 bg-gray-800 border-b border-white/30">
              Afternoon
            </th>
          </tr>
          <tr>
            {PERIOD_COLUMNS.map((col, index) => (
              <th key={index} scope="col" className={`px-4 py-3 text-center sticky top-[45px] bg-gray-800 border-b border-white/30 border-r border-white/30 last:border-r-0`}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dailyAttendance.map((student) => {
            return (
              <tr 
                key={student.id} 
                className="border-b border-white/30 odd:bg-gray-800/50 even:bg-gray-900/50 hover:bg-gray-700/50 transition-colors duration-200"
              >
                <td className="px-4 py-3 font-medium text-white text-center whitespace-nowrap border-r border-white/30">
                  {student.registerNumber}
                </td>
                <td className="px-4 py-3 font-medium text-white text-left whitespace-nowrap border-r border-white/30">
                  {student.name}
                </td>
                {student.attendance.map((isChecked, periodIndex) => (
                  <td 
                    key={periodIndex} 
                    className={`px-4 py-2 text-center transition-colors duration-200 ${isChecked ? 'bg-green-500/20' : ''} border-r border-white/30 last:border-r-0`}
                  >
                    <div className="flex justify-center items-center">
                        <input 
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onAttendanceChange(student.id, periodIndex)}
                          style={isChecked ? checkedCheckboxStyle : {}}
                          className="appearance-none w-5 h-5 bg-gray-700 border-2 border-gray-600 rounded-md cursor-pointer checked:bg-teal-500 checked:border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-all"
                          aria-label={`Attendance for ${student.name}, Period ${periodIndex + 1}`}
                        />
                    </div>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
