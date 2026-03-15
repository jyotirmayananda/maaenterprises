"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Layers, CheckCircle, Factory, Building2, Car, Settings } from "lucide-react";

export default function Home() {
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  // For stagger text reveal
  const textVariant: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  // For floating orbs
  const floatVariant1: Variants = {
    animate: {
      y: [0, -20, 0],
      x: [0, 10, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
    }
  };
  
  const floatVariant2: Variants = {
    animate: {
      y: [0, 25, 0],
      x: [0, -15, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black via-black to-[#050505] z-10 opacity-90" />
          <div className="absolute inset-0 bg-[url('/image/img_03.jpg')] bg-cover bg-center" />
          
          {/* Animated Overlay pattern */}
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.2, 0.15] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 z-10" 
            style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
          />
          
          {/* Floating Gold Orbs */}
          <motion.div 
            variants={floatVariant1} 
            animate="animate" 
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-maa-gold/5 rounded-full blur-3xl z-10" 
          />
          <motion.div 
            variants={floatVariant2} 
            animate="animate" 
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-maa-gold/10 rounded-full blur-3xl z-10" 
          />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn} className="inline-block mb-4 px-5 py-1.5 border border-maa-gold/40 rounded-full bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.1)]">
              <span className="text-maa-gold text-xs font-bold tracking-[0.2em] uppercase">Premium Industrial Finishes</span>
            </motion.div>
            
            <motion.h1 variants={staggerContainer} className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 flex flex-wrap gap-x-4">
              {["Precision", "Powder", "Coating"].map((word, i) => (
                <motion.span key={i} variants={textVariant} className={i > 0 ? "maa-gradient-text" : ""}>
                  {word}
                </motion.span>
              ))}
              <motion.span variants={textVariant} className="text-white w-full">& Aluminum Profiles</motion.span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
              Maa Enterprises delivers unparalleled durability and aesthetics. As a leading unit of powder coating in Khordha Industrial Estate, we set the standard for quality and resilience.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <Link href="/contact" className="px-8 py-4 bg-maa-gold hover:bg-white text-black font-bold tracking-wider transition-all duration-300 flex items-center gap-2 group shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-1">
                REQUEST A QUOTE
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link href="/about" className="px-8 py-4 border border-white/30 text-white hover:bg-white/10 hover:border-white font-bold tracking-wider transition-all duration-300 backdrop-blur-sm transform hover:-translate-y-1">
                OUR INFRASTRUCTURE
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT US SYNOPSIS */}
      <section className="py-24 bg-[#FAFAFA] relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-6 leading-tight">
                Excellence in <br/><span className="text-maa-gold">Surface Finishing</span>
              </h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-1 bg-maa-gold mb-8" 
              />
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Located in the heart of Khordha Industrial Estate, Odisha, Maa Enterprises stands as a beacon of quality in the industrial coating sector. Under the visionary proprietorship of Abani Kumar Sahu, we have built a legacy of precision and durability.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                We combine state-of-the-art technology with decades of expertise to provide powder coating solutions that not only protect but also elevate the aesthetic value of your aluminum profiles and industrial components.
              </p>
              <Link href="/about" className="group inline-flex items-center gap-2 text-black font-bold border-b-2 border-maa-gold pb-1 hover:text-maa-gold transition-colors pb-2">
                READ OUR FULL STORY <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:w-1/2 relative min-h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl group"
            >
              <div className="absolute inset-0 bg-[url('/image/img_03.jpg')] bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="bg-white/95 backdrop-blur-sm p-6 rounded-xl border-l-4 border-maa-gold shadow-lg transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-500"
                >
                  <p className="text-black font-bold text-xl mb-1">Modern Infrastructure</p>
                  <p className="text-gray-600 text-sm">Equipped for high-volume, precision output.</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
             <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4">Core Capabilities</h2>
             <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-1 bg-maa-gold mx-auto mb-6" 
              />
             <p className="text-gray-600 max-w-2xl mx-auto text-lg">
               State-of-the-art facilities equipped to handle high-volume and specialized industrial coating requirements.
             </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <ServiceCard 
              icon={<Layers className="text-maa-gold transition-colors duration-500 group-hover:text-black" size={40} />}
              title="Powder Coating"
              description="High-grade industrial powder coating services providing superior protection against corrosion, scratches, and fading. Perfect for architectural and industrial components."
            />
            <ServiceCard 
              icon={<ShieldCheck className="text-maa-gold transition-colors duration-500 group-hover:text-black" size={40} />}
              title="Aluminum Profiles"
              description="Surface treatment and finishing for aluminum extrusions. Enhancing structural integrity while providing flawless aesthetic finishes for premium applications."
            />
            <ServiceCard 
              icon={<Zap className="text-maa-gold transition-colors duration-500 group-hover:text-black" size={40} />}
              title="Industrial Batch Processing"
              description="Our Khordha facility features large-scale ovens and preparation bays allowing for rapid turnaround times on bulk commercial orders without sacrificing quality."
            />
          </motion.div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="py-24 bg-black relative text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/image/img_05.jpg')] bg-cover bg-fixed" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
             <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Industries We Serve</h2>
             <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-1 bg-maa-gold mx-auto mb-6" 
              />
             <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
               Delivering durable and compliant finishing solutions across diverse sectors.
             </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <IndustryCard icon={<Building2 size={36} />} title="Architectural" />
            <IndustryCard icon={<Car size={36} />} title="Automotive" />
            <IndustryCard icon={<Factory size={36} />} title="Industrial Machinery" />
            <IndustryCard icon={<Settings size={36} />} title="Custom Engineering" />
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-24 bg-[#050505] relative text-white">
        <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16">
           <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="lg:w-1/2"
           >
             <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
               Built on <span className="maa-gradient-text">Trust & Quality</span>
             </h2>
             <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
               As the premier powder coating unit in Khordha, we utilize advanced electrostatic application techniques and rigorous curing processes to ensure every product meets global standards.
             </p>

             <div className="space-y-5">
               {[
                 "GST Compliant (21BUJPS1094J3ZD)", 
                 "Eco-friendly, VOC-free coating materials", 
                 "Precision temperature-controlled curing ovens", 
                 "Strategic location for logistics advantage"
               ].map((item, i) => (
                 <motion.div 
                   key={i} 
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: i * 0.1 }}
                   className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
                 >
                   <CheckCircle className="text-maa-gold shrink-0" size={24} />
                   <span className="text-gray-200 font-medium">{item}</span>
                 </motion.div>
               ))}
             </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, scale: 0.95, y: 30 }}
             whileInView={{ opacity: 1, scale: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="lg:w-1/2 relative min-h-[450px] w-full"
           >
             {/* Glass panel container */}
             <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A]/80 to-black/90 border border-white/10 border-t-maa-gold/50 rounded-2xl overflow-hidden backdrop-blur-xl p-8 lg:p-10 flex flex-col justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-maa-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 relative z-10">
                  <StatCard number="10+" label="Years Experience" delay={0.1} />
                  <StatCard number="100%" label="Quality Assured" delay={0.2} />
                  <StatCard number="Fast" label="Turnaround Time" delay={0.3} />
                  <StatCard number="Bulk" label="Order Capacity" delay={0.4} />
                </div>
             </div>
             {/* Decorative gold border behind */}
             <div className="absolute inset-0 border border-maa-gold/20 rounded-2xl transform translate-x-5 translate-y-5 -z-0 opacity-50" />
           </motion.div>
        </div>
      </section>

      {/* OUR PROCESS SECTION */}
      <section className="py-24 bg-[#FAFAFA] relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
             <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4">Our Process</h2>
             <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-1 bg-maa-gold mx-auto mb-6" 
              />
             <p className="text-gray-600 max-w-2xl mx-auto text-lg">
               A systematic approach ensuring flawless finishes every time.
             </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            <ProcessStep number="01" title="Preparation" description="Rigorous chemical and mechanical cleaning to ensure optimal surface adhesion." />
            <ProcessStep number="02" title="Pre-Treatment" description="Applying protective conversion coatings tailored to the substrate material." />
            <ProcessStep number="03" title="Application" description="Electrostatic application of premium powder coats for uniform coverage." />
            <ProcessStep number="04" title="Curing & Inspection" description="Precision baking followed by strict quality control checks." />
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-maa-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        {/* Subtle sweeping light effect */}
        <motion.div 
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
          className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
        />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-black mb-6 tracking-tight">
              Ready to Transform Your Products?
            </h2>
            <p className="text-black/80 text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-medium">
              Contact Maa Enterprises today for competitive pricing and unparalleled surface finishing services.
            </p>
            <Link href="/contact" className="inline-flex px-12 py-6 bg-black text-maa-gold hover:bg-white hover:text-black font-extrabold tracking-widest text-lg transition-all duration-300 items-center justify-center gap-3 shadow-2xl transform hover:-translate-y-2 group">
              GET A FREE QUOTE <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
      }}
      className="bg-white p-10 rounded-2xl border border-gray-100 hover:border-maa-gold/50 shadow-sm hover:shadow-[0_15px_40px_rgba(212,175,55,0.15)] transition-all duration-500 transform hover:-translate-y-2 group"
    >
      <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-8 group-hover:bg-maa-gold group-hover:scale-110 transition-all duration-500 shadow-lg">
        <div>{icon}</div>
      </div>
      <h3 className="text-2xl font-bold text-black mb-4 group-hover:text-maa-gold transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 leading-relaxed font-light">{description}</p>
    </motion.div>
  );
}

