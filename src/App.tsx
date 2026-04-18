/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Droplet, CheckCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const phoneNumber = '84384 63623';
  const email = 'justfortesting818@gmail.com';
  const whatsappUrl = `https://wa.me/918438463623`;

  return (
    <div className="min-h-screen flex flex-col bg-dark-gray text-white font-sans">
      
      {/* Top Bar (matching Sleek Design) */}
      <div className="bg-black py-2.5 px-6 md:px-10 flex flex-col sm:flex-row justify-between items-center border-b border-gold text-[13px] tracking-[0.5px]">
        <div>Serving Coimbatore, Tamil Nadu • <span className="text-gold mt-1 sm:mt-0 inline-block font-bold">Open Today: 7:00 AM - 10:00 PM</span></div>
        <div className="mt-2 sm:mt-0 font-bold tracking-wide">Call Today: {phoneNumber}</div>
      </div>

      {/* Navigation / Header */}
      <header className="px-6 md:px-10 py-8 flex justify-between items-center">
        <div className="font-serif text-[28px] font-bold text-gold uppercase tracking-[2px]">
          Petrol Measuring Jar
        </div>
        <div className="hidden md:flex items-center gap-8 text-[14px] font-bold tracking-[1px] uppercase">
          <a href="#services" className="hover:text-gold transition-colors">Products</a>
          <a href="#about" className="hover:text-gold transition-colors">Quality</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="relative py-16 md:py-24 px-6 flex-grow flex items-center">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          <div className="max-w-xl">
            <h1 className="font-serif text-[46px] md:text-[52px] font-bold leading-[1.1] mb-5 text-white">
              Premium <span className="text-gold">Measuring Solutions</span> <br className="hidden lg:block"/>
              for Petrol Stations
            </h1>
            
            <p className="text-[18px] text-light-gray mb-[35px] leading-[1.6]">
              We sell best quality jars for affordable prices. Trusted accuracy for local businesses in Coimbatore.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-6">
              <a href={`tel:${phoneNumber}`} className="btn btn-primary gap-2">
                <Phone size={18} /> Call Now
              </a>
              <a href="#contact" className="btn btn-secondary gap-2">
                <Mail size={18} /> Contact Us
              </a>
            </div>
            
            <div className="flex items-center gap-3 text-[14px] text-gold font-semibold tracking-wide">
              <span>Verified Local Supplier</span> <span className="text-white opacity-50">•</span> <span>Precision Guaranteed</span>
            </div>
          </div>
          
          {/* Aesthetic Hero Jar Card */}
          <div className="relative hidden md:flex items-center justify-center">
            <div className="jar-card w-full max-w-sm">
              <h4 className="text-[12px] text-gold tracking-[1px] uppercase mb-3 font-bold">CERTIFIED QUALITY</h4>
              <h2 className="font-serif text-[28px] text-white mb-4">Standard Measuring Jars</h2>
              <p className="text-[14px] text-light-gray mb-6 leading-relaxed">
                Crafted for durability and extreme accuracy. Our jars meet all local regulatory standards for petrol measurement.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-6">
                <div className="border-l-2 border-gold pl-4">
                  <h3 className="text-[12px] uppercase text-gold mb-1 font-bold">Material</h3>
                  <p className="text-[15px] font-bold text-white">Heavy Duty Metal</p>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <h3 className="text-[12px] uppercase text-gold mb-1 font-bold">Availability</h3>
                  <p className="text-[15px] font-bold text-white">In-Stock Now</p>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <h3 className="text-[12px] uppercase text-gold mb-1 font-bold">Range</h3>
                  <p className="text-[15px] font-bold text-white">1L, 2L, 5L, 10L</p>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <h3 className="text-[12px] uppercase text-gold mb-1 font-bold">Location</h3>
                  <p className="text-[15px] font-bold text-white">Coimbatore</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES & Core Offering */}
      <section id="services" className="py-24 px-6 bg-black border-t border-[#333]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
            <div className="max-w-2xl">
              <h2 className="text-[12px] uppercase tracking-[1px] text-gold mb-3 font-bold">Our Products</h2>
              <h3 className="text-[36px] md:text-[42px] font-bold leading-[1.1] font-serif text-white">
                Premium Measuring Equipment
              </h3>
            </div>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-[14px] uppercase tracking-[1px] font-bold text-gold hover:text-white transition-colors">
              Get A Quote <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto md:mx-0">
             <div className="jar-card w-full mt-4">
                <Droplet className="text-gold mb-6" size={40} strokeWidth={1.5} />
                <h4 className="text-[24px] font-serif mb-4 text-white font-bold">Petrol Measuring Jars</h4>
                <p className="text-[15px] text-light-gray leading-[1.6]">
                  Our core specialty. We supply high-grade, durable measuring jars specifically calibrated for petrol and volatile fluids. Designed for local businesses requiring exact measurements, robust material longevity, and ease of daily use.
                </p>
             </div>
             
             <div className="jar-card w-full mt-4">
                <ShieldCheck className="text-gold mb-6" size={40} strokeWidth={1.5} />
                <h4 className="text-[24px] font-serif mb-4 text-white font-bold">Guaranteed Accuracy</h4>
                <p className="text-[15px] text-light-gray leading-[1.6]">
                  Every measuring jar we provide is rigorously checked to ensure flawless accuracy and durability. We believe our customers deserve tools they can trust completely, day in and day out.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* 4. TRUST / ABOUT */}
      <section id="about" className="py-24 px-6 bg-mid-gray border-t border-[#333]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[12px] uppercase tracking-[1px] text-gold mb-3 font-bold">About Us</h2>
            <h3 className="text-[32px] md:text-[38px] font-bold leading-[1.2] font-serif mb-6 text-white">
              A local business you can rely on in Coimbatore.
            </h3>
            <p className="text-light-gray leading-[1.6] mb-8 text-[16px]">
              Located right here in Coimbatore, Tamil Nadu, we understand the specific needs of our local community. We don't just sell measuring jars; we provide reliable equipment that keeps your daily operations moving smoothly. Our commitment is simple: delivering the highest quality at prices that respect your budget.
            </p>
            
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <CheckCircle className="text-gold shrink-0" size={20} />
                <span className="text-[13px] uppercase tracking-[1px] font-bold text-white">Uncompromising Quality</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="text-gold shrink-0" size={20} />
                <span className="text-[13px] uppercase tracking-[1px] font-bold text-white">Highly Affordable Rates</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="text-gold shrink-0" size={20} />
                <span className="text-[13px] uppercase tracking-[1px] font-bold text-white">Local Supply & Support</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="jar-card p-4 h-[400px]">
              <div className="w-full h-full bg-black relative overflow-hidden border border-gold/30">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
                  alt="Quality Business" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOCATION & CONTACT */}
      <section id="contact" className="py-24 px-6 bg-black border-t border-[#333]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-[12px] uppercase tracking-[1px] text-gold mb-3 font-bold">Get In Touch</h2>
            <h3 className="text-[36px] md:text-[42px] font-bold leading-[1.1] font-serif text-white mb-8">
              Ready to order?
            </h3>
            <p className="text-light-gray mb-10 leading-[1.6] max-w-md">
              Contact us today for quotes, availability, or to place your order directly. We're here to assist you every day of the week.
            </p>
            
            <div className="space-y-6">
              <a href={`tel:${phoneNumber}`} className="flex items-center gap-5 group p-4 border border-[#333] hover:border-gold transition-colors bg-dark-gray">
                <div className="w-12 h-12 flex items-center justify-center bg-transparent border border-gold text-gold group-hover:bg-gold group-hover:text-black transition-colors rounded">
                  <Phone size={20} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-[11px] uppercase tracking-[1px] text-light-gray mb-1 font-bold">Call Us</h4>
                  <p className="text-[18px] font-bold text-white tracking-wide">{phoneNumber}</p>
                </div>
              </a>
              
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-5 group p-4 border border-[#333] hover:border-[#25D366] transition-colors bg-dark-gray">
                <div className="w-12 h-12 flex items-center justify-center bg-transparent border border-[#25D366] text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors rounded">
                  <MessageSquareIcon size={20} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-[11px] uppercase tracking-[1px] text-light-gray mb-1 font-bold">WhatsApp</h4>
                  <p className="text-[16px] font-bold text-white tracking-wide mt-1">Message us instantly</p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-4 border border-[#333] bg-dark-gray">
                <div className="w-12 h-12 flex items-center justify-center bg-transparent border border-gold text-gold rounded">
                  <MapPin size={20} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-[11px] uppercase tracking-[1px] text-light-gray mb-1 font-bold">Location</h4>
                  <p className="text-[16px] font-bold text-white tracking-wide">Coimbatore, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="jar-card bg-mid-gray !p-8 md:!p-12">
             <h4 className="text-[24px] font-serif text-white mb-6 font-bold">Send an Inquiry</h4>
             <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[11px] uppercase tracking-[1px] text-gold mb-2 font-bold">Your Name</label>
                  <input type="text" className="w-full bg-dark-gray border border-[#444] p-4 text-white outline-none focus:border-gold transition-colors text-[14px]" placeholder="e.g. John Doe" />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[1px] text-gold mb-2 font-bold">Phone Number</label>
                  <input type="tel" className="w-full bg-dark-gray border border-[#444] p-4 text-white outline-none focus:border-gold transition-colors text-[14px]" placeholder="Your contact number" />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[1px] text-gold mb-2 font-bold">What do you need?</label>
                  <textarea rows={4} className="w-full bg-dark-gray border border-[#444] p-4 text-white outline-none focus:border-gold transition-colors text-[14px] resize-none" placeholder="Let us know how many jars or requirements you have..."></textarea>
                </div>
                <button type="submit" className="w-full btn btn-primary mt-2">
                  Submit Inquiry
                </button>
             </form>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="info-footer px-6 md:px-10 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="info-box">
            <h4 className="text-[12px] text-gold uppercase tracking-[1px] mb-4 font-bold">Our Main Service</h4>
            <p className="text-[14px] text-light-gray leading-[1.6]">Specialized sales of high-precision petrol measuring jars designed for heavy daily use and reliability.</p>
          </div>
          <div className="info-box">
            <h4 className="text-[12px] text-gold uppercase tracking-[1px] mb-4 font-bold">Visit Us</h4>
            <p className="text-[14px] text-light-gray leading-[1.6]">Coimbatore, Tamil Nadu<br />Open Everyday<br />7:00 AM — 10:00 PM</p>
          </div>
          <div className="info-box">
            <h4 className="text-[12px] text-gold uppercase tracking-[1px] mb-4 font-bold">Quick Contact</h4>
            <p className="text-[14px] text-light-gray leading-[1.6] mb-3">Phone: {phoneNumber}<br />Email: {email}</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="whatsapp-btn">
              <MessageSquareIcon size={16} /> Message on WhatsApp
            </a>
          </div>
          <div className="info-box">
            <h4 className="text-[12px] text-gold uppercase tracking-[1px] mb-4 font-bold">Why Choose Us</h4>
            <p className="text-[14px] text-light-gray leading-[1.6]">Luxury grade finish with industrial durability. We offer the best quality jars at the most affordable local prices.</p>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-[#444] text-[12px] text-[#888] flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Petrol Measuring Jar. All rights reserved.</span>
          <span className="font-serif text-[16px] text-gold tracking-widest font-bold">PMJ</span>
        </div>
      </footer>
    </div>
  );
}

function MessageSquareIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

