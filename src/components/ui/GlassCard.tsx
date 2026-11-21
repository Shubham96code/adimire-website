'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  onClick,
  hoverEffect = true,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`glass-panel rounded-3xl p-6 sm:p-8 ${
        hoverEffect ? 'glass-hover' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
