import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { usePageMeta } from '@/lib/seo';
import ProfileFormClient from '@/components/dashboard/ProfileFormClient';
import { ArrowLeft } from 'lucide-react';

export default function DashboardProfilePage() {
  usePageMeta('Profile Settings — Client Portal | Adimire Ent');
  const { user } = useAuth();
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/dashboard/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && json?.profile) {
          setProfile(json.profile);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!user) return null;

  const effectiveProfile = profile || {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    phone: user.phone ?? null,
    company: user.company ?? null,
    jobTitle: user.jobTitle ?? null,
    bio: user.bio ?? null,
    emailVerified: Boolean(user.emailVerified),
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-blue-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard Overview</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">Profile Settings</h1>
        <p className="text-sm text-slate-600 mt-1">
          Update your contact information, company details, and project notes.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        {loading ? (
          <div className="py-10 text-center text-xs font-mono text-slate-500">
            Loading profile details...
          </div>
        ) : (
          <ProfileFormClient initialProfile={effectiveProfile} />
        )}
      </div>
    </div>
  );
}
