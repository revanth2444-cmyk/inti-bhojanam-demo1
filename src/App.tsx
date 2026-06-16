/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Phone, MapPin, Clock, Star, Heart, ArrowUp, Sparkles, AlertCircle } from 'lucide-react';
import { PageId } from './types';
import { contactInfo, menuItems } from './data/restaurantData';

import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageId>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find 3 featured items to display on the Home screen to make the homepage loaded with dynamic visuals
  const featuredMenuItems = menuItems.filter(item => item.isPopular).slice(0, 3);

  return (
    <div className="min-h-screen bg-brand-beige text-gray-800 flex flex-col justify-between overflow-x-hidden font-sans antialiased">
      
      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            aria-label="Scroll to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 bg-brand-green hover:bg-brand-green-dark text-brand-beige p-3.5 rounded-2xl shadow-lg border border-brand-green-dark/20 cursor-pointer focus:outline-none hover:-translate-y-1 transition-all"
          >
            <ArrowUp className="w-5 h-5 text-brand-gold" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floaty WhatsApp Direct Bubble */}
      <motion.a
        href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hi%20Inti%20Bhojanam!%20I%20am%20visiting%20your%20website%20and%20would%20like%20to%20place%20an%20order%20for%20some%20homestyle%2520food.`}
        target="_blank"
        rel="noreferrer noopener"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3.5 rounded-full flex items-center space-x-2.5 shadow-xl hover:shadow-emerald-500/20 max-w-xs sm:max-w-none transform hover:-translate-y-1 transition-all border border-emerald-500/25 group"
      >
        <span className="relative flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-gold"></span>
        </span>
        <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
        <span className="text-xs sm:text-sm font-bold tracking-wide">Order Direct</span>
      </motion.a>

      {/* Global Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Pages Router */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Core Hero */}
              <Hero setActiveTab={setActiveTab} />

              {/* Highlights Feature section inside home tab */}
              <section className="py-20 bg-white relative">
                <div className="absolute inset-0 leaf-overlay pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  
                  {/* Title banner */}
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs sm:text-sm font-extrabold text-brand-gold tracking-widest uppercase block">
                      స్పెషల్ వంటకాలు
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4.5xl font-bold text-brand-green-dark mt-2 mb-4 leading-tight">
                      Today's Kitchen Signatures
                    </h2>
                    <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full mb-4" />
                    <p className="text-gray-600 font-medium font-sans">
                      Dine like royalties with our signature homestyle items prepared with fresh-churned butter, hand-salted powdered podis, and choice veggies.
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredMenuItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-brand-beige/35 rounded-3xl overflow-hidden border border-gray-100 flex flex-col group hover:shadow-lg transition-all"
                      >
                        <div className="h-52 w-full overflow-hidden relative">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-4 right-4 bg-brand-green text-brand-beige px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            Popular Choice
                          </div>
                          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-brand-green-dark px-3.5 py-1.5 rounded-xl font-bold text-sm">
                            ₹{item.price}
                          </div>
                        </div>

                        <div className="p-5 flex-grow flex flex-col justify-between">
                          <div>
                            <span className="text-[11px] font-bold text-brand-gold-dark">{item.teluguName}</span>
                            <h3 className="font-serif text-lg font-bold text-brand-green-dark mt-0.5 mb-2">{item.name}</h3>
                            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                          </div>
                          <button
                            onClick={() => {
                              setActiveTab('menu');
                              setTimeout(() => {
                                const element = document.getElementById('menu-section');
                                if (element) element.scrollIntoView({ behavior: 'smooth' });
                              }, 100);
                            }}
                            className="w-full text-center bg-white border border-brand-green/20 hover:border-brand-green text-brand-green py-2.5 rounded-xl text-xs font-bold transition-all"
                          >
                            Order from Menu
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA to whole Menu */}
                  <div className="text-center mt-12">
                    <button
                      onClick={() => {
                        setActiveTab('menu');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center space-x-2 text-brand-green font-bold text-sm border-b-2 border-brand-green hover:text-brand-gold hover:border-brand-gold pb-1 transition-colors duration-200 cursor-pointer"
                    >
                      <span>Explore Full Homestyle Menu</span>
                      <span>→</span>
                    </button>
                  </div>

                </div>
              </section>

              {/* Teaser About us section */}
              <section className="py-20 bg-brand-beige/40 relative border-t border-gray-100">
                <div className="absolute inset-0 leaf-overlay pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold text-brand-gold tracking-widest uppercase block">
                        Our Culinary Philosophy
                      </span>
                      <h2 className="font-serif text-2.5xl sm:text-3.5xl font-bold text-brand-green-dark mt-2 mb-4 leading-tight">
                        We Stand for Health &amp; Genuine Tradition
                      </h2>
                      <div className="w-12 h-1 bg-brand-gold rounded-full mb-6" />
                      
                      <div className="space-y-4 text-gray-600 font-medium text-sm sm:text-base leading-relaxed">
                        <p>
                          Most restaurant foods leave you feeling bloated, thirsty, or tired. That is because of heavy artificial colors, recycled palm oils, and MSG tasting salts. 
                        </p>
                        <p>
                          At <strong>Inti Bhojanam</strong>, we make no compromises. We prepare all masalas and podis ourselves. We slow-cook all lentils and vegetables to retain maximum nutrient values, serving pure health that satisfies both the tongue and the body.
                        </p>
                      </div>

                      <div className="flex space-x-4 mt-8">
                        <button
                          onClick={() => {
                            setActiveTab('about');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-brand-green text-brand-beige hover:bg-brand-green-dark px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
                        >
                          Read Our Full Journey
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab('contact');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="border border-brand-green/20 hover:bg-brand-green/5 text-brand-green px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                        >
                          Find Directions
                        </button>
                      </div>
                    </div>

                    {/* Right teaser gallery mockup */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-2xl overflow-hidden shadow-md h-48 sm:h-64">
                        <img
                          src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80"
                          alt="Ghee Podi Idlis steam"
                          className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="rounded-2xl overflow-hidden shadow-md h-48 sm:h-64 translate-y-6">
                        <img
                          src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
                          alt="Crispy paper ghee dosa"
                          className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* Mini Testimonial Highlights block */}
              <ReviewsSection />

            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MenuSection />
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <AboutSection />
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ContactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Elegant Footer */}
      <footer className="bg-brand-green-dark text-brand-beige pt-16 pb-8 border-t border-brand-green/20 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-12 translate-y-12">
          <Heart className="w-96 h-96" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 pb-12 border-b border-brand-green/10">
            
            {/* Footer Column 1: Brand details */}
            <div className="md:col-span-1.5 space-y-4">
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                <div className="bg-brand-green text-brand-beige p-2 rounded-xl border border-brand-gold/30">
                  <Star className="w-5 h-5 text-brand-gold fill-brand-gold" />
                </div>
                <div>
                  <span className="font-serif text-xl font-bold tracking-tight text-white block">Inti Bhojanam</span>
                  <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider -mt-1 block">ఇంటి భోజనం</span>
                </div>
              </div>
              <p className="text-brand-beige/70 text-xs sm:text-sm font-medium leading-relaxed font-sans mt-2">
                A wholesome culinary destination in Vijayawada keeping fresh homestyle Telugu recipes and strict wellness metrics completely alive. No artificial ingredients, pure native loyalty.
              </p>
              
              {/* Rating block */}
              <div className="flex items-center space-x-1.5 bg-brand-green/20 border border-brand-green/40 p-3 rounded-2xl w-fit">
                <span className="text-sm font-extrabold text-brand-gold">4.9 ★</span>
                <span className="text-[11px] font-bold text-white/90">Google Rating (19+ Reviews)</span>
              </div>
            </div>

            {/* Footer Column 2: Quick Links */}
            <div className="space-y-4">
              <h4 className="font-serif text-base font-bold text-white tracking-wide">Quick Navigation</h4>
              <ul className="space-y-2.5">
                {[
                  { id: 'home', label: 'Home Page' },
                  { id: 'menu', label: 'Delicious Menu' },
                  { id: 'about', label: 'Heritage Story' },
                  { id: 'contact', label: 'Contact Details' }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => {
                        setActiveTab(link.id as PageId);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`text-xs sm:text-sm font-medium ${
                        activeTab === link.id ? 'text-brand-gold font-bold' : 'text-brand-beige/70 hover:text-white'
                      } transition-colors duration-150 block text-left`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Column 3: Timing */}
            <div className="space-y-4">
              <h4 className="font-serif text-base font-bold text-white tracking-wide">Timings &amp; Services</h4>
              <div className="space-y-3 font-sans font-medium text-brand-beige/75 text-xs sm:text-sm">
                <div className="flex items-start space-x-2">
                  <Clock className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">Daily Timing</span>
                    <span className="block text-xs text-brand-beige/70 mt-0.5">{contactInfo.timing.hours}</span>
                    <span className="block text-[10px] text-brand-gold uppercase tracking-wider">{contactInfo.timing.days}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="block text-xs font-bold text-white">Our Facilities</span>
                  <p className="text-[11px] text-brand-beige/70 mt-1">
                    • Dine-in • Drive-through • Fresh Delivery Packaging
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Column 4: Location quick details */}
            <div className="space-y-4">
              <h4 className="font-serif text-base font-bold text-white tracking-wide">Our Address</h4>
              <div className="space-y-3 font-sans font-medium text-brand-beige/75 text-xs sm:text-sm">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white font-bold">Vijayawada Branch</span>
                    <span className="block mt-0.5 leading-relaxed text-xs">{contactInfo.address}</span>
                    <span className="block text-xs">{contactInfo.locationDetails}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                  <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="text-white hover:text-brand-gold font-bold">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Sub bottom copyright details */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-brand-beige/50 text-[11px] sm:text-xs">
            <p className="font-sans font-medium">
              &copy; {new Date().getFullYear()} Inti Bhojanam Restaurant. All Rights Reserved. Made with traditional values.
            </p>
            <div className="flex space-x-4 mt-4 sm:mt-0 font-bold">
              <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-brand-gold">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
