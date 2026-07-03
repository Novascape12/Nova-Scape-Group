import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { triggerConsultationModal } from './ConsultationModal';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-navy">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070"
          alt="Corporate Building"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #C9A24A 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-20 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-8 rounded-full">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              Multi-Industry Consulting
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
              Transforming <br />
              <span className="text-gold italic font-serif">Knowledge</span> <br />
              into Prosperity
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed max-w-xl opacity-90">
              Nova Scape provides strategic multi-industry consulting to design your success through innovation and deep expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={() => triggerConsultationModal()}
                className="bg-gold hover:bg-white text-navy px-10 py-4.5 rounded-sm font-bold text-sm tracking-widest transition-all flex items-center justify-center gap-3 group shadow-xl hover:shadow-gold/20 cursor-pointer"
              >
                BOOK CONSULTATION
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <Link
                to="/services"
                className="border border-white/20 hover:border-gold hover:bg-gold/5 text-white px-10 py-4.5 rounded-sm font-bold text-sm tracking-widest transition-all flex items-center justify-center"
              >
                EXPLORE SERVICES
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 p-2 rounded-full bg-gradient-to-b from-gold to-gold/20 shadow-2xl overflow-hidden aspect-square w-full max-w-[500px] mx-auto">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/10">
                <img
                  src="https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg"
                  alt="Prem Kumar Gupta - Founder"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {/* Decorative Background Elements */}
            <div className="absolute -top-12 -right-12 w-72 h-72 bg-gold/10 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-gold/20 rounded-full blur-2xl -z-10" />
            
            <div className="absolute bottom-12 -right-6 bg-gold p-8 text-navy shadow-2xl z-20 transform hover:-translate-y-1 transition-transform cursor-default rounded-sm">
              <p className="text-sm font-black uppercase tracking-[0.2em] mb-1">Prem Kumar Gupta</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Founder & Managing Director</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold text-gold uppercase tracking-[0.4em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}
