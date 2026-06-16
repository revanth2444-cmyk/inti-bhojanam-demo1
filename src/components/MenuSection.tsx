/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, MessageSquare, Info, Filter, ArrowRight, Utensils, AlertCircle } from 'lucide-react';
import { MenuItem } from '../types';
import { menuItems, contactInfo } from '../data/restaurantData';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyVeg, setOnlyVeg] = useState<boolean>(false);
  const [spicyLevelFilter, setSpicyLevelFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Full Menu', telugu: 'అన్నీ' },
    { id: 'bhojanam', label: 'Inti Bhojanam (Meals)', telugu: 'భోజనాలు' },
    { id: 'tiffins', label: 'Tiffins (Breakfast)', telugu: 'టిఫిన్లు' },
    { id: 'specialties', label: 'Special Rice / Biryani', telugu: 'ప్రత్యేక వంటకాలు' },
    { id: 'pickles', label: 'Pickles (Bottled Jars)', telugu: 'నిల్వ పచ్చళ్ళు' },
    { id: 'drinks', label: 'Traditional Drinks', telugu: 'కూల్ డ్రింక్స్' },
  ];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Search filter
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.teluguName && item.teluguName.includes(searchQuery)) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      if (!matchesSearch) return false;

      // Veg filter
      if (onlyVeg && !item.isVeg) return false;

      // Spicy filter
      if (spicyLevelFilter !== 'all' && item.isSpicy !== spicyLevelFilter) return false;

      return true;
    });
  }, [selectedCategory, searchQuery, onlyVeg, spicyLevelFilter]);

  const handleWhatsAppOrder = (item: MenuItem) => {
    const text = `Hi Inti Bhojanam! I am browsing your website and would like to order:\n\n*${item.name} (${item.teluguName || ''})*\n- Category: ${item.category.toUpperCase()}\n- Quantity: 1\n- Price: ₹${item.price}\n\nPlease confirm availability and details. Thank you!`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const getSpicyIndicator = (level: string | undefined) => {
    if (!level || level === 'none') return null;
    if (level === 'low') return { text: 'Mild', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', count: 1 };
    if (level === 'medium') return { text: 'Spicy', color: 'bg-orange-100 text-orange-800 border-orange-200', count: 2 };
    return { text: 'Spicy Guntur Style', color: 'bg-red-100 text-red-800 border-red-200', count: 3 };
  };

  return (
    <section id="menu-section" className="py-20 bg-brand-beige/30 relative">
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute inset-0 leaf-overlay pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-extrabold text-brand-gold tracking-widest uppercase">
            ఇంటి వంటల పట్టిక
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green-dark mt-2 mb-4">
            Our Homestyle Menu
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full mb-4" />
          <p className="text-gray-600 font-medium font-sans">
            Freshly prepared daily with the finest ingredients. No preservatives, colors, or soda added. Click on "Order on WhatsApp" to place your order directly.
          </p>
        </div>

        {/* Controls block */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-md border border-brand-green/5 mb-10">
          
          {/* Search bar & simple filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search input */}
            <div className="relative md:col-span-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search dish (e.g., idli, dosa, meal, pappu...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-beige/50 border border-gray-100 hover:border-brand-gold/30 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 rounded-2xl pl-12 pr-4 py-3 text-base font-sans font-medium outline-none transition-all"
              />
            </div>

            {/* Veg slide toggle */}
            <div className="flex items-center space-x-3 md:col-span-3 justify-center md:justify-end">
              <label htmlFor="veg-only" className="text-sm font-semibold text-gray-700 cursor-pointer">
                Strictly Veg Items Only
              </label>
              <button
                id="veg-only"
                onClick={() => setOnlyVeg(!onlyVeg)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  onlyVeg ? 'bg-brand-green' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    onlyVeg ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Spicy Filter */}
            <div className="md:col-span-3 flex items-center space-x-2 bg-brand-beige/50 border border-gray-100 px-3 py-2 rounded-2xl">
              <Filter className="w-4 h-4 text-brand-gold shrink-0" />
              <select
                aria-label="Filter by spiciest flavor level"
                value={spicyLevelFilter}
                onChange={(e) => setSpicyLevelFilter(e.target.value)}
                className="w-full bg-transparent outline-none text-xs sm:text-sm font-semibold text-gray-700 cursor-pointer"
              >
                <option value="all">Spiency Label: All</option>
                <option value="none">No Spice</option>
                <option value="low">Mild Spice</option>
                <option value="medium">Medium Spice</option>
                <option value="high">Spicy Guntur Style</option>
              </select>
            </div>

          </div>

          {/* Categories slider */}
          <div className="flex items-center overflow-x-auto space-x-2 pt-6 border-t border-gray-100 mt-6 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 focus:outline-none ${
                    isActive
                      ? 'bg-brand-green text-brand-beige shadow-lg shadow-brand-green/20 scale-[1.03]'
                      : 'bg-brand-beige text-gray-700 hover:bg-brand-green/5'
                  }`}
                >
                  <span className="block">{cat.label}</span>
                  <span
                    className={`block text-[10px] uppercase tracking-wider ${
                      isActive ? 'text-brand-gold' : 'text-gray-400'
                    }`}
                  >
                    {cat.telugu}
                  </span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Dynamic warning if search gets empty result */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white/70 rounded-3xl border border-gray-100 max-w-md mx-auto"
          >
            <AlertCircle className="w-12 h-12 text-brand-gold mx-auto mb-3 animate-bounce" />
            <h3 className="font-serif text-xl font-bold text-brand-green-dark mb-1">No Dishes Found</h3>
            <p className="text-gray-500 text-sm px-6">
              We couldn't find any dishes matching your parameters. Try resetting your search query or filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setOnlyVeg(false);
                setSpicyLevelFilter('all');
              }}
              className="mt-4 text-xs font-bold text-brand-green border-b-2 border-brand-green pb-0.5 hover:text-brand-gold hover:border-brand-gold transition-colors duration-200"
            >
              Reset Filters &amp; View All
            </button>
          </motion.div>
        )}

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const spice = getSpicyIndicator(item.isSpicy);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group h-full"
                >
                  
                  {/* Image wrapper */}
                  <div className="relative h-56 w-full overflow-hidden shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow inside image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                    {/* Vegetarian green box indicator */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-gray-100 flex items-center space-x-1.5 shadow-md">
                      <div className="w-4 h-4 border-2 border-emerald-600 p-[2px] rounded flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-emerald-600" />
                      </div>
                      <span className="text-[11px] font-bold text-emerald-800">Pure Veg</span>
                    </div>

                    {/* Popular badge */}
                    {item.isPopular && (
                      <div className="absolute top-4 right-4 bg-brand-gold text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md border border-brand-gold-dark/20 animate-pulse">
                        ⭐ Best Seller
                      </div>
                    )}

                    {/* Price Tag positioned over image */}
                    <div className="absolute bottom-4 right-4 bg-brand-green/95 backdrop-blur-md text-brand-beige px-4 py-2 rounded-2xl font-sans font-extrabold text-lg shadow-lg border border-brand-green-dark/20">
                      ₹{item.price}
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      {/* Telugu Name */}
                      {item.teluguName && (
                        <span className="text-[13px] font-semibold text-brand-gold-dark font-sans tracking-wide block mb-1">
                          {item.teluguName}
                        </span>
                      )}

                      {/* Main Title */}
                      <h3 className="font-serif text-xl font-bold text-brand-green-dark group-hover:text-brand-gold transition-colors duration-300 mb-2">
                        {item.name}
                      </h3>

                      {/* Paragraph Description */}
                      <p className="text-gray-600 text-sm font-medium leading-relaxed mb-4 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer tag details & order button */}
                    <div className="space-y-4 pt-4 border-t border-gray-100">
                      
                      {/* Labels and spiciness info */}
                      <div className="flex flex-wrap gap-1.5">
                        {spice && (
                          <span className={`inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-full border ${spice.color}`}>
                            <span className="text-red-600 tracking-tighter mr-1">
                              {'🌶️'.repeat(spice.count)}
                            </span>
                            {spice.text}
                          </span>
                        )}
                        {item.tags?.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-bold bg-brand-beige text-gray-500 px-2.5 py-1 rounded-full border border-gray-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Order Button */}
                      <button
                        onClick={() => handleWhatsAppOrder(item)}
                        className="w-full bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-700 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer shadow-sm active:scale-95"
                      >
                        <MessageSquare className="w-4 h-4 fill-current" />
                        <span>Order Now on WhatsApp</span>
                      </button>

                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Direct Quick Booking Banner */}
        <div className="mt-16 bg-gradient-to-r from-brand-green-dark to-brand-green text-brand-beige rounded-[2.5rem] p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-12 translate-y-12">
            <Utensils className="w-80 h-80" />
          </div>
          
          <div className="relative z-10 max-w-2xl text-center sm:text-left">
            <span className="text-xs sm:text-sm font-extrabold text-brand-gold tracking-widest uppercase">
              Catering &amp; Special Gatherings
            </span>
            <h3 className="font-serif text-2xl sm:text-3.5xl font-bold mt-2 mb-4 leading-tight">
              Hosting a home ceremony or office event?
            </h3>
            <p className="text-brand-beige/85 text-xs sm:text-sm md:text-base font-medium mb-6">
              We serve our full traditional menu in beautiful, eco-friendly banana leaf lined containers or offer real buffet servicing at your venue in Vijayawada! Make your guests fall in love with home kitchen flavor.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hi%20Inti%20Bhojanam!%20I%20would%20like%20to%20inquire%20about%20catering%20services%20for%20my%20event.`}
                target="_blank"
                rel="noreferrer noopener"
                className="bg-brand-gold text-brand-green-dark hover:bg-brand-gold-dark hover:text-white px-6 py-3 rounded-xl font-bold text-sm text-center transition-all shadow-md cursor-pointer block"
              >
                Inquire Catering (WhatsApp)
              </a>
              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                className="border border-brand-beige/40 hover:bg-white/10 px-6 py-3 rounded-xl font-bold text-sm text-center transition-all block"
              >
                Call Us: {contactInfo.phone}
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
