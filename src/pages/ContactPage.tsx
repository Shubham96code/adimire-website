import React from 'react';
import { useSearchParams } from '@/lib/navigation';
import { usePageMeta } from '@/lib/seo';
import LeadForm from '@/components/forms/LeadForm';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

export default function ContactPage() {
  usePageMeta(
    'Contact Us & Project Inquiry',
    'Connect with Adimire Ent at Office No. 201, Navale Icon, Narhe, Pune to discuss software engineering, web platforms, AI, or cloud architecture.'
  );

  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <MessageSquare className="w-3.5 h-3.5 text-cyan-300" />
            <span>Project Inquiry &amp; Technical Consultation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Have an Ambitious Idea?{' '}
            <em className="font-serif italic font-normal text-cyan-300">
              Let&apos;s Build It.
            </em>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Share your requirements with our Pune engineering team. Every submission is stored securely and visible inside your registered Client Dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="peach-glass-card rounded-3xl p-8 space-y-6">
              <h2 className="text-xl font-semibold text-white">Corporate Headquarters</h2>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Adimire Ent Office</div>
                    <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Email &amp; Web</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href="mailto:hrd@adimire.com"
                        className="text-xs font-mono text-cyan-300 hover:underline font-semibold"
                      >
                        hrd@adimire.com
                      </a>
                      <span className="text-white/25">•</span>
                      <a
                        href="https://www.adimire.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-slate-200 hover:text-cyan-300 hover:underline font-semibold"
                      >
                        www.adimire.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Direct Phone &amp; WhatsApp</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href="tel:+919766188988"
                        className="text-xs font-mono text-slate-200 hover:text-cyan-300 hover:underline font-semibold"
                      >
                        +91 9766188988
                      </a>
                      <span className="text-white/25">/</span>
                      <a
                        href="tel:+919975960000"
                        className="text-xs font-mono text-slate-200 hover:text-cyan-300 hover:underline font-semibold"
                      >
                        9975960000
                      </a>
                      <span className="text-white/25">•</span>
                      <a
                        href="https://wa.me/919766188988?text=Hi%20Adimire%20team,%20I%20have%20a%20project%20inquiry"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-2.5 font-mono text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-300" />
                  <span>Working Hours: Mon–Sat, 10:00 AM – 7:00 PM IST</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>Direct Engineering Review &amp; Confidentiality</span>
                </div>
              </div>
            </div>

            <div className="peach-glass-card rounded-3xl p-8">
              <h3 className="font-semibold text-white text-base mb-3">
                What happens after submission?
              </h3>
              <ol className="space-y-2.5 text-xs text-slate-300 list-decimal list-inside">
                <li>
                  <span className="text-white font-semibold">Saved to Operations Queue:</span>{' '}
                  Your brief receives a reference ID immediately in our database.
                </li>
                <li>
                  <span className="text-white font-semibold">Technical Scoping:</span>{' '}
                  Our solutions team reviews requirements and contacts you via phone or email.
                </li>
                <li>
                  <span className="text-white font-semibold">Dashboard Tracking:</span>{' '}
                  Signed-in clients can check live status updates inside the Client Portal.
                </li>
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7" id="inquiry-form">
            <LeadForm initialService={initialService} source="contact_page" />
          </div>
        </div>
      </div>
    </div>
  );
}
