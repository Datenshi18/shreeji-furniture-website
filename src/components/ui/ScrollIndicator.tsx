'use client';

import { motion } from 'framer-motion';

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 pointer-events-none">
      <span className="text-xs uppercase tracking-[0.3em] font-sans text-background mix-blend-difference">Discover</span>
      <div className="w-[1px] h-16 bg-background/20 relative overflow-hidden mix-blend-difference">
        <motion.div 
          className="absolute top-0 left-0 w-full h-full bg-background mix-blend-difference"
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  );
}
