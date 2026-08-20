import React from 'react';

interface FormSectionProps {
  title: string;
  children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ title, children }) => {
  return (
    <div className="form-section-container">
      <div className="form-section">
        <h2 className="text-2xl font-semibold text-gray-100 border-b-2 border-indigo-500 pb-3 mb-6">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default FormSection;