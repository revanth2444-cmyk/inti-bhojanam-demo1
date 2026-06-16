/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, MessageSquare, ShieldCheck, Flame, Heart } from 'lucide-react';
import { PageId } from '../types';
import { contactInfo } from '../data/restaurantData';

interface HeroProps {
  setActiveTab: (tab: PageId) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  return (
    <section className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-brand-beige via-brand-beige/95 to-white">
      {/* Decorative leafy patterns */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 leaf-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-center lg:text-left">
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-brand-green/10 text-brand-green-dark px-3.5 py-1.5 rounded-full border border-brand-green/20 text-xs sm:text-sm font-semibold tracking-wide uppercase mx-auto lg:mx-0 shadow-sm mb-5"
              >
                <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
                <span>Vijayawada's Most Loved Home Kitchen</span>
                <span className="hidden sm:inline text-brand-gold">•</span>
                <span className="font-bold text-brand-gold">4.9 Rating</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-green-dark leading-[1.1] mb-4"
              >
                నిజమైన ఇంటి రుచి <br />
                <span className="text-brand-gold relative">
                  Inti Bhojanam
                  <span className="absolute bottom-0.5 left-0 w-full h-[6px] bg-brand-green/20 rounded" />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gray-700 text-base sm:text-lg lg:text-xl font-medium tracking-wide max-w-2xl mx-auto lg:mx-0 font-sans"
              >
                Experience the authentic, soul-satisfying taste of Andhra homestyle cooking. 
                Made with premium cold-pressed sesame oil, fresh custom-salted pickles (Avakaya), 
                and hand-pound traditional spices. No artificial chemicals, no tasting sodium – 
                just pure goodness prepared from our heart to your banana leaf.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => {
                  setActiveTab('menu');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-brand-green text-brand-beige hover:bg-brand-green-dark px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center space-x-2.5 shadow-lg shadow-brand-green/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-5 h-5 text-brand-gold" />
              </button>

              <a
                href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hi%20Inti%20Bhojanam!%2520I%2520visited%2520your%2520website%2520and%2520would%2520like%2520to%2520place%2520an%2520order%2520for%2520homestyle%2520dining.`}
                target="_blank"
                rel="noreferrer noopener"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center space-x-2.5 shadow-lg shadow-emerald-500/15 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
                <span>Order on WhatsApp</span>
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100 max-w-md sm:max-w-xl mx-auto lg:mx-0 w-full"
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-xl sm:text-2xl font-extrabold text-brand-green-dark">100%</span>
                <span className="text-xs sm:text-sm font-semibold text-gray-500 tracking-wide uppercase">Pure Veg / Ghee</span>
              </div>
              <div className="flex flex-col items-center lg:items-start border-x border-gray-100 px-4">
                <span className="text-xl sm:text-2xl font-extrabold text-brand-green-dark">Zero</span>
                <span className="text-xs sm:text-sm font-semibold text-gray-500 tracking-wide uppercase">Preservatives</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-xl sm:text-2xl font-extrabold text-brand-green-dark">4.9 ★</span>
                <span className="text-xs sm:text-sm font-semibold text-gray-500 tracking-wide uppercase">19+ Local Reviews</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Content Right */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Visual background circle glow */}
            <div className="absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] bg-brand-green/15 rounded-full filter blur-2xl -z-10 animate-pulse" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative p-3 bg-brand-beige border-4 border-dashed border-brand-green/20 rounded-full shadow-2xl overflow-hidden max-w-[340px] sm:max-w-[440px] aspect-square"
            >
              {/* Spinning food image container */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="w-full h-full rounded-full overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80"
                  alt="Traditional Telugu Meal served on Banana Leaf"
                  className="w-full h-full object-cover select-none scale-105"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Floating review card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute bottom-6 -right-4 sm:-right-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl max-w-[200px] text-left border border-gray-100 flex flex-col space-y-1.5"
                style={{ rotate: '2deg' }}
              >
                <div className="flex space-x-1 items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-brand-green-dark leading-snug">
                  "The Avakaya pickle &amp; warm rice with fresh ghee felt just like village warmth!"
                </p>
                <div className="flex items-center space-x-1.5 pt-0.5">
                  <div className="w-5 h-5 rounded-full bg-brand-gold text-[9px] font-bold text-white flex items-center justify-center">
                    SR
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold">Satish Rao</span>
                </div>
              </motion.div>

              {/* Floating tag widget */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute top-8 -left-2 sm:-left-6 bg-brand-green text-brand-beige px-4 py-2 rounded-2xl shadow-lg border border-brand-green-dark/30 flex items-center space-x-2"
                style={{ rotate: '-4deg' }}
              >
                <Flame className="w-4 h-4 text-brand-gold animate-bounce" />
                <span className="text-xs font-bold tracking-wider uppercase">Hot &amp; Fresh Ghee Food</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
