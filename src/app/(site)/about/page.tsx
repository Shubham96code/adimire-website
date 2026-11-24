import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import SceneStage3D from '@/components/three/SceneStage3D';
import AboutInteractiveTimeline from '@/components/about/AboutInteractiveTimeline';
import TiltCard3D from '@/components/ui/TiltCard3D';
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

export const metadata = {
  title: 'About Adimire Ent — Engineering Philosophy & Pune Studio',
  description:
    'Learn about Adimire Ent, our software engineering methodology, interactive 3D architecture vision, security standards, and our studio at Narhe, Pune.',
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero with Interactive 3D Digital Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
              <Compass className="w-3.5 h-3.5" />
              <span>About Adimire Ent</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
              Engineering Digital Platforms Built for{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] bg-clip-text text-transparent">
                Clarity &amp; Ownership.
              </span>
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Adimire Ent operates from Narhe, Pune to design and engineer web applications, mobile platforms, cloud architectures, interactive 3D experiences, and internal business systems. We focus on clean engineering fundamentals and software that organizations own completely.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="px-6 py-3 rounded-full bg-[#0A1628] hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-blue-300 text-[#0A1628] text-xs sm:text-sm font-semibold transition-colors"
              >
                Visit or Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SceneStage3D
              scene="globe"
              label="Connected 3D Digital Globe"
              sublabel="Narhe, Pune Studio • Drag to orbit"
              variant="dark"
              heightClass="h-[360px] sm:h-[430px]"
            />
          </div>
        </div>

        {/* Interactive 3D Vision & Execution Timeline */}
        <AboutInteractiveTimeline />

        {/* Mission & Craft Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <TiltCard3D className="rounded-3xl">
            <div className="editorial-card h-full p-8 sm:p-10">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-[#0A1628] mb-3">Practical Engineering Mission</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We build reliable software across real estate, agriculture, healthcare administration, retail commerce, education, and finance—prioritizing real usability and clear data modeling over hype.
              </p>
            </div>
          </TiltCard3D>

          <TiltCard3D className="rounded-3xl">
            <div className="editorial-card h-full p-8 sm:p-10">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#0EA5E9] flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-[#0A1628] mb-3">Design &amp; Interface Discipline</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Enterprise software should feel calm and immediate. Guided by high whitespace, refined typography, and interactive 3D visualizations, we simplify complex daily workflows cleanly.
              </p>
            </div>
          </TiltCard3D>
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
                desc: 'Server-first rendering, lazy-loaded 3D canvases, and responsive layouts optimized for everyday mobile networks.',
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
                <TiltCard3D key={tenet.title} className="rounded-3xl">
                  <div className="editorial-card h-full p-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0A1628] mb-2">{tenet.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{tenet.desc}</p>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>

        {/* Pune Office Box + Authentic Engineering Studio Photo */}
        <div className="rounded-3xl bg-[#0A1628] text-white p-8 sm:p-12 border border-white/10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Corporate Headquarters
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Adimire Ent — Pune Studio</h2>
            <div className="space-y-2.5 text-sm text-slate-300 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span>Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+91 9766188988 / +91 9975960000</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>hrd@adimire.com</span>
              </div>
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-[#2563EB] hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Schedule Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold border border-white/15"
              >
                View Open Roles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15">
              <Image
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
