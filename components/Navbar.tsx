
import React, { useState, useEffect } from 'react';
import { Menu, X, Wind } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: 'about' },
    { name: 'Services', href: 'services' },
    { name: 'Retreats', href: 'packages' },
    { name: 'AI Concierge', href: 'concierge' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-4 shadow-sm border-b border-gray-100' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#top" onClick={scrollToTop} className="flex items-center gap-2 group">
          <Wind className="text-sage transition-transform group-hover:rotate-12" size={28} />
          <span className="text-2xl font-serif tracking-widest uppercase">Aura</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 text-sm font-medium tracking-widest uppercase items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="hover:text-sage transition-all relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-sage hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            onClick={(e) => scrollToSection(e, 'booking')}
            className="bg-sage text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-all hover:scale-105 shadow-md active:scale-95"
          >
            Reserve
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 hover:bg-sage/5 rounded-full transition-colors" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} className="text-sage" /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full p-8 flex flex-col gap-6 text-center animate-[fade-in-down_0.3s_ease-out] shadow-xl border-b border-gray-100">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-lg tracking-widest uppercase hover:text-sage transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            onClick={(e) => scrollToSection(e, 'booking')} 
            className="bg-sage text-white py-4 rounded-full font-bold tracking-widest uppercase shadow-lg active:scale-95 transition-transform"
          >
            Reserve
          </a>
        </div>
      )}

      <style>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
