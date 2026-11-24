import React from 'react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import PageTransition from '@/components/ui/PageTransition';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
