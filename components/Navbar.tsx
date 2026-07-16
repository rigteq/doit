'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useModal } from '@/contexts/ModalContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { openModal } = useModal();

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Main Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full bg-[#0b1120] border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/" className="flex items-center gap-3">
              <img 
                src="/Doit%20Logo.png" 
                alt="DOiT" 
                className="h-8 md:h-10 lg:h-12 object-contain cursor-pointer"
              />
              <span className="text-[#FFB300] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mt-1 hidden sm:block opacity-90">
                Fleet Partners
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {[
              { name: 'Partner Program', path: '/partner-program' },
              { name: 'Benefits', path: '/benefits' },
              { name: 'Our Fleet', path: '/our-fleet' },
              { name: 'Contact', path: '/contact' }
            ].map((item) => (
              <Link 
                key={item.name} 
                href={item.path}
                className="text-white text-xs md:text-sm font-bold tracking-[0.1em] uppercase hover:text-[#FFB300] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block shrink-0">
            <button 
              onClick={openModal}
              className="bg-[#79191B] text-white px-8 py-3.5 text-sm font-bold tracking-[0.1em] uppercase hover:bg-[#a8222b] transition-colors shadow-lg rounded-sm"
            >
              Register Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0b1120] border-t border-gray-800 w-full p-6 flex flex-col gap-6 shadow-2xl absolute left-0 right-0">
          {[
            { name: 'Partner Program', path: '/partner-program' },
            { name: 'Benefits', path: '/benefits' },
            { name: 'Our Fleet', path: '/our-fleet' },
            { name: 'Contact', path: '/contact' }
          ].map((item) => (
            <Link 
              key={item.name} 
              href={item.path}
              className="text-white text-base font-bold tracking-[0.1em] uppercase hover:text-[#FFB300]"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <button 
            onClick={() => {
              setIsOpen(false);
              openModal();
            }} 
            className="w-full bg-[#79191B] text-white text-center px-6 py-4 mt-4 text-base font-bold tracking-[0.1em] uppercase rounded-sm hover:bg-[#a8222b] transition-colors"
          >
            Register Now
          </button>
        </div>
      )}
    </div>
  );
}
