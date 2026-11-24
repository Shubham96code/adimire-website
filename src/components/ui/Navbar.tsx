'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { SERVICES_CATALOG } from '@/data/services-content';
import { DynamicIcon } from '@/lib/icons';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Layers,
  Building2,
  Cpu,
  Box,
  Calendar,
  Lock,
  UserCircle,
} from 'lucide-react';

interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR' | 'CLIENT';
}

const solutionsLinks = [
  {
    title: 'Enterprise Solutions',
    href: '/solutions',
    desc: 'Modular SaaS engines and multi-tenant blueprints.',
    icon: Layers,
  },
  {
    title: 'Industry Domains',
    href: '/industries',
    desc: 'Domain architectures across healthcare, real estate, and agri.',
    icon: Building2,
  },
  {
    title: 'Technology Stack',
    href: '/technology',
    desc: 'TypeScript, React Three Fiber, PostgreSQL, and Cloud DevOps.',
    icon: Cpu,
  },
  {
    title: 'Platform Prototypes',
    href: '/products',
    desc: 'Internal software suites ready for customization.',
    icon: Box,
  },
  {
    title: 'Request Live Demo',
    href: '/demo',
    desc: 'Book a technical walkthrough with engineering.',
    icon: Calendar,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | 'solutions' | null>(null);
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.authenticated && data.user) {
          setSessionUser(data.user);
        } else {
          setSessionUser(null);
        }
      })
      .catch(() => {
        if (active) setSessionUser(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    `px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
      isActive(href)
        ? 'text-[#0A1628] font-semibold bg-blue-50 text-blue-700'
        : 'text-slate-600 hover:text-[#0A1628] hover:bg-slate-100/80'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 sm:py-4 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`relative flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
            isScrolled
              ? 'bg-white/92 backdrop-blur-xl border border-slate-200/90 shadow-subtle-md'
              : 'bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-subtle-sm'
          }`}
          aria-label="Primary Navigation"
        >
          {/* Brand */}
          <Link href="/" className="flex items-center shrink-0">
            <AdimireLogo size="md" theme="light" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'services' ? null : 'services')
                }
                className={`flex items-center gap-1 ${navLinkClass('/services')}`}
                aria-expanded={activeDropdown === 'services'}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'services' ? 'rotate-180 text-[#2563EB]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full -left-16 pt-2.5 w-[560px] z-50"
                  >
                    <div className="bg-white/98 backdrop-blur-xl rounded-3xl p-5 shadow-subtle-lg border border-slate-200">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                          Engineering Practice Areas
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setActiveDropdown(null)}
                          className="text-xs font-semibold text-[#2563EB] hover:text-blue-700 inline-flex items-center gap-1"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {SERVICES_CATALOG.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={() => setActiveDropdown(null)}
                            className="p-2.5 rounded-2xl hover:bg-blue-50/70 border border-transparent hover:border-blue-100 transition-all flex items-start gap-3 group"
                          >
                            <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#0A1628] group-hover:text-[#2563EB] group-hover:border-blue-200 shrink-0 transition-colors">
                              <DynamicIcon name={service.icon} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB] transition-colors truncate">
                                {service.title}
                              </div>
                              <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {service.category}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'solutions' ? null : 'solutions')
                }
                className={`flex items-center gap-1 ${
                  isActive('/solutions') ||
                  isActive('/industries') ||
                  isActive('/technology') ||
                  isActive('/products') ||
                  isActive('/demo')
                    ? 'px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700'
                    : 'px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:text-[#0A1628] hover:bg-slate-100/80 transition-colors'
                }`}
                aria-expanded={activeDropdown === 'solutions'}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'solutions' ? 'rotate-180 text-[#2563EB]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === 'solutions' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full -left-10 pt-2.5 w-[360px] z-50"
                  >
                    <div className="bg-white/98 backdrop-blur-xl rounded-3xl p-4 shadow-subtle-lg border border-slate-200 space-y-1.5">
                      {solutionsLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="p-2.5 rounded-2xl hover:bg-blue-50/70 border border-transparent hover:border-blue-100 transition-all flex items-start gap-3 group"
                          >
                            <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#0A1628] group-hover:text-[#2563EB] group-hover:border-blue-200 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/portfolio" className={navLinkClass('/portfolio')}>
              Portfolio
            </Link>
            <Link href="/insights" className={navLinkClass('/insights')}>
              Insights
            </Link>
            <Link href="/about" className={navLinkClass('/about')}>
              About
            </Link>
            <Link href="/careers" className={navLinkClass('/careers')}>
              Careers
            </Link>
          </div>

          {/* Session-Aware Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            {!sessionUser ? (
              <>
                <Link
                  href="/login"
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0A1628] hover:bg-slate-100 transition-colors inline-flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold bg-[#0A1628] text-white hover:bg-[#2563EB] transition-all shadow-sm active:scale-95"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            ) : sessionUser.role === 'ADMIN' || sessionUser.role === 'EDITOR' ? (
              <>
                <Link
                  href="/admin"
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors inline-flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Console</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#0A1628] text-white hover:bg-[#2563EB] transition-all shadow-sm"
                >
                  <UserCircle className="w-3.5 h-3.5" />
                  <span>Client Portal</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/dashboard"
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors inline-flex items-center gap-1.5"
                >
                  <UserCircle className="w-3.5 h-3.5" />
                  <span>Client Portal</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#0A1628] text-white hover:bg-[#2563EB] transition-all shadow-sm"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href={sessionUser ? (sessionUser.role === 'CLIENT' ? '/dashboard' : '/admin') : '/contact'}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0A1628] text-white hover:bg-[#2563EB] transition-colors"
            >
              {sessionUser ? (sessionUser.role === 'CLIENT' ? 'Portal' : 'Console') : 'Contact'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#0A1628] hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-3 max-w-7xl mx-auto"
          >
            <div className="bg-white/98 backdrop-blur-xl rounded-3xl p-5 shadow-subtle-lg border border-slate-200 space-y-4">
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About Us', href: '/about' },
                  { label: 'Services', href: '/services' },
                  { label: 'Solutions', href: '/solutions' },
                  { label: 'Industries', href: '/industries' },
                  { label: 'Portfolio', href: '/portfolio' },
                  { label: 'Technology', href: '/technology' },
                  { label: 'Insights', href: '/insights' },
                  { label: 'Careers', href: '/careers' },
                  { label: 'Contact', href: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`p-3 rounded-2xl font-semibold transition-colors ${
                      isActive(link.href)
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-slate-50 text-[#0A1628] hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                {!sessionUser ? (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#0A1628]"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 rounded-xl bg-[#0A1628] text-white text-xs font-semibold"
                    >
                      Create Account
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700"
                    >
                      Client Portal
                    </Link>
                    {(sessionUser.role === 'ADMIN' || sessionUser.role === 'EDITOR') && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 text-center py-2.5 rounded-xl bg-[#0A1628] text-white text-xs font-semibold"
                      >
                        Admin Console
                      </Link>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
