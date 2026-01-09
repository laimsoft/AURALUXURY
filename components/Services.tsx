
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-sage font-medium tracking-[0.2em] uppercase mb-4">The Aura Experience</h4>
          <h2 className="text-4xl md:text-6xl font-serif">Sanctuary of Treatments</h2>
          <div className="w-24 h-[1px] bg-sage mx-auto mt-8"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-700 bg-gray-50 flex flex-col min-h-[400px]"
            >
              <div className="relative overflow-hidden w-full h-full aspect-[4/5] bg-gray-200">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 text-white z-10 transition-transform duration-500 transform group-hover:-translate-y-2">
                  <p className="text-[10px] tracking-widest uppercase mb-2 opacity-80">{service.duration}</p>
                  <h3 className="text-2xl font-serif mb-3">{service.title}</h3>
                  <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-700 ease-in-out">
                    <p className="text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 mb-4 line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                  <span className="text-lg font-serif text-sand">{service.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
