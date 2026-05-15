import { motion, useScroll, useSpring } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Portfolio', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-black origin-left z-[1001]"
        style={{ scaleX }}
      />
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
          isScrolled ? 'bg-brand-bg/80 backdrop-blur-md py-4 border-b border-brand-gray-100' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-end items-center text-brand-black">
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            <ul className="flex space-x-8 items-center">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="font-sans text-[11px] uppercase tracking-widest font-bold hover:text-brand-gray-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            
            <div className="flex items-center space-x-3 pl-8 border-l border-brand-gray-100">
               <div className="w-2.5 h-2.5 bg-[#00FF00] rounded-full shadow-[0_0_8px_rgba(0,255,0,0.5)]"></div>
               <span className="text-[10px] uppercase tracking-widest font-bold text-brand-gray-500">Internship Ready</span>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-brand-bg border-b border-brand-gray-100 md:hidden overflow-hidden"
            >
              <ul className="flex flex-col items-center py-10 space-y-6">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-sans text-xs uppercase tracking-[0.3em] font-bold"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

import { AnimatePresence } from 'motion/react';
