import React from 'react';
import TechnologyExplorer from '@/components/technology/TechnologyExplorer';
import { usePageMeta } from '@/lib/seo';

export default function TechnologyPage() {
  usePageMeta(
    'Technology Stack & 3D Architecture',
    'Interactive visualization of Adimire Ent engineering layers across Next.js, TypeScript, Three.js, PostgreSQL, Supabase RLS, AI pipelines, and Cloud DevOps.'
  );

  return <TechnologyExplorer />;
}
