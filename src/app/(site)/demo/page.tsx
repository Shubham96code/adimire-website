import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import DemoRequestForm from '@/components/forms/DemoRequestForm';
import {
  Calendar,
  Sparkles,
  CheckCircle2,
  Video,
} from 'lucide-react';

export const metadata = {
  title: 'Request a Live Demo — Adimire Software Products',
  description:
    'Schedule a 1-on-1 walkthrough of our flagship software: PropSpace, KisanSetu, MedPulse, or DineFlow.',
};

export default function DemoPage({
  searchParams,
}: {
  searchParams?: { product?: string };
}) {
  const initialProduct = searchParams?.product || 'Adimire PropSpace™';

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Video className="w-3.5 h-3.5 text-accent-orange" />
            <span>Interactive Platform Demonstration</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Experience Our Platforms{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-secondary to-amber-500 bg-clip-text text-transparent">
              Live in Action.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            See real-time dashboards, floor plan visualizers, automated mandi pricing, and hospital EHR workflows populated with realistic enterprise datasets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: What to expect in a demo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="editorial-card p-8 bg-white border border-black/[0.06] shadow-subtle-md space-y-6">
              <h3 className="text-xl font-bold text-brand-dark">What We Cover in Your Demo:</h3>

              <div className="space-y-4 text-sm text-text-muted">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-brand-dark">Full Admin Console Tour</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      Explore granular permissions, audit logs, analytics dashboards, and role management.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-brand-dark">Interactive End-User Portals</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      Walk through mobile apps, kiosk interfaces, or customer checkout flows.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-brand-dark">Custom Workflow Mapping</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      Discuss how your existing ERP, payment gateways, and databases connect into the platform.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-brand-dark">Hosting & SLA Options</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      Review dedicated cloud versus on-premise Kubernetes hosting and licensing terms.
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-background border border-black/[0.04] text-xs font-mono text-text-muted">
                ⏱ Duration: 30–45 minutes via Google Meet or Zoom. No obligation.
              </div>
            </div>
          </div>

          {/* Right Column: Demo Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-10 bg-white border border-black/[0.08] shadow-subtle-md">
              <DemoRequestForm initialProduct={initialProduct} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
