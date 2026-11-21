'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Palette,
  ShoppingBag,
  Sparkles,
  Building2,
  HeartPulse,
  Sprout,
  UtensilsCrossed,
  Briefcase,
  Layers,
  Calendar,
  Lock,
} from 'lucide-react';

const servicesMenu = [
  {
    title: 'Custom Software Development',
    anchor: '#services',
    desc: 'Bespoke enterprise architectures & scalable backends.',
    icon: Code2,
  },
  {
    title: 'Website Development',
    anchor: '#services',
    desc: 'High-performance Next.js platforms with sub-second speed.',
    icon: Globe,
  },
  {
    title: 'Mobile Application Development',
    anchor: '#services',
    desc: 'Fluid, native iOS & Android applications with offline sync.',
    icon: Smartphone,
  },
  {
    title: 'AI & Automation',
    anchor: '#services',
    desc: 'Autonomous agentic workflows & custom LLM pipelines.',
    icon: Cpu,
  },
  {
    title: 'Cloud Computing & DevOps',
    anchor: '#services',
    desc: 'Resilient Kubernetes infrastructure & automated CI/CD.',
    icon: Cloud,
  },
  {
    title: 'UI/UX Design',
    anchor: '#services',
    desc: 'Editorial design systems & human-centered product UX.',
    icon: Palette,
  },
  {
    title: 'E-commerce Development',
    anchor: '#services',
    desc: 'Headless multi-vendor marketplaces & checkout pipelines.',
    icon: ShoppingBag,
  },
  {
    title: 'Digital Transformation',
    anchor: '#services',
    desc: 'Enterprise modernization, cloud migration & agile growth.',
    icon: Sparkles,
  },
];

