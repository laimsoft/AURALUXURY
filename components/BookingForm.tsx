
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

const BookingForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <section id="booking" className="py-24 px-6 bg-white min-h-[600px] flex items-center justify-center">
        <div className="text-center max-w-lg animate-[fade-up_0.5s_ease-out]">
          <div className="w-20 h-20 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-4xl font-serif mb-4">Reservation Received</h2>
          <p className="text-gray-500 leading-loose mb-8">
            Your journey to tranquility has begun. One of our wellness concierges will reach out within 24 hours to finalize your retreat details.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="text-sage font-medium tracking-widest uppercase text-sm border-b border-sage pb-1 hover:text-gray-800 hover:border-gray-800 transition-all"
          >
            Make another request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h4 className="text-sage font-medium tracking-[0.2em] uppercase mb-4">Reservation</h4>
            <h2 className="text-4xl md:text-5xl font-serif mb-12">Begin Your Journey</h2>
            
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-widest uppercase text-gray-400 font-bold">Full Name</label>
                  <input required type="text" className="bg-transparent border-b border-gray-100 py-3 focus:outline-none focus:border-sage transition-all" placeholder="Evelyn Vane" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-widest uppercase text-gray-400 font-bold">Email Address</label>
                  <input required type="email" className="bg-transparent border-b border-gray-100 py-3 focus:outline-none focus:border-sage transition-all" placeholder="evelyn@example.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-widest uppercase text-gray-400 font-bold">Desired Date</label>
                  <input required type="date" className="bg-transparent border-b border-gray-100 py-3 focus:outline-none focus:border-sage transition-all cursor-pointer" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-widest uppercase text-gray-400 font-bold">Experience</label>
                  <select className="bg-transparent border-b border-gray-100 py-3 focus:outline-none focus:border-sage transition-all appearance-none cursor-pointer">
                    <option>Signature Massage</option>
                    <option>Yoga Retreat</option>
                    <option>Skin Revitalization</option>
                    <option>Weekend Package</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-400 font-bold">Special Requests</label>
                <textarea rows={4} className="bg-transparent border-b border-gray-100 py-3 focus:outline-none focus:border-sage transition-all resize-none" placeholder="Is there anything we should know to make your stay perfect?"></textarea>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="bg-sage text-white px-12 py-5 rounded-full font-serif text-lg tracking-widest hover:bg-opacity-90 transition-all hover:scale-105 shadow-xl flex items-center justify-center gap-3 min-w-[280px]"
              >
                {loading ? 'Processing...' : 'Submit Reservation'}
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center">
            <div className="bg-sand/10 rounded-[40px] p-12 border border-sand/20 space-y-12 mb-12">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                  <MapPin className="text-sage" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Our Location</h4>
                  <p className="text-gray-500 leading-relaxed">
                    124 Serenity Peak Rd,<br />
                    Valais Alps, Switzerland
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                  <Phone className="text-sage" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Connect</h4>
                  <p className="text-gray-500">+41 22 555 1090</p>
                  <p className="text-gray-500">concierge@aura-wellness.ch</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                  <Clock className="text-sage" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Sanctuary Hours</h4>
                  <p className="text-gray-500">Daily: 07:00 AM – 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="h-80 rounded-[40px] overflow-hidden grayscale opacity-80 hover:grayscale-0 transition-all duration-1000 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200" 
                alt="Swiss Mountains Location" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
