import React from 'react';

interface InputFieldProps {
  label: string;
  id: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  required = false,
  className = '',
  error,
}) => {
  return (
    <div className={`input-wrapper flex flex-col ${className}`}>
      <div className="relative">
        <input
          type={type}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder=" " 
          className={`form-input ${error ? 'error' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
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

export default InputField;