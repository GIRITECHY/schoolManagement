import React from 'react';

interface CheckboxGroupProps {
  label: string;
  name:string;
  options: string[];
  selectedValues: string[];
  onChange: (name: string, value: string, checked: boolean) => void;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ label, name, options, selectedValues, onChange }) => {
  return (
    <div>
      <label className="block text-base font-medium text-gray-300 mb-2">
        {label}
      </label>
      <div className="flex flex-col space-y-3 mt-2">
        {options.map(option => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer text-lg text-gray-300">
            <input
              type="checkbox"
              name={name}
              value={option}
              checked={selectedValues.includes(option)}
              onChange={(e) => onChange(name, e.target.value, e.target.checked)}
              className="custom-checkbox"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};