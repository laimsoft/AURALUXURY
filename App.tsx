
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Concierge from './components/Concierge';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Robust intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-active');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen selection:bg-sage/20 selection:text-sage overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <About />
        </div>

        <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <Services />
        </div>

        <div className="bg-[#f0ece6]">
           <Concierge />
        </div>

        <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <Packages />
        </div>

        <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <Testimonials />
        </div>

        {/* Why Choose Us Section - Soft and minimal */}
        <section className="py-24 px-6 bg-white overflow-hidden animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            <h4 className="text-sage font-medium tracking-[0.2em] uppercase mb-16">The Aura Promise</h4>
            <div className="grid md:grid-cols-3 gap-16 w-full">
              {[
                { title: 'Pure Elements', text: 'We use exclusively wild-harvested, cold-pressed oils and botanicals.' },
                { title: 'Silent Retreat', text: 'Our grounds are strictly tech-free zones to ensure mental decompression.' },
                { title: 'Master Therapists', text: 'Every healer on our team has over 1,000 hours of clinical practice.' }
              ].map((item, i) => (
                <div key={i} className="text-center group">
                  <div className="w-1 h-12 bg-sage/20 mx-auto mb-6 group-hover:h-16 transition-all duration-500"></div>
                  <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookingForm />
      </main>

      <Footer />

      <style>{`
        .animate-active {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        
        /* Smooth scale-up for floating elements */
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        
        .floating {
          animation: float 6s ease-in-out infinite;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f9f9f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #8A9A5B;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #7a8a4b;
        }
      `}</style>
    </div>
  );
};

export default App;
