import React from "react";

export interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  className = "",
}) => {
  return (
    <fieldset className={`mb-8 p-6 rounded-xl border border-[#4fdee5]/20 bg-[#11222d]/60 backdrop-blur-md shadow-lg ${className}`}>
      <legend className="text-lg font-bold text-[#4fdee5] px-3 py-1 rounded-md bg-[#11222d] border border-[#4fdee5]/30">
        {title}
      </legend>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {children}
      </div>
    </fieldset>
  );
};

export default FormSection;
