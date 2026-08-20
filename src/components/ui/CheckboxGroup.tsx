"use client";

import React from "react";

export interface CheckboxGroupProps {
  label: string;
  name: string;
  options: string[];
  selectedValues: string[];
  onChange: (name: string, value: string, checked: boolean) => void;
  className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  name,
  options,
  selectedValues = [],
  onChange,
  className = "",
}) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="block text-sm font-medium text-[#4fdee5]">
        {label}
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => {
          const isChecked = selectedValues.includes(opt);
          return (
            <label
              key={opt}
              className="flex items-center gap-2 cursor-pointer text-slate-200 hover:text-white"
            >
              <input
                type="checkbox"
                name={name}
                value={opt}
                checked={isChecked}
                onChange={(e) => onChange(name, opt, e.target.checked)}
                className="accent-[#4fdee5] w-4 h-4 rounded"
              />
              <span className="text-sm">{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default CheckboxGroup;
