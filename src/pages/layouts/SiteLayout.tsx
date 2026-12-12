import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import PageTransition from '@/components/ui/PageTransition';
import SiteBackdropCanvas from '@/components/scene/SiteBackdropCanvas';
import SiteChrome from '@/components/ui/SiteChrome';

export default function SiteLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-transparent text-slate-100">
      <SiteBackdropCanvas />
      <Navbar />
      <SiteChrome />
      <main className="relative z-10 flex-1 pt-24 sm:pt-28">
        <PageTransition>{children ?? <Outlet />}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
