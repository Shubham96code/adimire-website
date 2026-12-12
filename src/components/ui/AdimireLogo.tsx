'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface AdimireLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'light' | 'dark';
  showText?: boolean;
  className?: string;
}

export default function AdimireLogo({
  size = 'md',
  theme = 'light',
  showText = true,
  className = '',
}: AdimireLogoProps) {
  const sizeMap = {
    sm: { img: 28, text: 'text-sm', subText: 'text-[9px]' },
    md: { img: 36, text: 'text-base', subText: 'text-[10px]' },
    lg: { img: 48, text: 'text-xl', subText: 'text-xs' },
    xl: { img: 68, text: 'text-2xl', subText: 'text-sm' },
  };

  const current = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative shrink-0 rounded-xl overflow-hidden flex items-center justify-center transition-transform hover:scale-105 ${
          theme === 'dark'
            ? 'bg-white p-1 border border-white/20 shadow-sm'
            : 'bg-white p-0.5 border border-slate-200 shadow-sm'
        }`}
        style={{
          width: `${current.img}px`,
          height: `${current.img}px`,
        }}
      >
        <AppImage
          src="/adimire-logo.jpg"
          alt="Adimire Ent Official Logo"
          width={current.img * 2}
          height={current.img * 2}
          className="object-contain w-full h-full"
          priority
        />
      </div>

      {showText && (
        <div className="flex items-baseline gap-1 select-none">
          <span
            className={`font-extrabold tracking-tight ${current.text} ${
              theme === 'dark' ? 'text-white' : 'text-[#0A1628]'
            }`}
          >
            ADIMIRE
          </span>
          <span
            className={`font-mono font-semibold tracking-widest uppercase ${current.subText} ${
              theme === 'dark' ? 'text-sky-400' : 'text-[#2563EB]'
            }`}
          >
            ENT
          </span>
          <span
            className={`text-[9px] font-mono leading-none ${
              theme === 'dark' ? 'text-white/40' : 'text-slate-400'
            }`}
          >
            ®
          </span>
        </div>
      )}
    </div>
  );
}
