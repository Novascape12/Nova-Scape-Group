import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Home as HomeIcon, 
  Building2, 
  TrendingUp, 
  Globe, 
  GraduationCap, 
  HeartPulse, 
  Landmark,
  Cpu,
  Coffee,
  ArrowRight,
  Code,
  Server,
  Brain
} from 'lucide-react';

// Custom-styled SVG background frames with Lucide icons nested inside
const CustomIconFrame = ({ type, children }: { type: string, children: React.ReactNode }) => {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ease-out">
      {/* Outer spinning or rotating geometric background SVG */}
      <svg className="absolute inset-0 w-full h-full text-gold/20 group-hover:text-gold/40 transition-colors duration-500" viewBox="0 0 100 100" fill="none">
        {type === 'astrology' && (
          <>
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="animate-[spin_40s_linear_infinite]" />
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
            <circle cx="50" cy="12" r="2" fill="currentColor" />
            <circle cx="50" cy="88" r="2" fill="currentColor" />
            <circle cx="12" cy="50" r="2" fill="currentColor" />
            <circle cx="88" cy="50" r="2" fill="currentColor" />
          </>
        )}
        {type === 'vastu' && (
          <>
            <rect x="10" y="10" width="80" height="80" stroke="currentColor" strokeWidth="1" />
            <polygon points="50,10 90,50 50,90 10,50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
            <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1" />
            <line x1="10" y1="10" x2="90" y2="90" stroke="currentColor" strokeWidth="0.5" />
            <line x1="90" y1="10" x2="10" y2="90" stroke="currentColor" strokeWidth="0.5" />
          </>
        )}
        {type === 'architecture' && (
          <>
            <rect x="5" y="5" width="90" height="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
            <path d="M 5,20 L 95,20 M 5,40 L 95,40 M 5,60 L 95,60 M 5,80 L 95,80" stroke="currentColor" strokeWidth="0.25" />
            <path d="M 20,5 L 20,95 M 40,5 L 40,95 M 60,5 L 60,95 M 80,5 L 80,95" stroke="currentColor" strokeWidth="0.25" />
            <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="50,12 88,50 50,88 12,50" stroke="currentColor" strokeWidth="0.5" />
          </>
        )}
        {type === 'finance' && (
          <>
            {/* Fibonacci-like spiral concentric arcs */}
            <path d="M 50,50 A 10,10 0 0,1 40,50 A 20,20 0 0,1 60,50 A 30,30 0 0,1 20,50 A 40,40 0 0,1 80,50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <line x1="10" y1="90" x2="90" y2="10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 2" />
            <circle cx="90" cy="10" r="3" fill="currentColor" />
          </>
        )}
        {type === 'marketing' && (
          <>
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="50" cy="50" rx="35" ry="12" stroke="currentColor" strokeWidth="0.75" />
            <ellipse cx="50" cy="50" rx="12" ry="35" stroke="currentColor" strokeWidth="0.75" />
            <circle cx="50" cy="15" r="2.5" fill="currentColor" />
            <circle cx="50" cy="85" r="2.5" fill="currentColor" />
            <circle cx="15" cy="50" r="2.5" fill="currentColor" />
            <circle cx="85" cy="50" r="2.5" fill="currentColor" />
          </>
        )}
        {type === 'education' && (
          <>
            <polygon points="50,5 93,30 50,55 7,30" stroke="currentColor" strokeWidth="1" />
            <path d="M 25,41.5 L 25,75 C 25,85 75,85 75,75 L 75,41.5" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="50" cy="30" r="25" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3" />
          </>
        )}
        {type === 'wellness' && (
          <>
            {/* Elegant double lotus / circular waves outline */}
            <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.75" />
            <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="1" />
            <path d="M 50,8 A 42,42 0 0,0 8,50" stroke="currentColor" strokeWidth="0.5" />
            <path d="M 50,92 A 42,42 0 0,0 92,50" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="26" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          </>
        )}
        {type === 'realestate' && (
          <>
            {/* Isometric grid lines */}
            <polygon points="50,10 90,33 90,77 50,90 10,77 10,33" stroke="currentColor" strokeWidth="1" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" />
            <line x1="10" y1="33" x2="90" y2="77" stroke="currentColor" strokeWidth="0.5" />
            <line x1="10" y1="77" x2="90" y2="33" stroke="currentColor" strokeWidth="0.5" />
          </>
        )}
        {type === 'tech' && (
          <>
            {/* Tech hexagonal/circuit board node backing */}
            <polygon points="50,8 86,29 86,71 50,92 14,71 14,29" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 1" />
            <circle cx="50" cy="8" r="2.5" fill="currentColor" />
            <circle cx="86" cy="29" r="2.5" fill="currentColor" />
            <circle cx="86" cy="71" r="2.5" fill="currentColor" />
            <circle cx="14" cy="71" r="2.5" fill="currentColor" />
          </>
        )}
        {type === 'hospitality' && (
          <>
            {/* Luxury crest shield shape */}
            <path d="M 20,10 L 80,10 C 80,10 90,45 50,90 C 10,45 20,10 20,10 Z" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="40" r="25" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" />
          </>
        )}
      </svg>

      {/* Embedded Lucide Icon */}
      <div className="relative z-10 text-navy group-hover:text-gold transition-colors duration-300">
        {children}
      </div>
    </div>
  );
};

