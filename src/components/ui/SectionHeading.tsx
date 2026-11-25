import React from 'react';
import { LucideIcon, Sparkles } from 'lucide-react';

interface SectionHeadingProps {
  badge?: string;
  badgeIcon?: LucideIcon;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  badge,
  badgeIcon: BadgeIcon = Sparkles,
  title,
  highlight,
  subtitle,
  centered = true,
  theme = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isLight = theme === 'light';

  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : 'text-left'} ${className}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wide mb-4 ${
            isLight
              ? 'bg-white/65 border border-[#0A1628]/15 text-[#0A1628]'
              : 'bg-cyan-400/15 border border-cyan-400/30 text-cyan-200'
          } ${centered ? 'mx-auto' : ''}`}
        >
          <BadgeIcon className={`w-3.5 h-3.5 ${isLight ? 'text-[#1D4ED8]' : 'text-cyan-300'}`} />
          <span>{badge}</span>
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight ${
          isLight ? 'text-[#0A1628]' : 'text-white'
        }`}
      >
        {title}{' '}
        {highlight && (
          <em
            className={`font-serif italic font-normal ${
              isLight ? 'text-[#1E3A8A]' : 'text-cyan-300'
            }`}
          >
            {highlight}
          </em>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base max-w-2xl leading-relaxed ${
            isLight ? 'text-[#1E293B]' : 'text-slate-300'
          } ${centered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
