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
}) => {
  return (
    <div className={`input-wrapper ${className}`}>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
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

export default InputField;