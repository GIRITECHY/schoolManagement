import React from 'react';

const AddressIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>;

const ICONS: Record<string, React.ElementType> = {
    address: AddressIcon,
};

interface TextAreaInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
  icon?: string;
}

export const TextAreaInput: React.FC<TextAreaInputProps> = ({ label, name, icon, required, ...props }) => {
    const IconComponent = icon ? ICONS[icon] : null;

    return (
        <div className="input-wrapper w-full">
            {IconComponent && (
                <div className="pointer-events-none absolute top-4 left-0 flex items-center pl-3">
                     <IconComponent className="h-5 w-5 text-cyan-400 opacity-70" />
                </div>
            )}
            <textarea
                id={name}
                name={name}
                required={required}
                rows={3}
                placeholder=" "
                {...props}
                className={`form-input ${IconComponent ? 'has-icon' : ''}`}
            />
            <label htmlFor={name} className={`form-label ${IconComponent ? 'has-icon' : ''}`}>
                {label} {required && <span className="text-red-500 ml-1">*</span>}
            </label>
        </div>
    );
};