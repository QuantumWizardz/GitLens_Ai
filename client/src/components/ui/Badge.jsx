import React from 'react';
import { cn } from '../../utils/cn';

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-surface-elevated text-text-primary border border-border',
    success: 'bg-accent-green/10 text-accent-green border border-accent-green/20',
    warning: 'bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/20',
    danger: 'bg-accent-red/10 text-accent-red border border-accent-red/20',
    info: 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20',
    purple: 'bg-accent-purple/10 text-accent-purple border border-accent-purple/20',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-xl text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
