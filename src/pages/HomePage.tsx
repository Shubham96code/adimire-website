import React, { useEffect, useState } from 'react';
import HomeExperience from '@/components/home/HomeExperience';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';

export default function HomePage() {
  usePageMeta(
    'Adimire Ent | Software Engineering & AI Development Studio',
    'Adimire Ent is a Pune-based software development studio delivering full-stack web platforms, mobile apps, enterprise AI/ML systems, cloud architecture, and UI/UX engineering.'
  );

  const [data, setData] = useState<{
    projects: any[];
    articles: any[];
    products: any[];
    testimonials: any[];
  }>({
    projects: [],
    articles: [],
    products: [],
    testimonials: [],
  });

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/public/home')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && json) {
          setData({
            projects: Array.isArray(json.projects) ? json.projects : [],
            articles: Array.isArray(json.articles) ? json.articles : [],
            products: Array.isArray(json.products) ? json.products : [],
            testimonials: Array.isArray(json.testimonials) ? json.testimonials : [],
          });
        }
      })
      .catch(() => {
        // Fallback arrays keep hero immediately visible
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <HomeExperience
      projects={data.projects}
      articles={data.articles}
      products={data.products}
      testimonials={data.testimonials}
    />
  );
}
