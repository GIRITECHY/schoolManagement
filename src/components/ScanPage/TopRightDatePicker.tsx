import React from 'react';

// --- Component: TopRightDatePicker ---
interface TopRightDatePickerProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  selectedTime: string;
  onTimeChange: (time: string) => void;
}

const TopRightDatePicker: React.FC<TopRightDatePickerProps> = ({ selectedDate, onDateChange, selectedTime, onTimeChange }) => {
  return (
    <div className="absolute top-6 right-6 z-10">
      <div className="flex items-end gap-4">
        <div>
          <label htmlFor="attendance-date" className="block mb-2 text-sm font-medium text-cyan-400/90 tracking-wider uppercase">
            Date
          </label>
          <input
            id="attendance-date"
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white text-base rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent block w-full p-2.5 cursor-pointer transition-all duration-300"
            style={{ colorScheme: 'dark' }}
            aria-label="Select attendance date"
          />
        </div>
        <div>
          <label htmlFor="attendance-time" className="block mb-2 text-sm font-medium text-cyan-400/90 tracking-wider uppercase">
            Time
          </label>
          <input
            id="attendance-time"
            type="time"
            value={selectedTime}
            onChange={(e) => onTimeChange(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white text-base rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent block w-full p-2.5 cursor-pointer transition-all duration-300"
            style={{ colorScheme: 'dark' }}
            aria-label="Select attendance time"
          />
        </div>
      </div>
    </div>
  );
};

export default TopRightDatePicker;
