
import React from 'react';
import { Leaf, ShieldCheck, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] w-full rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1200" 
              alt="Luxury Spa Sanctuary" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-sand/30 -z-10 rounded-full blur-3xl"></div>
        </div>

        <div>
          <h4 className="text-sage font-medium tracking-[0.2em] uppercase mb-4">Our Philosophy</h4>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight text-gray-800">
            Harmonizing the Essence of Nature with the Wisdom of Healing.
          </h2>
          <p className="text-gray-600 leading-loose mb-10 text-lg">
            At Aura, we believe that true wellness is a dance between the physical and the spiritual. 
            Hidden away in the whispering pines of the High Alps, our retreat offers a silent space 
            to rediscover the rhythms of your own breath.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-sage/10 text-sage rounded-full flex items-center justify-center mb-2">
                <Leaf size={24} />
              </div>
              <h5 className="font-serif text-lg">Natural</h5>
              <p className="text-sm text-gray-500">Organic botanicals</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-sage/10 text-sage rounded-full flex items-center justify-center mb-2">
                <ShieldCheck size={24} />
              </div>
              <h5 className="font-serif text-lg">Expertise</h5>
              <p className="text-sm text-gray-500">Certified masters</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-sage/10 text-sage rounded-full flex items-center justify-center mb-2">
                <Heart size={24} />
              </div>
              <h5 className="font-serif text-lg">Holistic</h5>
              <p className="text-sm text-gray-500">Mind-body union</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
