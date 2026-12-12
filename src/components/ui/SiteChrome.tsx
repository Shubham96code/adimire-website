'use client';

import React from 'react';
import { Link, usePathname } from '@/lib/navigation';
import { useSiteConfig } from '@/lib/site-config';
import { MessageCircle } from 'lucide-react';

/**
 * Floating viewport corner chrome rendered on public (site) routes:
 * - Vertical right-edge "Pune Studio" tab (md+) linking to studio details
 * - Bottom-right floating WhatsApp "Need help?" pill
 */
export default function SiteChrome() {
  const pathname = usePathname();
  const { settings } = useSiteConfig();

  if (pathname === '/brand-film') {
    return null;
  }

  const whatsappUrl =
    settings.social_whatsapp ||
    'https://wa.me/919766188988?text=Hi%20Adimire%20team,%20I%20need%20help%20with%20a%20project';

  return (
    <>
      <Link
        href="/contact"
        aria-label="Adimire Ent Pune Studio — Contact & Office Location"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex items-center gap-2 px-2.5 py-4 min-w-[44px] rounded-l-2xl bg-[#071122]/80 backdrop-blur-xl border border-r-0 border-white/15 text-[11px] font-mono tracking-[0.2em] uppercase text-slate-200 hover:text-white hover:border-cyan-400/50 shadow-[0_12px_36px_-10px_rgba(2,8,23,0.75)] transition-all"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" aria-hidden="true" />
        <span>Pune Studio</span>
      </Link>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Adimire Ent on WhatsApp — Need help?"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-full bg-[#071122]/85 backdrop-blur-xl border border-white/20 text-xs font-medium text-white hover:border-cyan-400/60 hover:bg-[#0B1C38]/95 shadow-[0_18px_40px_-10px_rgba(2,8,23,0.75)] transition-all"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <MessageCircle className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
        <span>Need help?</span>
      </a>
    </>
  );
}
