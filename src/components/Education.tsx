import React from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

export default function Education() {
  const educationData = [
    {
      institution: "Saveetha Engineering College",
      degree: "Bachelor of Engineering (B.E)",
      department: "Computer Science Engineering",
      year: "1st Year",
      details: "CGPA: 8.0/10",
      type: "College"
    }
  ];

  return (
    <section id="education" className="py-24 md:py-40 px-6 max-w-7xl mx-auto overflow-hidden">
      <SectionHeader 
        title="Academic Journey" 
        label="Timeline" 
        subtitle="Foundational engineering studies at leading institutions."
      />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 top-0 h-full w-[1px] bg-brand-gray-200 -translate-x-1/2 hidden md:block" />

        <div className="space-y-12 md:space-y-0">
          {educationData.map((item, i) => (
            <EducationItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationItem({ item, index }: { item: any; index: number; key?: any }) {
  const isEven = index % 2 === 0;

  return (
    <div className={`flex flex-col md:flex-row items-center justify-between w-full mb-8 md:mb-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
      <div className="hidden md:block w-5/12" />
      
      <div className="z-10 bg-brand-black w-3 h-3 rounded-full hidden md:block border-4 border-brand-bg shadow-[0_0_0_1px_rgba(255,255,255,0.1)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-5/12 polish-card group"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-brand-bg text-[10px] uppercase tracking-widest text-brand-gray-500 font-bold mb-6 group-hover:bg-brand-black group-hover:text-brand-bg transition-colors">
          {item.year}
        </span>
        <h3 className="text-3xl font-serif italic mb-2 tracking-tight">{item.institution}</h3>
        <p className="polish-badge mb-8">{item.degree}</p>
        
        <div className="space-y-4 pt-6 border-t border-brand-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-[11px] uppercase tracking-widest text-brand-gray-400 font-bold">Department</span>
            <span className="text-xs font-sans font-semibold text-brand-black">{item.department}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] uppercase tracking-widest text-brand-gray-400 font-bold">Achievement</span>
            <span className="text-xs font-sans font-semibold text-brand-black">{item.details}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
