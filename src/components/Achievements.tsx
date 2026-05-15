import { motion } from 'motion/react';

export default function Achievements() {
  const stats = [
    { label: "Projects", value: "02", suffix: "" },
    { label: "Hackathons", value: "01", suffix: "" },
    { label: "Certs", value: "05", suffix: "" },
    { label: "Years Exp", value: "01", suffix: "" },
  ];

  return (
    <section className="py-24 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="polish-card flex flex-wrap justify-between items-center gap-12 py-12 md:py-16 px-12 md:px-20"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left flex-1 min-w-[120px]">
              <p className="text-4xl md:text-6xl font-serif italic tracking-tighter text-brand-black mb-2">
                {stat.value}{stat.suffix}
              </p>
              <h4 className="polish-badge m-0">
                {stat.label}
              </h4>
              {i < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-brand-gray-100" />
              )}
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center px-4 font-sans text-[11px] uppercase tracking-widest text-brand-gray-400 font-bold">
          <p>&copy; 2026 Shreeshanth R</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-black transition-colors">GitHub</a>
            <a href="#" className="hover:text-brand-black transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-brand-black transition-colors">Twitter</a>
            <a href="#" className="hover:text-brand-black transition-colors">Email</a>
          </div>
        </div>
      </div>
    </section>
  );
}
