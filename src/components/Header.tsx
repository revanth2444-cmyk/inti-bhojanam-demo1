/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, UtensilsCrossed, Leaf } from 'lucide-react';
import { PageId } from '../types';
import { contactInfo } from '../data/restaurantData';

interface HeaderProps {
  activeTab: PageId;
  setActiveTab: (tab: PageId) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string; teluguLabel: string }[] = [
    { id: 'home', label: 'Home', teluguLabel: 'ముఖ్య పేజీ' },
    { id: 'menu', label: 'Menu', teluguLabel: 'వంటల పట్టిక' },
    { id: 'about', label: 'About Us', teluguLabel: 'మా గురించి' },
    { id: 'contact', label: 'Contact', teluguLabel: 'సంప్రదించండి' },
  ];

  const handleNavClick = (tabId: PageId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-beige/95 shadow-sm border-b border-gray-100 backdrop-blur-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="bg-brand-green text-brand-beige p-2 rounded-xl group-hover:scale-105 transition-transform duration-300 shadow-md">
              <Leaf className="w-6 h-6 text-brand-gold animate-pulse" />
            </div>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="font-serif text-2xl font-bold tracking-tight text-brand-green-dark">
                  Inti Bhojanam
                </span>
              </div>
              <p className="text-xs font-semibold text-brand-gold tracking-wide uppercase -mt-1 font-sans">
                ఇంటి భోజనం • Homestyle
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-200 outline-none"
                >
                  <span
                    className={`block text-center ${
                      isActive ? 'text-brand-green-dark font-semibold' : 'text-gray-600 hover:text-brand-green'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="block text-[10px] text-center text-brand-gold opacity-80 font-sans -mt-0.5">
                    {item.teluguLabel}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeBar"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Button & Contact */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center text-sm font-medium text-brand-green-dark hover:text-brand-gold transition-colors duration-200"
            >
              <Phone className="w-4 h-4 mr-1 text-brand-gold" />
              <span>{contactInfo.phone}</span>
            </a>
            <button
              onClick={() => handleNavClick('menu')}
              className="bg-brand-green text-brand-beige hover:bg-brand-green-dark px-5 py-2.5 rounded-xl font-medium text-sm flex items-center space-x-2 shadow-md transition-all duration-200 hover:shadow-lg focus:outline-none"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Order Now</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
              className="p-2 bg-brand-green/10 text-brand-green rounded-lg"
              title="Call Restaurant"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-green hover:bg-brand-green/10 rounded-lg focus:outline-none transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-brand-beige border-b border-gray-100 shadow-inner"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex justify-between items-center px-4 py-3 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-brand-green text-brand-beige font-semibold shadow-sm'
                        : 'text-gray-700 hover:bg-brand-green/10'
                    }`}
                  >
                    <div>
                      <span className="block font-medium">{item.label}</span>
                      <span
                        className={`block text-xs ${
                          isActive ? 'text-brand-gold' : 'text-gray-500'
                        }`}
                      >
                        {item.teluguLabel}
                      </span>
                    </div>
                    {isActive && (
                      <div className="w-2 h-2 rounded-full bg-brand-gold" />
                    )}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-gray-200/50 mt-4 flex flex-col space-y-3">
                <a
                  href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center text-sm font-medium text-brand-green-dark px-4 py-2 rounded-xl bg-brand-green/5"
                >
                  <Phone className="w-4 h-4 mr-2 text-brand-gold" />
                  <span>Call: {contactInfo.phone}</span>
                </a>
                <button
                  onClick={() => handleNavClick('menu')}
                  className="w-full bg-brand-green text-brand-beige hover:bg-brand-green-dark py-3 rounded-xl font-medium text-sm text-center flex justify-center items-center space-x-2 shadow-md"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>View Full Menu</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
