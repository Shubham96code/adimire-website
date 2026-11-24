'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Zap,
  Server,
} from 'lucide-react';

export default function GlassHeroVisual() {
  return (
    <div className="relative w-full max-w-2xl mx-auto h-[440px] sm:h-[500px] flex items-center justify-center">
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-blue-500/12 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md sm:max-w-lg glass-panel-heavy rounded-3xl p-6 shadow-glass-lg z-20"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span className="ml-2 text-xs font-semibold text-[#0A1628]">
              Adimire CoreSync™ Workspace
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
            <Sparkles className="w-3 h-3" />
            <span>Modular Core</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-xs text-slate-500">Access Model</span>
              <div className="text-lg font-extrabold text-[#0A1628] font-mono mt-1">
                3-Tier RBAC
              </div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-[#2563EB] mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin • Editor • Client</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-xs text-slate-500">Database Layer</span>
              <div className="text-lg font-extrabold text-[#2563EB] font-mono mt-1">
                Prisma + SQL
              </div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600 mt-1">
                <Server className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>PostgreSQL / RLS Ready</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0A1628]">
              <span>Internal Solution Accelerators</span>
              <span className="text-[10px] text-[#2563EB] font-mono">PROTOTYPES</span>
            </div>

            {[
              { name: 'PropSpace™ Real Estate CRM', tag: 'Prototype' },
              { name: 'KisanSetu™ Agri Marketplace', tag: 'Prototype' },
              { name: 'MedPulse™ Clinical Workflows', tag: 'Concept' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/70 text-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span className="font-medium text-[#0A1628]">{item.name}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">{item.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute bottom-2 left-2 w-64 glass-panel-heavy rounded-2xl p-4 shadow-glass-md z-30"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#0A1628]">Clean Engineering</div>
            <div className="text-[11px] text-slate-600 mt-0.5">
              Typed validation, semantic SEO, and responsive performance built in.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
