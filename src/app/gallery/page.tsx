"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

const images = [
  "/image/img_03.jpg",
  "/image/img_05.jpg",
  "/image/img_06.jpg",
  "/image/img_07.jpg",
  "/image/img_08.jpg",
  "/image/img_09.jpg",
  "/image/img_10.jpg",
  "/image/img_11.jpg",
  "/image/img_15.jpg",
  "/image/img_17.jpg",
  "/image/img_18.jpg",
  "/image/img_19.jpg",
  "/image/img_20.jpg",
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Split images into three columns for a staggered responsive masonry-like grid layout
  const col1 = images.filter((_, i) => i % 3 === 0);
  const col2 = images.filter((_, i) => i % 3 === 1);
  const col3 = images.filter((_, i) => i % 3 === 2);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
            Our <span className="text-maa-gold">Gallery</span>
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
            A visual showcase of our state-of-the-art facility, premium powder coating processes, and finished products.
          </motion.p>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="py-20 flex-grow bg-white">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              {col1.map((src, index) => (
                <motion.div 
                  variants={itemVariants} 
                  key={index} 
                  className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md border border-gray-100"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="relative w-full overflow-hidden" style={{ paddingTop: index % 2 === 0 ? '75%' : '100%' }}>
                    <Image 
                      src={src} 
                      alt={`Gallery Image ${index + 1}`} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6">
              {col2.map((src, index) => (
                <motion.div 
                  variants={itemVariants} 
                  key={index} 
                  className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md border border-gray-100"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="relative w-full overflow-hidden" style={{ paddingTop: index % 2 === 0 ? '100%' : '75%' }}>
                    <Image 
                      src={src} 
                      alt={`Gallery Image ${index + 1}`} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-6">
              {col3.map((src, index) => (
                <motion.div 
                  variants={itemVariants} 
                  key={index} 
                  className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md border border-gray-100"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="relative w-full overflow-hidden" style={{ paddingTop: index % 2 === 0 ? '85%' : '120%' }}>
                    <Image 
                      src={src} 
                      alt={`Gallery Image ${index + 1}`} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-maa-gold transition-colors z-[110]"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-6xl max-h-[90vh] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-video md:aspect-auto md:h-[80vh] bg-transparent">
              <Image 
                src={selectedImage} 
                alt="Selected Gallery Image" 
                fill 
                className="object-contain" 
              />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
