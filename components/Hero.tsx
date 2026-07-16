'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import { useModal } from '@/contexts/ModalContext';

export default function Hero() {
  const { openModal } = useModal();

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center py-12 md:py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/Hero.png')",
        }}
      >
        {/* Responsive Gradient Overlays */}
        {/* Desktop: Darker left panel fading to right */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#081225] via-[#081225]/90 to-transparent w-[70%]"></div>
        
        {/* Mobile: Top to bottom gradient to ensure text readability while keeping bottom branding visible */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#081225] via-[#081225]/90 to-transparent"></div>
        {/* Overall subtle darkening */}
        <div className="absolute inset-0 bg-[#081225]/40"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full px-6 lg:px-12">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Elegant Headline with balanced sizes */}
            <h1 className="font-serif-elegant font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight mb-6">
              <span className="text-white block">Attach your</span>
              <span className="text-[#FFB300] block">Innova Crysta</span>
              <span className="text-white block">
                and <span className="text-[#FFB300]">MG</span>
              </span>
              <span className="text-[#FFB300] block">Windsor EV</span>
              <span className="text-white block">with India's</span>
              <span className="text-white block">premium fleet</span>
            </h1>
            
            <p className="text-gray-300 text-base md:text-lg lg:text-xl mb-8 max-w-xl leading-relaxed">
              Attach your Innova Crysta or MG Windsor EV with the DOiT commercial fleet and get corporate bookings, airport trips & outstation rides.
            </p>

            {/* Checklist */}
            <div className="space-y-4 mb-10">
              {[
                'Daily earning opportunity',
                'Attach with our commercial fleet',
                'Corporate bookings + Airport trips',
                'Transparent payouts'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[#FFB300] shrink-0" />
                  <span className="text-gray-200 text-sm md:text-base font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
            >
               <button 
                 onClick={openModal}
                 className="flex items-center justify-center gap-3 bg-[#79191B] text-white px-8 py-4 text-sm font-bold tracking-[0.1em] uppercase hover:bg-[#a8222b] transition-colors shadow-xl w-full sm:w-auto rounded-sm"
               >
                 Register Now <ArrowRight size={18} />
               </button>
               
               <div className="flex items-center gap-2 text-gray-300 text-sm md:text-base font-medium bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
                 <Mail size={18} className="text-[#FFB300]" />
                 <span>partners@doitind.com</span>
               </div>
            </motion.div>

            <div className="mt-8 text-[#FFB300] text-xs font-bold tracking-[0.15em] uppercase">
              *Limited Slots Available
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
