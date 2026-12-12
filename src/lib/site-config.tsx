import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiFetch } from './api';

interface SiteConfigContextValue {
  settings: Record<string, string>;
  refreshSettings: () => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  settings: {},
  refreshSettings: async () => {},
});

function setMetaTag(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Record<string, string>>({});

  const refreshSettings = useCallback(async () => {
    try {
      const res = await apiFetch('/api/settings', { cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.settings && typeof json.settings === 'object') {
        setSettings(json.settings);
      }
    } catch {
      // Keep default copy fallbacks if unreachable
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  useEffect(() => {
    if (settings.meta_description?.trim()) {
      setMetaTag('meta[name="description"]', 'name', 'description', settings.meta_description.trim());
    }
    if (settings.seo_keywords?.trim()) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', settings.seo_keywords.trim());
    }
    if (settings.og_title?.trim()) {
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', settings.og_title.trim());
      setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', settings.og_title.trim());
    }
    if (settings.og_description?.trim()) {
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', settings.og_description.trim());
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', settings.og_description.trim());
    }
    if (settings.og_image?.trim()) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', settings.og_image.trim());
    }
  }, [settings]);

  return (
    <SiteConfigContext.Provider value={{ settings, refreshSettings }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
