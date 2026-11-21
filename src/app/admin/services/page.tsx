'use client';

import React, { useState, useEffect } from 'react';
import {
  Globe,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Loader2,
  RefreshCw,
  X,
} from 'lucide-react';

interface Service {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  pricingGuide: string | null;
  isFeatured: boolean;
  order: number;
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Core Engineering',
    shortDesc: '',
    fullDesc: '',
    icon: 'Sparkles',
    pricingGuide: '',
    isFeatured: false,
    order: 0,
  });

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      if (res.ok) setServices(data.services || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreateModal = () => {
    setEditingService(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Core Engineering',
      shortDesc: '',
      fullDesc: '',
      icon: 'Sparkles',
      pricingGuide: 'Starting from $3,000 / Project',
      isFeatured: false,
      order: services.length + 1,
    });
    setModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      slug: service.slug,
      category: service.category,
      shortDesc: service.shortDesc,
      fullDesc: service.fullDesc,
      icon: service.icon,
      pricingGuide: service.pricingGuide || '',
      isFeatured: service.isFeatured,
      order: service.order,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService) {
        const res = await fetch(`/api/services/${editingService.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setModalOpen(false);
          fetchServices();
        }
      } else {
        const res = await fetch('/api/services', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setModalOpen(false);
          fetchServices();
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Services Content Management</h1>
          <p className="text-xs text-text-secondary mt-1 font-mono">
            Add, update, or configure capabilities and pricing visible on public website.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-orange text-white shadow-glow-orange hover:opacity-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-text-secondary">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-accent-orange" />
          <span className="font-mono text-xs">Loading services from database...</span>
        </div>
      ) : (
        <div className="glass-panel-heavy rounded-3xl border border-white overflow-hidden shadow-glass-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-text-secondary uppercase font-mono text-[10px] border-b border-slate-100">
              <tr>
                <th className="py-3 px-4 font-semibold">Service Name</th>
                <th className="py-3 px-4 font-semibold">Category</th>
                <th className="py-3 px-4 font-semibold">Slug URL</th>
                <th className="py-3 px-4 font-semibold">Pricing</th>
                <th className="py-3 px-4 font-semibold">Featured</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((srv) => (
                <tr key={srv.id} className="hover:bg-white/60 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-text-primary">
                    {srv.title}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-text-secondary">
                    {srv.category}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-accent-orange">
                    /services/{srv.slug}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-text-secondary">
                    {srv.pricingGuide || 'Bespoke'}
                  </td>
                  <td className="py-3.5 px-4">
                    {srv.isFeatured ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent-peach text-accent-orange border border-orange-200">
                        Featured
                      </span>
                    ) : (
                      <span className="text-text-secondary text-[10px] font-mono">Standard</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(srv)}
                      className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-slate-100 transition-colors"
                      title="Edit Service"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(srv.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md">
          <div className="glass-panel-heavy rounded-3xl p-6 sm:p-8 border border-white max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-glass-lg">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-xl font-bold text-text-primary">
                {editingService ? 'Edit Service Specification' : 'Add New Service'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-text-primary uppercase mb-1 font-semibold">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                />
              </div>

              <div>
                <label className="block text-text-primary uppercase mb-1 font-semibold">Slug URL</label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-primary uppercase mb-1 font-semibold">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-text-primary uppercase mb-1 font-semibold">Pricing Guide</label>
                  <input
                    type="text"
                    value={formData.pricingGuide}
                    onChange={(e) => setFormData({ ...formData, pricingGuide: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-primary uppercase mb-1 font-semibold">Short Description</label>
                <textarea
                  rows={2}
                  value={formData.shortDesc}
                  onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange resize-none shadow-sm"
                />
              </div>

              <div>
                <label className="block text-text-primary uppercase mb-1 font-semibold">Full Description</label>
                <textarea
                  rows={4}
                  value={formData.fullDesc}
                  onChange={(e) => setFormData({ ...formData, fullDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange resize-none shadow-sm"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="rounded text-accent-orange"
                />
                <label htmlFor="isFeatured" className="text-text-primary text-xs cursor-pointer font-sans">
                  Feature prominently on Homepage
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl glass-button text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-orange text-white font-semibold shadow-glow-orange hover:opacity-95 transition-all"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
