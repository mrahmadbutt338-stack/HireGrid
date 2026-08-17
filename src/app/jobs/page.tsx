'use client';

import React, { useEffect, useState } from 'react';
import { Search, Briefcase, RefreshCw } from 'lucide-react';
import JobCard from '../../components/JobCard';

export default function Jobs() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [jobs, setJobs] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchJobs = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/jobs')
      .then((res) => {
        if (!res.ok) throw new Error('API server error');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setJobs(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn('API Server unreachable. Rendering premium fallback job cards.', err);
        setJobs([
          {
            _id: 'fallback-1',
            title: 'Frontend Developer (React)',
            company: 'AlphaTech Solutions',
            location: 'Remote (US/Canada)',
            jobType: 'Full-time',
            experience: 'Mid Level',
            skills: ['React', 'TypeScript', 'Tailwind CSS'],
            description: 'We are seeking a talented Frontend Developer to build clean, intuitive user interfaces for our enterprise dashboard products.'
          },
          {
            _id: 'fallback-2',
            title: 'Backend Engineer (Node/Express)',
            company: 'FinFlow Systems',
            location: 'New York, NY',
            jobType: 'Full-time',
            experience: 'Senior Level',
            skills: ['Node.js', 'Express', 'MongoDB'],
            description: 'Join our core platform team to design and implement highly scalable microservices.'
          },
          {
            _id: 'fallback-3',
            title: 'UI/UX Designer',
            company: 'CreativePulse Studios',
            location: 'Hybrid (San Francisco, CA)',
            jobType: 'Contract',
            experience: 'Mid Level',
            skills: ['Figma', 'Prototyping', 'Design Systems'],
            description: 'We are looking for a UI/UX Designer to own the visual direction of our suite of mobile and web applications.'
          }
        ]);
        setLoading(false);
      });
  };

  useEffect(() => {
    setTimeout(fetchJobs, 0);
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((skill: string) => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === 'All' || job.jobType === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[#C6A057] font-semibold text-xs tracking-wider uppercase">Openings</span>
        <h1 className="text-4xl font-bold text-[#1B375F]">Explore Opportunities</h1>
        <p className="text-[#1A1A1A]/75 text-sm md:text-base leading-relaxed">
          Search for roles, filter by job characteristics, and find your next long-term placement with industry-leading companies.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#EAE5D9] p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-4 top-3.5 text-[#1A1A1A]/40" size={18} />
          <input
            type="text"
            placeholder="Search by position, company, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
          />
        </div>

        <div className="flex w-full md:w-auto gap-3">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full md:w-48 px-4 py-3 bg-[#F7F4EC]/50 border border-[#EAE5D9] rounded-xl focus:outline-none focus:border-[#C6A057] focus:bg-white text-sm"
          >
            <option value="All">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>

          <button
            onClick={fetchJobs}
            className="p-3 bg-[#1B375F] text-[#F7F4EC] rounded-xl hover:bg-[#C6A057] transition-colors duration-300"
            aria-label="Refresh jobs"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      {/* Jobs display */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-10 h-10 border-4 border-[#C6A057] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-[#1B375F]">Loading available opportunities...</p>
        </div>
      ) : filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-[#EAE5D9] rounded-2xl">
          <Briefcase className="mx-auto text-[#C6A057] mb-3" size={36} />
          <p className="font-semibold text-lg text-[#1B375F]">No opportunities found</p>
          <p className="text-sm text-[#1A1A1A]/60 mt-1">Try modifying your query or selecting another filter option.</p>
        </div>
      )}
    </div>
  );
}
