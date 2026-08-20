import React, {useEffect} from 'react';

interface FormSectionProps {
  title: string;
  children: React.ReactNode;
}

export const FormSection: React.FC<FormSectionProps> = ({ title, children }) => {
  useEffect(() => {
    if (typeof document === "undefined") return; // extra safety
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return () => {
      if (styleSheet.parentNode) styleSheet.parentNode.removeChild(styleSheet);
    };
  }, []);
  return (
    <section className="form-section-container">
      <div className="form-section">
        <h2 className="text-2xl">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
          {children}
        </div>
      </div>
    </section>
  );
};

const styles = `
  .form-section-container {
    position: relative;
    padding: 2px;
    border-radius: 12px;
    margin-bottom: 2.5rem;
    background: linear-gradient(135deg, var(--gradient-color-1), var(--gradient-color-3));
    transition: all 0.3s ease;
  }
  .form-section {
    background-color: #101020;
    border-radius: 10px;
    padding: 1.5rem 2rem;
  }
  .form-section h2 {
    position: relative;
    padding-bottom: 0.75rem;
    margin-bottom: 1.5rem;
    font-weight: 700;
    color: #fff;
    border-bottom: none;
  }
  .form-section h2::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    border-radius: 2px;
  }
`;
