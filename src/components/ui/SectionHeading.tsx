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
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : 'text-left'} ${className}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm ${
            isDark
              ? 'bg-accent-orange/15 border border-accent-orange/30 text-accent-orange'
              : 'bg-accent-peach border border-orange-200/80 text-accent-orange'
          } ${centered ? 'mx-auto' : ''}`}
        >
          <BadgeIcon className="w-3.5 h-3.5 text-accent-orange" />
          <span>{badge}</span>
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight ${
          isDark ? 'text-white' : 'text-brand-dark'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base max-w-2xl leading-relaxed ${
            isDark ? 'text-text-light-muted' : 'text-text-muted'
          } ${centered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
