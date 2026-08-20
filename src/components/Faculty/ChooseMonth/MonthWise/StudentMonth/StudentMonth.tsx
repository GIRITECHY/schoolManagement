
import React from 'react';

const COLUMNS = [
  'Date', 'Period 1', 'Period 2', 'Period 3', 'Period 4', 
  'Period 5', 'Period 6', 'Period 7', 'Period 8'
];

interface AttendanceTableProps {
  currentDate: Date;
  attendance: (boolean[] | string)[];
  onAttendanceChange: (newAttendance: (boolean[] | string)[]) => void;
}

const AttendanceTable: React.FC<AttendanceTableProps> = ({ currentDate, attendance, onAttendanceChange }) => {

  const handleCheckboxChange = (rowIndex: number, periodIndex: number) => {
    const newAttendance = attendance.map((row, rIndex) => {
      if (rIndex === rowIndex && Array.isArray(row)) {
        const newRow = [...row];
        newRow[periodIndex] = !newRow[periodIndex];
        return newRow;
      }
      return row;
    });
    onAttendanceChange(newAttendance);
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const checkedCheckboxStyle = {
    backgroundImage: `url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e")`,
  };

  return (
    <div className="overflow-x-auto bg-gray-900/50 backdrop-blur-sm shadow-2xl rounded-xl border border-gray-700">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase tracking-wider bg-gray-800">
          <tr>
            <th rowSpan={2} scope="colgroup" className="px-4 py-4 text-center align-middle sticky top-0 bg-gray-800 z-10 border-b border-white/30 border-r border-white/30">
              Date
            </th>
            <th colSpan={5} scope="colgroup" className="px-4 py-3 text-center sticky top-0 bg-gray-800 border-b border-white/30 border-r border-white/30">
              Morning
            </th>
            <th colSpan={3} scope="colgroup" className="px-4 py-3 text-center sticky top-0 bg-gray-800 border-b border-white/30">
              Afternoon
            </th>
          </tr>
          <tr>
            {COLUMNS.slice(1).map((col, index) => (
              <th key={index} scope="col" className={`px-4 py-3 text-center sticky top-[45px] bg-gray-800 border-b border-white/30 border-r border-white/30 last:border-r-0`}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {attendance.map((dayAttendance, rowIndex) => {
            const isHoliday = typeof dayAttendance === 'string';
            const date = `${rowIndex + 1}/${month + 1}/${year}`;

            return (
              <tr 
                key={rowIndex} 
                className={`border-b border-white/30 ${isHoliday ? 'bg-gray-800/80' : 'odd:bg-gray-800/50 even:bg-gray-900/50 hover:bg-gray-700/50'} transition-colors duration-200`}
              >
                <td className="px-4 py-3 font-medium text-white text-center whitespace-nowrap border-r border-white/30">
                  {date}
                </td>
                {isHoliday ? (
                  <td colSpan={8} className="px-4 py-3 text-center text-gray-500 font-semibold tracking-widest uppercase">
                    {dayAttendance}
                  </td>
                ) : (
                  dayAttendance.map((isChecked, periodIndex) => (
                    <td 
                      key={periodIndex} 
                      className={`px-4 py-2 text-center transition-colors duration-200 ${isChecked ? 'bg-green-500/20' : ''} border-r border-white/30 last:border-r-0`}
                    >
                      <div className="flex justify-center items-center">
                          <input 
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleCheckboxChange(rowIndex, periodIndex)}
                            style={isChecked ? checkedCheckboxStyle : {}}
                            className="appearance-none w-5 h-5 bg-gray-700 border-2 border-gray-600 rounded-md cursor-pointer checked:bg-teal-500 checked:border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-all"
                            aria-label={`Attendance for ${date}, Period ${periodIndex + 1}`}
                          />
                      </div>
                    </td>
                  ))
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
