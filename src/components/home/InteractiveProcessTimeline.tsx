'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedGlassImage from '@/components/ui/AnimatedGlassImage';
import {
  Compass,
  FileCode,
  Palette,
  Terminal,
  Rocket,
  LineChart,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discover',
    icon: Compass,
    headline: 'Deep Architectural & Problem Exploration',
    description:
      'We deconstruct your business model, operational bottlenecks, legacy systems, and user journeys to define crystal-clear software requirements.',
    deliverables: [
      'Comprehensive Technical Discovery Report',
      'System Architecture Blueprint & Stack Evaluation',
      'User Personas & Requirement Traceability Matrix',
    ],
    duration: 'Week 1 — 2',
  },
  {
    number: '02',
    title: 'Strategize',
    icon: FileCode,
    headline: 'Engineering Roadmap & Data Modeling',
    description:
      'We define data schemas, API contracts, infrastructure provisioning, and milestone sprints to eliminate scope creep and ensure deterministic delivery.',
    deliverables: [
      'Prisma/SQL Entity-Relationship Diagrams',
      'API Specification (OpenAPI / Swagger)',
      'Security, Compliance & Risk Assessment',
    ],
    duration: 'Week 2 — 3',
  },
  {
    number: '03',
    title: 'Design',
    icon: Palette,
    headline: 'Interactive Prototyping & Design Systems',
    description:
      'Our creative team engineers high-fidelity Figma design systems with surgical typography, micro-interactions, and accessible spatial glass aesthetics.',
    deliverables: [
      'Production-Ready Multi-Brand Figma Design System',
      'Interactive Usability Prototypes',
      'Component Token Guidelines for Engineering',
    ],
    duration: 'Week 3 — 5',
  },
  {
    number: '04',
    title: 'Develop',
    icon: Terminal,
    headline: 'Clean-Code Execution & Agile Sprints',
    description:
      'We write modular, type-safe Next.js and TypeScript code backed by automated test suites, distributed database indexing, and continuous peer reviews.',
    deliverables: [
      'Type-Safe Next.js & Node.js Codebase',
      'Automated Unit & Integration Test Suites',
      'Bi-Weekly Milestone Demonstrations',
    ],
    duration: 'Week 5 — 10',
  },
  {
    number: '05',
    title: 'Deploy',
    icon: Rocket,
    headline: 'Hardened Production Rollout & Edge CDN',
    description:
      'We orchestrate zero-downtime deployment pipelines with edge caching, automated SSL, load balancing, and real-time telemetry monitoring.',
    deliverables: [
      'Zero-Downtime Multi-Zone Production Deployment',
      'Continuous Deployment (CI/CD) Automation',
      'Penetration Testing & Security Sign-Off',
    ],
    duration: 'Week 10 — 12',
  },
  {
    number: '06',
    title: 'Optimize',
    icon: LineChart,
    headline: 'Continuous Telemetry & SLA Evolution',
    description:
      'Post-launch, we continuously monitor performance metrics, query latency, and user conversion rates, iterating with high-velocity feature sprints.',
    deliverables: [
      '24/7 SLA Technical Support & Maintenance',
      'Core Web Vitals & Conversion Monitoring',
      'Quarterly Technology Modernization Roadmap',
    ],
    duration: 'Ongoing Partnership',
  },
];

export default function InteractiveProcessTimeline() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const current = steps[activeStep];

  return (
    <div className="space-y-10">
      {/* Visual Step Pills / Timeline Track */}
      <div className="relative">
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-black/[0.08] -translate-y-1/2 z-0" />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeStep;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`p-3.5 rounded-2xl flex flex-col items-center text-center transition-all ${
                  isActive
                    ? 'bg-brand-dark text-white shadow-subtle-md scale-105'
                    : 'bg-white hover:bg-black/[0.02] text-text-primary border border-black/[0.06]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 transition-colors ${
                    isActive
                      ? 'bg-accent-orange text-white'
                      : 'bg-black/[0.04] text-text-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div
                  className={`text-[10px] font-mono tracking-widest uppercase font-semibold ${
                    isActive ? 'text-accent-orange' : 'text-text-muted'
                  }`}
                >
                  Phase {step.number}
                </div>
                <div className="text-xs font-bold mt-0.5">{step.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Card for Active Step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.number}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="editorial-card p-6 sm:p-10 border border-black/[0.06] bg-white relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-accent-orange">
                  {current.number}
                </span>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted block">
                    Execution Phase
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-brand-dark">
                    {current.headline}
                  </h4>
                </div>
              </div>

              <p className="text-sm text-text-muted leading-relaxed">
                {current.description}
              </p>

              {/* Deliverables */}
              <div className="space-y-2 pt-2 border-t border-black/[0.06]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-text-muted font-semibold">
                  Guaranteed Deliverables
                </div>
                {current.deliverables.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Photo 5 — Agile Collaboration & Sprint Workshop */}
            <div className="lg:col-span-5">
              <AnimatedGlassImage
                src="/images/collaboration-meeting.webp"
                alt="Adimire Agile Sprint Workshop and Design Review"
                aspectRatio="portrait"
                glowColor="amber"
                floatingBadges={[
                  {
                    icon: current.icon,
                    label: `Phase ${current.number}: ${current.title}`,
                    sublabel: current.duration,
                    position: 'bottom-left',
                  },
                  {
                    icon: CheckCircle2,
                    label: 'Sprint Accountability',
                    sublabel: 'Bi-Weekly Demos',
                    position: 'top-right',
                  },
                ]}
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
