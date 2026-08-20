import React from 'react';

interface SelectFieldProps {
  label: string;
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  className?: string;
  error?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  id,
  name,
  value,
  onChange,
  options,
  required = false,
  className = '',
  error,
}) => {
  const isFilled = value !== '';

  return (
    <div className={`input-wrapper flex flex-col ${className}`}>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={`form-input ${error ? 'error' : ''}`}
          data-filled={isFilled}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          <option value="" disabled></option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label htmlFor={id} className="form-label">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      </div>
      <div className="error-message" id={`${id}-error`} aria-live="polite">
          {error}
      </div>
    </div>
  );
};

export default SelectField;