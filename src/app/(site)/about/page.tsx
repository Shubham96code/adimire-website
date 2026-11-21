import React from 'react';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Globe2,
  Users2,
  Cpu,
  Target,
  Compass,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const metadata = {
  title: 'About Adimire Ent — Transforming Ideas Into Intelligent Digital Solutions',
  description:
    'Learn about our engineering philosophy, mission, and the digital solutions driving Adimire Ent.',
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-accent-orange" />
            <span>Corporate Philosophy</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Pioneering Digital Solutions with{' '}
            <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
              Precision & Scale.
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-text-muted leading-relaxed">
            Adimire Ent was founded to engineer high-performance software products, scalable enterprise platforms, and digital experiences that eliminate operational bottlenecks and help businesses move forward.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="editorial-card p-8 sm:p-10 bg-white border border-black/[0.06] shadow-subtle-md">
            <div className="w-12 h-12 rounded-2xl bg-accent-peach text-accent-orange flex items-center justify-center mb-6 shadow-sm">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-3">Our Core Mission</h3>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed">
              To empower organizations across agriculture, real estate, healthcare, retail, and finance with robust software that streamlines workflows, reduces human error, and delivers measurable ROI from day one.
            </p>
          </div>

          <div className="editorial-card p-8 sm:p-10 bg-white border border-black/[0.06] shadow-subtle-md">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-accent-orange flex items-center justify-center mb-6 shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-3">The Modern Design Vision</h3>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed">
              We believe enterprise tools should be as elegant and frictionless as the world&apos;s best consumer applications. Through modern glassmorphic accents and clean visual hierarchies, we make complex data effortless to operate.
            </p>
          </div>
        </div>

        {/* Four Architectural Tenets */}
        <div className="mb-20">
          <SectionHeading
            badge="Engineering Manifesto"
            title="Our Four Non-Negotiable"
            highlight="Engineering Tenets"
            subtitle="The fundamental standards applied to every line of code we write."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'High Velocity',
                desc: 'Sub-second page speeds, optimized server rendering, and instant edge responses.',
              },
              {
                icon: ShieldCheck,
                title: 'Zero-Trust Security',
                desc: 'Encrypted communication, role-based permissions, and strict data isolation.',
              },
              {
                icon: Cpu,
                title: 'Modular Foundations',
                desc: 'Domain-driven modular software designed to grow seamlessly as your traffic scales.',
              },
              {
                icon: Users2,
                title: 'Human-Centered UX',
                desc: 'Clean typography, intuitive navigation, and beautiful frosted glass accents.',
              },
            ].map((tenet, idx) => {
              const Icon = tenet.icon;
              return (
                <div
                  key={idx}
                  className="editorial-card p-6 bg-white border border-black/[0.06] shadow-subtle-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-brand-dark mb-2">{tenet.title}</h4>
                  <p className="text-xs text-text-muted leading-relaxed">{tenet.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="editorial-card p-8 sm:p-12 bg-brand-dark text-white shadow-dark-float border-white/10 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Partner with Adimire Ent Today
          </h3>
          <p className="text-sm text-text-light-muted mb-6 max-w-xl mx-auto">
            Discuss your technical goals with our senior engineering team and discover how our platforms can elevate your organization.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full font-semibold text-white bg-accent-orange hover:bg-accent-orange-hover shadow-orange-soft transition-all"
            >
              Start a Conversation
            </Link>
            <Link
              href="/products"
              className="px-8 py-3.5 rounded-full font-semibold text-white/80 hover:text-white hover:bg-white/10 border border-white/10 transition-all"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
