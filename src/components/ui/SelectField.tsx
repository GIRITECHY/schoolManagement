"use client";

import React from "react";
import { SelectOption } from "@/constants/academic";

export interface SelectFieldProps {
  label: string;
  id?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  required?: boolean;
  className?: string;
  placeholder?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  id,
  name,
  value,
  onChange,
  options,
  required = false,
  className = "",
  placeholder = "Select an option",
}) => {
  const selectId = id || name;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={selectId}
        className="block text-sm font-medium text-[#4fdee5]"
      >
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-[#0b141a] border border-[#4fdee5]/40 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4fdee5] focus:border-transparent transition-all duration-200"
      >
        <option value="" disabled className="bg-[#11222d] text-gray-400">
          -- {placeholder} --
        </option>
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-[#11222d] text-white"
          >
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
