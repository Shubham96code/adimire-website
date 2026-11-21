'use client';

import React from 'react';
import AnimatedGlassImage from '@/components/ui/AnimatedGlassImage';
import { Globe, Layers, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';

interface BusinessDivisionsProps {
  onScrollTo: (id: string, e?: React.MouseEvent) => void;
}

export default function BusinessDivisions({ onScrollTo }: BusinessDivisionsProps) {
  const divisions = [
    {
      number: '01',
      title: 'IT Services & Digital Growth',
      icon: Globe,
      anchor: 'services',
      tagline: 'Custom Engineering & Market Scale',
      image: '/images/team-engineering.webp',
      imageBadge: 'Full-Stack Delivery Pods',
      description:
        'Website development, headless e-commerce, native & cross-platform mobile apps, UI/UX design, algorithmic SEO, digital marketing, lead generation, and branding.',
      capabilities: [
        'Corporate & Headless E-Commerce Websites',
        'Native iOS & Android Applications',
        'High-Converting UI/UX Design Systems',
        'SEO, Performance & Paid Growth Marketing',
      ],
      ctaText: 'Explore Service Packages',
      badge: 'Core Services',
      accent: 'border-orange-200 hover:border-accent-orange/50',
    },
    {
      number: '02',
      title: 'Software Products & Platforms',
      icon: Layers,
      anchor: 'products',
      tagline: 'Reusable Multi-Industry SaaS',
      image: '/images/logistics-industry.webp',
      imageBadge: '120+ Mandi & Supply Chains',
      description:
        'Proprietary software suites designed to eliminate multi-year custom build cycles: Real Estate OS, Farmer Connect, Hospital EHR, Restaurant POS, CRM/ERP, and Society OS.',
      capabilities: [
        'PropSpace™ Real Estate Broker & Builder OS',
        'KisanSetu™ Farmer Mandi Escrow Marketplace',
        'MedPulse™ ABDM Hospital Clinical System',
        'DineFlow™ Cloud POS & CoreSync™ ERP',
      ],
      ctaText: 'View Software Products',
      badge: 'Flagship Platforms',
      accent: 'border-amber-200 hover:border-accent-amber/50',
    },
    {
      number: '03',
      title: 'Industry-Specific Solutions',
      icon: Building2,
      anchor: 'industries',
      tagline: 'Tailored Vertical Workflows',
      image: '/images/modern-architecture.webp',
      imageBadge: 'High-Rise PropTech & Smart Cities',
      description:
        'Customized digital operating architectures tailored to high-stakes compliance, transactional volume, and operational bottlenecks across 7 target industries.',
      capabilities: [
        'Real Estate (Builders, brokers, property managers)',
        'Agriculture (Farmers, buyers, cooperatives)',
        'Healthcare (Clinics, hospitals, diagnostics)',
        'Retail, Hospitality, Education & Finance',
      ],
      ctaText: 'Explore Industry Solutions',
      badge: 'Vertical Expertise',
      accent: 'border-slate-200 hover:border-brand-dark/40',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {divisions.map((div) => {
        const Icon = div.icon;
        return (
          <div
            key={div.number}
            className={`editorial-card p-7 sm:p-9 bg-white border ${div.accent} flex flex-col justify-between group shadow-subtle-sm transition-all`}
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-accent-peach text-accent-orange flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-background border border-black/[0.06] text-text-muted">
                    {div.badge}
                  </span>
                  <span className="text-xl font-extrabold font-mono text-black/20 group-hover:text-accent-orange transition-colors">
                    {div.number}
                  </span>
                </div>
              </div>

              <div className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold mb-1">
                Division {div.number}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-dark group-hover:text-accent-orange transition-colors">
                {div.title}
              </h3>
              <p className="text-xs font-semibold text-text-muted mt-1 mb-4">
                {div.tagline}
              </p>

              {/* Animated Glass Image */}
              <div className="mb-5">
                <AnimatedGlassImage
                  src={div.image}
                  alt={div.title}
                  aspectRatio="video"
                  glowColor={div.number === '01' ? 'orange' : div.number === '02' ? 'amber' : 'blue'}
                  floatingBadges={[
                    {
                      icon: Icon,
                      label: div.imageBadge,
                      position: 'bottom-left',
                    },
                  ]}
                />
              </div>

              <p className="text-xs text-text-muted leading-relaxed mb-5">
                {div.description}
              </p>

              <div className="space-y-2 pt-4 border-t border-black/[0.06] mb-6">
                <div className="text-[11px] font-mono uppercase tracking-wider text-brand-dark font-semibold">
                  Core Offerings:
                </div>
                {div.capabilities.map((cap, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-black/[0.06]">
              <button
                onClick={(e) => onScrollTo(div.anchor, e)}
                className="w-full inline-flex items-center justify-between px-5 py-3 rounded-2xl text-xs font-semibold bg-background hover:bg-brand-dark hover:text-white text-brand-dark border border-black/[0.08] transition-all group-hover:border-accent-orange/40"
              >
                <span>{div.ctaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
