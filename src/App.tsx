/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Wrench, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Star, 
  ChevronRight,
  Menu,
  X,
  Thermometer,
  Zap,
  Hammer,
  Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CONTACT_NUMBER = "+918540888704";
const EMAIL_ID = "mzkenterprises3@gmail.com";
const WHATSAPP_LINK = `https://wa.me/${CONTACT_NUMBER.replace('+', '')}?text=Hi MZK Enterprises, I need AC service in Katihar.`;

const services = [
  { name: "Window AC Service", price: "₹399", icon: <Wrench className="w-6 h-6" /> },
  { name: "Split AC Service", price: "₹499", icon: <Wrench className="w-6 h-6" /> },
  { name: "Window AC Installation", price: "₹599", icon: <Zap className="w-6 h-6" /> },
  { name: "Split AC Installation", price: "₹1499", icon: <Zap className="w-6 h-6" /> },
  { name: "AC Gas Filling", price: "₹2299 onwards", icon: <Thermometer className="w-6 h-6" /> },
];

const spareParts = [
  { item: "Compressor (1 Ton)", price: "₹8999 onwards" },
  { item: "Compressor (1.5 Ton)", price: "₹10999 onwards" },
  { item: "Compressor (2 Ton)", price: "₹12999 onwards" },
  { item: "Copper Coil", price: "₹2899 onwards" },
  { item: "Fan Motor", price: "₹1699" },
  { item: "Blower Repair", price: "₹1299" },
];