function StatCard({ number, label, delay }: { number: string, label: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-left"
    >
      <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight group">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-maa-gold to-maa-gold-light">{number}</span>
      </div>
      <div className="text-sm text-gray-400 font-bold uppercase tracking-widest">{label}</div>
    </motion.div>
  );
}

function IndustryCard({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
      }}
      className="border border-white/10 bg-white/5 backdrop-blur-sm p-10 rounded-2xl flex flex-col items-center justify-center text-center hover:border-maa-gold/60 hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-2 group cursor-pointer hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)]"
    >
      <div className="text-maa-gold mb-6 group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white group-hover:text-maa-gold transition-colors duration-300 tracking-wide">{title}</h3>
    </motion.div>
  );
}

function ProcessStep({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
      }}
      className="relative flex flex-col items-center text-center group mt-12 md:mt-0"
    >
      {/* Decorative connecting line for md and up. Only show except last item */}
      <div className="hidden md:block absolute top-6 left-[60%] right-[-40%] h-[2px] bg-gradient-to-r from-gray-200 to-transparent z-0" />
      
      <div className="text-7xl font-extrabold text-gray-100 absolute -top-16 group-hover:text-maa-gold/10 transition-colors duration-500 z-0 select-none">
        {number}
      </div>
      <div className="w-14 h-14 rounded-full bg-black text-maa-gold flex items-center justify-center font-bold text-xl mb-6 shadow-xl z-10 relative group-hover:scale-110 group-hover:bg-maa-gold group-hover:text-black transition-all duration-300">
        {number}
      </div>
      <h3 className="text-xl font-bold text-black mb-3 z-10 relative">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed z-10 relative font-light px-2">{description}</p>
    </motion.div>
  );
}
