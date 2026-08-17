'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Employers() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    position: '',
    skills: '',
    experience: 'Mid Level',
    numberOfPositions: 1,
    location: '',
    requirements: '',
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
      const response = await fetch('http://localhost:5000/api/hiring-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          numberOfPositions: Number(formData.numberOfPositions),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message || 'Hiring request submitted successfully!');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setFormData({
          companyName: '',
          contactPerson: '',
          email: '',
          phone: '',
          position: '',
          skills: '',
          experience: 'Mid Level',
          numberOfPositions: 1,
          location: '',
          requirements: '',
        });
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Could not connect to the API server. Please make sure the backend is running.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <span className="text-[#C6A057] font-semibold text-xs tracking-wider uppercase">Employers</span>
        <h1 className="text-4xl font-bold text-[#1B375F]">Hire Premium Talent</h1>
        <p className="text-[#1A1A1A]/75 text-sm md:text-base leading-relaxed">
          Provide your hiring requirements and team preferences below. HireGrid will analyze and match the correct candidate profiles to build your team.
        </p>
      </div>

      <div className="bg-white border border-[#EAE5D9] rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-[#C6A057]/5 rounded-full blur-3xl pointer-events-none" />
        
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
              <label htmlFor="companyName" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Company Name *</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Acme Corporation"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="contactPerson" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Contact Person *</label>
              <input
                type="text"
                id="contactPerson"
                name="contactPerson"
                required
                value={formData.contactPerson}
                onChange={handleChange}
                placeholder="e.g. Jane Smith"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Business Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. jane@acme.com"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="position" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Required Position *</label>
              <input
                type="text"
                id="position"
                name="position"
                required
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g. Frontend React Developer"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Job Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Remote, NY, San Francisco"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="experience" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Experience Level</label>
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
              </select>
            </div>
            <div>
              <label htmlFor="numberOfPositions" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Number of Positions</label>
              <input
                type="number"
                id="numberOfPositions"
                name="numberOfPositions"
                min={1}
                required
                value={formData.numberOfPositions}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
            <div className="md:col-span-1">
              <label htmlFor="skills" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Required Skills *</label>
              <input
                type="text"
                id="skills"
                name="skills"
                required
                value={formData.skills}
                onChange={handleChange}
                placeholder="e.g. React, Node, CSS"
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="requirements" className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Additional Specifications</label>
            <textarea
              id="requirements"
              name="requirements"
              rows={4}
              value={formData.requirements}
              onChange={handleChange}
              placeholder="Tell us more about the ideal candidate or workspace context..."
              className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-4 bg-[#1B375F] text-[#F7F4EC] font-bold rounded-xl hover:bg-[#C6A057] transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <span>{status === 'loading' ? 'Submitting Request...' : 'Submit Hiring Request'}</span>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
