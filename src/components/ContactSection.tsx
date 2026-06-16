/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { contactInfo } from '../data/restaurantData';

export default function ContactSection() {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('order');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim()) {
      return alert("Please fill in your Name and Mobile Number.");
    }

    setIsSubmitting(true);
    
    // Simulate minor delay
    setTimeout(() => {
      // Build WhatsApp compiled draft message
      const typeText = 
        enquiryType === 'order' ? '🍔 Placing a Food Order' :
        enquiryType === 'catering' ? '🎉 Catering Inquiry' :
        enquiryType === 'feedback' ? '⭐ Customer Feedback' : '❓ General Question';

      const compiledMessage = `Hi Inti Bhojanam Team,\n\nI am contacting you from your website with a new inquiry:\n\n*Inquiry Type:* ${typeText}\n*Name:* ${formName}\n*Mobile Number:* ${formPhone}\n*Message:* ${formMessage || 'None'}\n\nPlease reply soon!`;
      
      const encodedMessage = encodeURIComponent(compiledMessage);
      const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
      
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Open WhatsApp after minor success block
      setTimeout(() => {
        window.open(whatsappUrl, '_blank', 'noreferrer,noopener');
        setSubmitSuccess(false);
        setFormName('');
        setFormPhone('');
        setFormMessage('');
      }, 1500);

    }, 1000);
  };

  const services = [
    { name: "Dine-in (భోజనశాల)", available: true },
    { name: "Drive-through (డ్రైవ్ త్రూ)", available: true },
    { name: "Delivery (హోమ్ డెలివరీ)", available: true }
  ];

  return (
    <section id="contact-section" className="py-20 bg-white relative">
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 leaf-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-extrabold text-brand-gold tracking-widest uppercase block">
            మమ్మల్ని సంప్రదించండి
          </span>
          <h2 className="font-serif text-3xl sm:text-4.5xl font-bold text-brand-green-dark mt-2 mb-4 leading-tight">
            Visit Us or Order Direct
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full mb-4" />
          <p className="text-gray-600 font-medium font-sans">
            Have queries, craving some Ghee Karampodi Idli, or planning a catering party? 
            Fill our quick form to chat directly on WhatsApp, or follow the directions to look us up!
          </p>
        </div>

        {/* Master layout panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Info Box (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-beige rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col space-y-6">
              
              <h3 className="font-serif text-2.5xl font-bold text-brand-green-dark">
                Inti Bhojanam (ఇంటి భోజనం)
              </h3>

              {/* Service flags */}
              <div className="flex flex-wrap gap-2 pt-2 border-y border-gray-200/50 py-4">
                {services.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center text-xs font-bold px-3 py-1 bg-brand-green/10 text-brand-green-dark border border-brand-green/10 rounded-full"
                  >
                    <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-1.5 animate-pulse" />
                    {item.name}
                  </span>
                ))}
              </div>

              {/* Contacts */}
              <div className="space-y-5">
                
                {/* Location Address */}
                <div className="flex space-x-3.5">
                  <MapPin className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 tracking-wider uppercase">Our Restaurant Location</h4>
                    <p className="text-sm font-semibold text-gray-700 leading-relaxed font-sans mt-0.5">
                      {contactInfo.address}
                    </p>
                    <p className="text-sm font-bold text-brand-green-dark font-sans leading-relaxed">
                      {contactInfo.locationDetails} - {contactInfo.pincode}
                    </p>
                    <span className="inline-block text-[10px] bg-brand-gold/15 text-brand-gold-dark font-bold px-2 py-0.5 rounded-md mt-1.5 font-sans uppercase">
                      Plus code: {contactInfo.plusCode.split(" ")[0]}
                    </span>
                  </div>
                </div>

                {/* Call direct */}
                <div className="flex space-x-3.5">
                  <Phone className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 tracking-wider uppercase">Call Direct Info</h4>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                      className="text-lg font-bold text-brand-green hover:text-brand-gold transition-colors duration-200 block mt-0.5"
                    >
                      {contactInfo.phone}
                    </a>
                    <p className="text-[11px] text-gray-500 font-bold mt-0.5">
                      Tap to call directly from your device.
                    </p>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex space-x-3.5">
                  <Clock className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 tracking-wider uppercase">Opening Timings</h4>
                    <span className="text-sm font-bold text-gray-700 block mt-0.5">
                      {contactInfo.timing.hours}
                    </span>
                    <span className="text-xs font-semibold text-brand-gold uppercase block">
                      {contactInfo.timing.days}
                    </span>
                  </div>
                </div>

              </div>

              {/* Direct Directions Action Link button */}
              <a
                href="https://maps.google.com/?q=Archi+Center,+Laalkula+road,+ayyappa+nagar,+Vijayawada,+Andhra+Pradesh+520007"
                target="_blank"
                rel="noreferrer noopener"
                className="w-full bg-brand-green text-brand-beige hover:bg-brand-green-dark py-4 rounded-xl text-center font-bold text-sm flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-colors duration-200 cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-brand-gold fill-brand-gold" />
                <span>Navigate on Google Maps</span>
              </a>

            </div>
          </div>

          {/* Column 2: Form & Google Maps Section (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-md">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-green-dark mb-4">
                Leave a Quick Message
              </h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Row: Name and Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="customer-name" className="text-xs font-bold text-gray-500 uppercase">Your Name</label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      placeholder="Enter Full Name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="bg-brand-beige/50 border border-transparent focus:border-brand-gold rounded-xl px-4 py-3 text-sm font-sans font-semibold outline-none transition-all"
                    />
                  </div>
                  
                  {/* Phone */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="customer-phone" className="text-xs font-bold text-gray-500 uppercase">Phone / Whatsapp Number</label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      placeholder="e.g., +91 9876543210"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="bg-brand-beige/50 border border-transparent focus:border-brand-gold rounded-xl px-4 py-3 text-sm font-sans font-semibold outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Dropdown Options */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="inquiry-select" className="text-xs font-bold text-gray-500 uppercase">Enquiry Category</label>
                  <select
                    id="inquiry-select"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="bg-brand-beige/50 border border-transparent focus:border-brand-gold rounded-xl px-4 py-3 text-sm font-sans font-semibold outline-none transition-all cursor-pointer"
                  >
                    <option value="order">Place/Confirm Food Order</option>
                    <option value="catering">Traditional Catering Request</option>
                    <option value="feedback">Help / Post Customer Feedback</option>
                    <option value="other">General Question</option>
                  </select>
                </div>

                {/* Message text */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="inquiry-message" className="text-xs font-bold text-gray-500 uppercase">Your Message Details</label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    placeholder="Write details of your order or requirements here..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="bg-brand-beige/50 border border-transparent focus:border-brand-gold rounded-xl px-4 py-3 text-sm font-sans font-semibold outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button feedback */}
                {submitSuccess ? (
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl px-4 py-3 flex items-center space-x-2 text-xs sm:text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Inquiry processed! Opening WhatsApp to send chat...</span>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold text-sm tracking-wider uppercase flex items-center justify-center space-x-2 shadow-md transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Processing...' : 'Send Message on WhatsApp'}</span>
                  </button>
                )}

              </form>
            </div>

            {/* Embedded interactive maps */}
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md p-2">
              <iframe
                title="Inti Bhojanam Vijayawada Google Map"
                src={contactInfo.googleMapEmbedUrl}
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl shadow-inner bg-brand-beige/60"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
