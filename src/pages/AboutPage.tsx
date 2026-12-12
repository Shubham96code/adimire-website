import React from 'react';
import { Link } from '@/lib/navigation';
import AppImage from '@/components/ui/AppImage';
import SectionHeading from '@/components/ui/SectionHeading';
import AboutInteractiveTimeline from '@/components/about/AboutInteractiveTimeline';
import { useSiteConfig } from '@/lib/site-config';
import { usePageMeta } from '@/lib/seo';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Cpu,
  Target,
  Compass,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';

export default function AboutPage() {
  usePageMeta(
    'About Adimire Ent — Engineering Philosophy & Pune Studio',
    'Learn about Adimire Ent, our software engineering methodology, interactive 3D architecture vision, security standards, and our studio at Narhe, Pune.'
  );
  const { settings } = useSiteConfig();

  const badge = settings.about_badge || 'About Adimire Ent';
  const headlinePrefix = settings.about_headline_prefix || 'Engineering Digital Platforms Built for';
  const headlineHighlight = settings.about_headline_highlight || 'Clarity';
  const headlineSuffix = settings.about_headline_suffix || '& Ownership.';
  const intro =
    settings.about_intro ||
    'Adimire Ent operates from Narhe, Pune to design and engineer web applications, mobile platforms, cloud architectures, interactive 3D experiences, and internal business systems. We focus on clean engineering fundamentals and software that organizations own completely.';
  const missionTitle = settings.about_mission_title || 'Practical Engineering Mission';
  const missionBody =
    settings.about_mission_body ||
    'We build reliable software across real estate, agriculture, healthcare administration, retail commerce, education, and finance—prioritizing real usability and clear data modeling over hype.';
  const craftTitle = settings.about_craft_title || 'Design & Interface Discipline';
  const craftBody =
    settings.about_craft_body ||
    'Enterprise software should feel calm and immediate. Guided by high whitespace and refined typography, we simplify complex daily workflows cleanly.';
  const officeAddress =
    settings.office_address ||
    'Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041';
  const contactPhone = settings.contact_phone || '+91 9766188988 / +91 9975960000';
  const contactEmail = settings.contact_email || 'hrd@adimire.com';

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
              <Compass className="w-3.5 h-3.5 text-cyan-300" />
              <span>{badge}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
              {headlinePrefix}{' '}
              <em className="font-serif italic font-normal text-cyan-300">
                {headlineHighlight}
              </em>{' '}
              {headlineSuffix}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {intro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="min-h-[44px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center transition-colors"
              >
                Visit or Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_-14px_rgba(2,8,23,0.85)]">
              <AppImage
                src="/images/showcase-feature.webp"
                alt="Adimire Ent Architecture Engineering"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Vision & Execution Timeline */}
        <AboutInteractiveTimeline />

        {/* Mission & Craft Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="peach-glass-card rounded-3xl h-full p-8 sm:p-10">
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-3">{missionTitle}</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {missionBody}
            </p>
          </div>

          <div className="peach-glass-card rounded-3xl h-full p-8 sm:p-10">
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-3">{craftTitle}</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {craftBody}
            </p>
          </div>
        </div>

        {/* Four Tenets */}
        <div>
          <SectionHeading
            badge="Engineering Principles"
            title="Four Standards Across"
            highlight="Every Build"
            subtitle="Foundational engineering principles enforced across public sites, client portals, and internal tooling."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {[
              {
                icon: Zap,
                title: 'Performance Restraint',
                desc: 'Server-first rendering and responsive layouts optimized for everyday mobile networks.',
              },
              {
                icon: ShieldCheck,
                title: 'Server-Enforced RBAC',
                desc: 'Middleware route guards, Zod input validation, bcrypt password hashing, and database isolation.',
              },
              {
                icon: Cpu,
                title: 'Modular Architecture',
                desc: 'Clean TypeScript boundaries and typed relational SQL schemas built for long-term maintainability.',
              },
              {
                icon: Compass,
                title: 'Honest Transparency',
                desc: 'Prototypes and concept blueprints are labeled openly; milestones track transparently inside the Client Dashboard.',
              },
            ].map((tenet) => {
              const Icon = tenet.icon;
              return (
                <div key={tenet.title} className="peach-glass-card rounded-3xl h-full p-6">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{tenet.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{tenet.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pune Office Box + Authentic Engineering Studio Photo */}
        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Corporate Headquarters
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-white">Adimire Ent — Pune Studio</h2>
            <div className="space-y-2.5 text-sm text-slate-200 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-1" />
                <span>{officeAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>{contactPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>{contactEmail}</span>
              </div>
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Schedule Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="min-h-[44px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold border border-white/20 inline-flex items-center transition-colors"
              >
                View Open Roles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15">
              <AppImage
                src="/images/team-engineering.webp"
                alt="Adimire Ent Engineering Team Collaboration"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
