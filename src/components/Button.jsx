import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    primary: "bg-zinc-100 text-black hover:bg-white shadow-[0_4px_14px_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5",
    secondary: "bg-zinc-900/50 text-zinc-100 border border-white/[0.08] hover:bg-zinc-800/50 hover:border-white/[0.15] backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]",
    outline: "border border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:border-zinc-600 bg-transparent hover:bg-zinc-900/30",
    ghost: "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50",
    glass: "glass-panel text-white hover:-translate-y-0.5 hover:shadow-lg"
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
