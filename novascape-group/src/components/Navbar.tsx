import { Link } from 'react-router-dom';
import { Menu, X, Phone, Facebook, Instagram, Linkedin, Youtube, Mail, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { triggerConsultationModal } from './ConsultationModal';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Sync with document element on mount
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <>
      <div className="bg-[#071529] border-b border-white/5 py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">
          <div className="flex items-center gap-6">
            <a href="tel:+917091674769" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={12} /> +91 70916 74769
            </a>
            <a href="mailto:info@novascape.com" className="flex items-center gap-2 hover:text-gold transition-colors lowercase tracking-normal font-medium">
              <Mail size={12} /> info@novascape.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/30 mr-2">Follow Us:</span>
            <a href="#" className="hover:text-gold transition-colors"><Linkedin size={12} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Instagram size={12} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Youtube size={12} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Facebook size={12} /></a>
          </div>
        </div>
      </div>
      <nav className="bg-navy/95 backdrop-blur-md text-white sticky top-0 z-50 shadow-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gold rounded-sm flex items-center justify-center font-serif text-2xl font-bold text-navy shadow-lg group-hover:bg-white transition-colors">
                NS
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tighter text-gold group-hover:text-white transition-colors leading-none uppercase">Nova Scape</span>
                <span className="text-[8px] tracking-[0.3em] font-bold text-white/60 group-hover:text-gold transition-colors uppercase">Multi-Industry Consulting</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-xs font-bold uppercase tracking-widest hover:text-gold transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full" />
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-gold/30 bg-gold/5 text-gold hover:bg-gold hover:text-navy transition-all duration-300 shadow-md flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 group/theme"
              aria-label="Toggle Theme"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Sun size={16} className="group-hover/theme:rotate-90 transition-transform duration-500" />
              ) : (
                <Moon size={16} className="group-hover/theme:-rotate-12 transition-transform duration-500" />
              )}
            </button>
            <button
              onClick={() => triggerConsultationModal()}
              className="bg-gold hover:bg-white text-navy px-6 py-2.5 rounded-sm font-bold text-xs tracking-widest transition-all transform hover:-translate-y-0.5 shadow-lg active:translate-y-0 cursor-pointer"
            >
              BOOK CONSULTATION
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-gold/20 bg-gold/5 text-gold hover:bg-gold hover:text-navy transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium hover:bg-white/5 hover:text-gold rounded-md"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 px-3 flex items-center justify-between border-t border-white/10 my-4">
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">Theme Mode</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 text-gold hover:bg-gold hover:text-navy transition-all text-xs font-bold uppercase tracking-wider"
                >
                  {isDark ? (
                    <>
                      <Sun size={14} /> Light
                    </>
                  ) : (
                    <>
                      <Moon size={14} /> Dark
                    </>
                  )}
                </button>
              </div>
              <div className="pt-2 px-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    triggerConsultationModal();
                  }}
                  className="block w-full text-center bg-gold text-navy px-6 py-3 rounded-sm font-bold text-sm cursor-pointer"
                >
                  BOOK CONSULTATION
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}
