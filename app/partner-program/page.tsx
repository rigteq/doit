import PageLayout from '@/components/PageLayout';

export default function PartnerProgramPage() {
  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <h1 className="font-serif-elegant text-4xl md:text-5xl font-bold mb-12 text-center text-white">DOiT <span className="text-[#FFB300]">Partner Program</span></h1>
        <div className="bg-[#12182b] border border-gray-800 rounded-lg p-8 md:p-12 shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-white">Join India's Premium Commercial Fleet</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            The DOiT Partner Program is exclusively designed for owner-cum-drivers of premium vehicles like the Toyota Innova Crysta and MG Windsor EV. By attaching your vehicle with us, you unlock access to high-value corporate bookings, dedicated airport transfers, and lucrative outstation rides.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-xl font-medium text-[#FFB300] mb-3">Why Partner With Us?</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-2">✓ <span className="font-medium text-white">Zero Idle Time:</span> Consistent daily bookings from corporate clients.</li>
                <li className="flex gap-2">✓ <span className="font-medium text-white">Premium Fares:</span> Higher payouts compared to standard ride-hailing apps.</li>
                <li className="flex gap-2">✓ <span className="font-medium text-white">Flexible Shifts:</span> Choose your working hours and preferred routes.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium text-[#FFB300] mb-3">Eligibility Criteria</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-2">• Valid Commercial Driving License (TR)</li>
                <li className="flex gap-2">• Vehicle must be registered as a commercial taxi (Yellow Plate)</li>
                <li className="flex gap-2">• Vehicle age should not exceed 4 years</li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </PageLayout>
  );
}
