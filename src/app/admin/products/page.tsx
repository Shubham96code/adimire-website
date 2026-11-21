'use client';

import React, { useState, useEffect } from 'react';
import {
  Layers,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Loader2,
  RefreshCw,
  X,
} from 'lucide-react';

interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  overview: string;
  status: string;
  priority: number;
  isFeatured: boolean;
  demoUrl: string | null;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    tagline: '',
    category: 'PropTech',
    overview: '',
    status: 'ACTIVE',
    priority: 1,
    isFeatured: true,
    demoUrl: '',
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (res.ok) setProducts(data.products || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreateModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      slug: '',
      tagline: '',
      category: 'PropTech',
      overview: '',
      status: 'ACTIVE',
      priority: products.length + 1,
      isFeatured: true,
      demoUrl: '/demo',
    });
    setModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      slug: p.slug,
      tagline: p.tagline,
      category: p.category,
      overview: p.overview,
      status: p.status,
      priority: p.priority,
      isFeatured: p.isFeatured,
      demoUrl: p.demoUrl || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setModalOpen(false);
          fetchProducts();
        }
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setModalOpen(false);
          fetchProducts();
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this software product?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Software Products CMS</h1>
          <p className="text-xs text-text-secondary mt-1 font-mono">
            Manage flagship platforms (PropSpace, KisanSetu, MedPulse, DineFlow, CoreSync).
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-orange text-white shadow-glow-orange hover:opacity-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New SaaS Product</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-text-secondary">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-accent-orange" />
          <span className="font-mono text-xs">Querying database for software products...</span>
        </div>
      ) : (
        <div className="glass-panel-heavy rounded-3xl border border-white overflow-hidden shadow-glass-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-text-secondary uppercase font-mono text-[10px] border-b border-slate-100">
              <tr>
                <th className="py-3 px-4 font-semibold">Product Platform</th>
                <th className="py-3 px-4 font-semibold">Category</th>
                <th className="py-3 px-4 font-semibold">Priority</th>
                <th className="py-3 px-4 font-semibold">Deployment Status</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-white/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-text-primary">{p.name}</div>
                    <div className="text-[10px] text-text-secondary font-mono">{p.tagline}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-accent-orange">
                    {p.category}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-text-primary font-medium">
                    Priority {p.priority}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(p)}
                      className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-slate-100 transition-colors"
                      title="Edit Product"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete Product"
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
                {editingProduct ? 'Edit Product Configuration' : 'Create New Software Product'}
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
                <label className="block text-text-primary uppercase mb-1 font-semibold">Product Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                  placeholder="e.g. adimire-finflow"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                />
              </div>

              <div>
                <label className="block text-text-primary uppercase mb-1 font-semibold">Tagline</label>
                <input
                  type="text"
                  required
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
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
                  <label className="block text-text-primary uppercase mb-1 font-semibold">Deployment Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="BETA">BETA</option>
                    <option value="UPCOMING">UPCOMING</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-text-primary uppercase mb-1 font-semibold">Overview Description</label>
                <textarea
                  rows={4}
                  value={formData.overview}
                  onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-text-primary focus:outline-none focus:border-accent-orange resize-none shadow-sm"
                />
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
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
