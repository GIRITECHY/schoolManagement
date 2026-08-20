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
}) => {
  return (
    <div className={`input-wrapper ${className}`}>
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        required={required}
        placeholder=" "
        className="form-input"
      />
       <label htmlFor={id} className="form-label">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
    </div>
  );
};

export default TextareaField;