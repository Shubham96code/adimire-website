'use client';

import React from 'react';
import Link from 'next/link';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { SERVICES_CATALOG } from '@/data/services-content';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Lock,
  Film,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white border-t border-white/10 relative overflow-hidden">
      <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Company Info (Verified Pune Facts) */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center">
              <AdimireLogo size="md" theme="dark" />
            </Link>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Adimire Ent is a Pune-based technology company delivering web platforms, mobile applications, cloud architectures, AI automation, and bespoke software systems built around business ambition.
            </p>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href="mailto:hrd@adimire.com" className="hover:text-white transition-colors">
                  hrd@adimire.com
                </a>
                <span className="text-white/20">•</span>
                <a
                  href="https://www.adimire.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.adimire.com
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href="tel:+919766188988" className="hover:text-white transition-colors">
                  +91 9766188988
                </a>
                <span className="text-white/20">/</span>
                <a href="tel:+919975960000" className="hover:text-white transition-colors">
                  9975960000
                </a>
                <span className="text-white/20">•</span>
                <a
                  href="https://wa.me/919766188988?text=Hi%20Adimire%20team,%20I%20have%20a%20project%20inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  WhatsApp
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/brand-film"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-sky-300 transition-colors"
              >
                <Film className="w-3.5 h-3.5" />
                <span>Watch 60s Brand Film</span>
              </Link>
            </div>
          </div>

          {/* Column 2: Engineering Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/services" className="hover:text-white transition-colors font-medium text-slate-300">
                  All Services
                </Link>
              </li>
              {SERVICES_CATALOG.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company & Platforms */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/solutions" className="hover:text-white transition-colors">Solutions &amp; Prototypes</Link></li>
              <li><Link href="/industries" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/technology" className="hover:text-white transition-colors">Technology Stack</Link></li>
              <li><Link href="/insights" className="hover:text-white transition-colors">Insights &amp; Blog</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/careers/apply" className="hover:text-white transition-colors">Apply Online</Link></li>
            </ul>
          </div>

          {/* Column 4: Portals & Legal */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Portals &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/contact" className="hover:text-white transition-colors">Project Inquiry</Link></li>
              <li><Link href="/demo" className="hover:text-white transition-colors">Request Prototype Demo</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Create Client Account</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Client Dashboard</Link></li>
              <li>
                <Link href="/admin" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
                  <Lock className="w-3 h-3 text-sky-400" />
                  <span>Operations Console</span>
                </Link>
              </li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} Adimire Ent. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
