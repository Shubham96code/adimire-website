'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface FloatingBadge {
  icon?: any;
  label: string;
  sublabel?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center-bottom';
}

interface AnimatedGlassImageProps {
  src: string;
  alt: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'wide' | 'auto';
  floatingBadges?: FloatingBadge[];
  className?: string;
  glowColor?: 'orange' | 'amber' | 'blue' | 'none';
  enableTilt?: boolean;
}

export default function AnimatedGlassImage({
  src,
  alt,
  aspectRatio = 'video',
  floatingBadges = [],
  className = '',
  glowColor = 'orange',
  enableTilt = true,
}: AnimatedGlassImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth mouse tilt values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const aspectClass = {
    video: 'aspect-[16/10]',
    wide: 'aspect-[21/9]',
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    auto: '',
  }[aspectRatio];

  const badgePositionClass = (pos: FloatingBadge['position'] = 'bottom-left') => {
    switch (pos) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-right':
        return 'top-4 right-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      case 'center-bottom':
        return 'bottom-4 left-1/2 -translate-x-1/2';
      case 'bottom-left':
      default:
        return 'bottom-4 left-4';
    }
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      className={`relative group rounded-3xl overflow-visible perspective-1000 ${className}`}
    >
      {/* Ambient background glow behind image */}
      {glowColor === 'orange' && (
        <div className="absolute -inset-2 bg-gradient-to-r from-accent-orange/20 via-accent-amber/20 to-accent-orange/10 rounded-3xl blur-2xl opacity-40 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />
      )}
      {glowColor === 'amber' && (
        <div className="absolute -inset-2 bg-gradient-to-r from-accent-amber/25 to-orange-400/15 rounded-3xl blur-2xl opacity-40 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />
      )}
      {glowColor === 'blue' && (
        <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/15 rounded-3xl blur-2xl opacity-35 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none" />
      )}

      {/* Main Glass Card Frame */}
      <div
        className={`relative w-full ${aspectClass} rounded-3xl overflow-hidden bg-brand-dark/5 border border-white/80 shadow-subtle-md transition-all duration-500 group-hover:shadow-subtle-lg`}
      >
        {/* Next.js Image with subtle zoom on hover */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Sophisticated glassmorphic gradient overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-brand-dark/15 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

        {/* Diagonal Light Sheen on hover */}
        <div
          className={`absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none ${
            isHovered ? 'animate-sheen' : ''
          }`}
        />

        {/* Floating Glassmorphic Badges */}
        {floatingBadges.map((badge, idx) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={idx}
              initial={{ y: 0 }}
              animate={{ y: [0, -3, 0] }}
              transition={{
                duration: 3 + idx * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute ${badgePositionClass(
                badge.position
              )} z-10 glass-dock px-3.5 py-2 rounded-2xl border border-white/90 shadow-subtle-md flex items-center gap-2.5 backdrop-blur-md max-w-[90%] transition-transform group-hover:scale-105`}
            >
              {Icon && (
                <div className="w-7 h-7 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center shrink-0 shadow-sm">
                  <Icon className="w-4 h-4" />
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-bold text-brand-dark truncate leading-tight">
                  {badge.label}
                </div>
                {badge.sublabel && (
                  <div className="text-[10px] font-mono text-text-muted truncate mt-0.5">
                    {badge.sublabel}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
