import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 border-t border-brand-gray-100 bg-brand-bg px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
          <h2 className="text-4xl font-serif italic tracking-tighter">Shreeshanth R</h2>
          <p className="text-brand-gray-500 font-sans text-xs uppercase tracking-widest max-w-[200px]">
             Designed for impact, coded for excellence.
          </p>
        </div>

        <div className="hidden md:block">
           <motion.button
             onClick={scrollToTop}
             whileHover={{ y: -5 }}
             className="w-20 h-20 rounded-full border border-brand-gray-200 flex flex-col items-center justify-center text-[10px] uppercase tracking-tighter font-bold"
           >
             <span className="mb-2">Top</span>
             <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M1 6L6 1L11 6M6 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
             </svg>
           </motion.button>
        </div>

        <div className="flex flex-col md:items-end text-center md:text-right space-y-4">
          <div className="space-x-8 text-xs font-sans uppercase tracking-[0.2em] font-bold">
            <a href="#" className="hover:text-brand-gray-400">Privacy</a>
            <a href="#" className="hover:text-brand-gray-400">Terms</a>
            <a href="#" className="hover:text-brand-gray-400">License</a>
          </div>
          <p className="text-brand-gray-400 font-sans text-[10px] uppercase tracking-widest mt-4">
            &copy; {currentYear} Shreeshanth R. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
