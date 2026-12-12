import React from 'react';
import { Link } from '@/lib/navigation';
import { usePageMeta } from '@/lib/seo';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFoundPage({ embedded = false }: { embedded?: boolean }) {
  usePageMeta('Page Not Found | Adimire Ent');

  const card = (
    <div className="max-w-lg w-full peach-glass-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
      <div className="flex justify-center">
        <AdimireLogo size="md" theme="dark" />
      </div>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono">
        <Compass className="w-3.5 h-3.5" />
        <span>404 · Route Not Found</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
        We couldn&apos;t locate that{' '}
        <em className="font-serif italic font-normal text-cyan-300">page</em>.
      </h1>
      <p className="text-sm text-slate-300 leading-relaxed">
        The route may have moved or been deprecated during an architecture update.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#0A1628] hover:bg-cyan-100 text-xs sm:text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-xs sm:text-sm font-semibold transition-colors"
        >
          Contact Studio
        </Link>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        {card}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050B16] text-slate-100 flex items-center justify-center px-4 py-16">
      {card}
    </div>
  );
}
