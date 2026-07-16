'use client';

import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { ModalProvider } from '@/contexts/ModalContext';

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#081225] flex flex-col">
      <ModalProvider>
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </ModalProvider>
    </div>
  );
}
