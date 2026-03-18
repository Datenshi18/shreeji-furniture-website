'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface RevealSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const RevealSection = forwardRef<HTMLElement, RevealSectionProps>(
  ({ children, className, delay = 0, ...props }, ref) => {
    return (
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ 
          duration: 1.2, 
          ease: [0.21, 0.47, 0.32, 0.98], // Apple-style heavy ease out
          delay 
        }}
        className={cn("", className)}
        {...props}
      >
        {children}
      </motion.section>
    );
  }
);
RevealSection.displayName = "RevealSection";

