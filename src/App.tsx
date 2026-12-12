import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import { AuthProvider, RequireRole, useAuth } from '@/lib/auth-context';
import { SiteConfigProvider } from '@/lib/site-config';
import { ScrollToTop } from '@/lib/navigation';

import SiteLayout from '@/pages/layouts/SiteLayout';
import DashboardLayout from '@/pages/layouts/DashboardLayout';
import AdminLayout from '@/pages/layouts/AdminLayout';

import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import ServiceDetailPage from '@/pages/ServiceDetailPage';
import SolutionsPage from '@/pages/SolutionsPage';
import IndustriesPage from '@/pages/IndustriesPage';
import IndustryDetailPage from '@/pages/IndustryDetailPage';
import PortfolioPage from '@/pages/PortfolioPage';
import PortfolioDetailPage from '@/pages/PortfolioDetailPage';
import ProductsPage from '@/pages/ProductsPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import InsightsPage from '@/pages/InsightsPage';
import InsightDetailPage from '@/pages/InsightDetailPage';
import TechnologyPage from '@/pages/TechnologyPage';
import CareersPage from '@/pages/CareersPage';
import CareersApplyPage from '@/pages/CareersApplyPage';
import CareerRolePage from '@/pages/CareerRolePage';
import ContactPage from '@/pages/ContactPage';
import DemoPage from '@/pages/DemoPage';
import BrandFilmPage from '@/pages/BrandFilmPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage';
import ResetPasswordPage from '@/pages/ResetPasswordPage';
import VerifyEmailPage from '@/pages/VerifyEmailPage';
import NotFoundPage from '@/pages/NotFoundPage';

import DashboardHomePage from '@/pages/dashboard/DashboardHomePage';
import DashboardInquiriesPage from '@/pages/dashboard/DashboardInquiriesPage';
import DashboardProjectsPage from '@/pages/dashboard/DashboardProjectsPage';
import DashboardDocumentsPage from '@/pages/dashboard/DashboardDocumentsPage';
import DashboardSupportPage from '@/pages/dashboard/DashboardSupportPage';
import DashboardProfilePage from '@/pages/dashboard/DashboardProfilePage';

import AdminOverviewPage from '@/pages/admin/AdminOverviewPage';
import AdminLoginPage from '@/pages/admin/AdminLoginPage';
import AdminIndustriesPage from '@/pages/admin/AdminIndustriesPage';
import ServicesManagerClient from '@/components/admin/ServicesManagerClient';
import PortfolioManagerClient from '@/components/admin/PortfolioManagerClient';
import ContentManagerClient from '@/components/admin/ContentManagerClient';
import ProductsManagerClient from '@/components/admin/ProductsManagerClient';
import PagesContentManagerClient from '@/components/admin/PagesContentManagerClient';
import TestimonialsManagerClient from '@/components/admin/TestimonialsManagerClient';
import MediaManagerClient from '@/components/admin/MediaManagerClient';
import UsersManagerClient from '@/components/admin/UsersManagerClient';
import InquiriesManagerClient from '@/components/admin/InquiriesManagerClient';
import DemosManagerClient from '@/components/admin/DemosManagerClient';
import CareersManagerClient from '@/components/admin/CareersManagerClient';
import ApplicationsManagerClient from '@/components/admin/ApplicationsManagerClient';
import SupportManagerClient from '@/components/admin/SupportManagerClient';
import SettingsManagerClient from '@/components/admin/SettingsManagerClient';

function BlogSlugRedirect() {
  const { slug = '' } = useParams<{ slug: string }>();
  return <Navigate to={`/insights/${slug}`} replace />;
}

function AdminServicesRoute() {
  const { user } = useAuth();
  return <ServicesManagerClient userRole={user?.role === 'ADMIN' ? 'ADMIN' : 'EDITOR'} />;
}

function AdminPortfolioRoute() {
  const { user } = useAuth();
  return <PortfolioManagerClient userRole={user?.role === 'ADMIN' ? 'ADMIN' : 'EDITOR'} />;
}

function AdminContentRoute() {
  const { user } = useAuth();
  return <ContentManagerClient userRole={user?.role === 'ADMIN' ? 'ADMIN' : 'EDITOR'} />;
}

function AdminProductsRoute() {
  const { user } = useAuth();
  return <ProductsManagerClient userRole={user?.role === 'ADMIN' ? 'ADMIN' : 'EDITOR'} />;
}

function AdminTestimonialsRoute() {
  const { user } = useAuth();
  return <TestimonialsManagerClient userRole={user?.role === 'ADMIN' ? 'ADMIN' : 'EDITOR'} />;
}

function AdminMediaRoute() {
  const { user } = useAuth();
  return <MediaManagerClient userRole={user?.role === 'ADMIN' ? 'ADMIN' : 'EDITOR'} />;
}

function AdminUsersRoute() {
  const { user } = useAuth();
  if (!user) return null;
  return <UsersManagerClient currentAdminId={user.id} />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <SiteConfigProvider>
            <ScrollToTop />
            <Routes>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/industries/:slug" element={<IndustryDetailPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/:slug" element={<InsightDetailPage />} />
              <Route path="/blog" element={<Navigate to="/insights" replace />} />
              <Route path="/blog/:slug" element={<BlogSlugRedirect />} />
              <Route path="/technology" element={<TechnologyPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/careers/apply" element={<CareersApplyPage />} />
              <Route path="/careers/:slug" element={<CareerRolePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/demo" element={<DemoPage />} />
              <Route path="/brand-film" element={<BrandFilmPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHomePage />} />
              <Route path="inquiries" element={<DashboardInquiriesPage />} />
              <Route path="projects" element={<DashboardProjectsPage />} />
              <Route path="documents" element={<DashboardDocumentsPage />} />
              <Route path="support" element={<DashboardSupportPage />} />
              <Route path="profile" element={<DashboardProfilePage />} />
            </Route>

            <Route path="/admin/login" element={<AdminLoginPage />} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverviewPage />} />
              <Route path="pages" element={<PagesContentManagerClient />} />
              <Route path="services" element={<AdminServicesRoute />} />
              <Route path="portfolio" element={<AdminPortfolioRoute />} />
              <Route path="content" element={<AdminContentRoute />} />
              <Route path="blogs" element={<AdminContentRoute />} />
              <Route path="testimonials" element={<AdminTestimonialsRoute />} />
              <Route path="media" element={<AdminMediaRoute />} />
              <Route path="industries" element={<AdminIndustriesPage />} />
              <Route path="products" element={<AdminProductsRoute />} />
              <Route
                path="users"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <AdminUsersRoute />
                  </RequireRole>
                }
              />
              <Route
                path="inquiries"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <InquiriesManagerClient />
                  </RequireRole>
                }
              />
              <Route
                path="leads"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <InquiriesManagerClient />
                  </RequireRole>
                }
              />
              <Route
                path="demos"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <DemosManagerClient />
                  </RequireRole>
                }
              />
              <Route
                path="careers"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <CareersManagerClient />
                  </RequireRole>
                }
              />
              <Route
                path="applications"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <ApplicationsManagerClient />
                  </RequireRole>
                }
              />
              <Route
                path="support"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <SupportManagerClient />
                  </RequireRole>
                }
              />
              <Route
                path="settings"
                element={
                  <RequireRole allowedRoles={['ADMIN']}>
                    <SettingsManagerClient />
                  </RequireRole>
                }
              />
            </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </SiteConfigProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
