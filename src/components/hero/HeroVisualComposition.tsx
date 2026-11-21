'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ShieldCheck,
  Server,
  Zap,
  TrendingUp,
  Database,
  Lock,
  Terminal,
  Cpu,
  Layers,
  CheckCircle2,
} from 'lucide-react';

export default function HeroVisualComposition() {
  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-w-[620px] mx-auto select-none">
      {/* Ambient Lighting Accents */}
      <div className="ambient-glow-orange w-72 h-72 -top-12 -right-12 opacity-70" />
      <div className="ambient-glow-amber w-64 h-64 -bottom-8 -left-8 opacity-60" />

      {/* Background Architectural Canvas - Deep Slate/Charcoal Core */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 rounded-3xl bg-brand-dark text-white p-5 sm:p-7 shadow-dark-float border border-white/10 overflow-hidden flex flex-col justify-between"
      >
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />

        {/* Top Window Bar */}
        <div className="relative flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[11px] font-mono text-text-light-muted ml-2">
              adimire-core-cluster // us-east.edge
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-mono text-emerald-400 font-medium">99.99% Live</span>
          </div>
        </div>

        {/* Central Architecture Preview: Pipeline Telemetry */}
        <div className="relative my-auto space-y-4 py-2">
          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-[10px] font-mono uppercase text-text-light-muted flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-accent-orange" />
                Edge Latency
              </div>
              <div className="text-lg sm:text-xl font-bold font-mono text-white mt-1">
                14<span className="text-xs font-normal text-text-light-muted">ms</span>
              </div>
              <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-0.5">
                <TrendingUp className="w-2.5 h-2.5" /> Optimal
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-[10px] font-mono uppercase text-text-light-muted flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-accent-amber" />
                Compute Load
              </div>
              <div className="text-lg sm:text-xl font-bold font-mono text-white mt-1">
                24.8<span className="text-xs font-normal text-text-light-muted">%</span>
              </div>
              <div className="text-[10px] text-text-light-muted mt-0.5">Auto-scaled</div>
            </div>

            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/5">
              <div className="text-[10px] font-mono uppercase text-text-light-muted flex items-center gap-1.5">
                <Database className="w-3 h-3 text-emerald-400" />
                Sync Queries
              </div>
              <div className="text-lg sm:text-xl font-bold font-mono text-white mt-1">
                1.42<span className="text-xs font-normal text-text-light-muted">M/s</span>
              </div>
              <div className="text-[10px] text-emerald-400 mt-0.5">Zero dropped</div>
            </div>
          </div>

          {/* Interactive Code / Pipeline Terminal Output */}
          <div className="rounded-2xl bg-black/40 border border-white/5 p-3.5 font-mono text-[11px] space-y-1.5 text-text-light-muted">
            <div className="flex items-center justify-between text-[10px] text-white/40 pb-1 border-b border-white/5">
              <span>DEPLOYED SERVICES // HEALTH-CHECK</span>
              <span className="text-accent-orange">NODE v20.x Edge</span>
            </div>
            <div className="text-white flex items-center gap-2">
              <span className="text-accent-orange">❯</span>
              <span>PropSpace™ Real Estate Broker Engine</span>
              <span className="ml-auto text-emerald-400 text-[10px] font-bold">READY</span>
            </div>
            <div className="text-white flex items-center gap-2">
              <span className="text-accent-orange">❯</span>
              <span>MedPulse™ ABDM Healthcare Tokenizer</span>
              <span className="ml-auto text-emerald-400 text-[10px] font-bold">SYNCED</span>
            </div>
            <div className="text-white flex items-center gap-2">
              <span className="text-accentorange text-accent-amber">❯</span>
              <span>KisanSetu™ APMC Mandi Escrow Bridge</span>
              <span className="ml-auto text-emerald-400 text-[10px] font-bold">ONLINE</span>
            </div>
          </div>
        </div>

        {/* Bottom Status Ticker */}
        <div className="relative pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-text-light-muted">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3 h-3 text-accent-orange" /> TLS 1.3 End-to-End Encrypted
          </span>
          <span className="font-mono text-text-light-muted">Prisma ORM • PostgreSQL Ready</span>
        </div>
      </motion.div>

      {/* Floating Translucent Panel 1: Enterprise Performance Index (Staggered Hover) */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="absolute -top-6 -right-4 sm:-right-8 w-60 sm:w-72 glass-dock rounded-2xl p-4 shadow-glass-float border border-white z-20"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-peach flex items-center justify-center text-accent-orange">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-brand-dark">Core Velocity</div>
              <div className="text-[10px] text-text-muted">Enterprise Growth Rate</div>
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
            +38.4%
          </span>
        </div>

        {/* Mini sparkline visualization */}
        <div className="h-8 flex items-end gap-1.5 pt-2">
          {[35, 42, 50, 48, 65, 72, 85, 95].map((val, idx) => (
            <div
              key={idx}
              style={{ height: `${val}%` }}
              className={`flex-1 rounded-sm transition-all duration-300 ${
                idx >= 5 ? 'bg-accent-orange' : 'bg-brand-dark/15'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Floating Translucent Panel 2: Verified Compliance Shield (Bottom Left) */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="absolute -bottom-6 -left-4 sm:-left-8 w-64 sm:w-72 glass-dock rounded-2xl p-4 shadow-glass-float border border-white z-20"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-brand-dark text-accent-orange flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-brand-dark flex items-center gap-1.5">
              Enterprise Grade
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-[11px] text-text-muted mt-0.5 leading-snug">
              SOC-2 compliant architecture, sub-second SLAs, and zero single point of failure.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
