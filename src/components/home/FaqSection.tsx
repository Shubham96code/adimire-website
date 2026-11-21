'use client';

import React, { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { ChevronDown, HelpCircle, Shield, Award, Cloud, FileCode, CheckCircle2 } from 'lucide-react';

interface FaqItem {
  question: string;
  category: string;
  answer: string;
  details?: string[];
}

const faqs: FaqItem[] = [
  {
    category: 'Commercial & IP Ownership',
    question: 'Who owns the intellectual property (IP) and custom source code?',
    answer:
      'You retain 100% full ownership of all custom-developed source code, database architectures, digital assets, and design files upon final milestone clearance. We deliver clean Git repositories with complete documentation, architecture diagrams, and zero vendor lock-in.',
    details: [
      'Full repository transfer with MIT/commercial proprietary licenses',
      'Zero monthly royalty or hidden usage licensing fees for custom builds',
      'Complete CI/CD deployment scripts and infrastructure-as-code manifests',
    ],
  },
  {
    category: 'Software Products & Customization',
    question: 'Can we license your software products (e.g. PropSpace, KisanSetu, MedPulse) and customize them for our brand?',
    answer:
      'Yes. Our flagship software products are engineered as modular software foundations. You can either deploy them as turnkey white-label SaaS solutions with your branding and custom domains, or license the modular engine and engage our engineering team to develop bespoke integrations with your proprietary ERP, CRM, or billing pipelines.',
    details: [
      'White-label deployment with custom domain and corporate branding',
      'Granular API access for third-party ERP/CRM integration',
      'Optional on-premise or private cloud dedicated deployment',
    ],
  },
  {
    category: 'SLA & Infrastructure Reliability',
    question: 'What uptime guarantees and Service Level Agreements (SLAs) do you provide?',
    answer:
      'Our production platforms run on high-availability cloud infrastructure with a targeted 99.9% uptime SLA. We implement automated multi-zone failover, automated point-in-time database backups, end-to-end DDoS mitigation, and active 24/7 uptime monitoring with rapid incident response.',
    details: [
      '99.9% availability target backed by contractually guaranteed SLAs',
      'Automated daily database backups with point-in-time recovery',
      'Direct priority Slack / WhatsApp channel with senior technical leads for critical incidents',
    ],
  },
  {
    category: 'Deployment & Hosting Models',
    question: 'Can solutions be hosted on our private cloud or on-premise servers?',
    answer:
      'Absolutely. While we typically deploy on client-managed AWS, Google Cloud, or Microsoft Azure environments using containerized Docker/Kubernetes architectures, our systems can also be packaged and installed on private enterprise intranets or on-premise hardware clusters for organizations with stringent compliance mandates.',
    details: [
      'Multi-cloud support (AWS, Azure, GCP, DigitalOcean, Vercel)',
      'Containerized Docker manifests with automated environment provisioning',
      'Full deployment handover with client DevOps team training',
    ],
  },
  {
    category: 'Compliance & Healthcare Security',
    question: 'Is MedPulse™ compliant with Indian healthcare standards (ABDM) and data protection laws?',
    answer:
      'Yes. MedPulse™ is engineered specifically around Ayushman Bharat Digital Mission (ABDM) Milestone 1, 2, and 3 guidelines, enabling ABHA ID creation, health record linking via HIPAA-aligned encrypted gateways, and consent-driven digital consultations adhering to India’s Digital Personal Data Protection (DPDP) Act.',
    details: [
      'ABHA ID generation and verification integrations',
      'Consent management and end-to-end encrypted medical record exchange',
      'Role-based doctor/nurse/admin access logs with strict audit trails',
    ],
  },
  {
    category: 'Engagement & Project Delivery',
    question: 'What engagement models do you support for new client partnerships?',
    answer:
      'We offer three transparent engagement models depending on your stage and scope: 1) Fixed-Scope Milestone Delivery (deterministic roadmap and fixed budget for defined scopes), 2) Dedicated Engineering Pods (monthly dedicated full-stack squads for high-velocity continuous iteration), and 3) Annual Maintenance & Evolution Contracts (SLA monitoring, security patching, and platform enhancements).',
    details: [
      'Fixed-Scope Sprints with clearly documented deliverables and milestones',
      'Dedicated Engineering Pods (Frontend, Backend, UI/UX, QA)',
      'Quarterly performance and security audits included in enterprise retainers',
    ],
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Frequently Answered Questions"
          title="Common Questions &"
          highlight="Partnership Details"
          subtitle="Clear answers on code ownership, SLA guarantees, data compliance, and how we work with ambitious enterprises."
        />

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`editorial-card bg-white border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-accent-orange/40 shadow-subtle-md'
                    : 'border-black/[0.08] hover:border-black/20'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 focus:outline-none"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                      {faq.category}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-brand-dark">
                      {faq.question}
                    </h4>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-accent-orange text-white rotate-180'
                        : 'bg-background text-text-muted'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-7 sm:px-7 pt-0 border-t border-black/[0.04] space-y-4">
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed pt-4">
                      {faq.answer}
                    </p>

                    {faq.details && (
                      <div className="space-y-2 pt-2">
                        {faq.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2.5 text-xs text-brand-dark font-medium">
                            <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Global CTA Box underneath FAQ */}
        <div className="mt-16 max-w-4xl mx-auto p-8 rounded-3xl bg-brand-dark text-white text-center space-y-4 relative overflow-hidden">
          <div className="ambient-glow-orange w-64 h-64 -top-20 -right-20 opacity-30" />
          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl font-bold">
              Have a specific question not covered here?
            </h3>
            <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto mt-2">
              Our principal engineering leads are available to discuss architecture, compliance requirements, or bespoke project scoping.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-accent-orange text-white hover:bg-accent-amber transition-colors shadow-sm"
              >
                Send Us a Question
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%20Adimire%20team,%20I%20have%20a%20project%20inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                Chat on WhatsApp (+91 98765 43210)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
