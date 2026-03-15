"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Send, UserCheck, CheckCircle2, Mail } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };


  return (
    <div className="flex flex-col min-h-screen pt-[100px] bg-gray-50">
      {/* HEADER SECTION */}
      <section className="bg-black text-white py-16 text-center border-b-[4px] border-maa-gold">
        <div className="container mx-auto px-6 md:px-12">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Get in <span className="text-maa-gold">Touch</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-maa-gold mx-auto mb-6" 
          />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Request a quote, ask about our powder coating processes, or visit our Khordha facility.
          </motion.p>
        </div>
      </section>

      {/* CONTACT INFO & FORM */}
      <section className="py-20 flex-grow">
        <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
          
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">
                Reach out to us directly for any inquiries regarding bulk orders, pricing, or custom aluminum profiles.
              </p>
            </div>

            <div className="space-y-6">
              <ContactCard 
                icon={<MapPin />}
                title="Location / Address"
                value={<>C/O- Odisha Thermopack PVT. LTD<br/>Plot No- 63, Khordha Industrial Estate<br/>Khordha, Odisha - 752057</>}
              />
              <ContactCard 
                icon={<Phone />}
                title="Phone Numbers"
                value={<>Mob: +91 9861099396<br/>Mob: +91 9861349875</>}
              />
              <ContactCard 
                icon={<UserCheck />}
                title="Proprietor"
                value="Abani Kumar Sahu"
              />
              <ContactCard 
                icon={<Mail />}
                title="Email Address"
                value={<a href="mailto:maaenterprises9861@gmail.com" className="hover:text-maa-gold transition-colors">maaenterprises9861@gmail.com</a>}
              />
              <div className="bg-black text-maa-gold font-bold px-6 py-4 rounded-xl shadow-lg border border-maa-gold/30 mt-8 flex justify-between items-center">
                <span>GSTIN</span>
                <span className="text-white tracking-widest text-lg">21BUJPS1094J3ZD</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-2/3"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-black mb-8">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maa-gold focus:border-maa-gold outline-none transition-all text-foreground"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maa-gold focus:border-maa-gold outline-none transition-all text-foreground"
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maa-gold focus:border-maa-gold outline-none transition-all text-foreground"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Message / Inquiry</label>
                  <textarea 
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maa-gold focus:border-maa-gold outline-none transition-all resize-none text-foreground"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="w-full bg-black hover:bg-maa-gold hover:text-black text-white font-bold text-lg py-4 rounded-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-maa-gold border-t-transparent rounded-full animate-spin"></div>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle2 className="text-maa-gold" />
                      Message Sent
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </section>
      
      {/* MAP PLACEHOLDER */}
      <section className="h-[400px] w-full bg-gray-200 relative">
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-black mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-700">Khordha Industrial Estate</h3>
              <p className="text-gray-500">Plot No- 63</p>
            </div>
         </div>
      </section>
    </div>
  );
}

function ContactCard({ icon, title, value }: { icon: React.ReactNode, title: string, value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="bg-black/5 text-black p-3 rounded-lg shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
        <div className="text-gray-600 leading-relaxed text-sm">
          {value}
        </div>
      </div>
    </div>
  );
}
