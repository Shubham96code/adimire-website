import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { apiFetch } from './api';

export type Role = 'ADMIN' | 'EDITOR' | 'CLIENT';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  company?: string | null;
  phone?: string | null;
  jobTitle?: string | null;
  bio?: string | null;
  emailVerified?: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  refreshAuth: () => Promise<AuthUser | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  refreshAuth: async () => null,
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await apiFetch('/api/auth/me', { cache: 'no-store' });
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const data = await res.json();
      if (data?.authenticated && data.user) {
        setUser(data.user);
        return data.user as AuthUser;
      }
      setUser(null);
      return null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const logout = useCallback(async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, refreshAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

function AuthGuardSpinner() {
  return (
    <div className="min-h-screen bg-[#050B16] flex items-center justify-center text-slate-300 text-xs font-mono">
      Verifying session...
    </div>
  );
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthGuardSpinner />;

  if (!user) {
    const nextPath = encodeURIComponent(location.pathname + location.search);
    const isAdminRoute = location.pathname.startsWith('/admin');
    return <Navigate to={`${isAdminRoute ? '/admin/login' : '/login'}?next=${nextPath}`} replace />;
  }

  return <>{children}</>;
}

const ADMIN_ONLY_PREFIXES = [
  '/admin/users',
  '/admin/inquiries',
  '/admin/leads',
  '/admin/demos',
  '/admin/careers',
  '/admin/applications',
  '/admin/support',
  '/admin/settings',
];

export function RequireRole({
  allowedRoles,
  children,
}: {
  allowedRoles: Role[];
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthGuardSpinner />;

  if (!user) {
    const nextPath = encodeURIComponent(location.pathname + location.search);
    const isAdminRoute = location.pathname.startsWith('/admin') || !allowedRoles.includes('CLIENT');
    return <Navigate to={`${isAdminRoute ? '/admin/login' : '/login'}?next=${nextPath}`} replace />;
  }

  if (user.role === 'CLIENT' && !allowedRoles.includes('CLIENT')) {
    return <Navigate to="/dashboard?error=forbidden" replace />;
  }

  const requiresAdmin = ADMIN_ONLY_PREFIXES.some((prefix) =>
    location.pathname.startsWith(prefix)
  );
  if (user.role === 'CLIENT' && !allowedRoles.includes('CLIENT')) {
    return <Navigate to="/dashboard" replace />;
  }
  if ((requiresAdmin || !allowedRoles.includes(user.role)) && user.role !== 'ADMIN') {
    return <Navigate to="/admin?error=admin_only" replace />;
  }

  return <>{children}</>;
}

export function RedirectIfAuthenticated({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (!loading && user) {
    return <Navigate to={user.role === 'CLIENT' ? '/dashboard' : '/admin'} replace />;
  }

  return <>{children}</>;
}