const divisions = [
  {
    title: "Astrology & Numerology",
    type: "astrology",
    icon: <Sparkles className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Deep cosmic charting, planetary transit audits, and brand/numerological naming to optimize life and business paths."
  },
  {
    title: "Vastu Consulting",
    type: "vastu",
    icon: <HomeIcon className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Residential, commercial, and industrial energy diagnostics and non-demolition remedial balancing."
  },
  {
    title: "Architecture & Interior Design",
    type: "architecture",
    icon: <Building2 className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Bespoke spatial environments blending luxury aesthetics and functional blueprints with Vastu guidelines."
  },
  {
    title: "Financial Consulting",
    type: "finance",
    icon: <TrendingUp className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Strategic asset planning, tax optimization strategies, and professional derivatives & options hedging mentoring."
  },
  {
    title: "Digital Marketing",
    type: "marketing",
    icon: <Globe className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "High-ROI meta/google campaigns, technical search engine optimization (SEO), and automated client lead funnels."
  },
  {
    title: "Education Academy",
    type: "education",
    icon: <GraduationCap className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Certified stock market trading workshops, student executive camps, and psychometric career trajectory counseling."
  },
  {
    title: "Health & Wellness",
    type: "wellness",
    icon: <HeartPulse className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Workspace stress-mitigation audits, corporate mindfulness seminars, and custom metabolic wellness plans."
  },
  {
    title: "Real Estate Consulting",
    type: "realestate",
    icon: <Landmark className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Secure property selection, independent valuation audits, and legal title trace municipal inspections."
  },
  {
    title: "Hospitality Management",
    type: "hospitality",
    icon: <Coffee className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Resort standard operating procedures, luxury guest satisfaction checklists, and menu margin optimization."
  },
  {
    title: "IT & Software Engineering",
    type: "tech",
    icon: <Cpu className="text-navy group-hover:text-gold transition-colors" size={26} />,
    description: "Bespoke SaaS web portals, premium mobile apps, multi-cloud structural alignments, and custom AI agents."
  }
];

export default function Divisions() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      scale: 0.96 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 14,
        mass: 1
      }
    }
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative backing gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full"
          >
            Our Divisions
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl md:text-5xl font-extrabold text-navy dark:text-white tracking-tight"
          >
            Multi-Disciplinary Expertise
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-gray-500 dark:text-slate-300 mt-4 max-w-2xl mx-auto text-base"
          >
            Nova Scape bridges traditional wisdom, custom architecture, dynamic financial advisory, and cutting-edge software engineering under MD Prem Kumar Gupta.
          </motion.p>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8 rounded-full origin-center" 
          />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {divisions.map((division, index) => {
            const targetUrl = division.type === 'tech' ? "/services?show-it=true" : `/services?service=${division.type}`;
            return (
              <motion.div
                key={division.title}
                variants={cardVariants}
                whileHover={{ 
                  y: -8, 
                  scale: 1.025,
                  transition: { type: "spring", stiffness: 350, damping: 18 }
                }}
                className="bg-white dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 shadow-[0_10px_30px_-15px_rgba(11,31,59,0.05)] hover:shadow-[0_20px_45px_-10px_rgba(201,162,74,0.12)] hover:border-gold/30 dark:hover:border-gold/30 transition-all duration-500 group relative flex flex-col h-full overflow-hidden"
                id={`division-card-${division.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Link to={targetUrl} className="p-6 flex flex-col h-full justify-between focus:outline-none">
                  <div>
                    {/* Visual Icon Container with Custom SVGs */}
                    <div className="mb-5 flex justify-start">
                      <CustomIconFrame type={division.type}>
                        {division.icon}
                      </CustomIconFrame>
                    </div>
                    
                    <h3 className="text-base font-extrabold text-navy dark:text-white mb-2.5 group-hover:text-gold transition-colors duration-300">
                      {division.title}
                    </h3>
                    
                    <p className="text-gray-500 dark:text-slate-300 text-xs leading-relaxed mb-6 font-medium">
                      {division.description}
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-navy dark:text-slate-200 group-hover:text-gold transition-colors mt-auto border-t border-gray-50 dark:border-slate-800/80 pt-4"
                  >
                    EXPLORE DETAILS <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
