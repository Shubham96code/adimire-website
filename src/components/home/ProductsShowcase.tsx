'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedGlassImage from '@/components/ui/AnimatedGlassImage';
import {
  Building2,
  HeartPulse,
  Sprout,
  UtensilsCrossed,
  Briefcase,
  Layers,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Lock,
} from 'lucide-react';

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  priorityLabel: string;
  slug: string;
  headline: string;
  description: string;
  benefits: string[];
  features: string[];
  techStack: string[];
  icon: any;
  accentColor: string;
}

export const productsList: ProductItem[] = [
  {
    id: 'propspace',
    name: 'Real Estate Platform',
    badge: 'PropTech OS',
    priorityLabel: 'Priority 1 • Flagship Product',
    slug: 'propspace-real-estate',
    headline: 'Unified Property Listings, CRM & Builder Sales Pipeline',
    description:
      'An end-to-end PropTech ecosystem combining property search, interactive floor plans, multi-tier agent & builder accounts, lead CRM, and automated milestone demand letters.',
    benefits: [
      'Shortens property sales cycles by over 30%',
      'Eliminates double-booking of units with live inventory locks',
      'Automates builder payment milestones and RERA demand letters',
    ],
    features: [
      'Property listings and advanced filtering & search',
      'Buyer, owner, agent and builder multi-role accounts',
      'Property details, photos, floor plans and interactive maps',
      'Leads, enquiries, follow-ups and automated CRM pipeline',
      'Builder projects, site visits scheduling and sales velocity',
      'Admin approval, compliance reports and subscription billing',
    ],
    techStack: ['Next.js App Router', 'PostgreSQL', 'Tailwind CSS', 'AWS S3', 'Mapbox'],
    icon: Building2,
    accentColor: '#FF9F43',
  },
  {
    id: 'kisansetu',
    name: 'Farmer Connect Platform',
    badge: 'AgriTech Suite',
    priorityLabel: 'Priority 1 • Flagship Product',
    slug: 'kisansetu-farmer-connect',
    headline: 'Direct Agricultural Marketplace & Mandi Logistics Network',
    description:
      'A multi-lingual digital mandi platform connecting agricultural producers directly with bulk institutional buyers, featuring live APMC price feeds, regional voice search, and secure escrow payouts.',
    benefits: [
      'Increases farmer profit margins by 18-25% by bypassing middlemen',
      'Guarantees transparent daily price benchmarks across 120+ APMCs',
      'Secures payment settlements via direct bank escrow integration',
    ],
    features: [
      'Farmer registration and verified farm/crop profiles',
      'Crop, produce and live market lot listings',
      'Buyer-seller enquiries and bulk order management',
      'Agricultural inputs, seeds and equipment marketplace',
      'Collection, delivery and cold-chain logistics coordination',
      'Market price trends, weather notifications and analytics',
    ],
    techStack: ['Next.js', 'WebSockets', 'PostgreSQL', 'Voice AI SDK', 'Redis'],
    icon: Sprout,
    accentColor: '#E9B66B',
  },
  {
    id: 'medpulse',
    name: 'Hospital & Healthcare Software',
    badge: 'Healthcare OS',
    priorityLabel: 'Clinical Enterprise Suite',
    slug: 'medpulse-hospital-os',
    headline: 'ABDM-Compliant Clinical Operating System & EHR',
    description:
      'A comprehensive EHR and clinical workflow platform unifying OPD queue tokens, IPD bed allocations, electronic prescriptions, lab diagnostics, and cashless insurance claim reconciliation.',
    benefits: [
      'Reduces OPD patient waiting times by up to 45%',
      '100% ABDM / Ayushman Bharat digital health compliance',
      'Prevents medication dosage errors with built-in audit checks',
    ],
    features: [
      'Patient registration and longitudinal electronic health records (EHR)',
      'Doctor schedules, shift rosters and online appointment booking',
      'OPD, IPD, ward admission and bed occupancy management',
      'Billing, integrated pharmacy and laboratory diagnostic workflows',
      'Comprehensive clinical reports, inventory and staff administration',
      'Role-based access, audit trails and sensitive health data security',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'HL7/FHIR Protocol', 'Encrypted S3'],
    icon: HeartPulse,
    accentColor: '#FF9F43',
  },
  {
    id: 'ecommerce',
    name: 'Commercial Websites & E-Commerce (CommerceCraft™)',
    badge: 'Digital Commerce',
    priorityLabel: 'Enterprise Commerce',
    slug: 'commercial-ecommerce',
    headline: 'Headless Multi-Vendor Marketplace & Digital Flagships',
    description:
      'High-velocity commercial websites and e-commerce platforms featuring lightning-fast product catalogs, one-click checkout, automated inventory sync, and multi-currency billing.',
    benefits: [
      '3.2x higher mobile checkout conversion rate',
      'Zero inventory overselling with real-time stock sync',
      'Automated GST e-invoicing and logistics tracking',
    ],
    features: [
      'Corporate websites and service-business digital flagships',
      'Rich product catalogues, variant selectors and live search',
      'Shopping cart, orders and multi-gateway payment integration',
      'Inventory, warehouse shipping and invoice management',
      'Headless content management and Schema.org SEO controls',
      'Customer accounts, order tracking and sales analytics',
    ],
    techStack: ['Next.js App Router', 'Stripe API', 'PostgreSQL', 'Shopify Plus', 'Redis'],
    icon: ShoppingBag,
    accentColor: '#E9B66B',
  },
  {
    id: 'dineflow',
    name: 'Restaurant Billing & POS',
    badge: 'Hospitality Suite',
    priorityLabel: 'Cloud POS Suite',
    slug: 'dineflow-restaurant-pos',
    headline: 'High-Velocity Cloud POS & Kitchen Display System',
    description:
      'An ultra-responsive 3-tap restaurant POS system engineered for high-volume dining, featuring synchronized Kitchen Display Systems (KDS), table QR ordering, and recipe inventory control.',
    benefits: [
      'Eliminates order billing bottlenecks during peak rushes',
      'Real-time automated recipe-level inventory deduction',
      'Boosts table turnaround velocity by 22%',
    ],
    features: [
      'Dine-in, takeaway, online delivery and table QR orders',
      'Table management, floor layouts and Kitchen Order Tickets (KOT)',
      'GST invoice, service tax and configurable receipt formats',
      'Menu engineering, raw inventory and purchase order management',
      'Cash, UPI, card and supported payment reconciliation',
      'Daily sales, expense, tax reports and food cost profitability',
    ],
    techStack: ['React', 'Electron POS', 'SQLite/Postgres', 'Thermal Print API', 'WebSockets'],
    icon: UtensilsCrossed,
    accentColor: '#FF9F43',
  },
  {
    id: 'coresync',
    name: 'CRM, ERP & Business Management',
    badge: 'Enterprise Suite',
    priorityLabel: 'Core Operations Suite',
    slug: 'coresync-erp-suite',
    headline: 'Enterprise Operations, Sales Funnel & Financial Engine',
    description:
      'A modular ERP & CRM suite unifying enterprise sales pipelines, customer records, supply chain inventory, GST-compliant financial accounting, and automated employee HRMS payroll.',
    benefits: [
      'Consolidates 5 fragmented business apps into a single platform',
      'Cuts manual invoice generation time by 80%',
      'Provides C-level executive visibility with live KPI dashboards',
    ],
    features: [
      'Lead management, deal stages and sales follow-up automations',
      'Customer, vendor, contractor and employee master records',
      'Quotations, proforma invoices, GST invoices and payment tracking',
      'Multi-warehouse inventory, purchasing and batch stock movements',
      'Task management, department approvals and project tracking',
      'Configurable executive dashboards, notifications and reports',
    ],
    techStack: ['Next.js', 'Prisma ORM', 'PostgreSQL', 'Redis Cache', 'Docker'],
    icon: Briefcase,
    accentColor: '#E9B66B',
  },
  {
    id: 'residentos',
    name: 'Society & Property Management',
    badge: 'PropTech OS',
    priorityLabel: 'Community OS',
    slug: 'residentos-society-system',
    headline: 'Residential & Commercial Community Operations Hub',
    description:
      'A smart gated community operating system delivering instant visitor security gate passes, automated maintenance billing with payment gateway sync, and facility reservations.',
    benefits: [
      'Achieves 98% on-time maintenance dues collection',
      'Eliminates unauthorized visitor entry with digital gate passes',
      'Automates resident grievance escalation and resolution tracking',
    ],
    features: [
      'Resident, flat, tenant and apartment owner master records',
      'Automated maintenance billing, UPI auto-pay and receipt tracking',
      'Resident complaints, service requests and staff assignment',
      'Visitor, delivery, cab and facility gate pass management',
      'Digital notices, AGM meetings calendar and document repository',
      'Society accounting reports, audit logs and management dashboard',
    ],
    techStack: ['React Native Mobile', 'Next.js Admin', 'PostgreSQL', 'Razorpay', 'FCM'],
    icon: Layers,
    accentColor: '#FF9F43',
  },
];

