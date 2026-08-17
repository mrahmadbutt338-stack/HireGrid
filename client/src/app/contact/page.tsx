'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msgFeedback, setMsgFeedback] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMsgFeedback('');

    try {
      const response = await fetch('http://localhost:5000/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMsgFeedback(data.message || 'Message sent successfully!');
        confetti({
          particleCount: 80,
          spread: 50,
          origin: { y: 0.6 }
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setMsgFeedback(data.message || 'Failed to submit form.');
      }
    } catch (error) {
      setStatus('error');
      setMsgFeedback('Could not connect to database server. Is the API online?');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[#C6A057] font-semibold text-xs tracking-wider uppercase">Contact Us</span>
        <h1 className="text-4xl font-bold text-[#1B375F]">Get in Touch</h1>
        <p className="text-[#1A1A1A]/75 text-sm leading-relaxed">
          Have an inquiry about candidate matching, hiring fees or internship programs? Send us a message and we will respond within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Info Column */}
        <div className="bg-[#1B375F] text-[#F7F4EC] p-8 md:p-10 rounded-3xl space-y-8 border border-white/5 shadow-md">
          <h3 className="text-2xl font-bold text-[#C6A057]">Agency Office</h3>
          <p className="text-sm text-[#F7F4EC]/85 leading-relaxed">
            Reach out via phone or email, or drop by our Manhattan hub to meet our recruitment coordinators.
          </p>

          <div className="space-y-6 pt-4 border-t border-white/10">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/5 rounded-xl text-[#C6A057]">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs text-[#F7F4EC]/60 uppercase">Phone Line</p>
                <p className="font-semibold text-sm">+1 (800) 555-0199</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/5 rounded-xl text-[#C6A057]">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-[#F7F4EC]/60 uppercase">Email Address</p>
                <p className="font-semibold text-sm">info@hiregrid.com</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/5 rounded-xl text-[#C6A057]">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-[#F7F4EC]/60 uppercase">Headquarters</p>
                <p className="font-semibold text-sm">100 Wall Street, New York, NY</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-2 bg-white border border-[#EAE5D9] rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-[#C6A057]/5 rounded-full blur-3xl pointer-events-none" />

          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-3 text-sm"
            >
              <CheckCircle2 className="text-emerald-600" size={20} />
              <span>{msgFeedback}</span>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center space-x-3 text-sm"
            >
              <AlertCircle className="text-rose-600" size={20} />
              <span>{msgFeedback}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Subject *</label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Message *</label>
              <textarea
                name="message"
                rows={6}
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 bg-[#1B375F] text-[#F7F4EC] font-bold rounded-xl hover:bg-[#C6A057] transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>{status === 'loading' ? 'Sending Message...' : 'Send Message'}</span>
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
