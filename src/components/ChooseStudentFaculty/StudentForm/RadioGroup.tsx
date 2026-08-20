import React from 'react';

interface RadioGroupProps {
  label: string;
  name: string;
  options: string[];
  selectedValue: string;
  onChange: (name: string, value: string) => void;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ label, name, options, selectedValue, onChange }) => {
  return (
    <div>
      <label className="block text-base font-medium text-gray-300 mb-2">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="flex items-center space-x-6 h-10">
        {options.map(option => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer text-lg text-gray-300">
            <input
              type="radio"
              name={name}
              value={option}
              checked={selectedValue === option}
              onChange={(e) => onChange(name, e.target.value)}
              className="custom-radio"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};