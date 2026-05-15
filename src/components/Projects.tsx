import React from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { ExternalLink, Github } from 'lucide-react';
import routeAiImage from '../assets/routeai.jpg';

export default function Projects() {
  const projects = [
    {
      title: "RouteAI",
      description: "AI-powered smart navigation and road safety platform designed to make travel safer, faster, and more efficient using real-time traffic analysis and accident detection.",
      tech: ["Python", "Flask", "AI/ML", "Google Maps API", "Firebase"],
      image: routeAiImage,
      github: "https://github.com/ShreeshanthR/DevX-Hackathon",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 md:py-40 px-6 max-w-7xl mx-auto overflow-hidden">
      <SectionHeader 
        title="Curated Work" 
        label="Gallery" 
        subtitle="A collection of technical experiments and high-impact digital products."
      />

      <div className="space-y-32">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any; index: number; key?: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-brand-white text-brand-black rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-0"
    >
      <div className="md:col-span-7 overflow-hidden order-last md:order-first">
        <motion.div
           whileHover={{ scale: 1.05 }}
           transition={{ duration: 0.8 }}
           className="aspect-[16/10] overflow-hidden"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700"
          />
        </motion.div>
      </div>

      <div className="md:col-span-5 p-8 md:p-12 flex flex-col justify-center space-y-6">
        <div>
          <p className="polish-badge text-brand-black/50 mb-4">Featured Project</p>
          <h3 className="text-4xl md:text-5xl font-serif italic mb-4">{project.title}</h3>
          <p className="text-brand-black/70 text-sm leading-relaxed font-sans line-clamp-4">
            {project.description}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t: string) => (
            <span key={t} className="text-[9px] uppercase tracking-widest bg-brand-black/10 px-3 py-1.5 rounded-md font-bold">
              {t}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-6 pt-6 pt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-brand-black font-sans text-xs uppercase tracking-widest font-bold hover:text-brand-black/60 transition-colors"
          >
            <Github size={16} /> Source
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-brand-black font-sans text-xs uppercase tracking-widest font-bold hover:text-brand-black/60 transition-colors"
          >
            <ExternalLink size={16} /> Live
          </a>
        </div>
      </div>
    </motion.div>
  );
}
