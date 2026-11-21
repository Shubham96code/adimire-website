'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Zap,
  Activity,
  Layers,
  BarChart3,
  Server,
} from 'lucide-react';

export default function GlassHeroVisual() {
  return (
    <div className="relative w-full max-w-2xl mx-auto h-[480px] sm:h-[540px] flex items-center justify-center">
      {/* Background soft ambient blur spots for the light glass reflection */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent-orange/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-accent-secondary/20 blur-3xl pointer-events-none" />

      {/* PANEL 1: Back/Top Layer (Analytics & Real-Time Performance) */}
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-2 sm:top-6 -right-2 sm:right-4 w-72 sm:w-80 glass-panel rounded-2xl p-4 sm:p-5 shadow-glass-md z-10"
      >
        <div className="flex items-center justify-between pb-3 border-b border-border-glass mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-accent-orange" />
            <span className="text-xs font-semibold text-text-primary">Platform Telemetry</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-medium border border-emerald-200">
            Live 99.98%
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-text-secondary">Monthly Growth</span>
            <span className="text-sm font-bold text-text-primary font-mono">+38.4%</span>
          </div>

          {/* Clean minimal bar indicators with orange accent */}
          <div className="space-y-1.5">
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-accent-orange to-accent-secondary w-[82%] rounded-full" />
            </div>
            <div className="flex justify-between text-[10px] text-text-secondary font-mono">
              <span>Cloud Requests</span>
              <span>12.4M / 15M</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border-glass/60 text-xs">
            <div className="p-2 rounded-xl bg-white/70 border border-white">
              <div className="text-[10px] text-text-secondary">Speed Index</div>
              <div className="text-sm font-bold text-accent-orange font-mono">0.6s</div>
            </div>
            <div className="p-2 rounded-xl bg-white/70 border border-white">
              <div className="text-[10px] text-text-secondary">Active Nodes</div>
              <div className="text-sm font-bold text-text-primary font-mono">148</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* PANEL 2: Center/Main Layer (Core Enterprise Dashboard Glass Window) */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md sm:max-w-lg glass-panel-heavy rounded-3xl p-5 sm:p-7 shadow-glass-lg z-20"
      >
        {/* Window Chrome Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border-glass mb-5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400/80" />
            <div className="w-3 h-3 rounded-full bg-amber-400/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-semibold text-text-primary tracking-tight">
              Adimire CoreSync™ Enterprise
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-accent-orange bg-accent-peach px-2.5 py-1 rounded-full border border-orange-200">
            <Sparkles className="w-3 h-3" />
            <span>Digital Suite</span>
          </div>
        </div>

        {/* Dashboard Grid Content */}
        <div className="space-y-4">
          {/* Main KPI Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-xs text-text-secondary">Gross Revenue Processed</span>
              <div className="text-xl sm:text-2xl font-extrabold text-text-primary font-mono mt-1">
                $4.28M
              </div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 mt-1">
                <ArrowUpRight className="w-3 h-3" />
                <span>+22.4% vs last quarter</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-xs text-text-secondary">Global Deployments</span>
              <div className="text-xl sm:text-2xl font-extrabold text-accent-orange font-mono mt-1">
                320+
              </div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-text-secondary mt-1">
                <Server className="w-3 h-3 text-accent-orange" />
                <span>7 Industry Sectors</span>
              </div>
            </div>
          </div>

          {/* Active Product Module Preview List */}
          <div className="p-3.5 rounded-2xl bg-white/60 border border-white space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-text-primary">
              <span>Operational Modules</span>
              <span className="text-[10px] text-accent-orange font-mono">Sync Active</span>
            </div>

            <div className="space-y-2">
              {[
                { name: 'PropSpace™ Real Estate CRM', status: 'Online', units: '4,200 Units' },
                { name: 'KisanSetu™ Agri Marketplace', status: 'Active', units: '35K Farmers' },
                { name: 'MedPulse™ Hospital EHR', status: 'Secure', units: '1.2M Records' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-xl bg-white/90 border border-slate-100 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0" />
                    <span className="font-medium text-text-primary">{item.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-text-secondary">{item.units}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* PANEL 3: Front/Bottom Layer (Floating Client Impact Card) */}
      <motion.div
        initial={{ opacity: 0, x: -30, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -bottom-4 sm:bottom-2 -left-2 sm:left-2 w-64 sm:w-72 glass-panel-heavy rounded-2xl p-4 shadow-glass-md z-30 animate-float-slow"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-orange to-accent-secondary flex items-center justify-center text-white shadow-glow-orange shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-text-primary">Conversion Velocity</div>
            <div className="text-[11px] text-text-secondary mt-0.5">
              Average project ROI lift +34% across 100+ production rollouts.
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[10px] font-mono font-semibold text-accent-orange">
              <span>VERIFIED OUTCOME</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
