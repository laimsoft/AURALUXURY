
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with zoom effect */}
      <div 
        className="absolute inset-0 z-0 scale-105 animate-[zoom-slow_20s_infinite_alternate]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight opacity-0 animate-[fade-up_1s_ease-out_forwards]">
          Restore Your Body. <br />
          <span className="italic">Renew Your Mind.</span>
        </h1>
        <p className="text-lg md:text-xl font-light tracking-widest uppercase mb-10 opacity-0 animate-[fade-up_1s_ease-out_0.3s_forwards]">
          A Sanctuary of Silence and Serenity
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center opacity-0 animate-[fade-up_1s_ease-out_0.6s_forwards]">
          <a 
            href="#booking" 
            onClick={(e) => scrollToSection(e, 'booking')}
            className="bg-white text-black px-12 py-5 rounded-full font-medium hover:bg-sage hover:text-white transition-all hover:scale-105 shadow-xl active:scale-95"
          >
            Book a Session
          </a>
          <a 
            href="#packages" 
            onClick={(e) => scrollToSection(e, 'packages')}
            className="border border-white/50 backdrop-blur-sm text-white px-12 py-5 rounded-full font-medium hover:bg-white hover:text-black transition-all shadow-lg active:scale-95"
          >
            View Packages
          </a>
        </div>
      </div>

      {/* Floating element animation */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-70">
        <span className="text-white text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-white/50"></div>
      </div>

      <style>{`
        @keyframes zoom-slow {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
