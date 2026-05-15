import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import profilePhoto from '../assets/profile-photo.jpeg';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-16 md:pt-20 pb-8 px-6 overflow-hidden bg-brand-bg">
      {/* Background patterns - more subtle */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-70"
        style={{
          background:
            'linear-gradient(120deg, transparent 0%, rgba(0,255,170,0.08) 28%, transparent 43%, rgba(120,170,255,0.07) 66%, transparent 100%)',
          backgroundSize: '220% 220%',
        }}
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute left-0 right-0 top-24 h-px bg-gradient-to-r from-transparent via-[#00ffaa]/40 to-transparent pointer-events-none"
        animate={{ opacity: [0.2, 0.8, 0.2], scaleX: [0.65, 1, 0.65] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-5xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <span className="polish-badge tracking-[0.4em]">Current Focus: Learning & Building</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-block relative"
        >
          <div className="w-52 h-64 2xl:w-64 2xl:h-80 overflow-hidden rounded-[24px] border border-[#00ffaa]/20 p-3 bg-brand-white shadow-[0_0_45px_rgba(0,255,170,0.08)]">
            <img
              src={profilePhoto}
              alt="Shreeshanth R"
              className="w-full h-full object-cover object-[center_28%] rounded-[16px] transition-all duration-700"
            />
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute top-1/2 -translate-y-1/2 lg:-left-56 xl:-left-64 bg-brand-white px-8 py-5 rounded-[24px] border border-brand-gray-100 hidden lg:block shadow-sm"
          >
            <p className="polish-badge mb-1">Residence</p>
            <p className="text-brand-black text-sm font-sans font-semibold">Chennai, India</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute top-1/2 -translate-y-1/2 lg:-right-56 xl:-right-64 bg-brand-white px-8 py-5 rounded-[24px] border border-brand-gray-100 hidden lg:block shadow-sm"
          >
            <p className="polish-badge mb-1">Availability</p>
            <p className="flex items-center gap-3 text-brand-black text-sm font-sans font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FF00] shadow-[0_0_10px_rgba(0,255,0,0.5)]"></span> Open to Internships
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h1 className="text-6xl lg:text-8xl 2xl:text-9xl font-serif text-brand-black tracking-tighter leading-[0.9] mb-4">
            Shreeshanth R
          </h1>
          <p className="serif-italic text-xl lg:text-2xl 2xl:text-3xl text-brand-black opacity-70 mb-6">
            1st Year CSE Student & Creative Developer
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              className="px-10 py-4 bg-brand-black text-brand-bg text-xs uppercase tracking-widest font-bold rounded-full transition-all shadow-[0_0_28px_rgba(0,255,170,0.16)]"
            >
              Hire Me
            </motion.a>
            <motion.a
              href="mailto:shreeshanth257@gmail.com"
              whileHover={{ scale: 1.05 }}
              className="px-10 py-4 border border-brand-black text-brand-black text-xs uppercase tracking-widest font-bold rounded-full transition-all"
            >
              Email Me
            </motion.a>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: [0.65, 1, 0.65], y: [0, 6, 0] }}
          transition={{ delay: 1.8, duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-6 inline-flex flex-col items-center gap-2 text-brand-gray-400 hover:text-brand-black transition-colors"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-sans font-bold">Discover</span>
          <ChevronDown size={14} />
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 flex justify-center space-x-10"
        >
          <SocialLink href="https://github.com/ShreeshanthR" icon={<Github size={18} />} label="GitHub" />
          <SocialLink href="www.linkedin.com/in/shreeshanth-r-7a6512370" icon={<Linkedin size={18} />} label="LinkedIn" />
          <SocialLink href="mailto:shreeshanth257@gmail.com" icon={<Mail size={18} />} label="Email" />
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      aria-label={label}
      className="text-brand-gray-500 hover:text-brand-black transition-colors"
    >
      {icon}
    </motion.a>
  );
}
