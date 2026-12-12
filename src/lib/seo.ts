import { useEffect } from 'react';

const DEFAULT_TITLE = 'Adimire Ent — Software Engineering, Cloud & AI Solutions';
const DEFAULT_DESC =
  'Adimire Ent engineers scalable web applications, mobile platforms, AI pipelines, cloud infrastructure, and bespoke enterprise software.';

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title
      ? title.includes('Adimire Ent')
        ? title
        : `${title} | Adimire Ent`
      : DEFAULT_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || DEFAULT_DESC);
    }
  }, [title, description]);
}
