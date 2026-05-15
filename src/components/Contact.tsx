import { motion } from 'motion/react';
import React, { useState } from 'react';
import SectionHeader from './SectionHeader';
import { Mail, Phone, Linkedin, Github, Instagram, Twitter, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <section id="contact" className="py-24 md:py-40 px-6 max-w-7xl mx-auto overflow-hidden">
      <SectionHeader 
        title="Let's Connect" 
        label="Communication" 
        subtitle="Open for internships, student opportunities, collaborations, and technical discussions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="grid grid-cols-1 gap-4">
            <ContactInfo 
              icon={<Mail size={20} />} 
              label="Email" 
              value="shreeshanth257@gmail.com" 
              href="mailto:shreeshanth257@gmail.com"
            />
            <ContactInfo 
              icon={<Phone size={20} />} 
              label="Phone" 
              value="+91 8667352439" 
              href="tel:+918667352439"
            />
            <ContactInfo 
              icon={<Github size={20} />} 
              label="Github" 
              value="github.com/ShreeshanthR" 
              href="https://github.com/ShreeshanthR"
            />
          </div>

          <div className="pt-8 flex gap-4">
             <SocialCircle icon={<Linkedin size={18} />} href="www.linkedin.com/in/shreeshanth-r-7a6512370" />
             <SocialCircle icon={<Instagram size={18} />} href="https://www.instagram.com/shreeshanth_05?igsh=MTRjemY2MHJ2ZW1idQ==" />
             <SocialCircle icon={<Twitter size={18} />} href="#" />
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="polish-card flex items-center justify-between"
          >
            <div>
              <p className="polish-badge mb-1">Inquiry Status</p>
              <p className="text-brand-black font-sans text-sm font-semibold">Open to Internships</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-[#00FF00] shadow-[0_0_10px_rgba(0,255,0,0.5)]" />
          </motion.div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="polish-card shadow-lg space-y-10"
        >
          <div className="space-y-3">
            <h3 className="text-3xl font-serif italic tracking-tight text-brand-black">Send a Message</h3>
            <p className="text-brand-gray-400 font-sans text-sm">I typically respond within 24 hours.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1">
              <p className="polish-badge">Full Name</p>
              <input 
                type="text" 
                placeholder="Ex. John Doe"
                className="w-full bg-transparent border-b border-brand-gray-100 py-4 focus:outline-none focus:border-brand-black transition-all font-sans text-sm"
              />
            </div>
            <div className="space-y-1">
              <p className="polish-badge">Email Address</p>
              <input 
                type="email" 
                placeholder="Ex. name@company.com"
                className="w-full bg-transparent border-b border-brand-gray-100 py-4 focus:outline-none focus:border-brand-black transition-all font-sans text-sm"
              />
            </div>
            <div className="space-y-1">
              <p className="polish-badge">Project Scope</p>
              <textarea 
                rows={3}
                placeholder="Tell me about your project or inquiry..."
                className="w-full bg-transparent border-b border-brand-gray-100 py-4 focus:outline-none focus:border-brand-black transition-all font-sans text-sm resize-none"
              ></textarea>
            </div>
            
            <motion.button
              whileHover={{ gap: '20px', backgroundColor: '#e5e5e5' }}
              className="flex items-center gap-4 bg-brand-black text-brand-bg px-10 py-5 rounded-full font-sans text-xs uppercase tracking-[0.2em] font-bold w-full justify-center transition-all mt-8"
            >
              Dispatch Inquiry <ArrowRight size={14} />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a href={href} className="group flex items-center gap-6 hover:translate-x-2 transition-all duration-300">
      <div className="w-12 h-12 rounded-full border border-brand-gray-100 flex items-center justify-center text-brand-gray-400 group-hover:bg-brand-black group-hover:text-brand-bg group-hover:border-brand-black transition-all">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-brand-gray-400 font-bold mb-1">{label}</p>
        <p className="text-brand-black font-sans font-medium">{value}</p>
      </div>
    </a>
  );
}

function SocialCircle({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1, backgroundColor: '#fff', color: '#000' }}
      className="w-14 h-14 rounded-full border border-brand-gray-200 flex items-center justify-center text-brand-gray-400 transition-all duration-300"
    >
      {icon}
    </motion.a>
  );
}
