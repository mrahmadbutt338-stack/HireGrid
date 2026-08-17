'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Briefcase, Check, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface JobDetailsProps {
  params: Promise<{ id: string }>;
}

export default function JobDetails({ params }: JobDetailsProps) {
  const resolvedParams = use(params);
  const jobId = resolvedParams.id;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [applyMode, setApplyMode] = useState(false);

  // Application form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    education: '',
    experience: 'Entry Level',
    portfolio: '',
    introduction: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`http://localhost:5000/api/jobs/${jobId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Details fetch failed');
        return res.json();
      })
      .then((data) => {
        setJob(data);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('API details endpoint offline. Constructing fallback job detail view.', err);
        // Find if matches fallback-1, fallback-2 or fallback-3
        const fallbacks = [
          {
            _id: 'fallback-1',
            title: 'Frontend Developer (React)',
            company: 'AlphaTech Solutions',
            location: 'Remote (US/Canada)',
            jobType: 'Full-time',
            experience: 'Mid Level',
            skills: ['React', 'TypeScript', 'Tailwind CSS'],
            description: 'We are seeking a talented Frontend Developer to build clean, intuitive user interfaces for our enterprise dashboard products. You will collaborate closely with UI/UX designers and backend developers.',
            requirements: [
              '3+ years of professional web development experience.',
              'Strong expertise in React, JavaScript, and TypeScript.',
              'Familiarity with tailwindCSS and modern responsive web design.',
              'Experience with state management libraries like Redux or Context API.'
            ]
          },
          {
            _id: 'fallback-2',
            title: 'Backend Engineer (Node/Express)',
            company: 'FinFlow Systems',
            location: 'New York, NY',
            jobType: 'Full-time',
            experience: 'Senior Level',
            skills: ['Node.js', 'Express', 'MongoDB'],
            description: 'Join our core platform team to design and implement highly scalable microservices. You will work on robust transaction flows and real-time ledger synchronization APIs.',
            requirements: [
              '5+ years of software engineering experience.',
              'Deep knowledge of Node.js, asynchronous programming, and REST APIs.',
              'Experience scaling MongoDB database schemas and executing optimizations.',
              'Familiarity with containerization using Docker.'
            ]
          },
          {
            _id: 'fallback-3',
            title: 'UI/UX Designer',
            company: 'CreativePulse Studios',
            location: 'Hybrid (San Francisco, CA)',
            jobType: 'Contract',
            experience: 'Mid Level',
            skills: ['Figma', 'Prototyping', 'Design Systems'],
            description: 'We are looking for a UI/UX Designer to own the visual direction of our suite of mobile and web applications. You will create user personas, wireframes, and high-fidelity prototypes.',
            requirements: [
              '3+ years of experience as a UI/UX Designer with a strong portfolio.',
              'Proficiency in Figma and component library creation.',
              'Experience executing user testing and iterating designs based on feedback.',
              'Basic understanding of HTML/CSS is a plus.'
            ]
          }
        ];
        const match = fallbacks.find(f => f._id === jobId);
        setJob(match || fallbacks[0]);
        setLoading(false);
      });
  }, [jobId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          preferredPosition: job?.title || 'Unknown Position',
          location: job?.location || 'Unknown Location',
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('Application submitted successfully!');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        // reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          skills: '',
          education: '',
          experience: 'Entry Level',
          portfolio: '',
          introduction: '',
        });
        setTimeout(() => setApplyMode(false), 2000);
      } else {
        setStatus('error');
        setMessage(data.message || 'Application failed. Please verify form values.');
      }
    } catch {
      setStatus('error');
      setMessage('Unable to reach server. Is the server running?');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#C6A057] border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-sm font-semibold text-[#1B375F]">Loading opportunity details...</p>
      </div>
    );
  }

  if (!job || job.message) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#1B375F]">Opportunity Not Found</h1>
        <p className="text-sm text-[#1A1A1A]/70 mt-2">The requested job opening ID does not exist or was deleted.</p>
        <Link href="/jobs" className="mt-6 inline-flex items-center space-x-2 text-[#C6A057] hover:text-[#1B375F] font-medium text-sm">
          <ArrowLeft size={16} />
          <span>Back to Opportunities</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      {/* Back link */}
      <Link href="/jobs" className="inline-flex items-center space-x-2 text-[#C6A057] hover:text-[#1B375F] font-semibold text-sm transition-colors duration-200">
        <ArrowLeft size={16} />
        <span>Back to Opportunities</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-8 bg-white border border-[#EAE5D9] p-8 rounded-3xl">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-[#1B375F] leading-tight">{job.title}</h1>
            <p className="text-[#C6A057] font-semibold text-base">{job.company}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#EAE5D9]">
            <div className="flex items-center space-x-2 text-sm text-[#1A1A1A]/70">
              <MapPin size={16} className="text-[#C6A057]" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-[#1A1A1A]/70">
              <Briefcase size={16} className="text-[#C6A057]" />
              <span>{job.jobType} / {job.experience}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#1B375F]">Role Description</h2>
            <p className="text-sm text-[#1A1A1A]/85 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#1B375F]">Key Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((req: string, idx: number) => (
                <li key={idx} className="flex items-start space-x-2 text-sm text-[#1A1A1A]/85">
                  <Check size={16} className="text-[#C6A057] mt-1 flex-shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar Apply CTA */}
        <div className="space-y-6">
          <div className="bg-[#1B375F] text-[#F7F4EC] p-6 rounded-3xl border border-white/5 space-y-4 shadow-md sticky top-28">
            <h3 className="font-bold text-lg text-[#C6A057]">Interested in this Role?</h3>
            <p className="text-xs text-[#F7F4EC]/85 leading-relaxed">
              Submit your candidate application details to express interest. Our vetting consultants will contact you.
            </p>
            <button
              onClick={() => setApplyMode(!applyMode)}
              className="w-full py-3 bg-[#C6A057] text-[#1B375F] font-bold text-sm rounded-xl hover:bg-white transition-colors duration-300"
            >
              {applyMode ? 'Hide Form' : 'Apply Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Embedded application flow form */}
      {applyMode && (
        <div className="bg-white border border-[#EAE5D9] rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1B375F] mb-6">Application for {job.title}</h2>

          {status === 'success' && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-sm">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>{message}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center space-x-2 text-sm">
              <AlertCircle size={18} className="text-rose-600" />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleApply} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Full Name *</label>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Skills *</label>
                <input
                  type="text"
                  name="skills"
                  required
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="e.g. React, TypeScript"
                  className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Education *</label>
                <input
                  type="text"
                  name="education"
                  required
                  value={formData.education}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Experience Level</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
                >
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior Level">Senior Level</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Portfolio / LinkedIn Link</label>
              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A]/70 uppercase mb-2">Short Introduction</label>
              <textarea
                name="introduction"
                rows={4}
                value={formData.introduction}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 bg-[#1B375F] text-[#F7F4EC] font-bold rounded-xl hover:bg-[#C6A057] transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>{status === 'loading' ? 'Submitting Application...' : 'Send Application'}</span>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
