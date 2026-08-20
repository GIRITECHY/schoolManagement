"use client";

import React from "react";

export interface RadioGroupProps {
  label: string;
  name: string;
  options: string[];
  selectedValue: string;
  onChange: (name: string, value: string) => void;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  selectedValue,
  onChange,
  className = "",
}) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="block text-sm font-medium text-[#4fdee5]">
        {label}
      </label>
      <div className="flex flex-wrap gap-4">
        {options.map((opt) => (
          <label
            key={opt}
            className="flex items-center gap-2 cursor-pointer text-slate-200 hover:text-white"
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={selectedValue === opt}
              onChange={() => onChange(name, opt)}
              className="accent-[#4fdee5] w-4 h-4"
            />
            <span className="text-sm">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RadioGroup;
