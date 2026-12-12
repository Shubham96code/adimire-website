'use client';

import React from 'react';
import { Link } from '@/lib/navigation';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { SERVICES_CATALOG } from '@/data/services-content';
import { useSiteConfig } from '@/lib/site-config';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Lock,
  Film,
  Globe,
  MessageCircle,
  Linkedin,
  Github,
  Twitter,
  Instagram,
} from 'lucide-react';

export default function Footer() {
  const { settings } = useSiteConfig();

  const footerDescription =
    settings.footer_description ||
    'Adimire Ent is a Pune-based technology company delivering web platforms, mobile applications, cloud architectures, AI automation, and bespoke software systems built around business ambition.';
  const contactEmail = settings.contact_email || 'hrd@adimire.com';
  const contactPhone = settings.contact_phone || '+91 9766188988 / +91 9975960000';
  const officeAddress =
    settings.office_address ||
    'Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041';
  const websiteUrl = settings.website_url || 'https://www.adimire.com';
  const whatsappUrl =
    settings.social_whatsapp ||
    'https://wa.me/919766188988?text=Hi%20Adimire%20team,%20I%20have%20a%20project%20inquiry';
  const copyrightText =
    settings.footer_copyright || `© ${new Date().getFullYear()} Adimire Ent. All rights reserved.`;

  const extraSocials = [
    { href: settings.social_linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: settings.social_github, label: 'GitHub', icon: Github },
    { href: settings.social_twitter, label: 'X / Twitter', icon: Twitter },
    { href: settings.social_instagram, label: 'Instagram', icon: Instagram },
  ].filter((s) => typeof s.href === 'string' && /^https?:\/\//i.test(s.href.trim()));

  return (
    <footer className="relative bg-gradient-to-b from-transparent via-[#031322]/75 to-[#020A14]/95 backdrop-blur-md text-slate-100 border-t border-cyan-300/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Company Info (Verified Pune Facts) */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center min-h-[44px]">
              <AdimireLogo size="md" theme="dark" />
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
              {footerDescription}
            </p>

            <div className="space-y-2.5 text-xs text-slate-200">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <a href={`mailto:${contactEmail}`} className="hover:text-cyan-300 transition-colors">
                  {contactEmail}
                </a>
                <span className="text-white/25">•</span>
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition-colors"
                >
                  {websiteUrl.replace(/^https?:\/\//, '')}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span>{contactPhone}</span>
                <span className="text-white/25">•</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-emerald-200 font-medium"
                >
                  WhatsApp
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  {officeAddress}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/brand-film"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-medium text-cyan-200 transition-colors"
              >
                <Film className="w-3.5 h-3.5" />
                <span>Watch 60s Brand Film</span>
              </Link>
            </div>
          </div>

          {/* Column 2: Engineering Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/services" className="hover:text-white transition-colors font-medium text-white">
                  All Services
                </Link>
              </li>
              {SERVICES_CATALOG.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="hover:text-cyan-200 transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company & Platforms */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><Link href="/about" className="hover:text-cyan-200 transition-colors">About Us</Link></li>
              <li><Link href="/solutions" className="hover:text-cyan-200 transition-colors">Solutions &amp; Prototypes</Link></li>
              <li><Link href="/industries" className="hover:text-cyan-200 transition-colors">Industries</Link></li>
              <li><Link href="/portfolio" className="hover:text-cyan-200 transition-colors">Portfolio</Link></li>
              <li><Link href="/technology" className="hover:text-cyan-200 transition-colors">Technology Stack</Link></li>
              <li><Link href="/insights" className="hover:text-cyan-200 transition-colors">Insights &amp; Blog</Link></li>
              <li><Link href="/careers" className="hover:text-cyan-200 transition-colors">Careers</Link></li>
              <li><Link href="/careers/apply" className="hover:text-cyan-200 transition-colors">Apply Online</Link></li>
            </ul>
          </div>

          {/* Column 4: Portals & Legal */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Portals &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><Link href="/contact" className="hover:text-cyan-200 transition-colors">Project Inquiry</Link></li>
              <li><Link href="/demo" className="hover:text-cyan-200 transition-colors">Request Prototype Demo</Link></li>
              <li><Link href="/login" className="hover:text-cyan-200 transition-colors">Sign In</Link></li>
              <li><Link href="/register" className="hover:text-cyan-200 transition-colors">Create Client Account</Link></li>
              <li><Link href="/dashboard" className="hover:text-cyan-200 transition-colors">Client Dashboard</Link></li>
              <li>
                <Link href="/admin" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-200 transition-colors">
                  <Lock className="w-3 h-3 text-cyan-300" />
                  <span>Operations Console</span>
                </Link>
              </li>
              <li><Link href="/privacy" className="hover:text-cyan-200 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-cyan-200 transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Contact Action Bar */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div>{copyrightText}</div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/privacy" className="hover:text-white transition-colors px-2 py-1">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors px-2 py-1">
              Terms
            </Link>
            <a
              href={`mailto:${contactEmail}`}
              aria-label="Email Adimire Ent"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-cyan-300/60 flex items-center justify-center text-slate-200 hover:text-white transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Adimire Ent"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-emerald-400/60 flex items-center justify-center text-emerald-300 hover:text-emerald-200 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Adimire website"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-cyan-300/60 flex items-center justify-center text-cyan-300 hover:text-white transition-all"
            >
              <Globe className="w-4 h-4" />
            </a>
            {extraSocials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-cyan-300/60 flex items-center justify-center text-slate-200 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white text-[#0A1628] hover:bg-cyan-100 font-semibold transition-colors"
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
