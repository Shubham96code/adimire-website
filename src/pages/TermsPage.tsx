import React from 'react';
import { Link } from '@/lib/navigation';
import { usePageMeta } from '@/lib/seo';
import { FileCheck } from 'lucide-react';

export default function TermsPage() {
  usePageMeta(
    'Terms & Conditions',
    'Terms and Conditions governing use of the Adimire Ent website, client portal, software prototypes, and inquiry submissions.'
  );

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="space-y-3 border-b border-white/15 pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 font-semibold">
              <FileCheck className="w-4 h-4" />
              <span>Service Terms</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-light text-white">
              Terms &amp;{' '}
              <em className="font-serif italic font-normal text-cyan-300">Conditions</em>
            </h1>
            <p className="text-xs font-mono text-slate-300">
              Effective Date: November 24, 2026 • Adimire Ent (Pune, Maharashtra, India)
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-200 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">1. Platform Scope &amp; Prototypes</h2>
              <p>
                Certain software suites showcased on this site—including PropSpace™, KisanSetu™, MedPulse™, CommerceCraft™, DineFlow™, CoreSync™, and ResidentOS™—are presented explicitly as internal prototypes, concept platforms, or reference architectures demonstrating technical capabilities rather than binding SLA guarantees until formalized in a signed client Master Services Agreement.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">2. Project Proposals &amp; Intellectual Property</h2>
              <p>
                Submitting a contact inquiry or creating a Client Account initiates discussion and does not establish a binding service contract until scope, timeline, deliverables, and commercial terms are mutually executed in writing. Unless agreed otherwise in writing, client-commissioned custom source repositories transfer ownership cleanly upon project milestone settlement.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">3. Account Responsibility</h2>
              <p>
                Users registering Client Accounts agree to keep credentials confidential and avoid automated scraping, spam submissions, or unauthorized privilege probing against protected routes and APIs.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">4. Careers &amp; Internships</h2>
              <p>
                All full-time and internship listings reflect current openings and structured learning programs at Adimire Ent. Submitting an application does not guarantee an offer or future Pre-Placement Offer (PPO); hiring decisions depend solely on technical evaluations and role availability.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">5. Contact &amp; Governing Jurisdiction</h2>
              <p>
                These terms are governed by applicable laws of India with jurisdiction in Pune, Maharashtra. Questions may be directed to{' '}
                <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-medium hover:underline">
                  hrd@adimire.com
                </a>{' '}
                or +91 9766188988 / +91 9975960000.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-white/15 flex items-center justify-between text-xs">
            <Link href="/privacy" className="text-cyan-300 font-semibold hover:underline min-h-[44px] inline-flex items-center">
              ← Read Privacy Policy
            </Link>
            <Link href="/contact" className="text-slate-300 hover:text-white min-h-[44px] inline-flex items-center">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
