'use client';

import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, UserCheck, Briefcase, Globe, Building, Terminal, Megaphone, Utensils, Target, Users } from 'lucide-react';
import Link from 'next/link';

// 3D Geometric Models based on Service Type
function Service3DModel({ srv }: { srv: any }) {
  const isCube = srv.id === '01' || srv.id === '06'; 
  const isSphere = srv.id === '03' || srv.id === '07'; 
  const isTarget = srv.id === '05' || srv.id === '08'; 
  const isPulse = srv.id === '02' || srv.id === '04'; 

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
      <div className="absolute inset-0 bg-gradient-to-br from-[#C6A057]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div 
        className="absolute top-6 right-8 text-4xl font-extrabold text-white/5 group-hover:text-[#C6A057]/15 transition-colors duration-500 font-serif z-10 pointer-events-none" 
        style={{ transform: "translateZ(30px)" }}
      >
        {srv.id}
      </div>
      
      <div 
        className="absolute -bottom-6 -right-6 opacity-0 group-hover:opacity-[0.05] transition-all duration-700 pointer-events-none z-0 text-white" 
        style={{ transform: "translateZ(15px) rotate(-12deg) scale(1.2)" }}
      >
         {React.cloneElement(srv.icon as React.ReactElement<any>, { size: 140, strokeWidth: 1 })}
      </div>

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

export default function ServicesPage() {
  const services = [
    { id: '01', icon: <Building strokeWidth={2} />, title: 'Software Companies', desc: 'Connecting top tier talent with leading software enterprises.' },
    { id: '02', icon: <Terminal strokeWidth={2} />, title: 'Programming', desc: 'Expert coders for your custom software development needs.' },
    { id: '03', icon: <Megaphone strokeWidth={2} />, title: 'Digital Agencies', desc: 'Creative professionals for cutting-edge digital marketing.' },
    { id: '04', icon: <Utensils strokeWidth={2} />, title: 'Food Marketing', desc: 'Specialized hiring for the food and beverage industry.' },
    { id: '05', icon: <Target strokeWidth={2} />, title: 'Product Manager', desc: 'Visionary product leaders to guide your next big launch.' },
    { id: '06', icon: <Briefcase strokeWidth={2} />, title: 'Executive Search', desc: 'Find visionary C-suite leaders for your organization.' },
    { id: '07', icon: <Globe strokeWidth={2} />, title: 'Remote Hiring', desc: 'Acquire top global talent with absolutely no boundaries.' },
    { id: '08', icon: <UserCheck strokeWidth={2} />, title: 'Talent Matching', desc: 'We connect you with the best-fit talent seamlessly.' }
  ];

  return (
    <main className="min-h-screen bg-[#0A192F] pt-40 pb-24 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-[#1B375F] to-transparent pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#C6A057]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#1B375F]/50 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <span className="text-[#C6A057] font-bold text-sm tracking-[0.2em] uppercase mb-4">Dedicated Solutions</span>
          <div className="relative inline-flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">Our Premium Services</h1>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '60%' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1.5 bg-[#C6A057] mt-6 rounded-full shadow-[0_0_20px_rgba(198,160,87,0.5)]"
            />
          </div>
          <p className="text-[#F7F4EC]/70 mt-8 text-lg font-medium">Explore our highly specialized, end-to-end recruitment pipelines designed exclusively to match elite professionals with visionary organizations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ perspective: '2000px' }}>
          {services.map((srv, idx) => (
            <DynamicServiceCard key={idx} srv={srv} idx={idx} />
          ))}
        </div>
        
        {/* Contact CTA */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-24 bg-gradient-to-br from-[#1B375F] to-[#0A192F] border border-[#C6A057]/30 p-12 rounded-3xl text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A057]/10 rounded-full blur-[80px]" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">Need a Custom Hiring Solution?</h2>
          <p className="text-[#F7F4EC]/70 text-lg mb-8 max-w-2xl mx-auto relative z-10">Our elite talent acquisition team is ready to build a tailor-made pipeline exclusively for your corporate needs.</p>
          <Link
             href="/contact"
             className="relative z-10 inline-flex items-center space-x-2 px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 bg-gradient-to-r from-[#C6A057] to-[#D4B572] text-[#0A192F] shadow-[0_0_20px_rgba(198,160,87,0.4)] hover:shadow-[0_0_30px_rgba(198,160,87,0.6)] hover:scale-105"
          >
             <span>Contact Our Team</span>
             <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
