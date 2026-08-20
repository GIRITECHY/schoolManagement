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
}) => {
  const isFilled = value !== '';

  return (
    <div className={`input-wrapper ${className}`}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="form-input"
        data-filled={isFilled}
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
  );
};

export default SelectField;