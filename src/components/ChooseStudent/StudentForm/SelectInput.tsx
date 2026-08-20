import React from 'react';

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  name: string;
  options: string[];
}

export const SelectInput: React.FC<SelectInputProps> = ({ label, name, options, required, ...props }) => {
  return (
    <div className="input-wrapper w-full">
      <select
        id={name}
        name={name}
        required={required}
        {...props}
        className="form-input"
        data-filled={!!props.value}
      >
        <option value="" disabled={required} hidden={required}>Select...</option>
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
       <label htmlFor={name} className="form-label">
        {label} {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    </div>
  );
};