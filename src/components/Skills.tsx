import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

export default function Skills() {
  const skills = [
    { name: 'Python', percentage: 65 },
    { name: 'C Programming', percentage: 60 },
    { name: 'C++ Programming', percentage: 50 },
    { name: 'Web (HTML/CSS)', percentage: 40 },
  ];

  return (
    <section id="skills" className="py-24 md:py-40 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="Technical Stack" 
          label="Abilities" 
          subtitle="A specialized toolkit focused on software engineering and data science fundamentals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }: { skill: { name: string; percentage: number }; index: number; key?: string }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="polish-card flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 group"
    >
      <div className="relative w-32 h-32 mb-6">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="4"
            className="text-brand-gray-100"
          />
          <motion.circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: "easeOut" }}
            className="text-brand-black"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatedPercentage value={skill.percentage} delay={index * 100 + 300} />
        </div>
      </div>
      <h4 className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-brand-gray-400 transition-colors group-hover:text-brand-black line-clamp-1">
        {skill.name}
      </h4>
    </motion.div>
  );
}

function AnimatedPercentage({ value, delay }: { value: number; delay: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frameId = 0;
    let startTime: number | null = null;
    let hasAnimated = false;
    const duration = 1400;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated) return;
        hasAnimated = true;

        const animateValue = (time: number) => {
          if (startTime === null) startTime = time;
          const elapsed = Math.max(0, time - startTime - delay);
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          setDisplayValue(Math.round(value * eased));

          if (progress < 1) {
            frameId = requestAnimationFrame(animateValue);
          }
        };

        frameId = requestAnimationFrame(animateValue);
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [delay, value]);

  return (
    <span ref={ref} className="text-xl font-serif italic text-brand-black">
      {displayValue}%
    </span>
  );
}
