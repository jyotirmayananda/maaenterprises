import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t-[4px] border-maa-gold">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand Section */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 group">
             <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-maa-gold shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform bg-black">
               <Image src="/logo.png" alt="Maa Enterprises Logo" fill className="object-cover" />
             </div>
             <div className="flex flex-col">
               <span className="font-bold text-xl tracking-wider text-white">MAA ENTERPRISES</span>
               <span className="text-maa-gold text-xs font-semibold uppercase tracking-widest">A Unit of Powder Coating</span>
             </div>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed mt-2 max-w-sm border-l-2 border-maa-gold pl-4">
            Specialists in premium powder coating and high-grade aluminum profiles. We deliver durability, aesthetics, and excellence for industrial and commercial needs.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4 md:pl-8">
          <h3 className="text-lg font-bold text-maa-gold tracking-wide uppercase">Quick Links</h3>
          <nav className="flex flex-col gap-3 mt-2">
            <Link href="/about" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-maa-gold rounded-full"></span>
              About Us
            </Link>
            <Link href="/services" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-maa-gold rounded-full"></span>
              Our Services
            </Link>
            <Link href="/gallery" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-maa-gold rounded-full"></span>
              Our Gallery
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-maa-gold rounded-full"></span>
              Contact Us
            </Link>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold text-maa-gold tracking-wide uppercase">Contact Info</h3>
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-start gap-4">
              <MapPin className="text-maa-gold shrink-0 mt-1" size={20} />
              <div>
                <span className="block text-sm font-semibold text-white">Head Office / Location</span>
                <span className="text-gray-400 text-sm leading-relaxed">
                  C/O- Odisha Thermopack PVT. LTD<br />
                  Plot No- 63, Khordha Industrial Estate<br />
                  Khordha, Odisha - 752057
                </span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex items-center gap-4">
                <Phone className="text-maa-gold shrink-0" size={18} />
                <span className="text-gray-300 text-sm">+91 9861099396, +91 9861349875</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-maa-gold shrink-0" size={18} />
                <span className="text-gray-300 text-sm">maaenterprises9861@gmail.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-maa-gold shrink-0" size={18} />
                <span className="text-gray-300 text-sm">Prop- Abani Kumar Sahu</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} Maa Enterprises. All rights reserved.
        </p>
        <div className="text-gray-500 text-xs font-semibold">
          GSTIN: <span className="text-maa-gold">21BUJPS1094J3ZD</span>
        </div>
      </div>
    </footer>
  );
}
