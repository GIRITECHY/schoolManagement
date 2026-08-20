import React, { useState } from 'react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface ControlsProps {
  selectedDate: Date;
  daysInMonth: number;
  holidays: Map<number, string>;
  totalWorkingDays: number;
  monthPerformancePercentage: number;
  onDateChange: (newDate: Date) => void;
  onAddHoliday: (day: number, name: string) => void;
  onRemoveHoliday: (day: number) => void;
}

const Controls: React.FC<ControlsProps> = ({ 
    selectedDate, 
    daysInMonth, 
    holidays, 
    totalWorkingDays, 
    monthPerformancePercentage,
    onDateChange, 
    onAddHoliday, 
    onRemoveHoliday 
}) => {
  const [holidayDate, setHolidayDate] = useState<string>('');
  const [holidayName, setHolidayName] = useState<string>('');

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMonth = parseInt(e.target.value, 10);
    const newDate = new Date(selectedDate.getFullYear(), newMonth, 1);
    onDateChange(newDate);
    setHolidayDate('');
    setHolidayName('');
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newYear = parseInt(e.target.value, 10);
    if (!isNaN(newYear) && String(newYear).length === 4) {
      const newDate = new Date(newYear, selectedDate.getMonth(), 1);
      onDateChange(newDate);
      setHolidayDate('');
      setHolidayName('');
    }
  };

  const selectedDay = holidayDate ? parseInt(holidayDate, 10) : NaN;
  const isAlreadyHoliday = !isNaN(selectedDay) && holidays.has(selectedDay);

  const handleHolidayDateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const dayStr = e.target.value;
    setHolidayDate(dayStr);
    const dayNum = dayStr ? parseInt(dayStr, 10) : NaN;
    if (!isNaN(dayNum) && holidays.has(dayNum)) {
        setHolidayName(holidays.get(dayNum) || '');
    } else {
        setHolidayName('');
    }
  };
  
  const handleHolidayButtonClick = () => {
    if (isNaN(selectedDay)) return;

    if (isAlreadyHoliday) {
        onRemoveHoliday(selectedDay);
    } else if (holidayName.trim()) {
        onAddHoliday(selectedDay, holidayName.trim());
    }
    
    setHolidayDate('');
    setHolidayName('');
  };
  
  const monthAbbreviation = MONTHS[selectedDate.getMonth()].substring(0, 3);
  
  const getPerformanceColorClass = (percentage: number) => {
    if (percentage >= 90) return 'text-green-400';
    if (percentage >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };
  
  const selectBaseClasses = "appearance-none bg-pink-900/50 text-white font-semibold py-2 pl-4 pr-10 rounded-lg border-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-400";

  return (
    <div className="p-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-t-xl flex flex-wrap items-center justify-between gap-x-4 gap-y-3 shrink-0">
      <div className="flex flex-wrap items-center gap-3">
        {/* Month Dropdown */}
        <div className="relative">
          <select
            value={selectedDate.getMonth()}
            onChange={handleMonthChange}
            className={selectBaseClasses}
            aria-label="Select month"
          >
            {MONTHS.map((month, index) => (
              <option key={month} value={index}>{month}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>

        {/* Year Input */}
        <input
          type="number"
          value={selectedDate.getFullYear()}
          onChange={handleYearChange}
          className="bg-pink-900/50 text-white font-semibold py-2 px-4 rounded-lg w-28 focus:outline-none focus:ring-2 focus:ring-pink-400"
          aria-label="Select year"
          max="2100"
          min="1900"
        />

        {/* Add/Remove Custom Holiday */}
        <div className="flex items-center gap-2">
           <div className="relative">
             <select
                value={holidayDate}
                onChange={handleHolidayDateChange}
                className={selectBaseClasses}
                aria-label="Select a date for the holiday"
             >
                <option value="">Other Holiday</option>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                   const dayIsHoliday = holidays.has(day);
                   return (
                     <option key={day} value={day}>
                       {`${monthAbbreviation}-${day}${dayIsHoliday ? ' ★' : ''}`}
                     </option>
                   );
                })}
             </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
             </div>
           </div>
            {holidayDate && (
              <>
                <input
                    type="text"
                    placeholder="Holiday Name"
                    value={holidayName}
                    onChange={(e) => setHolidayName(e.target.value)}
                    disabled={isAlreadyHoliday}
                    className="bg-pink-900/50 text-white font-semibold py-2 px-4 rounded-lg w-40 focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-gray-300 disabled:bg-gray-700/50 disabled:cursor-not-allowed"
                    aria-label="Enter other holiday name"
                />
              <button
                onClick={handleHolidayButtonClick}
                disabled={!holidayDate || (!isAlreadyHoliday && !holidayName.trim())}
                className={`font-bold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    isAlreadyHoliday 
                    ? 'bg-red-600 hover:bg-red-500 text-white' 
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {isAlreadyHoliday ? 'Remove' : 'Add'}
              </button>
            </>
            )}
        </div>
      </div>

      <div className="flex items-center gap-4">
         {/* Total Working Days Display */}
        <div className="text-center bg-black/20 px-4 py-1 rounded-lg">
          <div className="text-xs font-medium text-pink-200 uppercase tracking-wider">Working Days</div>
          <div className="text-2xl font-bold text-white">{totalWorkingDays}</div>
        </div>
        {/* Month Performance Display */}
        <div className="text-center bg-black/20 px-4 py-1 rounded-lg">
          <div className="text-xs font-medium text-pink-200 uppercase tracking-wider">Performance</div>
          <div className={`text-2xl font-bold ${getPerformanceColorClass(monthPerformancePercentage)}`}>
            {monthPerformancePercentage.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;