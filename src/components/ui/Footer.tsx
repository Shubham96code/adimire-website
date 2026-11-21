'use client';

import React from 'react';
import Link from 'next/link';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  Globe,
  Lock,
  ShieldCheck,
} from 'lucide-react';

export default function Footer() {
  const scrollToAnchor = (id: string, e?: React.MouseEvent) => {
    if (window.location.pathname === '/') {
      if (e) e.preventDefault();
      if (id === 'hero' || id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '/');
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -90;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        window.history.replaceState(null, '', `/#${id}`);
      }
    }
  };

  return (
    <footer className="bg-brand-dark text-white border-t border-white/10 relative overflow-hidden select-none">
      {/* Ambient background glow */}
      <div className="ambient-glow-orange w-96 h-96 -top-24 -left-24 opacity-20" />
      <div className="ambient-glow-amber w-80 h-80 -bottom-20 -right-20 opacity-20" />

      {/* Main Multi-Column Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Company Introduction */}
          <div className="lg:col-span-2 space-y-5">
            <Link
              href="/"
              onClick={(e) => scrollToAnchor('hero', e)}
              className="flex items-center group cursor-pointer"
            >
              <AdimireLogo size="md" theme="dark" />
            </Link>

            <p className="text-xs text-text-light-muted max-w-sm leading-relaxed">
              Adimire Ent is an innovative technology company delivering intelligent software, digital platforms and enterprise solutions. We combine architectural rigor with human-centered design to help ambitious organizations scale.
            </p>

            <div className="space-y-2.5 text-xs text-text-light-muted">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent-orange shrink-0" />
                <a href="mailto:hrd@adimire.com" className="hover:text-white transition-colors">
                  hrd@adimire.com
                </a>
                <span className="text-white/20">•</span>
                <a href="https://www.adimire.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  www.adimire.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent-orange shrink-0" />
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
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041
                </span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-text-light-muted hover:text-white hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-text-light-muted hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-text-light-muted hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-text-light-muted">
              <li>
                <Link href="/#hero" onClick={(e) => scrollToAnchor('hero', e)} className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#divisions" onClick={(e) => scrollToAnchor('divisions', e)} className="hover:text-white transition-colors">Business Divisions (3)</Link>
              </li>
              <li>
                <Link href="/#about" onClick={(e) => scrollToAnchor('about', e)} className="hover:text-white transition-colors">About & Manifesto</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">Services (8)</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Products (7)</Link>
              </li>
              <li>
                <Link href="/#industries" onClick={(e) => scrollToAnchor('industries', e)} className="hover:text-white transition-colors">Industries (7)</Link>
              </li>
              <li>
                <Link href="/#portfolio" onClick={(e) => scrollToAnchor('portfolio', e)} className="hover:text-white transition-colors">Portfolio Case Studies</Link>
              </li>
              <li>
                <Link href="/#process" onClick={(e) => scrollToAnchor('process', e)} className="hover:text-white transition-colors">Engineering Process</Link>
              </li>
              <li>
                <Link href="/#architecture" onClick={(e) => scrollToAnchor('architecture', e)} className="hover:text-white transition-colors">Platform Architecture</Link>
              </li>
              <li>
                <Link href="/#faq" onClick={(e) => scrollToAnchor('faq', e)} className="hover:text-white transition-colors">FAQ & Compliance</Link>
              </li>
              <li>
                <Link href="/#contact" onClick={(e) => scrollToAnchor('contact', e)} className="hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services (8) */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-text-light-muted">
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">Custom Software Development</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">Website Development</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">Mobile Applications</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">AI & Automation</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">Cloud & DevOps</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">UI/UX Design</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">E-Commerce Development</Link>
              </li>
              <li>
                <Link href="/#services" onClick={(e) => scrollToAnchor('services', e)} className="hover:text-white transition-colors">Digital Transformation</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Software Products (7) */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold">
              Software Products (7)
            </h4>
            <ul className="space-y-2.5 text-xs text-text-light-muted">
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Real Estate OS (PropSpace™)</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Farmer Connect (KisanSetu™)</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Hospital OS (MedPulse™)</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Commercial & E-Commerce</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Restaurant POS (DineFlow™)</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">CRM & ERP (CoreSync™)</Link>
              </li>
              <li>
                <Link href="/#products" onClick={(e) => scrollToAnchor('products', e)} className="hover:text-white transition-colors">Society OS (ResidentOS™)</Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/#demo"
                  onClick={(e) => scrollToAnchor('demo', e)}
                  className="text-accent-orange hover:text-accent-amber font-semibold flex items-center gap-1 transition-colors"
                >
                  Request a Demo <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal, Status & Copyright Bar */}
        <div className="pt-12 mt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-light-muted">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Adimire Ent. All rights reserved.</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="text-text-light-muted">All-in-One Digital Platform</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              All Systems Operational
            </span>
            <Link
              href="/admin"
              className="hover:text-accent-orange transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <Lock className="w-3 h-3" />
              Operations Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
