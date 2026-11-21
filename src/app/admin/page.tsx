import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import {
  Users,
  Calendar,
  Layers,
  Briefcase,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export const revalidate = 0;

export default async function AdminOverviewPage() {
  const session = await getSessionFromCookies();
  if (!session) {
    redirect('/admin/login');
  }

  const [
    leadsCount,
    demosCount,
    productsCount,
    applicationsCount,
    recentLeads,
    recentDemos,
    auditLogs,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.demoRequest.count(),
    prisma.product.count(),
    prisma.jobApplication.count(),
    prisma.lead.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.demoRequest.findMany({
      take: 4,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.auditLog.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  const statCards = [
    {
      title: 'Customer Leads',
      value: leadsCount,
      change: '+12% this week',
      icon: Users,
      href: '/admin/leads',
      color: 'text-accent-orange',
      bgColor: 'bg-accent-peach',
    },
    {
      title: 'Demo Requests',
      value: demosCount,
      change: 'Active pipelines',
      icon: Calendar,
      href: '/admin/demos',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      title: 'Active SaaS Products',
      value: productsCount,
      change: 'Deployed suites',
      icon: Layers,
      href: '/admin/products',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Job Applicants',
      value: applicationsCount,
      change: 'Candidate pool',
      icon: Briefcase,
      href: '/admin/applications',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'NEW':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'CONTACTED':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'IN_DISCUSSION':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'PROPOSAL_SENT':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'WON':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'CLOSED':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            Executive Operations Overview
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Real-time pipeline telemetry, customer leads, and software platform metrics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/leads"
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-orange text-white shadow-glow-orange hover:opacity-95 transition-all"
          >
            Review Inquiries
          </Link>
          <Link
            href="/admin/demos"
            className="px-4 py-2 rounded-xl text-xs font-semibold glass-button text-text-primary"
          >
            Manage Demos
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              href={card.href}
              className="glass-panel-heavy rounded-3xl p-6 border border-white shadow-glass-sm hover:border-orange-200 transition-all group glass-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-text-secondary uppercase">
                  {card.title}
                </span>
                <div className={`p-2.5 rounded-2xl ${card.bgColor} ${card.color} shadow-sm`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-extrabold font-mono text-text-primary mb-1">
                {card.value}
              </div>
              <div className="text-xs font-mono text-text-secondary flex items-center justify-between">
                <span>{card.change}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-accent-orange" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Grid: Recent Leads & Scheduled Demos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 glass-panel-heavy rounded-3xl p-6 border border-white shadow-glass-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-text-primary">Recent Customer Leads</h2>
              <p className="text-xs text-text-secondary">Inquiries captured via public web forms</p>
            </div>
            <Link
              href="/admin/leads"
              className="text-xs font-mono text-accent-orange hover:underline inline-flex items-center gap-1"
            >
              All Leads →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[10px] uppercase font-mono text-text-secondary border-b border-slate-100">
                <tr>
                  <th className="pb-3 font-semibold">Prospect</th>
                  <th className="pb-3 font-semibold">Service</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/60 transition-colors">
                    <td className="py-3">
                      <div className="font-semibold text-text-primary">{lead.fullName}</div>
                      <div className="text-[10px] text-text-secondary font-mono">{lead.email}</div>
                    </td>
                    <td className="py-3 text-text-secondary">
                      <div>{lead.service}</div>
                      {lead.budget && (
                        <div className="text-[10px] font-mono text-accent-orange">{lead.budget}</div>
                      )}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${getStatusBadge(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-3 text-text-secondary font-mono text-[11px]">
                      {formatRelativeTime(lead.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Demo Box */}
        <div className="lg:col-span-4 glass-panel rounded-3xl p-6 border border-white shadow-glass-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-text-primary">Scheduled Demos</h2>
              <Link href="/admin/demos" className="text-xs font-mono text-accent-orange hover:underline">
                View All →
              </Link>
            </div>

            <div className="space-y-3">
              {recentDemos.map((demo) => (
                <div
                  key={demo.id}
                  className="p-3.5 rounded-2xl bg-white border border-slate-100 text-xs space-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-text-primary">{demo.fullName}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent-peach text-accent-orange border border-orange-200">
                      {demo.status}
                    </span>
                  </div>
                  <div className="text-accent-orange font-mono text-[11px] font-medium">{demo.product}</div>
                  <div className="text-text-secondary text-[10px]">
                    {demo.company || 'Direct Contact'} • {demo.teamSize || 'Team size not specified'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-slate-100">
            <Link
              href="/admin/demos"
              className="w-full py-2.5 rounded-xl glass-button text-xs font-semibold text-center block text-text-primary"
            >
              Open Demo Scheduler Console
            </Link>
          </div>
        </div>
      </div>

      {/* System Audit Activity Log */}
      <div className="glass-panel-heavy rounded-3xl p-6 border border-white shadow-glass-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent-orange" />
            <h2 className="text-base font-bold text-text-primary">System Security & Audit Log</h2>
          </div>
          <span className="text-[11px] font-mono text-emerald-600 font-medium">● Live Stream</span>
        </div>

        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-2xl bg-white border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="text-accent-orange font-bold">{log.action}</span>
                <span className="text-text-secondary">Entity: {log.entity}</span>
                <span className="text-text-primary">By: {log.performedBy}</span>
              </div>
              <div className="text-text-secondary text-[11px]">
                {formatDate(log.createdAt)} ({formatRelativeTime(log.createdAt)})
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
