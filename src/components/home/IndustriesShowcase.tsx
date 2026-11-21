'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  Sprout,
  Building2,
  ShoppingBag,
  UtensilsCrossed,
  GraduationCap,
  Landmark,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

interface IndustryItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  challenge: string;
  solution: string;
  impact: string;
  techStack: string;
  icon: any;
}

const industries: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    slug: 'healthcare',
    tagline: 'ABDM-Compliant Clinical OS & Telemedicine',
    challenge: 'Fragmented hospital records, delayed OPD queues, and compliance audits.',
    solution: 'Unified FHIR/HL7 electronic records, instant token dispensing, and automated insurance claims.',
    impact: '45% reduction in patient wait times',
    techStack: 'HL7/FHIR Protocol • Encrypted S3 • Node.js',
    icon: HeartPulse,
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Agri-Business',
    slug: 'agriculture',
    tagline: 'Direct Mandi Marketplace & Escrow Network',
    challenge: 'Middlemen price gouging, lack of cold-chain visibility, and payment default risks.',
    solution: 'Live APMC mandi pricing ticker, multilingual voice listings, and direct escrow payout settlement.',
    impact: '22% increase in net farmer realization',
    techStack: 'Voice AI • WebSockets • Geo-Fencing',
    icon: Sprout,
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Construction',
    slug: 'real-estate',
    tagline: 'Digital Property Inventory & Sales Engine',
    challenge: 'Double-booked unit inventories, slow offline broker commissions, and missed payment milestones.',
    solution: 'Real-time interactive unit inventory locks, automated builder demand letters, and broker CRM.',
    impact: '30% faster inventory liquidation',
    techStack: 'Interactive SVG • Next.js • PostgreSQL',
    icon: Building2,
  },
  {
    id: 'retail',
    name: 'Retail & Quick-Commerce',
    slug: 'retail',
    tagline: 'Omnichannel Commerce & Micro-Fulfillment',
    challenge: 'Stock stockouts, slow multi-vendor reconciliations, and checkout drop-offs.',
    solution: 'Headless sub-second checkout, automated warehouse stock alerts, and unified order routing.',
    impact: '3.2x higher mobile checkout conversion',
    techStack: 'Shopify Plus • Stripe API • Redis',
    icon: ShoppingBag,
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Food Service',
    slug: 'hospitality',
    tagline: 'High-Velocity Cloud POS & Kitchen Automation',
    challenge: 'Order billing bottlenecks during rush hours, kitchen ticket chaos, and raw material waste.',
    solution: '3-tap touch billing, synchronized kitchen display systems (KDS), and dynamic recipe deduction.',
    impact: '20% improvement in table turn velocity',
    techStack: 'Offline SQLite • Thermal Sync • Next.js',
    icon: UtensilsCrossed,
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    slug: 'education',
    tagline: 'Adaptive Learning Portals & Campus ERP',
    challenge: 'Disjointed fee collection, passive student engagement, and manual grading pipelines.',
    solution: 'Interactive cohort video portals, automated fee gateway reconciliation, and AI proctored exams.',
    impact: '99% on-time institutional fee collection',
    techStack: 'WebRTC • Video CDN • PostgreSQL',
    icon: GraduationCap,
  },
  {
    id: 'finance',
    name: 'Finance & FinTech',
    slug: 'finance',
    tagline: 'Secure Transaction Ledgers & API Banking',
    challenge: 'Strict PCI-DSS compliance, API banking rate limits, and latency spikes during high volume.',
    solution: 'Fault-tolerant distributed microservices, hardware-level encryption, and sub-100ms audit ledgers.',
    impact: 'Zero financial discrepancies across 10M+ events',
    techStack: 'Kafka • ISO27001 • Distributed Ledger',
    icon: Landmark,
  },
];

export default function IndustriesShowcase() {
  const [selectedId, setSelectedId] = useState<string>('healthcare');
  const active = industries.find((i) => i.id === selectedId) || industries[0];

  return (
    <div className="space-y-8">
      {/* Editorial Horizontal Tab Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
        {industries.map((ind) => {
          const Icon = ind.icon;
          const isSelected = ind.id === active.id;
          return (
            <button
              key={ind.id}
              onClick={() => setSelectedId(ind.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-brand-dark text-white shadow-subtle-md'
                  : 'bg-white hover:bg-black/[0.04] text-text-primary border border-black/[0.06]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-accent-orange' : 'text-text-muted'}`} />
              <span>{ind.name}</span>
            </button>
          );
        })}
      </div>

      {/* Narrative Editorial Card for Selected Industry */}
      <div className="editorial-card p-6 sm:p-10 bg-white border border-black/[0.06] shadow-subtle-md relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Strategic Breakdown */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-accent-peach border border-orange-100 text-accent-orange flex items-center justify-center">
                <active.icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                  Industry Focus
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-brand-dark">
                  {active.name}
                </h3>
              </div>
            </div>

            <p className="text-sm font-medium text-brand-dark">
              {active.tagline}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-red-50/50 border border-red-100">
                <div className="text-[10px] font-mono uppercase tracking-wider text-red-600 font-semibold mb-1">
                  The Sector Challenge
                </div>
                <div className="text-xs text-text-primary leading-relaxed">
                  {active.challenge}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-1">
                  Adimire Solution
                </div>
                <div className="text-xs text-text-primary leading-relaxed">
                  {active.solution}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between pt-3 border-t border-black/[0.06]">
              <div className="text-xs font-mono text-text-muted">
                Stack: <span className="text-brand-dark font-medium">{active.techStack}</span>
              </div>
              <Link
                href={`/industries/${active.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-orange hover:text-accent-orange-hover mt-2 sm:mt-0"
              >
                View Full Industry Case Study
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Verified Impact Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-brand-dark text-white shadow-dark-float flex flex-col justify-between min-h-[260px]">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                Empirical Outcome
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mt-2 leading-tight">
                {active.impact}
              </div>
              <p className="text-xs text-text-light-muted mt-3 leading-relaxed">
                Measured across production enterprise deployments with real client infrastructure.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-text-light-muted">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-orange" /> SLA Backed
              </span>
              <Link
                href={`/contact?industry=${active.slug}`}
                className="text-white hover:text-accent-orange font-semibold transition-colors"
              >
                Consult Our Specialist →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
