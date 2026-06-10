import React from 'react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

export function Card({ className, children, animate = true, index = 0, ...props }) {
  const Component = animate ? motion.div : 'div';
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: index * 0.05, duration: 0.4 },
      }
    : {};

  return (
    <Component
      className={cn(
        'bg-surface border border-border rounded-3xl p-6 transition-all duration-200 hover:bg-surface-elevated hover:border-border-subtle',
        className
      )}
      {...animationProps}
      {...props}
    >
      {children}
    </Component>
  );
}
