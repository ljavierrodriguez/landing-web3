import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  glow?: boolean;
}



export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  glow = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 overflow-hidden';
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variantStyles = {
    primary: 'bg-linear-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:shadow-primary/45 border border-transparent',
    secondary: 'bg-white/10 text-white border border-white/10 hover:bg-white/20',
    glass: 'glass-panel text-white hover:bg-white/5 border border-white/10 shadow-inner',
    ghost: 'text-white/70 hover:text-white hover:bg-white/5',
  };

  const widthStyles = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyles} ${className}`}
      {...props}
    >
      {/* Glow Effect Layer */}
      {glow && variant === 'primary' && (
        <span className="absolute inset-0 w-full h-full bg-linear-to-r from-primary to-secondary filter blur-md opacity-50 scale-105 transition-opacity duration-300 group-hover:opacity-100 -z-10" />
      )}
      
      {/* Light shimmer on hover */}
      <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};
