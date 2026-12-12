import React, { useCallback, useEffect, useMemo } from 'react';
import {
  Link as RouterLink,
  useLocation,
  useNavigate,
  useParams as useRouterParams,
  useSearchParams as useRouterSearchParams,
  type LinkProps,
} from 'react-router-dom';

export interface AppLinkProps extends Omit<LinkProps, 'to' | 'prefetch'> {
  href?: string;
  to?: string;
  prefetch?: boolean;
}

export const Link = React.forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { href, to, prefetch: _prefetch, target, rel, onClick, ...rest },
  ref
) {
  const dest = to ?? href ?? '/';
  const isExternal =
    typeof dest === 'string' &&
    (/^(https?:|mailto:|tel:)/i.test(dest) || target === '_blank' || 'download' in rest);

  if (isExternal) {
    return (
      <a ref={ref} href={dest} target={target} rel={rel} onClick={onClick} {...rest} />
    );
  }

  return (
    <RouterLink ref={ref} to={dest} target={target} rel={rel} onClick={onClick} {...rest} />
  );
});

export function usePathname(): string {
  const location = useLocation();
  return location.pathname;
}

export function useRouter() {
  const navigate = useNavigate();

  const push = useCallback(
    (url: string) => {
      navigate(url);
    },
    [navigate]
  );

  const replace = useCallback(
    (url: string) => {
      navigate(url, { replace: true });
    },
    [navigate]
  );

  const back = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const refresh = useCallback(() => {
    window.location.reload();
  }, []);

  return useMemo(
    () => ({ push, replace, back, refresh }),
    [push, replace, back, refresh]
  );
}

export function useSearchParams(): URLSearchParams {
  const [params] = useRouterSearchParams();
  return params;
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string>>() {
  return useRouterParams() as T;
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default Link;