const testimonials = [
  {
    name: "Amit Kumar",
    location: "Mirchaibari, Katihar",
    text: "Excellent service! They arrived within 2 hours of my call. My Split AC is cooling like new now. Highly recommended in Katihar.",
    rating: 5
  },
  {
    name: "Sanjay Singh",
    location: "Binodpur, Katihar",
    text: "Very professional technicians. They explained the issue clearly and fixed it at a very reasonable price. Best AC technician in Katihar Bihar.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    location: "Laliyaahi, Katihar",
    text: "Quick installation of my new AC. The team was clean and efficient. Affordable pricing compared to others in the city.",
    rating: 4
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Thermometer className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-blue-900 tracking-tight">MZK Enterprises</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-600 hover:text-blue-600 transition-colors">Services</a>
              <a href="#parts" className="text-gray-600 hover:text-blue-600 transition-colors">Spare Parts</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">Why Us</a>
              <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">Book Now</a>
            </div>

            <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <a href="#services" className="block text-lg font-medium text-gray-900" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#parts" className="block text-lg font-medium text-gray-900" onClick={() => setIsMenuOpen(false)}>Spare Parts</a>
                <a href="#about" className="block text-lg font-medium text-gray-900" onClick={() => setIsMenuOpen(false)}>Why Us</a>
                <a href="#contact" className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg" onClick={() => setIsMenuOpen(false)}>Book Now</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-pattern -z-10" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100">
                <Clock className="w-4 h-4" />
                Limited slots available today!
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 leading-[1.1] mb-6">
                AC Repair & Service in <span className="text-blue-600">Katihar</span> – Same Day Service
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                Affordable and reliable AC repair at your doorstep in Katihar. We fix all brands including LG, Samsung, Voltas, and Daikin.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`tel:${CONTACT_NUMBER}`}
                  className="flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 group"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Call Now
                </a>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100 group"
                >
                  <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  WhatsApp Booking
                </a>
              </div>

              <div className="mt-10 flex items-center gap-6 text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span>Verified Technicians</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span>No Hidden Costs</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-16 lg:mt-0 relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/ac-repair/800/800" 
                  alt="AC Technician at work" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <ShieldCheck className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Experience</p>
                    <p className="text-xl font-bold text-gray-900">10+ Years</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Professional AC service near me in Katihar. Transparent pricing, expert care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-3xl font-display font-bold text-blue-600 mb-4">{service.price}</p>
                <a href="#contact" className="text-blue-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Book Now <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
          <p className="text-center mt-12 text-gray-500 italic">Note: Final price may vary after inspection</p>
        </div>
      </section>

      {/* Spare Parts Section */}
      <section id="parts" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-900 rounded-[3rem] overflow-hidden relative">
            <div className="absolute inset-0 bg-pattern opacity-5" />
            <div className="relative z-10 p-8 md:p-16">
              <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">AC Repair & Spare Parts</h2>
                  <p className="text-blue-100 mb-10 text-lg">We use genuine spare parts for all repairs to ensure long-lasting performance of your AC.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-white">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" />
                      <span>Genuine Parts</span>
                    </div>
                    <div className="flex items-center gap-3 text-white">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" />
                      <span>Warranty on Parts</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 lg:mt-0 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10">
                  <div className="space-y-4">
                    {spareParts.map((part, idx) => (
                      <div key={idx} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                        <span className="text-white font-medium">{part.item}</span>
                        <span className="text-blue-300 font-bold">{part.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose MZK Enterprises</h2>
            <p className="text-gray-600">Your trusted AC technician Katihar Bihar for over a decade.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Same Day Service", desc: "Fast response within Katihar city.", icon: <Clock /> },
              { title: "10+ Years Exp", desc: "Expertise you can trust.", icon: <ShieldCheck /> },
              { title: "Affordable Pricing", desc: "Best rates in Katihar.", icon: <Star /> },
              { title: "Doorstep Service", desc: "We come to you, anywhere in Katihar.", icon: <MapPin /> }
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{t.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-blue-600">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area & Map */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Service Area</h2>
              <p className="text-gray-600 mb-8 text-lg">We provide doorstep AC service in all parts of Katihar city and nearby areas.</p>
              <ul className="space-y-4 mb-10">
                {['Katihar City', 'Mirchaibari', 'Binodpur', 'Laliyaahi', 'Sahayak Thana Area', 'Nearby Villages'].map((area, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-[400px] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57632.40476478954!2d87.5306381!3d25.5413009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f01693f41f77e5%3A0x6795f0015560965!2sKatihar%2C%20Bihar!5e0!3m2!1sen!2sin!4v1710680000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden">
            <div className="lg:grid lg:grid-cols-2">
              <div className="p-8 md:p-16 bg-blue-600 text-white">
                <h2 className="text-3xl font-bold mb-6">Get a Free Quote</h2>
                <p className="text-blue-100 mb-10">Fill the form or call us directly for immediate AC repair in Katihar.</p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm">Call Us</p>
                      <p className="text-xl font-bold">{CONTACT_NUMBER}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm">WhatsApp</p>
                      <p className="text-xl font-bold">Chat Now</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm">Email Us</p>
                      <p className="text-lg font-bold break-all">{EMAIL_ID}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-16">
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Booking Received!</h3>
                    <p className="text-gray-600">We will call you within 15 minutes.</p>
                    <button 
                      onClick={() => setFormStatus('idle')}
                      className="mt-8 text-blue-600 font-bold"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        placeholder="Enter 10 digit number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Service Required</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
                        <option>AC Service</option>
                        <option>AC Repair</option>
                        <option>AC Installation</option>
                        <option>Gas Filling</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <button 
                      disabled={formStatus === 'submitting'}
                      className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-50"
                    >
                      {formStatus === 'submitting' ? 'Sending...' : 'Book Service Now'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Thermometer className="w-6 h-6 text-blue-400" />
                <span className="text-xl font-display font-bold tracking-tight">MZK Enterprises</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your one-stop solution for AC repair in Katihar. We provide professional, affordable, and same-day doorstep service.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
                <li><a href="#parts" className="hover:text-blue-400 transition-colors">Spare Parts</a></li>
                <li><a href="#about" className="hover:text-blue-400 transition-colors">Why Us</a></li>
                <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  Katihar, Bihar, India
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400" />
                  {CONTACT_NUMBER}
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400" />
                  {EMAIL_ID}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-400" />
                  8:00 AM - 9:00 PM (Daily)
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} MZK Enterprises. All rights reserved. Designed for AC Service Katihar.</p>
          </div>
        </div>
      </footer>

      {/* Floating Actions */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
        <a 
          href={`tel:${CONTACT_NUMBER}`}
          className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
          <Phone className="w-7 h-7" />
        </a>
      </div>
    </div>
  );
}
