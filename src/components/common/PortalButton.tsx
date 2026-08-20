import React from "react";

export interface PortalButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "primary" | "secondary" | "back";
}

export const PortalButton: React.FC<PortalButtonProps> = ({
  label,
  onClick,
  href,
  className = "",
  variant = "primary",
}) => {
  const base =
    "w-full font-bold py-3 rounded-lg transition-all duration-300 transform text-center block cursor-pointer";

  const variants = {
    primary:
      "bg-[#4fdee5] text-[#11222d] hover:bg-opacity-90 hover:-translate-y-1 shadow-[0_5px_15px_rgba(79,222,229,0.3)]",
    secondary:
      "bg-[#1a3344] text-slate-200 hover:bg-[#23445a] hover:text-white",
    back:
      "bg-[#2a3f4d] text-slate-300 hover:bg-[#344a5a] hover:text-white",
  };

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {label}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {label}
    </button>
  );
};

export default PortalButton;
