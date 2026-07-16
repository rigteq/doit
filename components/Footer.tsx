'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#050b14] py-8 border-t border-gray-800 text-center relative z-10">
      <div className="container-custom">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} DOiT Fleet Partners. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
