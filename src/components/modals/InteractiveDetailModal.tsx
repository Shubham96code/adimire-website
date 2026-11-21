'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight, Sparkles, Clock, MapPin, User, Calendar, ExternalLink } from 'lucide-react';
import CareerApplicationForm from '@/app/(site)/careers/[slug]/CareerApplicationForm';

export type ModalType = 'service' | 'product' | 'project' | 'article' | 'job' | null;

export interface ModalData {
  type: ModalType;
  title?: string;
  subtitle?: string;
  category?: string;
  content?: string;
  description?: string;
  features?: string[];
  deliverables?: string[];
  techStack?: string[];
  results?: string[];
  challenge?: string;
  solution?: string;
  author?: string;
  readTime?: string;
  location?: string;
  experience?: string;
  department?: string;
  jobId?: string;
  serviceSlug?: string;
  productSlug?: string;
}

interface InteractiveDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ModalData | null;
  onSelectServiceForContact?: (serviceName: string) => void;
  onSelectProductForDemo?: (productName: string) => void;
}

export default function InteractiveDetailModal({
  isOpen,
  onClose,
  data,
  onSelectServiceForContact,
  onSelectProductForDemo,
}: InteractiveDetailModalProps) {
  if (!isOpen || !data) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-brand-dark/70 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-black/[0.08] p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto select-text"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full bg-background hover:bg-black/5 flex items-center justify-center text-text-muted hover:text-brand-dark transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* SERVICE MODAL */}
          {data.type === 'service' && (
            <div className="space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  {data.category || 'Engineering Capability'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                  {data.title}
                </h3>
                <p className="text-sm text-text-muted mt-3 leading-relaxed">
                  {data.description}
                </p>
              </div>

              {/* Core Features */}
              {data.features && data.features.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-black/[0.06]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold">
                    Core Technical Specifications & Architecture
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {data.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-text-primary">
                        <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Deliverables */}
              {data.deliverables && data.deliverables.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-black/[0.06]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted font-semibold">
                    Guaranteed Project Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {data.deliverables.map((deliv, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-background border border-black/[0.04] text-xs text-brand-dark font-medium">
                        • {deliv}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action buttons */}
              <div className="pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => {
                    onClose();
                    if (onSelectServiceForContact && data.title) {
                      onSelectServiceForContact(data.title);
                    }
                    const contactElem = document.getElementById('contact');
                    if (contactElem) {
                      contactElem.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-all shadow-sm"
                >
                  Start Project with this Service
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-brand-dark"
                >
                  Close Blueprint
                </button>
              </div>
            </div>
          )}

          {/* PRODUCT MODAL */}
          {data.type === 'product' && (
            <div className="space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200 mb-3">
                  {data.category || 'Software Product'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                  {data.title}
                </h3>
                {data.subtitle && (
                  <p className="text-sm font-semibold text-accent-orange mt-1">
                    {data.subtitle}
                  </p>
                )}
                <p className="text-sm text-text-muted mt-3 leading-relaxed">
                  {data.description}
                </p>
              </div>

              {/* Tech stack */}
              {data.techStack && data.techStack.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted font-semibold mb-2">
                    Production Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {data.techStack.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-background border border-black/[0.06] text-brand-dark">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className="pt-6 border-t border-black/[0.06] flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    onClose();
                    if (onSelectProductForDemo && data.title) {
                      onSelectProductForDemo(data.title);
                    }
                    const demoElem = document.getElementById('demo');
                    if (demoElem) {
                      demoElem.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-accent-orange text-white hover:bg-accent-orange-hover shadow-orange-soft transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  Schedule Live Platform Demo
                </button>

                <button
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-brand-dark"
                >
                  Back to Products
                </button>
              </div>
            </div>
          )}

          {/* PORTFOLIO / CASE STUDY MODAL */}
          {data.type === 'project' && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono mb-2">
                  <span className="px-3 py-1 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                    {data.category}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                  {data.title}
                </h3>
                <p className="text-sm text-text-muted mt-3 leading-relaxed">
                  {data.description}
                </p>
              </div>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/[0.06]">
                <div className="p-4 rounded-2xl bg-red-50/50 border border-red-100">
                  <div className="text-[10px] font-mono uppercase text-red-600 font-semibold mb-1">
                    The Business Challenge
                  </div>
                  <p className="text-xs text-text-primary leading-relaxed">
                    {data.challenge}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                  <div className="text-[10px] font-mono uppercase text-emerald-700 font-semibold mb-1">
                    Engineered Solution
                  </div>
                  <p className="text-xs text-text-primary leading-relaxed">
                    {data.solution}
                  </p>
                </div>
              </div>

              {/* Results */}
              {data.results && data.results.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold">
                    Empirical Business Outcomes
                  </h4>
                  {data.results.map((res, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-brand-dark font-medium">
                      <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack */}
              {data.techStack && data.techStack.length > 0 && (
                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted font-semibold mb-2">
                    Technologies Deployed
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {data.techStack.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-background border border-black/[0.06] text-text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                <button
                  onClick={() => {
                    onClose();
                    const contactElem = document.getElementById('contact');
                    if (contactElem) {
                      contactElem.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-all"
                >
                  Build Similar Platform
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="text-xs font-semibold text-text-muted hover:text-brand-dark">
                  Close
                </button>
              </div>
            </div>
          )}

          {/* ARTICLE / INSIGHT READER MODAL */}
          {data.type === 'article' && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono mb-3">
                  <span className="px-3 py-1 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                    {data.category}
                  </span>
                  {data.readTime && (
                    <span className="text-text-muted flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {data.readTime}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                  {data.title}
                </h3>
                {data.author && (
                  <div className="flex items-center gap-2 text-xs text-text-muted mt-2">
                    <User className="w-3.5 h-3.5 text-accent-orange" />
                    <span>Author: {data.author}</span>
                  </div>
                )}
              </div>

              {/* Full content */}
              <div className="pt-4 border-t border-black/[0.06] text-xs sm:text-sm text-text-primary leading-relaxed space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                <p className="font-semibold text-brand-dark">
                  {data.description}
                </p>
                <div className="whitespace-pre-line text-text-muted">
                  {data.content || 'Detailed research whitepaper and engineering specifications available upon consultation.'}
                </div>
              </div>

              <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                <button
                  onClick={() => {
                    onClose();
                    const contactElem = document.getElementById('contact');
                    if (contactElem) {
                      contactElem.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-xs font-semibold text-accent-orange hover:text-accent-orange-hover"
                >
                  Discuss this Topic with an Architect →
                </button>
                <button onClick={onClose} className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-brand-dark">
                  Done Reading
                </button>
              </div>
            </div>
          )}

          {/* CAREER JOB APPLICATION MODAL */}
          {data.type === 'job' && data.jobId && (
            <div className="space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200 mb-2">
                  {data.department || 'Engineering'} • {data.experience || 'Experienced'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                  Apply for: {data.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-text-muted font-mono mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent-orange" />
                    {data.location || 'Remote / Hybrid'}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06]">
                <CareerApplicationForm
                  careerId={data.jobId}
                  roleTitle={data.title || 'Role'}
                />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
