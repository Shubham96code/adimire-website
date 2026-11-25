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
    `min-h-[44px] px-3 rounded-full text-xs font-medium inline-flex items-center whitespace-nowrap transition-colors ${
      isActive(href)
        ? 'bg-white/15 text-white font-semibold border border-white/25'
        : 'text-slate-200 hover:text-white hover:bg-white/10 border border-transparent'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 sm:py-4 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`relative flex items-center justify-between gap-2 rounded-full px-3.5 sm:px-5 py-1.5 transition-all duration-300 ${
            isScrolled
              ? 'bg-[#071122]/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_-14px_rgba(2,8,23,0.75)]'
              : 'bg-[#071122]/68 backdrop-blur-2xl border border-white/18 shadow-[0_14px_40px_-12px_rgba(2,8,23,0.5)]'
          }`}
          aria-label="Primary Navigation"
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center shrink-0 min-h-[44px] pr-2"
            aria-label="Adimire Ent Home"
          >
            <AdimireLogo size="md" theme="dark" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5">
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
                className={`gap-1 ${navLinkClass('/services')}`}
                aria-expanded={activeDropdown === 'services'}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'services' ? 'rotate-180 text-cyan-300' : ''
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
                    <div className="bg-[#071122]/96 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_28px_60px_-12px_rgba(2,8,23,0.9)] border border-white/15">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                          Engineering Practice Areas
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setActiveDropdown(null)}
                          className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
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
                            className="p-2.5 rounded-2xl hover:bg-white/10 border border-transparent hover:border-cyan-400/25 transition-all flex items-start gap-3 group"
                          >
                            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-cyan-300 group-hover:text-white group-hover:border-cyan-400/40 shrink-0 transition-colors">
                              <DynamicIcon name={service.icon} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">
                                {service.title}
                              </div>
                              <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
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
                className={`min-h-[44px] px-3 rounded-full text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                  isActive('/solutions') ||
                  isActive('/industries') ||
                  isActive('/technology') ||
                  isActive('/products') ||
                  isActive('/demo')
                    ? 'bg-white/15 text-white font-semibold border border-white/25'
                    : 'text-slate-200 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
                aria-expanded={activeDropdown === 'solutions'}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'solutions' ? 'rotate-180 text-cyan-300' : ''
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
                    <div className="bg-[#071122]/96 backdrop-blur-2xl rounded-3xl p-4 shadow-[0_28px_60px_-12px_rgba(2,8,23,0.9)] border border-white/15 space-y-1.5">
                      {solutionsLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="p-2.5 rounded-2xl hover:bg-white/10 border border-transparent hover:border-cyan-400/25 transition-all flex items-start gap-3 group"
                          >
                            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-cyan-300 group-hover:text-white shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-white group-hover:text-cyan-300">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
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

          {/* Right CTA Cluster (Desktop): Sign In text link, Contact Us outlined pill, Start a Project solid white pill */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {!sessionUser ? (
              <>
                <Link
                  href="/login"
                  className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white whitespace-nowrap transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[44px] px-4 rounded-full text-xs font-medium text-white border border-white/30 hover:bg-white/10 hover:border-cyan-300/60 inline-flex items-center whitespace-nowrap transition-all"
                >
                  Contact Us
                </Link>
                <Link
                  href="/contact?intent=project"
                  className="min-h-[44px] px-4 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 inline-flex items-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap transition-all"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            ) : sessionUser.role === 'ADMIN' || sessionUser.role === 'EDITOR' ? (
              <>
                <Link
                  href="/admin"
                  className="min-h-[44px] px-4 rounded-full text-xs font-medium text-white border border-white/30 hover:bg-white/10 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Console</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="min-h-[44px] px-4 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 inline-flex items-center gap-1.5 whitespace-nowrap transition-all shadow-sm"
                >
                  <UserCircle className="w-3.5 h-3.5" />
                  <span>Client Portal</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/dashboard"
                  className="min-h-[44px] px-4 rounded-full text-xs font-medium text-white border border-white/30 hover:bg-white/10 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <UserCircle className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Client Portal</span>
                </Link>
                <Link
                  href="/contact?intent=project"
                  className="min-h-[44px] px-4 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 inline-flex items-center gap-1.5 whitespace-nowrap transition-all shadow-sm"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href={sessionUser ? (sessionUser.role === 'CLIENT' ? '/dashboard' : '/admin') : '/contact'}
              className="min-h-[44px] px-4 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 inline-flex items-center whitespace-nowrap transition-colors"
            >
              {sessionUser ? (sessionUser.role === 'CLIENT' ? 'Portal' : 'Console') : 'Start'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors"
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
            <div className="bg-[#071122]/96 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_24px_60px_-12px_rgba(2,8,23,0.9)] border border-white/15 space-y-4">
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
                  { label: 'Contact Us', href: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-2xl font-medium flex items-center transition-colors ${
                      isActive(link.href)
                        ? 'bg-cyan-400/15 text-cyan-200 border border-cyan-400/35'
                        : 'bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                {!sessionUser ? (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 min-h-[44px] flex items-center justify-center rounded-xl border border-white/25 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 min-h-[44px] flex items-center justify-center rounded-xl bg-white text-[#0A1628] text-xs font-semibold"
                    >
                      Create Account
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 min-h-[44px] flex items-center justify-center rounded-xl border border-white/25 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Client Portal
                    </Link>
                    {(sessionUser.role === 'ADMIN' || sessionUser.role === 'EDITOR') && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 min-h-[44px] flex items-center justify-center rounded-xl bg-white text-[#0A1628] text-xs font-semibold"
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