const productsMenu = [
  {
    title: 'Real Estate Management System',
    anchor: '#products',
    productId: 'propspace',
    desc: 'Floor plan selector, buyer CRM & automated sales pipelines.',
    icon: Building2,
  },
  {
    title: 'Hospital Management System',
    anchor: '#products',
    productId: 'medpulse',
    desc: 'ABDM-compliant EHR, OPD queue tokens & cashless claims.',
    icon: HeartPulse,
  },
  {
    title: 'Farmer Connect Platform',
    anchor: '#products',
    productId: 'kisansetu',
    desc: 'Direct APMC mandi pricing & escrow payment settlements.',
    icon: Sprout,
  },
  {
    title: 'Commercial Web & E-Commerce',
    anchor: '#products',
    productId: 'commercecraft',
    desc: 'High-converting headless stores & automated checkout pipelines.',
    icon: ShoppingBag,
  },
  {
    title: 'Restaurant POS System',
    anchor: '#products',
    productId: 'dineflow',
    desc: '3-tap touch billing, table QR ordering & recipe inventory.',
    icon: UtensilsCrossed,
  },
  {
    title: 'CRM & ERP Platform',
    anchor: '#products',
    productId: 'coresync',
    desc: 'Unified sales funnel, GST invoicing & automated HRMS.',
    icon: Briefcase,
  },
  {
    title: 'Society Management System',
    anchor: '#products',
    productId: 'residentos',
    desc: 'Security gate passes, maintenance dues & clubhouse booking.',
    icon: Layers,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // ScrollSpy for sections
      const sections = [
        'hero',
        'divisions',
        'about',
        'services',
        'products',
        'industries',
        'portfolio',
        'process',
        'architecture',
        'why-us',
        'insights',
        'careers',
        'faq',
        'demo',
        'contact',
      ];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAnchor = (id: string, e?: React.MouseEvent) => {
    if (pathname === '/') {
      if (e) e.preventDefault();
      if (id === 'hero' || id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '/');
        setMobileMenuOpen(false);
        setActiveDropdown(null);
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -90;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        window.history.replaceState(null, '', `/#${id}`);
      }
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`relative flex items-center justify-between rounded-full px-5 sm:px-6 py-2.5 transition-all duration-300 ${
            isScrolled
              ? 'glass-dock shadow-subtle-md'
              : 'bg-white/85 backdrop-blur-md border border-white/70 shadow-subtle-sm'
          }`}
          aria-label="Global"
        >
          {/* Official Brand Identity */}
          <Link
            href="/"
            onClick={(e) => scrollToAnchor('hero', e)}
            className="flex items-center group cursor-pointer"
          >
            <AdimireLogo size="md" />
          </Link>

          {/* Desktop Navigation Links (All-In-One Unified Anchors) */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            <Link
              href="/"
              onClick={(e) => scrollToAnchor('hero', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'hero' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              Home
            </Link>

            <Link
              href="/#about"
              onClick={(e) => scrollToAnchor('about', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'about' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              About
            </Link>

            {/* Services Dropdown (Scrolls to #services) */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/#services"
                onClick={(e) => scrollToAnchor('services', e)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === 'services' && pathname === '/'
                    ? 'text-brand-dark font-semibold bg-black/5'
                    : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'services' ? 'rotate-180 text-accent-orange' : ''
                  }`}
                />
              </Link>

              <AnimatePresence>
                {activeDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full -left-20 pt-2 w-[540px] z-50"
                  >
                    <div className="glass-dock rounded-3xl p-5 shadow-subtle-lg border border-white">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/[0.06]">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted font-semibold">
                          Engineering Capabilities
                        </span>
                        <Link
                          href="/#services"
                          onClick={(e) => scrollToAnchor('services', e)}
                          className="text-xs font-medium text-accent-orange hover:text-accent-orange-hover flex items-center gap-1 transition-colors"
                        >
                          Scroll to Services
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {servicesMenu.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href="/#services"
                              onClick={(e) => scrollToAnchor('services', e)}
                              className="p-2.5 rounded-2xl hover:bg-accent-peach/60 transition-all flex items-start gap-3 group/item border border-transparent hover:border-orange-100"
                            >
                              <div className="w-8 h-8 rounded-xl bg-surface border border-black/[0.06] flex items-center justify-center text-brand-dark group-hover/item:text-accent-orange group-hover/item:border-orange-200 shrink-0 transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-semibold text-text-primary group-hover/item:text-accent-orange transition-colors">
                                  {item.title}
                                </div>
                                <div className="text-[11px] text-text-muted line-clamp-1 mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Products Dropdown (Scrolls to #products) */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/#products"
                onClick={(e) => scrollToAnchor('products', e)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === 'products' && pathname === '/'
                    ? 'text-brand-dark font-semibold bg-black/5'
                    : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
                }`}
              >
                Products
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'products' ? 'rotate-180 text-accent-orange' : ''
                  }`}
                />
              </Link>

              <AnimatePresence>
                {activeDropdown === 'products' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full -left-28 pt-2 w-[540px] z-50"
                  >
                    <div className="glass-dock rounded-3xl p-5 shadow-subtle-lg border border-white">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/[0.06]">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted font-semibold">
                          Proprietary SaaS Suites
                        </span>
                        <Link
                          href="/#products"
                          onClick={(e) => scrollToAnchor('products', e)}
                          className="text-xs font-medium text-accent-orange hover:text-accent-orange-hover flex items-center gap-1 transition-colors"
                        >
                          Scroll to Products
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {productsMenu.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href="/#products"
                              onClick={(e) => {
                                scrollToAnchor('products', e);
                                // trigger product selection if function available
                                window.dispatchEvent(new CustomEvent('select-product', { detail: item.productId }));
                              }}
                              className="p-2.5 rounded-2xl hover:bg-accent-peach/60 transition-all flex items-start gap-3 group/item border border-transparent hover:border-orange-100"
                            >
                              <div className="w-8 h-8 rounded-xl bg-surface border border-black/[0.06] flex items-center justify-center text-brand-dark group-hover/item:text-accent-orange group-hover/item:border-orange-200 shrink-0 transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-text-primary group-hover/item:text-accent-orange transition-colors truncate">
                                  {item.title}
                                </div>
                                <div className="text-[11px] text-text-muted line-clamp-1 mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#industries"
              onClick={(e) => scrollToAnchor('industries', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'industries' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              Industries
            </Link>

            <Link
              href="/#portfolio"
              onClick={(e) => scrollToAnchor('portfolio', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'portfolio' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              Portfolio
            </Link>

            <Link
              href="/#insights"
              onClick={(e) => scrollToAnchor('insights', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'insights' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              Insights
            </Link>

            <Link
              href="/#careers"
              onClick={(e) => scrollToAnchor('careers', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'careers' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              Careers
            </Link>

            <Link
              href="/#demo"
              onClick={(e) => scrollToAnchor('demo', e)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'demo' && pathname === '/'
                  ? 'text-brand-dark font-semibold bg-black/5'
                  : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.03]'
              }`}
            >
              Demo
            </Link>
          </div>

          {/* Right Action: Admin portal shortcut & "Let's Talk" button */}
          <div className="hidden sm:flex items-center gap-2.5">
            <Link
              href="/admin"
              className="px-3 py-1.5 rounded-full text-text-muted hover:text-brand-dark hover:bg-black/5 transition-all text-xs font-mono font-medium flex items-center gap-1.5 border border-transparent hover:border-black/[0.08]"
              title="Admin Operations Console"
            >
              <Lock className="w-3.5 h-3.5 text-accent-orange" />
              <span>Admin</span>
            </Link>

            <Link
              href="/#contact"
              onClick={(e) => scrollToAnchor('contact', e)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-all duration-200 shadow-sm hover:shadow-orange-soft active:scale-95"
            >
              Let&apos;s Talk
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/#contact"
              onClick={(e) => scrollToAnchor('contact', e)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-colors"
            >
              Talk
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-brand-dark hover:bg-black/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-3 max-w-7xl mx-auto"
          >
            <div className="glass-dock rounded-3xl p-6 shadow-subtle-lg border border-white space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <Link
                  href="/#hero"
                  onClick={(e) => scrollToAnchor('hero', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Home
                </Link>
                <Link
                  href="/#about"
                  onClick={(e) => scrollToAnchor('about', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  About
                </Link>
                <Link
                  href="/#services"
                  onClick={(e) => scrollToAnchor('services', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Services
                </Link>
                <Link
                  href="/#products"
                  onClick={(e) => scrollToAnchor('products', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Products
                </Link>
                <Link
                  href="/#industries"
                  onClick={(e) => scrollToAnchor('industries', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Industries
                </Link>
                <Link
                  href="/#portfolio"
                  onClick={(e) => scrollToAnchor('portfolio', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Portfolio
                </Link>
                <Link
                  href="/#insights"
                  onClick={(e) => scrollToAnchor('insights', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Insights
                </Link>
                <Link
                  href="/#careers"
                  onClick={(e) => scrollToAnchor('careers', e)}
                  className="p-3 rounded-2xl bg-surface/70 font-medium text-brand-dark hover:bg-accent-peach"
                >
                  Careers
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl bg-accent-peach/50 font-medium text-accent-orange hover:bg-accent-peach flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Admin Operations Console
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between">
                <Link
                  href="/#demo"
                  onClick={(e) => scrollToAnchor('demo', e)}
                  className="text-xs font-semibold text-text-muted hover:text-accent-orange"
                >
                  Request Platform Demo
                </Link>
                <Link
                  href="/#contact"
                  onClick={(e) => scrollToAnchor('contact', e)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange"
                >
                  Let&apos;s Talk
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
