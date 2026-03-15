"use client";

import { motion } from "framer-motion";
import { CheckCircle, Factory, ShieldCheck, Users } from "lucide-react";

export default function AboutPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="flex flex-col min-h-screen pt-[100px] bg-white">
      {/* HEADER SECTION */}
      <section className="bg-black text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10"
             style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            About <span className="text-maa-gold">Maa Enterprises</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-maa-gold mx-auto mb-6" 
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl max-w-2xl mx-auto text-gray-200"
          >
            A premier unit of powder coating and aluminum processing located in the heart of Odisha&apos;s industrial sector.
          </motion.p>
        </div>
      </section>

      {/* STORY & VISION */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="lg:w-1/2"
          >
            <motion.h2 variants={fadeIn} className="text-3xl font-extrabold text-black mb-6">
              Our Legacy of Excellence
            </motion.h2>
            <motion.p variants={fadeIn} className="text-gray-600 mb-6 leading-relaxed text-lg">
              Operating under the proprietorship of <strong>Abani Kumar Sahu</strong>, Maa Enterprises was founded with a singular vision: to bring world-class surface finishing and aluminum processing to Khordha Industrial Estate.
            </motion.p>
            <motion.p variants={fadeIn} className="text-gray-600 mb-8 leading-relaxed text-lg">
              What started as a specialized unit of powder coating has grown into a comprehensive service provider for industrial manufacturing, architecture, and commercial development across Odisha. We take pride in our meticulous attention to detail and unwavering commitment to client success.
            </motion.p>

            <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FeatureCard icon={<Factory />} title="Modern Facility" desc="State-of-the-art curing ovens and booths." />
              <FeatureCard icon={<ShieldCheck />} title="Quality First" desc="Rigorous multi-stage quality control." />
              <FeatureCard icon={<Users />} title="Expert Team" desc="Highly trained technicians and operators." />
              <FeatureCard icon={<CheckCircle />} title="Reliable Delivery" desc="Meeting strict deadlines consistently." />
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative min-h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10" />
            <div className="absolute bottom-8 left-8 z-20">
               <span className="bg-maa-gold text-black font-bold px-4 py-1 text-sm rounded-sm uppercase tracking-wide">Plot No- 63</span>
               <h3 className="text-3xl font-bold text-white mt-2">Khordha Industrial Estate</h3>
            </div>
            {/* Using a placeholder for the factory exterior/interior */}
            <div className="absolute inset-0 bg-[url('/image/img_01.jpg')] bg-cover bg-center" />
          </motion.div>
        </div>
      </section>

      {/* INFRASTRUCTURE GALLERY */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-black mb-4">Our Infrastructure</h2>
            <div className="w-16 h-1 bg-maa-gold mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              Equipped with heavy-duty machinery, expansive workspace, and a dedicated team, we are prepared to handle industrial requirements of any scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GalleryItem 
              image="/image/img_06.jpg"
              title="Powder Coating Booths"
              desc="Advanced application booths ensuring even, flawless finishes."
            />
             <GalleryItem 
              image="/image/img_07.jpg"
              title="Curing Ovens"
              desc="High-capacity ovens providing precision temperature control for maximum durability."
            />
             <GalleryItem 
              image="/image/img_08.jpg"
              title="Storage & Logistics"
              desc="Expansive warehouse capabilities to safely store and process bulk orders."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
      }}
      className="flex gap-4 items-start"
    >
      <div className="text-maa-gold bg-black/5 p-3 rounded-lg">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-black">{title}</h4>
        <p className="text-sm text-gray-500 mt-1">{desc}</p>
      </div>
    </motion.div>
  );
}

function GalleryItem({ image, title, desc }: { image: string, title: string, desc: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all"
    >
      <div className="h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
        <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${image})` }} />
      </div>
      <div className="p-6">
        <h4 className="font-bold text-black text-xl mb-2">{title}</h4>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}
