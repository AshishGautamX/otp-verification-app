import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({ children, isLoading, onClick, disabled, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled || isLoading}
    className={`w-full py-3.5 px-6 rounded-xl font-bold text-white shadow-lg transition-all duration-200 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${className}`}
  >
    {isLoading ? <Loader2 className="animate-spin" size={20} /> : children}
  </button>
);

export default Button;