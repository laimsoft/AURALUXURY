
import React from 'react';
import { PACKAGES } from '../constants';
import { Check } from 'lucide-react';

const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-24 bg-[#f8f5f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h4 className="text-sage font-medium tracking-[0.2em] uppercase mb-4">Curated Journeys</h4>
            <h2 className="text-4xl md:text-6xl font-serif">Wellness Packages</h2>
          </div>
          <p className="text-gray-600 max-w-md">
            Our multi-day retreats are designed to take you deeper into the healing process with a structured flow of treatments and rest.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
              <div className="relative w-full overflow-hidden bg-gray-100" style={{ height: '320px' }}>
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  style={{ display: 'block' }}
                />
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm z-10">
                  <span className="font-serif text-sage font-bold">{pkg.price}</span>
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif mb-4">{pkg.title}</h3>
                <p className="text-gray-500 mb-8 text-sm">{pkg.description}</p>
                
                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-5 h-5 bg-sage/10 text-sage rounded-full flex items-center justify-center flex-shrink-0">
                        <Check size={12} />
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <a 
                  href="#booking"
                  className="w-full py-4 rounded-full border border-sage text-sage font-medium hover:bg-sage hover:text-white transition-all text-center block"
                >
                  Select Package
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
