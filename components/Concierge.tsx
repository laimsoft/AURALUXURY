
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Quote } from 'lucide-react';
import { getWellnessRecommendation } from '../services/geminiService';

const Concierge: React.FC = () => {
  const [mood, setMood] = useState('');
  const [concern, setConcern] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood || !concern) return;

    setLoading(true);
    setRecommendation(null);
    const result = await getWellnessRecommendation(mood, concern);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section id="concierge" className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass rounded-[40px] p-8 md:p-16 relative overflow-hidden shadow-xl border border-white">
        {/* Abstract background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sage/10 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-sand/10 rounded-full blur-3xl -z-10 translate-y-1/2 -translate-x-1/2"></div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-sage/10 text-sage text-xs tracking-widest uppercase mb-4">
            <Sparkles size={14} /> AI Powered
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Personalized Path to Peace</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Allow our AI Wellness Concierge to curate a healing experience tailored specifically to your present state of being.
          </p>
        </div>

        <form onSubmit={handleConsult} className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase text-gray-500 font-medium">How are you feeling?</label>
            <input 
              type="text" 
              placeholder="e.g. Overwhelmed, restless, exhausted..."
              className="bg-white/50 border-b border-gray-200 py-3 focus:outline-none focus:border-sage transition-colors placeholder:text-gray-300"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase text-gray-500 font-medium">What is your primary goal?</label>
            <input 
              type="text" 
              placeholder="e.g. Better sleep, mental clarity..."
              className="bg-white/50 border-b border-gray-200 py-3 focus:outline-none focus:border-sage transition-colors placeholder:text-gray-300"
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
            />
          </div>
          <div className="md:col-span-2 flex justify-center">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-sage text-white px-12 py-4 rounded-full flex items-center gap-3 hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:scale-100"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
              Receive Guidance
            </button>
          </div>
        </form>

        {recommendation && (
          <div className="bg-white/80 p-8 rounded-3xl border border-sage/10 animate-[fade-up_0.5s_ease-out]">
            <Quote className="text-sage/20 mb-4" size={40} />
            <p className="text-xl font-serif text-gray-800 leading-relaxed italic italic-font">
              "{recommendation}"
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center text-white">
                <Sparkles size={16} />
              </div>
              <span className="text-xs tracking-widest uppercase text-sage font-bold">Aura Concierge</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Concierge;
