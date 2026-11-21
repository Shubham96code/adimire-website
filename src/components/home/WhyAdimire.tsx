'use client';

import React from 'react';
import AnimatedGlassImage from '@/components/ui/AnimatedGlassImage';
import {
  TrendingUp,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
  Handshake,
  CheckCircle2,
  Award,
} from 'lucide-react';

const advantages = [
  {
    number: '01',
    title: 'Business-Focused Engineering',
    desc: 'We do not build technology for technology’s sake. Every architectural decision is evaluated against conversion velocity, operational margin, and measurable business ROI.',
    icon: TrendingUp,
  },
  {
    number: '02',
    title: 'Modern Technology Architecture',
    desc: 'Zero legacy baggage. We architect on Next.js App Router, TypeScript, edge runtimes, and PostgreSQL—delivering sub-second performance and zero vendor lock-in.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Scalable Development',
    desc: 'From day one, systems are structured to scale horizontally. Distributed caching, microservices segregation, and database read-replicas prevent performance degradation.',
    icon: Layers,
  },
  {
    number: '04',
    title: 'Security-Conscious Implementation',
    desc: 'Zero-trust architecture, automated dependency vulnerability scans, end-to-end encryption (TLS 1.3), and compliance with SOC-2, ABDM, and GDPR frameworks.',
    icon: ShieldCheck,
  },
  {
    number: '05',
    title: 'User-Centered Design',
    desc: 'High-end aesthetic systems paired with behavioral psychology. We design interfaces that eliminate cognitive friction and make complex software effortlessly intuitive.',
    icon: Users,
  },
  {
    number: '06',
    title: 'Long-Term Technical Partnership',
    desc: 'We are not transactional coders. We serve as continuous technology advisors, maintaining 99.99% SLAs, monitoring Core Web Vitals, and iterating software quarterly.',
    icon: Handshake,
  },
];

export default function WhyAdimire() {
  return (
    <div className="space-y-12">
      {/* Photo 4 — Executive Strategic Partnership Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center editorial-card p-6 sm:p-10 bg-background border border-black/[0.06] shadow-subtle-sm">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-peach text-accent-orange text-xs font-mono font-semibold">
            <Handshake className="w-3.5 h-3.5" />
            <span>Long-Term Advisory Model</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
            A Strategic Technology Partner,{' '}
            <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
              Not Just a Vendor.
            </span>
          </h3>
          <p className="text-sm text-text-muted leading-relaxed">
            We partner with business leaders on multi-quarter roadmaps. You work directly with principal engineers and solutions architects who take personal ownership of system uptime, code quality, and conversion metrics.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-dark">
              <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0" />
              <span>Full source code & IP transfer</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-brand-dark">
              <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0" />
              <span>Dedicated Slack / WhatsApp war-room</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-brand-dark">
              <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0" />
              <span>Contractual 99.9% uptime SLA</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-brand-dark">
              <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0" />
              <span>Zero recurring royalties for custom builds</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AnimatedGlassImage
            src="/images/enterprise-partnership.webp"
            alt="Adimire Enterprise Strategic Partnership Handshake"
            aspectRatio="video"
            glowColor="orange"
            floatingBadges={[
              {
                icon: Handshake,
                label: 'Strategic Technical Advisory',
                sublabel: 'Zero Vendor Lock-In Guarantee',
                position: 'bottom-left',
              },
              {
                icon: ShieldCheck,
                label: '100% IP Transferred',
                sublabel: 'Full Git Repositories',
                position: 'top-right',
              },
            ]}
          />
        </div>
      </div>

      {/* Six Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advantages.map((adv) => {
          const Icon = adv.icon;
          return (
            <div
              key={adv.number}
              className="editorial-card p-8 bg-white border border-black/[0.06] hover:border-accent-orange/40 flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-background border border-black/[0.06] flex items-center justify-center text-brand-dark group-hover:text-accent-orange group-hover:bg-accent-peach transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-extrabold font-mono text-black/20 group-hover:text-accent-orange transition-colors">
                    {adv.number}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-brand-dark mb-2.5">
                  {adv.title}
                </h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  {adv.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-black/[0.04] mt-6 flex items-center gap-1.5 text-[11px] font-mono text-accent-orange font-semibold">
                <span>Standard Enterprise SLA</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
