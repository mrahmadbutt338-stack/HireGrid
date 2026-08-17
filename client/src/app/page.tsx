'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, UserCheck, Briefcase, Globe, Building, Terminal, Megaphone, Utensils, Target, Users } from 'lucide-react';
import JobCard from '../components/JobCard';
import CandidateMatchSection from '../components/CandidateMatchSection';


// 3D-inspired floating canvas simulation (particle connections)
function FloatingNetwork() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#C6A057]/10 blur-[80px]" />
      <div className="absolute bottom-[25%] right-[5%] w-[450px] h-[450px] rounded-full bg-[#1B375F]/10 blur-[100px]" />
      
      {/* Dynamic network nodes (simulating connection grid) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg className="w-full h-full max-w-5xl mx-auto" viewBox="0 0 1000 600" fill="none">
          <circle cx="200" cy="150" r="6" fill="#C6A057" />
          <circle cx="800" cy="450" r="8" fill="#1B375F" />
          <circle cx="500" cy="300" r="10" fill="#C6A057" />
          <circle cx="300" cy="450" r="5" fill="#1B375F" />
          <circle cx="700" cy="150" r="7" fill="#C6A057" />
          
          <line x1="200" y1="150" x2="500" y2="300" stroke="#1B375F" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="500" y1="300" x2="800" y2="450" stroke="#C6A057" strokeWidth="1" />
          <line x1="300" y1="450" x2="500" y2="300" stroke="#C6A057" strokeWidth="1.5" strokeDasharray="2,2" />
          <line x1="700" y1="150" x2="500" y2="300" stroke="#1B375F" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  );
}

// 3D Geometric Models based on Service Type
function Service3DModel({ srv }: { srv: any }) {
  const isCube = srv.id === '01' || srv.id === '06'; // Software, Executive
  const isSphere = srv.id === '03' || srv.id === '07'; // Digital Agencies, Remote
  const isTarget = srv.id === '05' || srv.id === '08'; // PM, Talent
  const isPulse = srv.id === '02' || srv.id === '04'; // Programming, Food

  return (
    <div className="relative w-24 h-24 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
      {isCube && (
        <motion.div animate={{ rotateY: 360, rotateX: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
           <div className="absolute w-16 h-16 border-2 border-[#C6A057] rounded-lg shadow-[0_0_15px_#C6A057]" style={{ transform: "translateZ(20px)" }} />
           <div className="absolute w-16 h-16 border-2 border-[#F7F4EC]/30 rounded-lg" style={{ transform: "translateZ(-20px)" }} />
           <div className="absolute w-16 h-16 border-2 border-[#C6A057]/50 rounded-lg" style={{ transform: "rotateY(90deg) translateZ(20px)" }} />
           <div className="absolute w-16 h-16 border-2 border-[#F7F4EC]/20 rounded-lg" style={{ transform: "rotateX(90deg) translateZ(20px)" }} />
        </motion.div>
      )}

      {isSphere && (
        <motion.div animate={{ rotateZ: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
           <motion.div animate={{ rotateX: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute w-20 h-20 rounded-full border-2 border-[#C6A057] shadow-[0_0_15px_rgba(198,160,87,0.5)]" />
           <motion.div animate={{ rotateY: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute w-20 h-20 rounded-full border-2 border-[#F7F4EC]/20" />
           <div className="absolute w-2 h-2 bg-[#C6A057] rounded-full top-0 shadow-[0_0_10px_#C6A057]" />
        </motion.div>
      )}

      {isTarget && (
        <motion.div animate={{ rotateX: [40, 60, 40], rotateY: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
           <div className="absolute w-20 h-20 rounded-full border-2 border-dashed border-[#C6A057] shadow-[0_0_15px_rgba(198,160,87,0.4)]" style={{ transform: "translateZ(15px)" }} />
           <div className="absolute w-14 h-14 rounded-full border border-[#F7F4EC]/30" style={{ transform: "translateZ(-5px)" }} />
           <div className="absolute w-8 h-8 bg-[#C6A057]/20 rounded-full blur-md" style={{ transform: "translateZ(0px)" }} />
        </motion.div>
      )}

      {isPulse && (
        <motion.div animate={{ scale: [1, 1.1, 1], rotateZ: [0, 90, 180, 270, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
           <div className="absolute w-16 h-16 border-[3px] border-t-[#C6A057] border-b-[#C6A057] border-l-transparent border-r-transparent rounded-full shadow-[0_0_20px_rgba(198,160,87,0.4)]" />
           <motion.div animate={{ rotateZ: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute w-20 h-20 border-2 border-l-[#F7F4EC]/30 border-r-[#F7F4EC]/30 border-t-transparent border-b-transparent rounded-full" />
        </motion.div>
      )}

      {/* Center Icon */}
      <div className="relative z-10 text-white">
         {React.cloneElement(srv.icon as React.ReactElement<any>, { size: 36, strokeWidth: 1.5, className: "drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]" })}
      </div>
    </div>
  );
}

