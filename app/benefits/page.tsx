import PageLayout from '@/components/PageLayout';
import { IndianRupee, Briefcase, Clock, ShieldCheck } from 'lucide-react';

export default function BenefitsPage() {
  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <h1 className="font-serif-elegant text-4xl md:text-5xl font-bold mb-12 text-center text-white">Partner <span className="text-[#FFB300]">Benefits</span></h1> 
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          <div className="bg-[#12182b] border border-gray-800 p-8 rounded-lg hover:border-[#D32F2F] transition-colors group">
            <div className="w-14 h-14 bg-[#D32F2F]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D32F2F] transition-colors">
              <IndianRupee className="text-[#D32F2F] group-hover:text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Transparent Payouts</h3>
            <p className="text-gray-400">
              No hidden deductions or delayed payments. We process earnings on a strictly adhered schedule, ensuring you always know what you earned and when you will receive it.
            </p>
          </div>
          
          <div className="bg-[#12182b] border border-gray-800 p-8 rounded-lg hover:border-[#FFB300] transition-colors group">
            <div className="w-14 h-14 bg-[#FFB300]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FFB300] transition-colors">
              <Briefcase className="text-[#FFB300] group-hover:text-black" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Premium Corporate Bookings</h3>
            <p className="text-gray-400">
              Serve high-value corporate clients, luxury hotel guests, and long-distance business travelers. Less wear and tear on your vehicle compared to standard city rides.
            </p>
          </div>

          <div className="bg-[#12182b] border border-gray-800 p-8 rounded-lg hover:border-[#FFB300] transition-colors group">
            <div className="w-14 h-14 bg-[#FFB300]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FFB300] transition-colors">
              <Clock className="text-[#FFB300] group-hover:text-black" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Guaranteed Daily Earning</h3>
            <p className="text-gray-400">
              Our advanced dispatch system ensures optimal routing and minimized idle time, providing a consistent and highly predictable daily revenue stream.
            </p>
          </div>

          <div className="bg-[#12182b] border border-gray-800 p-8 rounded-lg hover:border-[#D32F2F] transition-colors group">
            <div className="w-14 h-14 bg-[#D32F2F]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D32F2F] transition-colors">
              <ShieldCheck className="text-[#D32F2F] group-hover:text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Driver Support & Safety</h3>
            <p className="text-gray-400">
              24/7 dedicated partner support line. We prioritize our drivers as much as our clients, offering assistance for on-road issues and dispute resolution.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
