"use client";

import React from "react";

export interface TextareaFieldProps {
  label: string;
  id?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  className?: string;
}

export const TextareaField: React.FC<TextareaFieldProps> = ({
  label,
  id,
  name,
  value,
  onChange,
  required = false,
  rows = 3,
  placeholder,
  className = "",
}) => {
  const textareaId = id || name;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={textareaId}
        className="block text-sm font-medium text-[#4fdee5]"
      >
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder={placeholder || `Enter ${label}`}
        className="w-full bg-[#0b141a] border border-[#4fdee5]/40 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4fdee5] focus:border-transparent transition-all duration-200 resize-none"
      />
    </div>
  );
};

export default TextareaField;