// True Dynamic 3D Tracking Card Component
function DynamicServiceCard({ srv, idx }: { srv: any; idx: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-150, 150], [15, -15]);
  const rotateY = useTransform(mouseXSpring, [-150, 150], [-15, 15]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      whileHover={{ y: -15, scale: 1.02 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ 
        rotateX, 
        rotateY, 
        transformStyle: "preserve-3d" 
      }}
      className="bg-[#0A192F]/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl group hover:bg-[#0A192F]/80 hover:border-[#C6A057]/50 hover:shadow-[0_0_40px_rgba(198,160,87,0.2)] relative flex flex-col h-full overflow-hidden transition-all duration-500"
    >
      {/* Glow Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#C6A057]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Number Watermark */}
      <div 
        className="absolute top-6 right-8 text-4xl font-extrabold text-white/5 group-hover:text-[#C6A057]/15 transition-colors duration-500 font-serif z-10 pointer-events-none" 
        style={{ transform: "translateZ(30px)" }}
      >
        {srv.id}
      </div>
      
      {/* Background Watermark Icon */}
      <div 
        className="absolute -bottom-6 -right-6 opacity-0 group-hover:opacity-[0.05] transition-all duration-700 pointer-events-none z-0 text-white" 
        style={{ transform: "translateZ(15px) rotate(-12deg) scale(1.2)" }}
      >
         {React.cloneElement(srv.icon as React.ReactElement<any>, { size: 140, strokeWidth: 1 })}
      </div>

      {/* 3D Geometric Model Box */}
      <div className="mb-10 mt-2 relative z-10 pointer-events-none flex" style={{ transform: "translateZ(50px)" }}>
         <Service3DModel srv={srv} />
      </div>

      <div className="relative z-10 pointer-events-none" style={{ transform: "translateZ(60px)" }}>
        <h3 className="font-extrabold text-white text-xl mb-3 group-hover:text-[#C6A057] transition-colors duration-300">{srv.title}</h3>
        <p className="text-[#F7F4EC]/60 text-sm leading-relaxed font-medium mb-8 flex-grow pr-4">{srv.desc}</p>
      </div>
      
      <div className="mt-auto relative z-10 pointer-events-none" style={{ transform: "translateZ(70px)" }}>
        <div className="inline-flex items-center space-x-2 text-sm font-bold text-white group-hover:text-[#C6A057] transition-colors duration-300">
          <span>Explore Service</span>
          <ArrowRight size={16} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/jobs')
      .then((res) => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setJobs(data.slice(0, 3));
        }
      })
      .catch((err) => {
        console.warn('API Server unreachable. Using client-side fallback list.', err);
        // Premium default client-side fallback jobs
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
      });
  }, []);

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO SECTION (Light Premium) */}
      <section className="relative min-h-[70vh] flex items-center bg-gradient-to-b from-[#F7F4EC] to-white pt-24 pb-12 px-6 overflow-hidden">
        {/* Light Mode Background Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#C6A057]/15 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#1B375F]/10 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10 -translate-y-12 md:-translate-y-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-block">
              <span className="text-xs font-bold tracking-[0.2em] text-[#C6A057] uppercase bg-[#C6A057]/10 border border-[#C6A057]/20 px-5 py-2 rounded-full">
                HYBRID RECRUITMENT PORTAL
              </span>
            </div>
            
            {/* Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1B375F] leading-[1.1] tracking-tight">
              Connecting <br />
              Companies With <br />
              The <span className="text-[#C6A057]">Right Talent</span>
            </h1>
            
            {/* Subtext */}
            <p className="text-[#1A1A1A]/80 text-sm md:text-base max-w-lg leading-relaxed font-medium">
              HireGrid helps companies find skilled and suitable talent according to their exact hiring requirements. We build elite teams that drive success.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 pt-4">
              <Link
                href="/employers"
                className="group relative px-8 py-4 bg-gradient-to-r from-[#C6A057] to-[#D4B572] text-[#0A192F] font-bold text-center rounded-xl shadow-[0_5px_15px_rgba(198,160,87,0.3)] hover:shadow-[0_8px_25px_rgba(198,160,87,0.5)] transition-all duration-300 flex items-center justify-center space-x-2 hover:-translate-y-1"
              >
                <span>Hire Talent</span>
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/jobs"
                className="px-8 py-4 bg-transparent border-2 border-[#1B375F] text-[#1B375F] font-bold text-center rounded-xl hover:bg-[#1B375F] hover:text-[#F7F4EC] transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Explore Opportunities</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Side 3D Continuous Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="hidden lg:flex justify-center items-center relative h-[450px]"
          >
            <div className="relative w-[400px] h-[400px] flex items-center justify-center">
              
              {/* Outer Orbital Ring 1 */}
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-[380px] h-[380px] rounded-full border-[2px] border-[#C6A057]/60 shadow-[0_0_15px_rgba(198,160,87,0.2)]"
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-[#C6A057] rounded-full shadow-[0_0_12px_#C6A057] -translate-x-1/2 -translate-y-1/2" />
              </motion.div>
              
              {/* Inner Orbital Ring 2 */}
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-[300px] h-[300px] rounded-full border-[2px] border-[#1B375F]/30 shadow-[0_0_15px_rgba(27,55,95,0.1)]"
              >
                <div className="absolute bottom-0 right-1/4 w-2 h-2 bg-[#1B375F] rounded-full shadow-[0_0_10px_#1B375F]" />
                <div className="absolute top-1/4 left-0 w-2.5 h-2.5 bg-[#C6A057] rounded-full shadow-[0_0_10px_#C6A057]" />
              </motion.div>

              {/* 3D Gold Podium / Center Coin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56">
                 {/* Main Golden Circle */}
                 <div className="w-full h-full rounded-full bg-gradient-to-br from-[#D4B572] via-[#C6A057] to-[#8C6D31] p-1 shadow-[0_0_50px_rgba(198,160,87,0.3)] flex items-center justify-center relative overflow-hidden z-10">
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent rounded-full" />
                    <div className="w-[95%] h-[95%] rounded-full bg-[#0A192F] border-4 border-[#C6A057] flex items-center justify-center relative shadow-inner">
                      {/* Inner gold core */}
                      <div className="w-[70%] h-[70%] rounded-full bg-gradient-to-br from-[#C6A057] to-[#8C6D31] flex items-center justify-center shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)]">
                        <Users size={60} className="text-[#0A192F]" />
                      </div>
                    </div>
                 </div>

                 {/* 3D Podium Base */}
                 <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-64 h-12 bg-gradient-to-r from-[#8C6D31] via-[#D4B572] to-[#8C6D31] rounded-[100%] shadow-[0_20px_40px_rgba(0,0,0,0.8)] -z-10 border-b border-[#F7F4EC]/30" />
                 <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-72 h-16 bg-[#C6A057]/10 rounded-[100%] blur-2xl -z-20" />
              </div>

              {/* Floating Profile Card 1 */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 right-0 bg-[#0A192F]/80 backdrop-blur-md border border-[#C6A057]/30 p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center space-x-4 w-60 z-20"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C6A057] to-[#8C6D31] flex items-center justify-center text-[#0A192F] font-bold shadow-inner">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-[15px] text-white">John Doe</h4>
                  <p className="text-[12px] text-[#C6A057] font-medium">React Developer</p>
                </div>
              </motion.div>

              {/* Floating Profile Card 2 */}
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-0 bg-[#0A192F]/80 backdrop-blur-md border border-[#C6A057]/30 p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center space-x-4 w-60 z-20"
              >
                <div className="w-12 h-12 rounded-full bg-[#1B375F] border border-[#C6A057]/50 flex items-center justify-center text-[#F7F4EC] font-bold font-serif shadow-inner">
                  HG
                </div>
                <div>
                  <h4 className="font-bold text-[15px] text-white">Hafsa Gul</h4>
                  <p className="text-[12px] text-[#C6A057] font-medium">UI/UX Designer</p>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HOW HIREGRID WORKS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-[#C6A057] font-bold text-sm tracking-[0.2em] uppercase mb-3">Our Process</span>
          <div className="relative inline-flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1B375F] tracking-tight">How HireGrid Works</h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '60%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1.5 bg-[#C6A057] mt-4 rounded-full"
            />
          </div>
          <p className="text-[#1A1A1A]/70 mt-6 text-lg">We simplify the path to acquiring elite professionals by operating a seamless match workflow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Tell Us What You Need', desc: 'Companies share their exact hiring requirements and core skill needs.' },
            { step: '02', title: 'We Find The Right Talent', desc: 'HireGrid searches, screens and evaluates suitable elite candidates.' },
            { step: '03', title: 'We Match The Right Person', desc: 'Candidates are matched precisely based on skill, culture fit, and potential.' },
            { step: '04', title: 'Build Your Team', desc: 'Companies connect with the matched candidate and build high performance.' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-[#EAE5D9] p-8 rounded-2xl relative overflow-hidden group hover:border-[#C6A057] transition-colors duration-300"
            >
              <span className="absolute top-4 right-6 text-5xl font-extrabold text-[#C6A057]/10 group-hover:text-[#C6A057]/25 transition-colors duration-300">
                {item.step}
              </span>
              <h3 className="font-bold text-[#1B375F] text-lg mb-3 mt-4">{item.title}</h3>
              <p className="text-sm text-[#1A1A1A]/75 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. RECRUITMENT SERVICES */}
      {/* 3. RECRUITMENT SERVICES (Redesigned with 3D Models) */}
      <section className="bg-[#1B375F] py-16 px-6 relative overflow-hidden">
        {/* Decorative background blurs */}
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#C6A057]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#0A192F]/50 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center">
            <span className="text-[#C6A057] font-bold text-sm tracking-[0.2em] uppercase mb-4">Services</span>
            <div className="relative inline-flex flex-col items-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Our Recruitment Services</h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '60%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1.5 bg-[#C6A057] mt-5 rounded-full shadow-[0_0_15px_rgba(198,160,87,0.5)]"
              />
            </div>
            <p className="text-[#F7F4EC]/80 mt-6 text-base font-medium">End-to-end hiring solutions tailored to your business needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" style={{ perspective: '2000px' }}>
            {[
              { id: '01', icon: <Building strokeWidth={2} />, title: 'Software Companies', desc: 'Connecting top tier talent with leading software enterprises.' },
              { id: '02', icon: <Terminal strokeWidth={2} />, title: 'Programming', desc: 'Expert coders for your custom software development needs.' },
              { id: '03', icon: <Megaphone strokeWidth={2} />, title: 'Digital Agencies', desc: 'Creative professionals for cutting-edge digital marketing.' },
              { id: '04', icon: <Utensils strokeWidth={2} />, title: 'Food Marketing', desc: 'Specialized hiring for the food and beverage industry.' },
              { id: '05', icon: <Target strokeWidth={2} />, title: 'Product Manager', desc: 'Visionary product leaders to guide your next big launch.' },
              { id: '06', icon: <Briefcase strokeWidth={2} />, title: 'Executive Search', desc: 'Find visionary C-suite leaders for your organization.' },
              { id: '07', icon: <Globe strokeWidth={2} />, title: 'Remote Hiring', desc: 'Acquire top global talent with absolutely no boundaries.' },
              { id: '08', icon: <UserCheck strokeWidth={2} />, title: 'Talent Matching', desc: 'We connect you with the best-fit talent seamlessly.' }
            ].map((srv, idx) => (
              <DynamicServiceCard key={idx} srv={srv} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3.5. PREMIUM CANDIDATE MATCHING & CINEMATIC AD REEL SECTION */}
      <CandidateMatchSection />

      {/* 4. SPLIT CALLS TO ACTION */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Employers Panel */}
        <div className="bg-[#1B375F] text-[#F7F4EC] p-10 md:p-12 rounded-3xl flex flex-col justify-between items-start border border-white/5 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-[#C6A057]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4">
            <span className="text-[#C6A057] font-bold text-sm tracking-[0.2em] uppercase">For Employers</span>
            <div className="relative inline-block">
              <h3 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mt-2">Need The Right Person For Your Team?</h3>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '40%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1.5 bg-[#C6A057] mt-4 rounded-full"
              />
            </div>
            <p className="text-[#F7F4EC]/80 text-base max-w-md mt-6">
              Tell us what you are looking for and HireGrid will help you find suitable talent according to your requirements.
            </p>
          </div>
          <Link
            href="/employers"
            className="mt-8 px-6 py-3.5 bg-[#C6A057] text-[#1B375F] font-bold text-sm rounded-xl hover:bg-white transition-colors duration-300 flex items-center space-x-2"
          >
            <span>Find Your Talent</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Candidates Panel */}
        <div className="bg-white border border-[#EAE5D9] p-10 md:p-12 rounded-3xl flex flex-col justify-between items-start relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-[#1B375F]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-4 z-10 relative">
            <span className="text-[#C6A057] font-bold text-sm tracking-[0.2em] uppercase">For Candidates</span>
            <div className="relative inline-block">
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#1B375F] leading-tight tracking-tight mt-2">Ready For Your Next Opportunity?</h3>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '40%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1.5 bg-[#C6A057] mt-4 rounded-full"
              />
            </div>
            <p className="text-[#1A1A1A]/75 text-base max-w-md mt-6">
              Share your skills and profile with HireGrid and discover exceptional opportunities that match your potential.
            </p>
          </div>
          <Link
            href="/candidates"
            className="mt-8 px-6 py-3.5 bg-[#1B375F] text-[#F7F4EC] font-bold text-sm rounded-xl hover:bg-[#C6A057] transition-colors duration-300 flex items-center space-x-2"
          >
            <span>Explore Opportunities</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 5. DYNAMIC OPPORTUNITIES */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="text-[#C6A057] font-bold text-sm tracking-[0.2em] uppercase block mb-3">Openings</span>
            <div className="relative inline-block">
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#1B375F] tracking-tight">Latest Opportunities</h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '40%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1.5 bg-[#C6A057] mt-4 rounded-full"
              />
            </div>
          </div>
          <Link
            href="/jobs"
            className="mt-4 md:mt-0 font-semibold text-sm text-[#C6A057] hover:text-[#1B375F] transition-colors duration-300 flex items-center space-x-1"
          >
            <span>View All Jobs</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#EAE5D9] text-[#1A1A1A]/60 flex flex-col items-center justify-center">
            <Briefcase size={40} className="text-[#C6A057]/60 mb-2" />
            <p className="font-semibold text-[#1B375F]">No opportunities listed currently.</p>
            <p className="text-sm mt-1">Please start the backend database seeding script to see jobs.</p>
          </div>
        )}
      </section>
    </div>
  );
}
