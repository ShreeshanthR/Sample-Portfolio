import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-40 px-6 max-w-7xl mx-auto overflow-hidden">
      <SectionHeader 
        title="About Me" 
        label="Profile" 
        subtitle="A closer look at how I learn, build, and turn technical ideas into useful products."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
        <div className="md:col-span-1 hidden md:block border-r border-brand-gray-100 h-fit pr-4">
          <p className="vertical-text text-[10px] uppercase tracking-[0.4em] text-brand-gray-400 font-bold transform -rotate-180 py-4 h-[200px]" style={{ writingMode: 'vertical-rl' }}>
            Bio / 2026 / SR
          </p>
        </div>

        <div className="md:col-span-11 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl text-brand-black leading-tight font-serif italic"
            >
              "I am a 1st year CSE student at Saveetha Engineering College, focused on learning deeply, building consistently, and creating technology that solves real problems."
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-brand-gray-500 leading-relaxed font-sans text-lg"
            >
              I enjoy the point where logic, design, and curiosity meet. Most of my energy goes into strengthening programming fundamentals, exploring AI and machine learning, and shaping early ideas into working prototypes like RouteAI.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-brand-gray-500 leading-relaxed font-sans text-lg"
            >
              I like projects that force me to think clearly: understanding the problem, breaking it down, testing the simplest version, and improving it until it feels useful and reliable.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="polish-card"
              >
                <p className="polish-badge">Vision</p>
                <p className="text-brand-black text-sm leading-6 font-medium">
                  Build useful technology with strong fundamentals, clear thinking, and practical impact.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="polish-card"
              >
                <p className="polish-badge">Experience</p>
                <p className="text-brand-black text-sm leading-6 font-medium">
                  Hands-on with Python, C/C++, web fundamentals, and early AI/ML experiments.
                </p>
              </motion.div>
            </div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="polish-card space-y-8"
            >
              <div>
                <p className="polish-badge">Interests</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {['AI', 'Physics', 'Math', 'Innovation', 'ML', 'Product Thinking'].map((interest, i) => (
                    <span key={i} className="px-5 py-2 bg-brand-bg rounded-full text-[11px] uppercase tracking-widest text-brand-black font-bold">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-8 border-t border-brand-gray-100">
                <p className="polish-badge">Current Focus</p>
                <p className="text-brand-gray-500 leading-relaxed font-sans text-sm">
                  Strengthening data structures, programming logic, and deep learning basics while building projects that connect software with real-world use cases.
                </p>
              </div>
              <div className="pt-8 border-t border-brand-gray-100">
                <p className="polish-badge">Academic Status</p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-xs uppercase tracking-[0.25em] text-brand-gray-400 font-bold">CGPA</span>
                  <span className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight leading-none text-brand-black">8.0</span>
                  <span className="text-sm text-brand-gray-400 font-semibold">/10</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
