import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import LeadForm from '@/components/forms/LeadForm';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  MessageSquare,
  Lock,
} from 'lucide-react';

export const metadata = {
  title: 'Contact Us & Project Inquiry — Adimire Ent',
  description:
    'Start a digital project with Adimire Ent. Request an architectural consultation, quotation, or technical assessment.',
};

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  const initialService = searchParams?.service || '';

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-accent-orange" />
            <span>Direct Technical Channels</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Have an Ambitious Idea?{' '}
            <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
              Let&apos;s Build It.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            Connect directly with our solutions engineering team. We review all technical specifications with an engineer on the first call, not an aggressive sales rep.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: Direct channels and trust cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="editorial-card p-8 bg-white border border-black/[0.06] shadow-subtle-md space-y-6">
              <h3 className="text-xl font-bold text-brand-dark mb-4">Corporate Headquarters</h3>

              <div className="space-y-4 text-sm text-text-muted">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-accent-peach text-accent-orange shrink-0 mt-0.5 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-brand-dark">Adimire Ent Office</div>
                    <div className="text-xs text-text-muted mt-0.5 leading-relaxed">
                      Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-accent-peach text-accent-orange shrink-0 mt-0.5 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-brand-dark">Executive & HR Inquiries</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href="mailto:hrd@adimire.com"
                        className="text-xs font-mono text-accent-orange hover:underline font-semibold"
                      >
                        hrd@adimire.com
                      </a>
                      <span className="text-black/20">•</span>
                      <a
                        href="https://www.adimire.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-brand-dark hover:underline font-semibold"
                      >
                        www.adimire.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-accent-peach text-accent-orange shrink-0 mt-0.5 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-brand-dark">Telephone & Direct Lines</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href="tel:+919766188988"
                        className="text-xs font-mono text-brand-dark hover:underline font-semibold"
                      >
                        +91 9766188988
                      </a>
                      <span className="text-black/20">/</span>
                      <a
                        href="tel:+919975960000"
                        className="text-xs font-mono text-brand-dark hover:underline font-semibold"
                      >
                        9975960000
                      </a>
                      <span className="text-black/20">•</span>
                      <a
                        href="https://wa.me/919766188988?text=Hi%20Adimire%20team,%20I%20have%20a%20project%20inquiry"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-600 hover:text-emerald-500"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-black/[0.06] space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-text-muted">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Response SLA: Within 24 Business Hours</span>
                </div>
                <div className="flex items-center gap-2 text-text-muted">
                  <Lock className="w-4 h-4 text-accent-orange" />
                  <span>100% Confidentiality & Bilateral NDA Protected</span>
                </div>
              </div>
            </div>

            <div className="editorial-card p-8 bg-white border border-black/[0.06] shadow-subtle-sm">
              <h4 className="font-bold text-brand-dark text-base mb-3">What happens after you reach out?</h4>
              <ol className="space-y-3 text-xs text-text-muted list-decimal list-inside">
                <li><span className="text-brand-dark font-medium">Initial Triage:</span> A senior engineer reviews your brief within 12 hours.</li>
                <li><span className="text-brand-dark font-medium">Technical Discovery:</span> 30-min call to map architectural constraints and scope.</li>
                <li><span className="text-brand-dark font-medium">Formal Proposal:</span> Fixed-scope timeline, tech stack recommendation, and transparent pricing.</li>
              </ol>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-10 bg-white border border-black/[0.08] shadow-subtle-md">
              <LeadForm initialService={initialService} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
