import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Briefcase } from 'lucide-react';

interface JobCardProps {
  job: {
    _id: string;
    title: string;
    company: string;
    location: string;
    jobType: string;
    experience: string;
    skills: string[];
    description: string;
  };
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="bg-white border border-[#EAE5D9] rounded-2xl p-6 hover:shadow-xl hover:border-[#C6A057] transition-all duration-300 flex flex-col justify-between group">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-bold text-xl text-[#1B375F] group-hover:text-[#C6A057] transition-colors duration-200">
              {job.title}
            </h3>
            <p className="text-[#C6A057] font-medium text-sm mt-0.5">{job.company}</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F7F4EC] text-[#1B375F] border border-[#EAE5D9]">
            {job.jobType}
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs text-[#1A1A1A]/70 mb-4">
          <div className="flex items-center space-x-1">
            <MapPin size={14} className="text-[#C6A057]" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Briefcase size={14} className="text-[#C6A057]" />
            <span>{job.experience}</span>
          </div>
        </div>

        <p className="text-sm text-[#1A1A1A]/85 line-clamp-3 mb-4 leading-relaxed">
          {job.description}
        </p>

        {/* Skills list */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {job.skills.map((skill, index) => (
            <span
              key={index}
              className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#1B375F]/5 text-[#1B375F]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <Link
        href={`/jobs/${job._id}`}
        className="inline-flex items-center justify-center space-x-2 w-full py-3 bg-[#1B375F] text-[#F7F4EC] hover:bg-[#C6A057] transition-colors duration-300 rounded-xl text-sm font-semibold"
      >
        <span>View Details</span>
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
