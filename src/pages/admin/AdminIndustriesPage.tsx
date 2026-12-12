import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { Building2, CheckCircle2, ExternalLink } from 'lucide-react';

export default function AdminIndustriesPage() {
  usePageMeta('Industry Blueprints CMS — Admin | Adimire Ent');
  const [industries, setIndustries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/industries')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.industries)) {
          setIndustries(json.industries);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Editorial Directory
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Industry Blueprints CMS
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Domain verticals and software workflow templates published at `/industries`.
          </p>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
          {loading ? 'Loading...' : `${industries.length} Verticals Active`}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((ind) => (
          <div
            key={ind.id}
            className="rounded-2xl p-6 bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-slate-400">#{(ind.order ?? 0) + 1}</span>
              </div>

              <h3 className="text-lg font-bold text-[#0A1628] mb-1">{ind.name}</h3>
              <p className="text-xs font-mono text-blue-600 font-medium mb-3">{ind.headline}</p>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {ind.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <Link
                href={`/industries/${ind.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1 font-mono text-blue-600 hover:underline"
              >
                <span>/industries/{ind.slug}</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
