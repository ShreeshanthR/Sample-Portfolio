import { motion } from 'motion/react';

export default function SectionHeader({ title, subtitle, label }: { title: string; subtitle?: string; label?: string }) {
  return (
    <div className="mb-16 md:mb-24">
      {label && (
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="polish-badge tracking-[0.4em] mb-4"
        >
          {label}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-8xl font-serif tracking-tighter mb-6 leading-[0.95]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="serif-italic text-brand-gray-400 text-xl md:text-2xl max-w-2xl leading-tight"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="h-[1px] bg-brand-gray-100 mt-12 origin-left"
      />
    </div>
  );
}
