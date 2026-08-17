'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, Building, User, Target, CheckCircle2, Play, VolumeX, ShieldCheck } from 'lucide-react';

interface Candidate {
  id: number;
  name: string;
  role: string;
  skills: string[];
  experience: string;
  match: number;
  imgUrl: string;
  best?: boolean;
}

const candidatesData: Candidate[] = [
  {
    id: 1,
    name: 'Eleanor Vance',
    role: 'Lead UI/UX Designer',
    skills: ['Figma', 'Design Systems', 'Prototyping'],
    experience: '6 Years',
    match: 94,
    imgUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 2,
    name: 'Marcus Sterling',
    role: 'Senior React Developer',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    experience: '8 Years',
    match: 98,
    imgUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    best: true,
  },
  {
    id: 3,
    name: 'Sofia Chen',
    role: 'Frontend Engineer',
    skills: ['JavaScript', 'React', 'CSS Animations'],
    experience: '4 Years',
    match: 87,
    imgUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
  },
];

// Interactive 3D Card Wrapper using Mouse Parallax
function Interactive3DCard({ children, className, isBest }: { children: React.ReactNode; className?: string; isBest?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.03, translateZ: 20 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-3xl p-6 border transition-all duration-300 ${
        isBest
          ? 'bg-gradient-to-br from-[#1B375F] to-[#122540] border-[#C6A057] shadow-[0_0_30px_rgba(198,160,87,0.25)] text-white'
          : 'bg-white/80 backdrop-blur-md border-[#EAE5D9] text-[#1A1A1A] shadow-lg'
      } ${className}`}
    >
      <div style={{ transform: 'translateZ(30px)' }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function CandidateMatchSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="relative py-24 bg-gradient-to-b from-white to-[#F7F4EC] overflow-hidden">
      {/* Background Lighting/Glow */}
      <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#C6A057]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-[#1B375F]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-16 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#C6A057]/10 text-[#C6A057] text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles size={14} />
            <span>AI-Driven Precision Matching</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#1B375F] tracking-tight leading-tight"
          >
            We Match the Right Talent <br />
            With the <span className="text-[#C6A057]">Right Opportunity</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#1A1A1A]/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Our intelligent hybrid engine analyzes operational requisites, cultural dynamics, and hard skillsets to establish precise connection paths.
          </motion.p>
        </div>

        {/* 3D Matching Interactive Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Job Requirement Card */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-sm bg-[#1B375F] text-[#F7F4EC] p-8 rounded-3xl border border-[#C6A057]/30 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C6A057]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-white/10 rounded-2xl text-[#C6A057]">
                    <Building size={24} />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-[#C6A057] uppercase bg-[#C6A057]/20 px-3 py-1 rounded-full">
                    ACTIVE JOB RULE
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight">Lead Full-Stack Architect</h3>
                  <p className="text-xs text-[#F7F4EC]/75">Operational Department — FinTech</p>
                </div>

                <div className="h-[1px] bg-white/10" />

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-[#C6A057] uppercase tracking-wider">Target Qualifications</p>
                  <ul className="space-y-2 text-xs text-[#F7F4EC]/90">
                    <li className="flex items-center space-x-2">
                      <Target size={14} className="text-[#C6A057] flex-shrink-0" />
                      <span>Next.js, TypeScript & Node.js Architecture</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Target size={14} className="text-[#C6A057] flex-shrink-0" />
                      <span>Lead scale or design patterns experience</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Target size={14} className="text-[#C6A057] flex-shrink-0" />
                      <span>5+ Years Experience</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Interactive Connection Lines Graphic */}
          <div className="hidden lg:col-span-2 lg:flex justify-center relative h-64">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 256" fill="none">
              {/* Top connection */}
              <path 
                d="M 10,128 Q 80,40 150,40" 
                stroke={hoveredCard === 1 ? "#C6A057" : "#1B375F"} 
                strokeWidth="2.5" 
                strokeDasharray={hoveredCard === 1 ? "none" : "6,6"} 
                opacity={hoveredCard === 1 ? 1 : 0.4} 
                className="transition-all duration-300"
              />
              {/* Center connection */}
              <path 
                d="M 10,128 Q 80,128 150,128" 
                stroke={hoveredCard === 2 ? "#C6A057" : "#1B375F"} 
                strokeWidth="3.5" 
                opacity={hoveredCard === 2 ? 1 : 0.7} 
                className="transition-all duration-300"
              />
              {/* Bottom connection */}
              <path 
                d="M 10,128 Q 80,216 150,216" 
                stroke={hoveredCard === 3 ? "#C6A057" : "#1B375F"} 
                strokeWidth="2.5" 
                strokeDasharray={hoveredCard === 3 ? "none" : "6,6"} 
                opacity={hoveredCard === 3 ? 1 : 0.4} 
                className="transition-all duration-300"
              />

              {/* Animated Glowing Match Dots running along paths */}
              <circle r="4" fill="#C6A057" className="transition-all duration-300">
                <animateMotion 
                  path={hoveredCard === 1 ? "M 10,128 Q 80,40 150,40" : hoveredCard === 3 ? "M 10,128 Q 80,216 150,216" : "M 10,128 Q 80,128 150,128"} 
                  dur="2s" 
                  repeatCount="indefinity" 
                />
              </circle>
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow-lg border border-[#EAE5D9] text-[#1B375F] hover:scale-110 transition-transform duration-300">
              <Target size={20} className="animate-spin-slow text-[#C6A057]" />
            </div>
          </div>

          {/* Right Column: Floating Candidate Profiles list */}
          <div className="lg:col-span-6 space-y-6">
            {candidatesData.map((cand) => (
              <div
                key={cand.id}
                onMouseEnter={() => setHoveredCard(cand.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`transition-all duration-300 ${
                  hoveredCard !== null && hoveredCard !== cand.id ? 'opacity-50 scale-[0.98]' : 'opacity-100'
                }`}
              >
                <Interactive3DCard isBest={cand.best}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img
                          src={cand.imgUrl}
                          alt={cand.name}
                          className={`w-14 h-14 rounded-full object-cover border-2 ${
                            cand.best ? 'border-[#C6A057]' : 'border-[#1B375F]/30'
                          }`}
                        />
                        {cand.best && (
                          <span className="absolute -top-1 -right-1 p-1 bg-[#C6A057] text-[#1B375F] rounded-full text-[9px] font-bold">
                            <ShieldCheck size={10} />
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-base">{cand.name}</h4>
                          {cand.best && (
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-[#C6A057]/20 text-[#C6A057] uppercase tracking-wider">
                              Best Match
                            </span>
                          )}
                        </div>
                        <p className={`text-xs ${cand.best ? 'text-[#F7F4EC]/85' : 'text-[#1A1A1A]/70'}`}>{cand.role}</p>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {cand.skills.map((skill, index) => (
                            <span
                              key={index}
                              className={`text-[9px] font-medium px-2 py-0.5 rounded ${
                                cand.best ? 'bg-white/10 text-white' : 'bg-[#1B375F]/5 text-[#1B375F]'
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 border-[#EAE5D9]/20 pt-2 sm:pt-0">
                      <span className={`text-[10px] uppercase font-bold tracking-wider ${cand.best ? 'text-[#C6A057]' : 'text-[#1B375F]'}`}>
                        Exp: {cand.experience}
                      </span>
                      <div className="mt-1 flex items-baseline space-x-1">
                        <span className={`text-2xl font-extrabold ${cand.best ? 'text-[#C6A057]' : 'text-[#1B375F]'}`}>
                          {cand.match}%
                        </span>
                        <span className="text-[10px] text-xs opacity-70">fit</span>
                      </div>
                    </div>
                  </div>
                </Interactive3DCard>
              </div>
            ))}
          </div>
        </div>

        {/* Cinematic Reel / Video Area */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C6A057]/20 bg-black group aspect-[21/9]"
        >
          {/* Brand-color glow around video */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none border border-[#C6A057]/15 group-hover:border-[#C6A057]/45 transition-colors duration-500 shadow-[0_0_40px_rgba(198,160,87,0.15)] z-20" />
          
          {/* Fallback Cinematic recruitment vector/animation background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1B375F]/95 via-black/85 to-[#C6A057]/20 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="p-4 rounded-full bg-[#C6A057]/10 border border-[#C6A057]/30 text-[#C6A057] backdrop-blur-md"
            >
              <VolumeX size={28} className="animate-pulse" />
            </motion.div>
            
            <div className="max-w-xl space-y-2">
              <h4 className="text-xl md:text-2xl font-bold text-[#F7F4EC] tracking-tight">HireGrid Agency Brand Advertisement</h4>
              <p className="text-xs text-[#F7F4EC]/70 leading-relaxed">
                Watch how our coordinators and hybrid network operate daily. Blending high-touch technical recruitment consulting with modern talent mapping.
              </p>
            </div>
            
            <span className="text-[9px] uppercase tracking-widest text-[#C6A057] font-semibold border border-[#C6A057]/30 px-3 py-1 rounded-full">
              Cinematic Reel Playing • Muted by Default
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
