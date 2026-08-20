import React from 'react';

interface TextareaFieldProps {
  label: string;
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  className?: string;
  error?: string;
}

const TextareaField: React.FC<TextareaFieldProps> = ({
  label,
  id,
  name,
  value,
  onChange,
  rows = 4,
  required = false,
  className = '',
  error,
}) => {
  return (
    <div className={`input-wrapper flex flex-col ${className}`}>
      <div className="relative">
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows}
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

export default TextareaField;