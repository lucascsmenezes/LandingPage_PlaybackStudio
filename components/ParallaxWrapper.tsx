import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface ParallaxWrapperProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
  direction?: 'up' | 'down';
}

const ParallaxWrapper: React.FC<ParallaxWrapperProps> = ({ 
  children, 
  offset = 50, 
  className = "",
  direction = 'up'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yRange = direction === 'up' ? [offset, -offset] : [-offset, offset];
  const y = useTransform(scrollYProgress, [0, 1], yRange);

  // Optimization: Disable parallax if reduced motion is preferred
  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={`relative ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div 
        style={{ y }} 
        className="will-change-transform w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default ParallaxWrapper;