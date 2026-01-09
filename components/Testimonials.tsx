
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-sage font-medium tracking-[0.2em] uppercase mb-4">Voices of Peace</h4>
          <h2 className="text-4xl md:text-5xl font-serif">Guest Experiences</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div 
              key={testimonial.id}
              className={`p-10 rounded-[40px] bg-[#faf9f6] border border-gray-50 flex flex-col gap-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 animate-on-scroll opacity-0 translate-y-10`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="text-sage/30">
                <Quote size={40} fill="currentColor" />
              </div>
              <p className="text-gray-600 italic leading-relaxed text-lg flex-grow">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover shadow-sm"
                />
                <div>
                  <h5 className="font-serif text-lg leading-tight">{testimonial.name}</h5>
                  <p className="text-xs tracking-widest uppercase text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
