import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';



export default function Footer() {
  return (
    <footer className="bg-[#1B375F] text-[#F7F4EC] pt-16 pb-8 border-t border-[#C6A057]/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand column */}
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <img 
              src="/logo.jpeg" 
              alt="HireGrid Logo" 
              className="h-10 w-auto object-contain rounded"
            />
          </Link>
          <p className="text-sm text-[#F7F4EC]/75 leading-relaxed">
            Connecting premium businesses with elite talent. We bridge the gap between requirements and expertise.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-[#C6A057] transition-colors duration-300">
              <Globe size={18} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-[#C6A057] transition-colors duration-300">
              <Mail size={18} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-[#C6A057] transition-colors duration-300">
              <Phone size={18} />
            </a>
          </div>
        </div>

        {/* Navigation column */}
        <div>
          <h3 className="text-[#C6A057] font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-[#F7F4EC]/80">
            <li>
              <Link href="/" className="hover:text-[#C6A057] transition-colors duration-300">Home</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#C6A057] transition-colors duration-300">About Us</Link>
            </li>
            <li>
              <Link href="/employers" className="hover:text-[#C6A057] transition-colors duration-300">Employers / Hire Talent</Link>
            </li>
            <li>
              <Link href="/candidates" className="hover:text-[#C6A057] transition-colors duration-300">Candidates / Find Opportunities</Link>
            </li>
            <li>
              <Link href="/jobs" className="hover:text-[#C6A057] transition-colors duration-300">Jobs / Opportunities</Link>
            </li>
          </ul>
        </div>

        {/* Resources column */}
        <div>
          <h3 className="text-[#C6A057] font-semibold text-lg mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-[#F7F4EC]/80">
            <li>Talent Matching</li>
            <li>Student & Graduate Talent</li>
            <li>Technical Recruitment</li>
            <li>Customized Hiring</li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="space-y-4">
          <h3 className="text-[#C6A057] font-semibold text-lg mb-4">Contact Info</h3>
          <div className="space-y-2 text-sm text-[#F7F4EC]/80">
            <div className="flex items-center space-x-2">
              <Phone size={16} className="text-[#C6A057]" />
              <span>+1 (800) 555-0199</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={16} className="text-[#C6A057]" />
              <span>info@hiregrid.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={16} className="text-[#C6A057]" />
              <span>100 Wall Street, New York, NY</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-[#F7F4EC]/65">
        <p>&copy; {new Date().getFullYear()} HireGrid. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
