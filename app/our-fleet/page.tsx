import PageLayout from '@/components/PageLayout';
import Image from 'next/image';

export default function OurFleetPage() {
  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <h1 className="font-serif-elegant text-4xl md:text-5xl font-bold mb-6 text-center text-white">Our Premium <span className="text-[#FFB300]">Fleet</span></h1>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16 text-lg">
          We maintain an exclusive fleet of high-end vehicles to ensure unparalleled comfort for our clients and prestigious associations for our partners.
        </p>

        <div className="space-y-16">
          {/* Innova Crysta Section */}
          <div className="flex flex-col md:flex-row items-center gap-10 bg-[#12182b] border border-gray-800 rounded-lg p-8 shadow-2xl">
            <div className="w-full md:w-1/2">
              <div className="aspect-video bg-gray-800 rounded flex items-center justify-center overflow-hidden relative group">
                <Image 
                  src="/Hero.png" 
                  alt="Toyota Innova Crysta" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-white mb-4">The Standard of Comfort</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                The undisputed king of the Indian commercial segment. Preferred by corporate executives and large families for its unmatched reliability, spacious interior, and smooth ride quality.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#D32F2F]"></span> High demand for Outstation Trips</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#D32F2F]"></span> Executive Corporate Travel</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#D32F2F]"></span> Premium Airport Transfers</li>
              </ul>
            </div>
          </div>

          {/* MG Windsor EV Section */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10 bg-[#12182b] border border-gray-800 rounded-lg p-8 shadow-2xl">
            <div className="w-full md:w-1/2">
              <div className="aspect-video bg-gray-800 rounded flex items-center justify-center overflow-hidden relative group">
                <Image 
                  src="/Hero2.png" 
                  alt="MG Windsor EV" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-white mb-4">The Future of Fleet</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Embrace sustainable, ultra-premium travel. The MG Windsor EV offers a silent, luxurious cabin experience that modern ESG-conscious corporate clients specifically request.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#FFB300]"></span> Zero Emission Premium Travel</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#FFB300]"></span> High-tech luxury cabin</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#FFB300]"></span> Dedicated ESG Corporate Clients</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
