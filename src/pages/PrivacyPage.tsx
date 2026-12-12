import React from 'react';
import { Link } from '@/lib/navigation';
import { usePageMeta } from '@/lib/seo';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  usePageMeta(
    'Privacy Policy',
    'Privacy Policy explaining how Adimire Ent collects, stores, and protects contact inquiries, account records, and career application data.'
  );

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="space-y-3 border-b border-white/15 pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Legal &amp; Data Protection</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-light text-white">
              Privacy{' '}
              <em className="font-serif italic font-normal text-cyan-300">Policy</em>
            </h1>
            <p className="text-xs font-mono text-slate-300">
              Effective Date: November 24, 2026 • Adimire Ent (Narhe, Pune – 411041)
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-200 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
              <p>
                We collect information you voluntarily submit through our website forms, including:
                project inquiry details (full name, email, phone, company, budget tier, and project scope),
                account registration records (name, email, hashed password, optional company details),
                and career application submissions (contact details, portfolio URLs, and uploaded resume files).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">2. How We Use Submitted Data</h2>
              <p>
                Submitted inquiries and demo requests are stored solely so our engineering and operations staff can evaluate project requirements, prepare technical proposals, and share milestone updates in authenticated Client Dashboards. Resume uploads are accessed exclusively by authorized administrators during recruitment review.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">3. Authentication, Passwords &amp; Access Controls</h2>
              <p>
                Passwords are never stored in plaintext and are cryptographically hashed using bcrypt before storage. Access to administrative views, user records, and uploaded resumes is restricted on the server through role-based authorization (ADMIN, EDITOR, CLIENT) and HttpOnly session cookies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white">4. Data Retention &amp; Deletion Requests</h2>
              <p>
                You may request access to, correction of, or deletion of your inquiry or career application records at any time by contacting us directly at{' '}
                <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-medium hover:underline">
                  hrd@adimire.com
                </a>{' '}
                or visiting our office at Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-white/15 flex items-center justify-between text-xs">
            <Link href="/terms" className="text-cyan-300 font-semibold hover:underline min-h-[44px] inline-flex items-center">
              Read Terms &amp; Conditions →
            </Link>
            <Link href="/contact" className="text-slate-300 hover:text-white min-h-[44px] inline-flex items-center">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
