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
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold tracking-wide mb-4">
            <Video className="w-3.5 h-3.5 text-cyan-300" />
            <span>Interactive Platform Demonstration</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-light text-white leading-tight tracking-tight">
            Explore Our Prototype Suites{' '}
            <em className="font-serif italic font-normal text-cyan-300">
              Live in Action.
            </em>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Walk through our internal platform prototypes — admin consoles, role-based portals, and operational workflow models built by Adimire Ent.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: What to expect in a demo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="peach-glass-card rounded-3xl p-8 space-y-6">
              <h2 className="text-xl font-semibold text-white">What We Cover in Your Demo:</h2>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Full Admin Console Tour</div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      Explore granular permissions, audit logs, analytics dashboards, and role management.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Interactive End-User Portals</div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      Walk through responsive portals, operator interfaces, and checkout workflows.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Custom Workflow Mapping</div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      Discuss how your existing ERP, payment gateways, and databases connect into the architecture.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Hosting &amp; Deployment Options</div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      Review dedicated cloud, container orchestration, and modular licensing options.
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-xs font-mono text-slate-200">
                Duration: 30-45 minutes via Google Meet or Zoom. No obligation.
              </div>
            </div>
          </div>

          {/* Right Column: Demo Form */}
          <div className="lg:col-span-7">
            <DemoRequestForm initialProduct={initialProduct} />
          </div>
        </div>
      </div>
    </div>
  );
}
