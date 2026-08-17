'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Candidates() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    education: '',
    experience: 'Entry Level',
    preferredPosition: '',
    location: '',
    portfolio: '',
    introduction: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message || 'Profile submitted successfully!');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          skills: '',
          education: '',
          experience: 'Entry Level',
          preferredPosition: '',
          location: '',
          portfolio: '',
          introduction: '',
        });
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Could not connect to the API server. Please check if backend is running.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <span className="text-[#C6A057] font-semibold text-xs tracking-wider uppercase">Candidates</span>
        <h1 className="text-4xl font-bold text-[#1B375F]">Find Opportunities</h1>
        <p className="text-[#1A1A1A]/75 text-sm md:text-base leading-relaxed">
          Share your skillset, credentials and professional profile. HireGrid will map your expertise to matching company requirements.
        </p>
      </div>

      <div className="bg-white border border-[#EAE5D9] rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden">
        <div className="absolute left-0 top-0 w-32 h-32 bg-[#1B375F]/5 rounded-full blur-3xl pointer-events-none" />

        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-3"
          >
            <CheckCircle2 className="text-emerald-600 flex-shrink-0" size={24} />
            <p className="text-sm font-medium">{message}</p>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center space-x-3"
          >
            <AlertCircle className="text-rose-600 flex-shrink-0" size={24} />
            <p className="text-sm font-medium">{message}</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. john@example.com"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +1 (555) 0199"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="skills" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Skills (Comma-separated) *</label>
              <input
                type="text"
                id="skills"
                name="skills"
                required
                value={formData.skills}
                onChange={handleChange}
                placeholder="e.g. JavaScript, CSS, Figma"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="education" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Education / Degree *</label>
              <input
                type="text"
                id="education"
                name="education"
                required
                value={formData.education}
                onChange={handleChange}
                placeholder="e.g. BS in Computer Science"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="experience" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Experience Level</label>
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              >
                <option value="Entry Level">Entry Level (0-1 yrs)</option>
                <option value="Mid Level">Mid Level (2-5 yrs)</option>
                <option value="Senior Level">Senior Level (5+ yrs)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="preferredPosition" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Preferred Position *</label>
              <input
                type="text"
                id="preferredPosition"
                name="preferredPosition"
                required
                value={formData.preferredPosition}
                onChange={handleChange}
                placeholder="e.g. React Developer"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Preferred Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Remote, Boston, SF"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="portfolio" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Portfolio / LinkedIn URL</label>
            <input
              type="url"
              id="portfolio"
              name="portfolio"
              value={formData.portfolio}
              onChange={handleChange}
              placeholder="e.g. https://linkedin.com/in/username"
              className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
            />
          </div>

          <div>
            <label htmlFor="introduction" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Short Introduction</label>
            <textarea
              id="introduction"
              name="introduction"
              rows={4}
              value={formData.introduction}
              onChange={handleChange}
              placeholder="Summarize your professional background and career interests..."
              className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-4 bg-[#1B375F] text-[#F7F4EC] font-bold rounded-xl hover:bg-[#C6A057] transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <span>{status === 'loading' ? 'Submitting Profile...' : 'Submit Candidate Profile'}</span>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
