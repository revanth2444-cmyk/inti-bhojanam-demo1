/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, CheckCircle, Quote, StarHalf, Sparkles } from 'lucide-react';
import { reviews } from '../data/restaurantData';

export default function ReviewsSection() {
  return (
    <section id="reviews-section" className="py-20 bg-brand-beige/20 relative">
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute inset-0 leaf-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-extrabold text-brand-gold tracking-widest uppercase block">
            వినియోగదారుల అభిప్రాయాలు
          </span>
          <h2 className="font-serif text-3xl sm:text-4.5xl font-bold text-brand-green-dark mt-2 mb-4 leading-tight">
            Loved By 100+ Happy Families
          </h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto rounded-full mb-4" />
          <p className="text-gray-600 font-medium font-sans">
            Don't just take our word for it. Here is what Telugu cuisine lovers and Vijayawada locals have to say about their homely meals with us.
          </p>
        </div>

        {/* Rating Overview Block */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-md border border-gray-100 max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-center md:text-left">
            
            {/* Big Rating */}
            <div className="md:col-span-4 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-8">
              <h3 className="text-6xl sm:text-7xl font-extrabold text-brand-green-dark tracking-tight">4.9</h3>
              <div className="flex space-x-1 items-center mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-xs font-bold text-gray-500 tracking-wider uppercase mt-3">
                19+ Verified Google Reviews
              </p>
            </div>

            {/* Stars breakups */}
            <div className="md:col-span-5 flex flex-col space-y-2.5">
              <div className="flex items-center text-sm font-semibold text-gray-700">
                <span className="w-12 text-right mr-3">5 Stars</span>
                <div className="flex-1 bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-brand-gold h-full rounded-full" style={{ width: '95%' }} />
                </div>
                <span className="w-10 text-right ml-3 text-gray-500">95%</span>
              </div>
              <div className="flex items-center text-sm font-semibold text-gray-700">
                <span className="w-12 text-right mr-3">4 Stars</span>
                <div className="flex-1 bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-brand-gold h-full rounded-full" style={{ width: '5%' }} />
                </div>
                <span className="w-10 text-right ml-3 text-gray-500">5%</span>
              </div>
              <div className="flex items-center text-sm font-semibold text-gray-700">
                <span className="w-12 text-right mr-3">3 Stars</span>
                <div className="flex-1 bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-brand-gold h-full rounded-full" style={{ width: '0%' }} />
                </div>
                <span className="w-10 text-right ml-3 text-gray-500">0%</span>
              </div>
              <div className="text-[11px] text-gray-400 font-bold tracking-wide text-center md:text-left pt-2">
                *Percentages based on recent customer reviews and online order metrics.
              </div>
            </div>

            {/* Verification highlights */}
            <div className="md:col-span-3 flex flex-col items-center md:items-start space-y-3 pl-0 md:pl-6">
              <div className="flex items-center space-x-2 text-emerald-700 font-bold text-sm bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-100">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Verified Orderers</span>
              </div>
              <div className="flex items-center space-x-2 text-brand-green-dark font-bold text-sm bg-brand-green/5 px-3.5 py-1.5 rounded-xl border border-brand-green/10">
                <Sparkles className="w-4 h-4 text-brand-gold shrink-0 animate-pulse" />
                <span>Award-winning Flavor</span>
              </div>
            </div>

          </div>
        </div>

        {/* Masonry Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 relative group flex flex-col justify-between"
            >
              <div>
                {/* Quote symbol */}
                <span className="absolute top-6 right-6 text-brand-gold/15 group-hover:scale-110 transition-transform duration-300">
                  <Quote className="w-10 h-10 fill-current" />
                </span>

                {/* Rating */}
                <div className="flex space-x-1 items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(rev.rating)
                          ? 'fill-brand-gold text-brand-gold'
                          : 'fill-gray-100 text-gray-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Feedback Text */}
                <p className="text-gray-700 text-sm leading-relaxed mb-6 font-medium font-sans">
                  "{rev.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-brand-green/10 text-brand-green-dark font-bold text-sm flex items-center justify-center border border-brand-green/25">
                    {rev.initials}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-brand-green-dark font-sans leading-tight">
                      {rev.name}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-bold mt-0.5">
                      Verified Local Guide
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-gray-400 capitalize whitespace-nowrap">
                  {rev.date}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
