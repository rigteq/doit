'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Loader2, CheckCircle2 } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    carCategory: '',
    carNumber: '',
    mobileNumber: '',
    emailId: '',
    alternateContact: '',
    address: '',
  });

  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };


  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        ></motion.div>

        {/* Modal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-[800px] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-[#7C1B20] text-white p-6 relative shrink-0">
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>Partner Registration</h2>
            <p className="text-white/90 text-sm">Attach your vehicle to the DOiT fleet.</p>
          </div>

          {/* Body */}
          <div className="p-6 md:p-8 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                <p className="text-gray-600 mb-6">Thank you for registering. Our team will contact you shortly.</p>
                <button 
                  onClick={onClose}
                  className="bg-[#7C1B20] text-white px-8 py-3 rounded font-medium hover:bg-[#5c1317] transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={async (e) => {
                e.preventDefault();
                
                // Frontend Validation
                const phoneRegex = /^[0-9]{10}$/;
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                
                if (!phoneRegex.test(formData.mobileNumber.replace(/\D/g, ''))) {
                  setErrorMessage('Mobile number must be exactly 10 digits.');
                  return;
                }
                
                if (!emailRegex.test(formData.emailId)) {
                  setErrorMessage('Please enter a valid email address.');
                  return;
                }
                
                if (formData.alternateContact && !phoneRegex.test(formData.alternateContact.replace(/\D/g, ''))) {
                  setErrorMessage('Alternate contact must be exactly 10 digits.');
                  return;
                }

                if (!termsAccepted || !privacyAccepted) {
                  setErrorMessage('You must accept the Terms & Conditions and Privacy Policy.');
                  return;
                }
                
                setStatus('loading');
                setErrorMessage('');
            
                try {
                  const data = new FormData();
                  Object.entries(formData).forEach(([key, value]) => {
                    data.append(key, value);
                  });
                  if (file) {
                    data.append('licenseFile', file);
                  }
            
                  const response = await fetch('/api/register', {
                    method: 'POST',
                    body: data,
                  });
            
                  if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Failed to submit registration. Please try again.');
                  }
            
                  setStatus('success');
                } catch (err: any) {
                  setStatus('error');
                  setErrorMessage(err.message);
                }
              }} className="space-y-6">
                {status === 'error' || errorMessage ? (
                  <div className="bg-red-50 text-[#7C1B20] font-medium p-4 rounded-md text-sm border border-red-200 flex items-start gap-2">
                    <span className="text-lg leading-none shrink-0">⚠️</span> {errorMessage}
                  </div>
                ) : null}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Car Category</label>
                    <select 
                      name="carCategory" 
                      value={formData.carCategory}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7C1B20] focus:border-transparent appearance-none"
                      required
                    >
                      <option value="" disabled>Select category</option>
                      <option value="Innova Crysta">Innova Crysta</option>
                      <option value="Innova Hycross">Innova Hycross</option>
                      <option value="MG Windsor EV">MG Windsor EV</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Car Number</label>
                    <input 
                      type="text" 
                      name="carNumber" 
                      placeholder="MH 12 AB 1234"
                      value={formData.carNumber}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7C1B20] focus:border-transparent placeholder:text-gray-400" 
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number</label>
                    <input 
                      type="tel" 
                      name="mobileNumber" 
                      placeholder="+91 9XXXXXXXXX"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7C1B20] focus:border-transparent placeholder:text-gray-400" 
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email ID</label>
                    <input 
                      type="email" 
                      name="emailId" 
                      placeholder="you@email.com"
                      value={formData.emailId}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7C1B20] focus:border-transparent placeholder:text-gray-400" 
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Alternate Contact Number</label>
                    <input 
                      type="tel" 
                      name="alternateContact" 
                      placeholder="Optional"
                      value={formData.alternateContact}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7C1B20] focus:border-transparent placeholder:text-gray-400" 
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Residential Address</label>
                    <textarea 
                      name="address" 
                      rows={3}
                      placeholder="House, street, city, pincode"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7C1B20] focus:border-transparent resize-none placeholder:text-gray-400" 
                      required
                    ></textarea>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Driving Licence Upload <span className="text-gray-400 font-normal ml-1">(Optional)</span></label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        accept=".jpg,.jpeg,.png,.pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="w-full bg-gray-50 border border-dashed border-gray-300 rounded-md px-4 py-4 text-gray-500 flex items-center justify-center gap-3 group-hover:bg-gray-100 group-hover:border-gray-400 transition-colors">
                        <Upload size={20} className="text-gray-400" />
                        <span className="truncate font-medium text-gray-600">
                          {fileName ? fileName : 'Click to upload (PDF, JPG, PNG)'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* T&C Checkboxes */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 shrink-0 w-5 h-5 text-[#7C1B20] border-gray-300 rounded focus:ring-[#7C1B20]" 
                    />
                    <span className="text-sm text-gray-600 leading-relaxed">I agree to the DOiT Fleet Partners <a href="#" className="text-[#7C1B20] font-semibold hover:underline">Terms & Conditions</a>.</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 shrink-0 w-5 h-5 text-[#7C1B20] border-gray-300 rounded focus:ring-[#7C1B20]" 
                    />
                    <span className="text-sm text-gray-600 leading-relaxed">I have read and accept the <a href="#" className="text-[#7C1B20] font-semibold hover:underline">Privacy Policy</a>.</span>
                  </label>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className="w-full bg-[#7C1B20] text-white py-4 rounded-md text-base font-bold uppercase tracking-wider hover:bg-[#5c1317] transition-colors shadow-lg disabled:opacity-70 flex justify-center items-center gap-3"
                  >
                    {status === 'loading' ? (
                      <><Loader2 className="animate-spin" size={20} /> Submitting...</>
                    ) : (
                      'Submit Registration'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