interface ProductsShowcaseProps {
  onOpenProductModal?: (product: ProductItem) => void;
  onSelectProductForDemo?: (productName: string) => void;
}

export default function ProductsShowcase({
  onOpenProductModal,
  onSelectProductForDemo,
}: ProductsShowcaseProps) {
  const [activeTab, setActiveTab] = useState<string>('propspace');
  const activeProduct = productsList.find((p) => p.id === activeTab) || productsList[0];

  useEffect(() => {
    const handleProductSelectEvent = (e: CustomEvent) => {
      if (e.detail) {
        setActiveTab(e.detail);
      }
    };
    window.addEventListener('select-product' as any, handleProductSelectEvent);
    return () => window.removeEventListener('select-product' as any, handleProductSelectEvent);
  }, []);

  const handleDemoClick = (productName: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectProductForDemo) {
      onSelectProductForDemo(productName);
    }
    const demoEl = document.getElementById('demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModalClick = (product: ProductItem, e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenProductModal) {
      onOpenProductModal(product);
    }
  };

  return (
    <div className="space-y-8">
      {/* Product Selection Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-white/[0.05] border border-white/10 max-w-5xl mx-auto backdrop-blur-md">
        {productsList.map((product) => {
          const Icon = product.icon;
          const isSelected = activeProduct.id === product.id;
          return (
            <button
              key={product.id}
              onClick={() => setActiveTab(product.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                isSelected
                  ? 'bg-accent-orange text-white font-semibold shadow-orange-soft'
                  : 'text-text-light-muted hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{product.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Product Editorial Showcase */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProduct.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-brand-secondary/80 rounded-3xl p-6 sm:p-10 border border-white/10 shadow-dark-float"
        >
          {/* Left Column: Product Strategic Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-accent-orange bg-accent-orange/10 border border-accent-orange/20">
                  <activeProduct.icon className="w-3 h-3" />
                  {activeProduct.badge}
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  {activeProduct.priorityLabel}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeProduct.headline}
              </h3>
              <p className="text-sm text-text-light-muted mt-3 leading-relaxed">
                {activeProduct.description}
              </p>
            </div>

            {/* Core Modules as per Blueprint */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                Blueprint Product Modules
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {activeProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-text-light">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack Tags */}
            <div className="pt-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-white/50 font-semibold mb-2">
                Engineered With
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProduct.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.06] text-white/80 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={(e) => handleDemoClick(activeProduct.name, e)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-accent-orange text-white hover:bg-accent-orange-hover shadow-orange-soft transition-all"
              >
                <Calendar className="w-3.5 h-3.5" />
                Book a Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={(e) => handleModalClick(activeProduct, e)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                View Full Specs
              </button>
            </div>
          </div>

          {/* Right Column: Bespoke Realistic Dashboard Mockup */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-brand-dark border border-white/10 p-5 shadow-2xl relative overflow-hidden text-xs">
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] font-mono text-text-light-muted ml-2">
                    {activeProduct.name} // Production Console
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  SYSTEM READY
                </span>
              </div>

              {/* Bespoke UI Mockup Depending on Product */}
              {activeProduct.id === 'propspace' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Inventory Sold
                      </div>
                      <div className="text-lg font-bold text-white mt-1">142 / 180</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">78.8% Absorbed</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Pipeline Value
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">$42.8M</div>
                      <div className="text-[10px] text-text-light-muted mt-0.5">Active escrow</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Demand Notices
                      </div>
                      <div className="text-lg font-bold text-white mt-1">36 Issued</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Auto-generated</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/60">
                      <span>TOWER A — LEVEL 14 FLOORPLAN</span>
                      <span className="text-accent-orange">SELECT UNIT</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 pt-1 font-mono text-center">
                      <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">
                        <div className="text-xs font-bold">1401</div>
                        <div className="text-[9px]">3BHK • SOLD</div>
                      </div>
                      <div className="p-2 rounded-lg bg-accent-orange/20 border border-accent-orange/40 text-accent-orange">
                        <div className="text-xs font-bold">1402</div>
                        <div className="text-[9px]">2BHK • HOLD</div>
                      </div>
                      <div className="p-2 rounded-lg bg-white/10 border border-white/20 text-white">
                        <div className="text-xs font-bold">1403</div>
                        <div className="text-[9px]">3BHK • OPEN</div>
                      </div>
                      <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">
                        <div className="text-xs font-bold">1404</div>
                        <div className="text-[9px]">4BHK • SOLD</div>
                      </div>
                    </div>
                  </div>

                  {/* Photo 2: PropSpace Architecture Visualizer */}
                  <div className="pt-2">
                    <AnimatedGlassImage
                      src="/images/modern-architecture.webp"
                      alt="PropSpace Real Estate Architecture Visualizer"
                      aspectRatio="wide"
                      glowColor="orange"
                      floatingBadges={[
                        {
                          icon: Building2,
                          label: 'Interactive 3D Tower & Floor Plans',
                          sublabel: '$1.2B+ Property Inventory Synced',
                          position: 'bottom-left',
                        },
                      ]}
                    />
                  </div>
                </div>
              )}

              {activeProduct.id === 'kisansetu' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Wheat (Sharbati)
                      </div>
                      <div className="text-lg font-bold text-white mt-1">₹3,420/q</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">+4.2% Today</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Cotton (Medium)
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">₹7,150/q</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">+1.8% Today</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Soybean (Yellow)
                      </div>
                      <div className="text-lg font-bold text-white mt-1">₹4,890/q</div>
                      <div className="text-[10px] text-text-light-muted mt-0.5">Stable</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 font-mono text-[11px]">
                    <div className="text-[10px] text-white/50 uppercase">Verified Escrow Dispatch</div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Batch #KS-890 • 40 Quintals Soybean • Nashik Mandi</span>
                      <span className="text-emerald-400 font-bold">PAYMENT LOCKED</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Batch #KS-891 • 150 Bags Onion • Lasalgaon Mandi</span>
                      <span className="text-accent-orange font-bold">TRUCK IN TRANSIT</span>
                    </div>
                  </div>

                  {/* Photo 3: KisanSetu Cold-Chain Logistics Network */}
                  <div className="pt-2">
                    <AnimatedGlassImage
                      src="/images/logistics-industry.webp"
                      alt="KisanSetu Mandi Logistics Escrow Network"
                      aspectRatio="wide"
                      glowColor="amber"
                      floatingBadges={[
                        {
                          icon: Sprout,
                          label: '120+ APMC Mandi Escrow Network',
                          sublabel: 'Direct Farm-Gate Cold Logistics',
                          position: 'bottom-left',
                        },
                      ]}
                    />
                  </div>
                </div>
              )}

              {activeProduct.id === 'medpulse' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        OPD Waiting
                      </div>
                      <div className="text-lg font-bold text-white mt-1">18 Tokens</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Avg 12 min wait</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Bed Occupancy
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">92 / 110</div>
                      <div className="text-[10px] text-text-light-muted mt-0.5">83.6% Capacity</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        ABDM Health IDs
                      </div>
                      <div className="text-lg font-bold text-white mt-1">100% Linked</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">FHIR Protocol</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 font-mono text-[11px]">
                    <div className="text-[10px] text-white/50 uppercase">Live OPD Consultation Stream</div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Token #042 — Dr. Sharma (Cardiology)</span>
                      <span className="text-emerald-400 font-bold">IN CONSULTATION</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Token #043 — Dr. Patel (Orthopedics)</span>
                      <span className="text-accent-orange font-bold">NEXT CALLED</span>
                    </div>
                  </div>
                </div>
              )}

              {activeProduct.id === 'ecommerce' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Cart Checkout
                      </div>
                      <div className="text-lg font-bold text-white mt-1">sub-800ms</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Instant Stripe</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Catalog SKUs
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">24,500+</div>
                      <div className="text-[10px] text-text-light-muted mt-0.5">Real-time sync</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Cart Conversion
                      </div>
                      <div className="text-lg font-bold text-white mt-1">4.8%</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">+38% vs Benchmark</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 font-mono text-[11px]">
                    <div className="text-[10px] text-white/50 uppercase">Active Order Stream</div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Order #ADM-9842 • 2 Items • Apple Pay ($240)</span>
                      <span className="text-emerald-400 font-bold">FULFILLED</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Order #ADM-9843 • Enterprise B2B PO ($1,850)</span>
                      <span className="text-accent-orange font-bold">PROCESSING</span>
                    </div>
                  </div>
                </div>
              )}

              {activeProduct.id === 'dineflow' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Active Tables
                      </div>
                      <div className="text-lg font-bold text-white mt-1">19 / 24</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">79% Occupied</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Daily Gross
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">$4,820</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">142 orders</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        KDS Avg Prep
                      </div>
                      <div className="text-lg font-bold text-white mt-1">9.4 min</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Within SLA</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 font-mono text-[11px]">
                    <div className="text-[10px] text-white/50 uppercase">Kitchen Display System (KDS) Queue</div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Table 04 • 2x Margherita, 1x Truffle Pasta</span>
                      <span className="text-amber-400 font-bold">PLATING (3m)</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Table 09 • 1x Ribeye Steak, 2x Rosemary Fries</span>
                      <span className="text-accent-orange font-bold">COOKING (8m)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeProduct.id === 'coresync' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Monthly Revenue
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">$284,500</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">+34.2% YoY</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Pending Invoices
                      </div>
                      <div className="text-lg font-bold text-white mt-1">12 Invoices</div>
                      <div className="text-[10px] text-text-light-muted mt-0.5">GST Generated</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Active Headcount
                      </div>
                      <div className="text-lg font-bold text-white mt-1">148 Staff</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Payroll synced</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 font-mono text-[11px]">
                    <div className="text-[10px] text-white/50 uppercase">Enterprise Pipeline Funnel</div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Contract Signed • Global Logistics Inc. ($95k ARR)</span>
                      <span className="text-emerald-400 font-bold">WON</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Security Review • North Star FinTech ($120k ARR)</span>
                      <span className="text-accent-orange font-bold">IN REVIEW</span>
                    </div>
                  </div>
                </div>
              )}

              {activeProduct.id === 'residentos' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Units Managed
                      </div>
                      <div className="text-lg font-bold text-white mt-1">640 Flats</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">4 Towers</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Dues Collected
                      </div>
                      <div className="text-lg font-bold text-accent-orange mt-1">98.4%</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">UPI Auto-pay</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                      <div className="text-[10px] text-text-light-muted uppercase font-mono">
                        Visitors Today
                      </div>
                      <div className="text-lg font-bold text-white mt-1">214 Passes</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Zero alerts</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 font-mono text-[11px]">
                    <div className="text-[10px] text-white/50 uppercase">Security Gate Access Stream</div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Gate 02 • Delivery Partner (Zomato) • Flat 804</span>
                      <span className="text-emerald-400 font-bold">APPROVED (OTP)</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                      <span>Gate 01 • Guest Entry (Dr. Mehta) • Flat 302</span>
                      <span className="text-accent-orange font-bold">QR SCANNED</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
