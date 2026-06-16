/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HeartPulse, Award, Flame, Quote, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const coreValues = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold" />,
      title: "100% Pure & Authentic",
      description: "No artificial food colors, no tasting salt (MSG), and no preservatives. We cook like we are preparing for our own children and grandparents."
    },
    {
      icon: <HeartPulse className="w-6 h-6 text-brand-gold" />,
      title: "Cold-Pressed Sesame Oils",
      description: "Our seasoning utilizes premium, local double-filtered cold-pressed sesame oil (Nuvvula Nune) to preserve natural healthy properties and rich taste."
    },
    {
      icon: <Award className="w-6 h-6 text-brand-gold" />,
      title: "Hand-select Andhra Spices",
      description: "Spices are freshly roasted and stone-ground every single week from choice Guntur dry red chillies, premium coriander seeds, and local turmeric roots."
    }
  ];

  return (
    <section id="about-section" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 leaf-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Block Left */}
          <div className="relative flex justify-center order-2 lg:order-1">
            <div className="absolute w-[80%] h-[80%] border-4 border-brand-gold/30 rounded-[3rem] -translate-x-6 -translate-y-6 pointer-events-none" />
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-brand-beige border border-gray-100 max-w-lg aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80"
                alt="Homemade South Indian spices and raw materials"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/80 via-transparent to-transparent" />
              
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-gray-100">
                <Quote className="w-8 h-8 text-brand-gold opacity-50 mb-2" />
                <p className="text-gray-700 italic text-sm font-medium leading-relaxed">
                  "Traditional home food is more than satisfying hunger – it connects us to our roots, balances the five elements within ourselves, and fills our minds with calm content."
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-brand-green-dark tracking-wide uppercase">Amma (Grandmother Chef)</h5>
                    <p className="text-[10px] font-bold text-brand-gold tracking-wide">Inti Bhojanam Head Advisor</p>
                  </div>
                  <Sparkles className="w-5 h-5 text-brand-gold" />
                </div>
              </div>
            </div>
          </div>

          {/* Text Block Right */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <span className="text-xs sm:text-sm font-extrabold text-brand-gold tracking-widest uppercase block mb-1">
                హృదయపూర్వక స్వాగతం
              </span>
              <h2 className="font-serif text-3xl sm:text-4.5xl font-bold text-brand-green-dark leading-tight mb-4">
                Our Kitchen's Humble Story
              </h2>
              <div className="w-16 h-1 bg-brand-gold rounded-full mb-6" />
              
              <div className="space-y-4 text-gray-700 font-medium font-sans">
                <p>
                  The phrase <strong className="text-brand-green">"Inti Bhojanam" (ఇంటి భోజనం)</strong> means home meal. It is a promise that you'll feel the familiar warmth and wholesome safety of your mother's kitchen right here at Ayyappa Nagar, Vijayawada.
                </p>
                <p>
                  Our restaurant was founded with a single persistent goal: to combat the commercialized, heavily colored, and chemical-loaded foods served across modern corridors. We wanted to keep Telugu heritage cooking alive.
                </p>
                <p>
                  Every morning, our hearth is lit early to prepare small, fresh batches of mudda pappu, traditional rasam, and fresh seasonal curries. We choose premium Sona Masoori rice and season with unrefined ghee. We refuse to use standard MSG or cheap recycled palm oils. It is simple, authentic, and completely healthy.
                </p>
              </div>
            </div>

            {/* Core virtues */}
            <div className="space-y-6 pt-4 border-t border-gray-100">
              {coreValues.map((val, idx) => (
                <div key={idx} className="flex space-x-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0 border border-brand-green/15">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-brand-green-dark">
                      {val.title}
                    </h4>
                    <p className="text-gray-500 text-sm mt-0.5 leading-relaxed font-sans font-medium">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
