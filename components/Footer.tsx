
import React, { useState } from 'react';
import { Wind, Instagram, Facebook, Twitter, Mail, Check } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Wind className="text-sage" size={32} />
              <span className="text-3xl font-serif tracking-[0.2em] uppercase">Aura</span>
            </div>
            <p className="text-gray-500 max-w-sm text-lg leading-loose mb-8">
              Exceptional wellness experiences crafted for the discerning soul. Embark on a journey to pure rejuvenation.
            </p>
            <div className="flex gap-6">
              {[
                { Icon: Instagram, href: "https://instagram.com" },
                { Icon: Facebook, href: "https://facebook.com" },
                { Icon: Twitter, href: "https://twitter.com" },
                { Icon: Mail, href: "mailto:concierge@aura-wellness.ch" }
              ].map(({ Icon, href }, i) => (
                <a 
                  key={i} 
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-sage hover:border-sage hover:scale-110 transition-all shadow-sm"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-serif text-xl mb-8">Quick Links</h5>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-sage transition-colors">The Philosophy</a></li>
              <li><a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-sage transition-colors">Treatment Menu</a></li>
              <li><a href="#packages" onClick={(e) => scrollToSection(e, 'packages')} className="hover:text-sage transition-colors">Wellness Retreats</a></li>
              <li><a href="#testimonials" onClick={(e) => scrollToSection(e, 'testimonials')} className="hover:text-sage transition-colors">Guest Experiences</a></li>
              <li><a href="#concierge" onClick={(e) => scrollToSection(e, 'concierge')} className="hover:text-sage transition-colors">AI Concierge</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif text-xl mb-8">Newsletter</h5>
            <p className="text-gray-500 text-sm mb-6">Receive seasonal wellness wisdom and exclusive invitations.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
              <input 
                required
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-50 px-6 py-4 rounded-full border-none focus:ring-1 focus:ring-sage focus:outline-none transition-all"
              />
              <button 
                type="submit"
                disabled={subscribed}
                className={`px-6 py-4 rounded-full transition-all tracking-widest uppercase text-xs font-bold flex items-center justify-center gap-2 ${subscribed ? 'bg-sage text-white' : 'bg-sage text-white hover:bg-opacity-90 active:scale-95'}`}
              >
                {subscribed ? (
                  <>
                    <Check size={14} /> Subscribed
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-50 text-center flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400 tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Aura Luxury Wellness Retreat. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-gray-400 tracking-widest uppercase">
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-sage transition-colors">Privacy Policy</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-sage transition-colors">Legal</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-sage transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
