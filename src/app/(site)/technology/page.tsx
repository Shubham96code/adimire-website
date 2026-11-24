import React from 'react';
import TechnologyExplorer from '@/components/technology/TechnologyExplorer';

export const metadata = {
  title: 'Technology Stack & 3D Architecture',
  description:
    'Interactive visualization of Adimire Ent engineering layers across Next.js, TypeScript, Three.js, PostgreSQL, Supabase RLS, AI pipelines, and Cloud DevOps.',
};

export default function TechnologyPage() {
  return <TechnologyExplorer />;
}
