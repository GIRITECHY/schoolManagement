"use client";

import React from "react";

export interface InputFieldProps {
  label: string;
  id?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  maxLength?: number;
  pattern?: string;
  title?: string;
  icon?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
  className = "",
  maxLength,
  pattern,
  title,
}) => {
  const inputId = id || name;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[#4fdee5]"
      >
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        type={type}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder || `Enter ${label}`}
        maxLength={maxLength}
        pattern={pattern}
        title={title}
        className="w-full bg-[#0b141a] border border-[#4fdee5]/40 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4fdee5] focus:border-transparent transition-all duration-200"
      />
    </div>
  );
};

export default InputField;
