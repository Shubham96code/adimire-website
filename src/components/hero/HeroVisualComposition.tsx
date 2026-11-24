'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Database,
  Lock,
  Cpu,
  Layers,
  CheckCircle2,
  Code2,
} from 'lucide-react';

export default function HeroVisualComposition() {
  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-w-[620px] mx-auto select-none">
      <div className="ambient-glow-orange w-72 h-72 -top-12 -right-12 opacity-60" />
      <div className="ambient-glow-amber w-64 h-64 -bottom-8 -left-8 opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 rounded-3xl bg-[#0A1628] text-white p-5 sm:p-7 shadow-dark-float border border-white/10 overflow-hidden flex flex-col justify-between"
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        <div className="relative flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
            </div>
            <span className="text-[11px] font-mono text-slate-300 ml-2">
              adimire-architecture // modular-core
            </span>
          </div>
          <span className="text-[11px] font-mono text-sky-400 font-medium">
            TypeScript • Next.js
          </span>
        </div>

        <div className="relative my-auto space-y-4 py-2">
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5">
                <Code2 className="w-3 h-3 text-sky-400" /> Frontend
              </div>
              <div className="text-sm font-bold text-white mt-1.5">App Router</div>
              <div className="text-[10px] text-slate-400 mt-0.5">SSR + WebGL</div>
            </div>

            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-blue-400" /> AI Layer
              </div>
              <div className="text-sm font-bold text-white mt-1.5">RAG Pipelines</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Schema Guarded</div>
            </div>

            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5">
                <Database className="w-3 h-3 text-emerald-400" /> Persistence
              </div>
              <div className="text-sm font-bold text-white mt-1.5">PostgreSQL</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Prisma + RLS</div>
            </div>
          </div>

          <div className="rounded-2xl bg-black/40 border border-white/10 p-3.5 font-mono text-[11px] space-y-1.5 text-slate-300">
            <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-white/10">
              <span>PROTOTYPE SUITES // INTERNAL CATALOG</span>
              <span className="text-sky-400">ARCHITECTURE</span>
            </div>
            <div className="text-white flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>PropSpace™ Real Estate Suite</span>
              <span className="ml-auto text-slate-400 text-[10px]">PROTOTYPE</span>
            </div>
            <div className="text-white flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>KisanSetu™ Agri Marketplace</span>
              <span className="ml-auto text-slate-400 text-[10px]">PROTOTYPE</span>
            </div>
            <div className="text-white flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>CoreSync™ Operations Portal</span>
              <span className="ml-auto text-sky-400 text-[10px]">ACTIVE CORE</span>
            </div>
          </div>
        </div>

        <div className="relative pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3 h-3 text-sky-400" /> Server-Enforced RBAC
          </span>
          <span className="font-mono flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-emerald-400" /> Zod Input Validation
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -16, y: 16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute -bottom-5 -left-4 sm:-left-6 w-64 glass-dock rounded-2xl p-4 shadow-glass-float border border-slate-200 z-20"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#0A1628] text-sky-400 flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#0A1628]">Full Code Ownership</div>
            <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
              Clean TypeScript modules, documented APIs, and reproducible cloud setups.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
