import React from 'react';
import { ShieldCheck, Target, Award, Compass } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-20">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#C6A057] font-semibold text-xs tracking-wider uppercase">About HireGrid</span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1B375F]">
          Connecting Elite Companies With Exceptional Talent
        </h1>
        <p className="text-lg text-[#1A1A1A]/75 leading-relaxed">
          HireGrid is a hybrid recruitment agency operating at the intersection of industry expertise and candidate matching.
        </p>
      </section>

      {/* Grid of mission / core principles */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-[#1B375F]">What Problem HireGrid Solves</h2>
          <p className="text-[#1A1A1A]/80 leading-relaxed">
            Finding qualified, competent individuals who fit seamlessly into corporate cultures is challenging and time-consuming. Traditional hiring methods rely on high-volume filtering which overlooks key traits.
          </p>
          <p className="text-[#1A1A1A]/80 leading-relaxed">
            HireGrid acts as a reliable filter. We receive custom guidelines directly from companies, carry out comprehensive screenings, evaluate portfolios, and provide only high-fit candidates.
          </p>
        </div>
        <div className="bg-[#1B375F] text-[#F7F4EC] p-8 md:p-12 rounded-3xl space-y-6 border border-white/5 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-[#C6A057]/10 rounded-full blur-2xl pointer-events-none" />
          <h3 className="text-2xl font-bold text-[#C6A057]">Our Core Mission</h3>
          <p className="text-sm leading-relaxed text-[#F7F4EC]/85">
            To empower companies by matching them with candidates who elevate performance, drive growth, and possess precise alignment with project needs.
          </p>
          <div className="h-[1px] bg-white/10" />
          <h3 className="text-2xl font-bold text-[#C6A057]">Our Vision</h3>
          <p className="text-sm leading-relaxed text-[#F7F4EC]/85">
            To set the industry standard for hybrid recruitment, merging software-driven skills assessment with expert recruitment consulting.
          </p>
        </div>
      </section>

      {/* Core values */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1B375F]">Why Stakeholders Trust Us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <Target className="text-[#C6A057]" size={24} />, title: 'Pinpoint Accuracy', desc: 'Candidates match 95%+ of core hiring parameters before being presented.' },
            { icon: <ShieldCheck className="text-[#C6A057]" size={24} />, title: 'Vetted Integrity', desc: 'Every portfolio and experience claim is verified by our hiring desk.' },
            { icon: <Compass className="text-[#C6A057]" size={24} />, title: 'Guided Transition', desc: 'We assist with candidate onboarding to facilitate seamless integration.' },
            { icon: <Award className="text-[#C6A057]" size={24} />, title: 'Student Bridges', desc: 'Unique pathways connecting top-performing graduates with core roles.' }
          ].map((val, idx) => (
            <div key={idx} className="bg-white border border-[#EAE5D9] p-6 rounded-2xl space-y-3">
              <div className="p-3 bg-[#F7F4EC] rounded-xl w-fit">{val.icon}</div>
              <h4 className="font-bold text-[#1B375F] text-base">{val.title}</h4>
              <p className="text-xs text-[#1A1A1A]/75 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
