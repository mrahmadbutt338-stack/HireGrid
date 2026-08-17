'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Employers', href: '/employers' },
  { name: 'Candidates', href: '/candidates' },
  { name: 'Jobs', href: '/jobs' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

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

  return (
    <>
      {/* Top Contact Bar */}
      <div className={`w-full transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden opacity-0' : 'h-8 bg-[#0A192F] text-[#F7F4EC] flex items-center justify-center text-[11px] font-medium space-x-8 z-50 relative'}`}>
        <div className="flex items-center space-x-2">
          <Mail size={14} className="text-[#C6A057]" />
          <span>contact@hiregrid.com</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin size={14} className="text-[#C6A057]" />
          <span>123 Recruitment Ave, Tech District</span>
        </div>
      </div>

      <div className={`fixed left-0 w-full z-50 flex justify-center transition-all duration-500 ${isScrolled ? 'top-3 px-4' : 'top-8 px-0'}`}>
        <header
          className={`w-full transition-all duration-500 ${
            isScrolled
              ? 'max-w-4xl rounded-full bg-[#0A192F]/90 backdrop-blur-xl border border-[#C6A057]/30 shadow-[0_10px_40px_rgba(0,0,0,0.5)] py-1.5 px-6'
              : 'max-w-full rounded-none bg-white/95 backdrop-blur-lg border-b border-[#EAE5D9] py-2 shadow-sm px-6 lg:px-12'
          }`}
        >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img 
              src="/logo.jpeg" 
              alt="HireGrid Logo" 
              className="h-10 w-auto object-contain rounded"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative font-medium text-sm transition-colors duration-300 hover:text-[#C6A057] ${
                    isActive
                      ? 'text-[#C6A057] font-bold'
                      : isScrolled
                      ? 'text-[#F7F4EC]'
                      : 'text-[#1B375F]'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-[#C6A057]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Hire Talent CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/employers"
              className="group relative inline-flex items-center space-x-2 px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 bg-gradient-to-r from-[#C6A057] to-[#D4B572] text-[#0A192F] shadow-[0_0_15px_rgba(198,160,87,0.4)] hover:shadow-[0_0_25px_rgba(198,160,87,0.6)] hover:scale-105"
            >
              <span className="font-bold">Hire Talent</span>
              <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-1 focus:outline-none ${isScrolled ? 'text-[#F7F4EC]' : 'text-[#1B375F]'}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 z-30 pt-24 pb-8 px-6 bg-[#1B375F] text-[#F7F4EC] shadow-2xl flex flex-col space-y-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium py-2 border-b border-white/10 ${
                    pathname === item.href ? 'text-[#C6A057]' : 'text-[#F7F4EC]'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <Link
              href="/employers"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 bg-[#C6A057] text-[#1B375F] font-semibold rounded-lg hover:bg-white transition-colors duration-300"
            >
              Hire Talent
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
