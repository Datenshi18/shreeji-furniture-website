'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'none';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-sans tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/50";
    
    const variants = {
      primary: "bg-foreground text-card hover:bg-accent hover:text-white uppercase text-sm",
      outline: "border border-foreground text-foreground hover:bg-foreground hover:text-card uppercase text-sm",
      ghost: "text-foreground hover:text-accent opacity-80 hover:opacity-100",
      link: "text-foreground hover:text-accent underline-offset-4 hover:underline",
    };
    
    const sizes = {
      none: "",
      sm: "px-4 py-2 text-xs",
      md: "px-8 py-4",
      lg: "px-12 py-5 text-lg",
    };

    // If ghost or link, don't necessarily apply button scale down to avoid text shifting
    const shouldScale = variant === 'primary' || variant === 'outline';
    
    return (
      <motion.button 
        ref={ref}
        whileHover={shouldScale ? { y: -2, scale: 1.02, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.15)" } : {}}
        whileTap={shouldScale ? { y: 1, scale: 0.98, boxShadow: "0 5px 10px rgba(0,0,0,0.05)" } : {}}
        transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
