import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-sun-yellow text-sun-blue hover:bg-sun-yellow-hover shadow-md hover:shadow-lg",
    secondary: "bg-sun-blue text-white hover:bg-sun-blue-hover shadow-md hover:shadow-lg",
    outline: "bg-transparent border-2 border-sun-blue text-sun-blue hover:bg-sun-blue hover:text-white",
    ghost: "bg-transparent text-sun-blue hover:bg-sun-grey-light",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
