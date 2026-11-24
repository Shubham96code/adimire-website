import React from 'react';
import LeadForm from '@/components/forms/LeadForm';
import SceneStage3D from '@/components/three/SceneStage3D';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Contact Us & Project Inquiry',
  description:
    'Connect with Adimire Ent at Office No. 201, Navale Icon, Narhe, Pune to discuss software engineering, web platforms, AI, or cloud architecture.',
};

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  const initialService = searchParams?.service || '';

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Project Inquiry &amp; Technical Consultation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
            Have an Ambitious Idea?{' '}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] bg-clip-text text-transparent">
              Let&apos;s Build It.
            </span>
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Share your requirements with our Pune engineering team. Every submission is stored securely and visible inside your registered Client Dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SceneStage3D
              scene="contact-sphere"
              label="Global Connection Node"
              sublabel="Narhe, Pune • Drag to orbit"
              variant="dark"
              heightClass="h-[260px] sm:h-[290px]"
            />

            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-[#0A1628]">Corporate Headquarters</h2>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563EB] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A1628]">Adimire Ent Office</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563EB] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A1628]">Email &amp; Web</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href="mailto:hrd@adimire.com"
                        className="text-xs font-mono text-[#2563EB] hover:underline font-semibold"
                      >
                        hrd@adimire.com
                      </a>
                      <span className="text-slate-300">•</span>
                      <a
                        href="https://www.adimire.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-[#0A1628] hover:underline font-semibold"
                      >
                        www.adimire.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563EB] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A1628]">Direct Phone &amp; WhatsApp</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <a
                        href="tel:+919766188988"
                        className="text-xs font-mono text-[#0A1628] hover:underline font-semibold"
                      >
                        +91 9766188988
                      </a>
                      <span className="text-slate-300">/</span>
                      <a
                        href="tel:+919975960000"
                        className="text-xs font-mono text-[#0A1628] hover:underline font-semibold"
                      >
                        9975960000
                      </a>
                      <span className="text-slate-300">•</span>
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

              <div className="pt-5 border-t border-slate-100 space-y-2.5 font-mono text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#2563EB]" />
                  <span>Working Hours: Mon–Sat, 10:00 AM – 7:00 PM IST</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Direct Engineering Review &amp; Confidentiality</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-[#0A1628] text-base mb-3">
                What happens after submission?
              </h3>
              <ol className="space-y-2.5 text-xs text-slate-600 list-decimal list-inside">
                <li>
                  <span className="text-[#0A1628] font-semibold">Saved to Operations Queue:</span>{' '}
                  Your brief receives a reference ID immediately in our database.
                </li>
                <li>
                  <span className="text-[#0A1628] font-semibold">Technical Scoping:</span>{' '}
                  Our solutions team reviews requirements and contacts you via phone or email.
                </li>
                <li>
                  <span className="text-[#0A1628] font-semibold">Dashboard Tracking:</span>{' '}
                  Signed-in clients can check live status updates inside the Client Portal.
                </li>
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadForm initialService={initialService} source="contact_page" />
          </div>
        </div>
      </div>
    </div>
  );
}
