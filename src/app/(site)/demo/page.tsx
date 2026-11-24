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
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Video className="w-3.5 h-3.5 text-blue-600" />
            <span>Interactive Platform Demonstration</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0A1628] leading-tight">
            Explore Our Prototype Suites{' '}
            <span className="bg-gradient-to-r from-[#0A1628] via-blue-600 to-sky-500 bg-clip-text text-transparent">
              Live in Action.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Walk through our internal platform prototypes — admin consoles, role-based portals, and operational workflow models built by Adimire Ent.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: What to expect in a demo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl p-8 bg-white border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-[#0A1628]">What We Cover in Your Demo:</h3>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0A1628]">Full Admin Console Tour</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Explore granular permissions, audit logs, analytics dashboards, and role management.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0A1628]">Interactive End-User Portals</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Walk through responsive portals, operator interfaces, and checkout workflows.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0A1628]">Custom Workflow Mapping</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Discuss how your existing ERP, payment gateways, and databases connect into the architecture.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0A1628]">Hosting & Deployment Options</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Review dedicated cloud, container orchestration, and modular licensing options.
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-600">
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
