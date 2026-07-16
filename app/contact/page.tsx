import PageLayout from '@/components/PageLayout';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <h1 className="font-serif-elegant text-4xl md:text-5xl font-bold mb-12 text-center text-white">Contact <span className="text-[#D32F2F]">Us</span></h1>
        
        <div className="max-w-4xl mx-auto bg-[#12182b] border border-gray-800 rounded-lg p-8 md:p-12 shadow-2xl flex flex-col md:flex-row gap-12">
          
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Get In Touch</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Have questions about the DOiT Partner Program? Our onboarding team is ready to assist you. Reach out to us via email or visit our corporate office.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FFB300]/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="text-[#FFB300]" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email Support</h4>
                  <a href="mailto:partners@doitind.com" className="text-gray-400 hover:text-[#FFB300] transition-colors">partners@doitind.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#D32F2F]/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-[#D32F2F]" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Partner Helpline</h4>
                  <p className="text-gray-400">Available Mon-Sat, 9 AM - 6 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FFB300]/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-[#FFB300]" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Corporate Office</h4>
                  <p className="text-gray-400 leading-relaxed">DOiT Corporate Headquarters<br/>Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
             <div className="bg-[#081225] border border-gray-800 rounded-lg p-8 h-full flex flex-col justify-center items-center text-center">
                <h3 className="text-xl font-bold text-white mb-4">Ready to Attach Your Vehicle?</h3>
                <p className="text-gray-400 mb-8">Click the button below to fill out our quick registration form.</p>
                {/* The PageLayout will clone element and pass onOpenModal if we structure it. But here we are deep inside children. 
                    Let's just use a simple state trigger if we want, or since it's a contact page, they can use the Navbar Register button.
                    Alternatively, we can accept onOpenModal in ContactPage.
                 */}
                 <p className="text-[#FFB300] font-medium border border-[#FFB300] px-6 py-2 rounded">Use 'Register Now' in the header.</p>
             </div>
          </div>

        </div>
      </div>
    </PageLayout>
  );
}
