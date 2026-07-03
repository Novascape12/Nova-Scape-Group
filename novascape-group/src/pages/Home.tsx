import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Hero from '../components/Hero';
import Divisions from '../components/Divisions';
import WaveDivider from '../components/WaveDivider';
import FeaturedProjects from '../components/FeaturedProjects';
import ReachMap from '../components/ReachMap';
import LeadershipTeam from '../components/LeadershipTeam';
import { CheckCircle2, Quote, Star, Award, Users, Briefcase, ArrowRight, Sparkles, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { triggerConsultationModal } from '../components/ConsultationModal';

const stats = [
  { label: 'Successful Consultations', value: '5000+', icon: <Users className="text-gold" size={24} /> },
  { label: 'Years of Experience', value: '10+', icon: <Award className="text-gold" size={24} /> },
  { label: 'Divisions', value: '10', icon: <Briefcase className="text-gold" size={24} /> },
  { label: 'Client Satisfaction', value: '99%', icon: <Star className="text-gold" size={24} /> },
];

interface Testimonial {
  name: string;
  role: string;
  company?: string;
  industry: string;
  category: 'spatial' | 'business' | 'tech';
  headline: string;
  content: string;
  rating: number;
  metric: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Aditya Vardhan',
    role: 'Founder',
    company: 'Vardhan Tech',
    industry: 'Astrology & Numerology',
    category: 'spatial',
    headline: 'Aligned Destiny Chart & Brand Naming Success',
    content: 'Consulting with Nova Scape for our brand name numerology and the natal transit audit changed our perspective completely. We launched our fintech startup on the exact auspicious Muhurata they identified, and we hit our quarterly targets within 3 weeks!',
    rating: 5,
    metric: 'Target Hit in 3 Weeks'
  },
  {
    name: 'Sanjana Roy',
    role: 'Director',
    company: 'Pristine Wellness',
    industry: 'Vastu Consulting',
    category: 'spatial',
    headline: 'Energy Diagnostics & Non-Demolition Grid Work',
    content: 'Our headquarters was experiencing severe team blockages and stagnant energy. Nova Scape conducted an energy diagnostic audit and set up brass and copper wire balancing grids without tearing down any walls. Productivity increased by 40% in just a month!',
    rating: 5,
    metric: '+40% Team Productivity'
  },
  {
    name: 'Anjali Verma',
    role: 'Premium Villa Owner',
    company: 'Luxury Residence',
    industry: 'Architecture & Design',
    category: 'spatial',
    headline: 'Bespoke Spatial Design Blending Vastu & Modernity',
    content: 'The structural drafting and 3D architectural renders were flawless. They merged absolute aesthetic elegance with high-integrity materials and precise space planning. Our home feels like a calm, luxurious, and peaceful sanctuary.',
    rating: 5,
    metric: 'Vastu Villa Design'
  },
  {
    name: 'Vikram Singh',
    role: 'High-Net-Worth Investor',
    company: 'Private Wealth',
    industry: 'Financial Consulting',
    category: 'business',
    headline: 'Portfolio Restructuring & Options Hedging Mastery',
    content: 'Their financial consulting team helped restructure my portfolio, aligning assets with high-yield mutual funds and equity models. The options hedging training minimized my downside risk during high-volatility trading cycles. Outstanding returns!',
    rating: 5,
    metric: '32% Annualized Return'
  },
  {
    name: 'Kiran Shah',
    role: 'Co-Founder',
    company: 'Organic Harvests',
    industry: 'Digital Marketing',
    category: 'business',
    headline: 'Targeted Multi-Channel Ads & Conversion Funnels',
    content: 'We struggled with client acquisition until Nova Scape designed high-converting Meta and Google campaigns. Their system automated our email nurture flows and integrated directly into our CRM, bringing in qualified leads almost overnight!',
    rating: 5,
    metric: '180% Increase in Leads'
  },
  {
    name: 'Priya Kumari',
    role: 'Trading Analyst',
    company: 'Capital Markets',
    industry: 'Education Academy',
    category: 'business',
    headline: 'Mentoring Next-Gen Traders & Financial Leaders',
    content: 'As a student starting in financial markets, the stock market workshops at the Nova Scape Education Academy were life-changing. I mastered risk-parameter calculations and technical charts. Today, I trade full-time with confidence.',
    rating: 5,
    metric: 'Full-Time Trade Success'
  },
  {
    name: 'Dr. Sandeep Nair',
    role: 'Executive Director',
    company: 'NanoHealth Lab',
    industry: 'Health & Wellness',
    category: 'tech',
    headline: 'Ergonomic Workspace Stress-Mitigation',
    content: "Implementing Nova Scape's stress-mitigation protocols and ergonomic workspace designs dramatically reduced team burnout. Their longevity and vitality planning workshops have become an indispensable part of our corporate welfare program.",
    rating: 5,
    metric: '95% Well-being Rating'
  },
  {
    name: 'Meera Reddy',
    role: 'Principal Architect & Buyer',
    company: 'Reddy Group',
    industry: 'Real Estate Consulting',
    category: 'spatial',
    headline: 'Zoning Audit & Secured Property Sourcing',
    content: 'Nova Scape conducted a detailed legal land title trace and municipal zoning audit for our commercial resort development. Their independent ROI valuations and developer negotiation support saved us from making a costly legal mistake.',
    rating: 5,
    metric: 'Saved $120k in Overvaluation'
  },
  {
    name: 'Sameer Khan',
    role: 'Managing Partner',
    company: 'Aura Resorts',
    industry: 'Hospitality Management',
    category: 'business',
    headline: 'Resort SOP Optimization & Yield Management',
    content: 'Their team drafted custom operational manuals and designed standard operating procedures for our luxury resort. Their culinary hospitality coaching and F&B yield analysis optimized our margin efficiency by a massive 22%!',
    rating: 5,
    metric: '+22% F&B Profit Margin'
  },
  {
    name: 'Rajesh Sharma',
    role: 'CTO',
    company: 'TechFlow Systems',
    industry: 'IT & Software Engineering',
    category: 'tech',
    headline: 'Full-Stack SaaS Scalability & Multi-Cloud Setup',
    content: 'We needed a resilient cloud environment with automated scaling and SOC2 compliance mapping. Nova Scape built our entire React/Next.js and Node.js backend infrastructure, handling over 500k active users with zero downtime. Exceptional tech leaders!',
    rating: 5,
    metric: 'Zero Downtime under 500k Users'
  }
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'spatial' | 'business' | 'tech'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [isPaused, setIsPaused] = useState(false);

  const filteredTestimonials = activeCategory === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All Industries', count: testimonials.length },
    { id: 'spatial', label: 'Spatial & Wisdom', count: testimonials.filter(t => t.category === 'spatial').length },
    { id: 'business', label: 'Business & Growth', count: testimonials.filter(t => t.category === 'business').length },
    { id: 'tech', label: 'Tech & Longevity', count: testimonials.filter(t => t.category === 'tech').length }
  ] as const;

  // Track window resizing for precise responsive visible card counts
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleCards = windowWidth >= 1024 ? 3 : windowWidth >= 768 ? 2 : 1;
  const totalItemsCount = filteredTestimonials.length + 1; // testimonials + 1 dynamic call-to-action card
  const maxIndex = Math.max(0, totalItemsCount - visibleCards);

  // Reset index when category is filtered
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  // Adjust index if layout changes or window resizes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [visibleCards, filteredTestimonials.length, maxIndex, currentIndex]);

  // Auto-play feature that pauses on hover
  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(maxIndex);
    }
  };

  return (
    <main>
      <Hero />
      <WaveDivider color="#C9A24A" className="bg-navy" />
      
      {/* Stats Section */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #C9A24A 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="flex justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-4xl font-bold text-gold mb-2 tracking-tight">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-32 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gold" />
                <h2 className="text-xs font-bold text-gold tracking-[0.4em] uppercase">About Nova Scape</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-navy dark:text-white mb-10 leading-[1.2]">
                Where Expertise <br />
                <span className="text-gold italic font-serif">Meets</span> Modern Strategy
              </h3>
              <p className="text-gray-600 dark:text-slate-300 mb-10 leading-relaxed text-lg">
                Founded by Prem Kumar Gupta, Nova Scape is a premier Multi-Industry Consulting organization that integrates strategic solutions across diverse sectors. We believe in empowering our clients through knowledge and innovation.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  "Integrated Excellence",
                  "Strategic Solutions",
                  "Wisdom-Backed Innovation",
                  "Proven Track Record"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-navy dark:text-slate-200 font-bold text-sm tracking-tight">
                    <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center">
                      <CheckCircle2 className="text-gold" size={12} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-3 text-navy dark:text-slate-100 font-black text-xs tracking-[0.2em] border-b-2 border-gold pb-2 hover:text-gold dark:hover:text-gold transition-all group">
                LEARN MORE ABOUT US
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 p-2 rounded-full bg-gradient-to-b from-gold to-gold/20 shadow-2xl overflow-hidden aspect-square w-full max-w-[500px] mx-auto">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-navy/10 dark:border-white/10">
                  <img
                    src="https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg"
                    alt="Prem Kumar Gupta - Founder"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold p-10 text-navy hidden md:block shadow-2xl transform hover:-translate-y-1 transition-transform">
                <p className="text-5xl font-black tracking-tighter mb-1">10+</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Years of Expertise</p>
              </div>
              {/* Decorative dots */}
              <div className="absolute -top-6 -right-6 w-32 h-32 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0B1F3B 2px, transparent 2px)', backgroundSize: '15px 15px' }} />
            </motion.div>
          </div>
        </div>
      </section>

      <Divisions />
      <WaveDivider color="#f9fafb" className="bg-white dark:bg-slate-950 dark:hidden" flip={true} />

      {/* Why Choose Us Section */}
      <section className="py-32 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-xs font-bold text-gold tracking-[0.4em] uppercase mb-4">Why Choose Us</h2>
            <p className="text-4xl md:text-5xl font-bold text-navy dark:text-white leading-tight">The Nova Scape Advantage</p>
            <div className="w-20 h-1.5 bg-gold mx-auto mt-8 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-white dark:bg-slate-800 dark:border dark:border-slate-700 shadow-lg rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-all duration-500">
                <CheckCircle2 className="text-gold group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="text-xl font-bold text-navy dark:text-white mb-5">Holistic Approach</h4>
              <p className="text-gray-500 dark:text-slate-300 text-sm leading-relaxed px-4">We don't just solve problems; we look at the entire ecosystem of your life and business.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-white dark:bg-slate-800 dark:border dark:border-slate-700 shadow-lg rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-all duration-500">
                <Award className="text-gold group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="text-xl font-bold text-navy dark:text-white mb-5">Expert Guidance</h4>
              <p className="text-gray-500 dark:text-slate-300 text-sm leading-relaxed px-4">Led by Prem Kumar Gupta, our team brings decades of combined expertise to every project.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-white dark:bg-slate-800 dark:border dark:border-slate-700 shadow-lg rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-all duration-500">
                <Users className="text-gold group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="text-xl font-bold text-navy dark:text-white mb-5">Client Centric</h4>
              <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed px-4">Your success is our only metric. We tailor every solution to your specific needs and goals.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <FeaturedProjects />

      <ReachMap />

      <LeadershipTeam />

      {/* Testimonials Section */}
      <section className="py-32 bg-gradient-to-b from-white via-neutral-50 to-white dark:from-slate-950 dark:via-slate-900/40 dark:to-slate-950 transition-colors duration-300 relative overflow-hidden">
        {/* Decorative background vectors */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-navy/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full"
            >
              <Star size={10} className="fill-gold" /> SUCCESS STORIES <Star size={10} className="fill-gold" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold text-navy dark:text-white tracking-tight leading-none mb-6"
            >
              Client Testimonials
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 dark:text-slate-300 max-w-2xl mx-auto text-base md:text-lg"
            >
              Discover how Nova Scape has empowered individuals and businesses across all 10 divisions to achieve unprecedented growth and strategic excellence.
            </motion.p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8 rounded-full" />
          </div>

          {/* Interactive Filtering Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-3xl mx-auto" id="testimonial-filter-container">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-sm ${
                    isActive
                      ? 'bg-navy dark:bg-gold text-white dark:text-navy border border-gold shadow-[0_4px_12px_rgba(201,162,74,0.15)] scale-105'
                      : 'bg-white dark:bg-slate-800 text-navy dark:text-white border border-gray-150 dark:border-slate-700 hover:border-gold/30 dark:hover:border-gold/30 hover:bg-gray-50 dark:hover:bg-slate-700/80'
                  }`}
                  id={`testimonial-filter-tab-${cat.id}`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                    isActive ? 'bg-gold dark:bg-navy dark:text-gold text-navy' : 'bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-300'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Carousel Viewport Container */}
          <div 
            className="w-full overflow-hidden px-1 py-4 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            id="testimonials-carousel-viewport"
          >
            <motion.div 
              animate={{ x: `-${currentIndex * (100 / visibleCards)}%` }}
              transition={{ type: "spring", stiffness: 180, damping: 24, mass: 0.8 }}
              className="flex"
              id="testimonials-carousel-track"
            >
              {filteredTestimonials.map((t) => (
                <div
                  key={t.name}
                  className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4 flex"
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="bg-white dark:bg-slate-900 p-8 lg:p-10 rounded-xl border-t-4 border-t-gold border-x border-b border-gray-100 dark:border-slate-800 shadow-[0_15px_30px_-15px_rgba(201,162,74,0.08)] hover:shadow-[0_25px_50px_-12px_rgba(201,162,74,0.18)] hover:border-gold/30 dark:hover:border-gold/30 transition-all duration-500 group relative flex flex-col justify-between w-full"
                    id={`testimonial-card-${t.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {/* Gold accent quotation mark in the card background */}
                    <div className="absolute top-6 right-8 text-gold/10 group-hover:text-gold/20 transition-colors duration-500">
                      <Quote size={56} className="fill-current" />
                    </div>

                    <div className="flex-grow">
                      {/* Industry and Metric Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <span className="px-2.5 py-1 bg-navy/5 dark:bg-white/5 text-navy dark:text-slate-200 font-black text-[9px] uppercase tracking-wider rounded-sm border border-navy/10 dark:border-white/10">
                          {t.industry}
                        </span>
                        <span className="px-2.5 py-1 bg-gold/10 text-gold font-bold text-[9px] uppercase tracking-wide rounded-sm border border-gold/20 shadow-sm">
                          {t.metric}
                        </span>
                      </div>

                      <h4 className="text-base font-extrabold text-navy dark:text-white mb-3 leading-snug group-hover:text-gold transition-colors duration-300">
                        {t.headline}
                      </h4>

                      <div className="flex mb-4 gap-0.5">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="text-gold fill-gold" size={14} />
                        ))}
                      </div>

                      <p className="text-gray-600 dark:text-slate-300 text-sm italic mb-8 leading-relaxed relative z-10 font-medium">
                        "{t.content}"
                      </p>
                    </div>

                    <div className="flex items-center gap-4 border-t border-gray-100 dark:border-slate-800 pt-6 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-navy to-navy/80 border-2 border-gold flex items-center justify-center text-gold font-bold text-sm shadow-md flex-shrink-0">
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-extrabold text-navy dark:text-white text-base tracking-tight group-hover:text-gold transition-colors duration-300">
                          {t.name}
                        </p>
                        <p className="text-[10px] text-gray-400 dark:text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                          {t.role} {t.company ? `• ${t.company}` : ''}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}

              {/* Dynamic Action Card */}
              <div className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4 flex">
                <div
                  className="bg-navy p-8 lg:p-10 rounded-xl border-2 border-dashed border-gold/40 hover:border-gold flex flex-col justify-between text-white relative overflow-hidden group transition-all duration-300 shadow-[0_15px_30px_-15px_rgba(11,31,59,0.15)] w-full"
                  id="testimonial-share-card"
                >
                  <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #C9A24A 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }} />
                  <div className="flex-grow">
                    <div className="p-3 bg-gold/10 text-gold rounded-lg inline-block mb-6 border border-gold/20">
                      <Sparkles size={24} className="animate-pulse" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gold">Share Your Success Story</h3>
                    <p className="text-gray-300 text-xs leading-relaxed mb-6 font-medium">
                      Has Nova Scape helped scale your business, optimize your architectural space, or secure your financial future? We would love to feature your journey!
                    </p>
                  </div>
                  <div className="mt-auto">
                    <button
                      onClick={() => triggerConsultationModal("Share Success Story")}
                      className="w-full bg-gold hover:bg-white hover:text-navy text-navy font-black text-xs tracking-widest py-3.5 rounded shadow transition-all duration-300 uppercase cursor-pointer"
                    >
                      Submit Story & Feedback
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation Controls and Bullets */}
          {maxIndex > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-12 px-4" id="carousel-controls">
              {/* Bullet Indicators */}
              <div className="flex items-center gap-2">
                {[...Array(maxIndex + 1)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === index 
                        ? 'w-8 bg-gold' 
                        : 'w-2.5 bg-gray-200 dark:bg-slate-800 hover:bg-gold/40'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Prev/Next Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border border-gray-200 hover:border-gold/50 bg-white text-navy flex items-center justify-center hover:bg-navy hover:text-white transition-all duration-300 cursor-pointer shadow-sm active:scale-95"
                  aria-label="Previous testimonials"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border border-gray-200 hover:border-gold/50 bg-white text-navy flex items-center justify-center hover:bg-navy hover:text-white transition-all duration-300 cursor-pointer shadow-sm active:scale-95"
                  aria-label="Next testimonials"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-32 bg-navy text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #C9A24A 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 p-2 rounded-full bg-gradient-to-b from-gold to-gold/20 shadow-2xl overflow-hidden aspect-square w-full max-w-[500px] mx-auto">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/10">
                  <img
                    src="https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg"
                    alt="Prem Kumar Gupta"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold p-8 text-navy shadow-2xl transform hover:-translate-y-1 transition-transform rounded-sm">
                <p className="text-xs font-black uppercase tracking-[0.3em]">Founder & CEO</p>
              </div>
            </motion.div>
            <div className="max-w-xl">
              <Quote className="text-gold/20 mb-10" size={80} />
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl md:text-4xl font-medium italic mb-12 leading-relaxed font-serif"
              >
                "Our mission is to bridge the gap between traditional knowledge and contemporary business needs, creating a landscape where prosperity is accessible to all through strategic guidance."
              </motion.h3>
              <div className="flex items-center gap-6">
                <div className="w-16 h-px bg-gold" />
                <div>
                  <p className="text-2xl font-bold text-gold tracking-tight">Prem Kumar Gupta</p>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold">Founder, Nova Scape</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Insights Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-xs font-bold text-gold tracking-[0.4em] uppercase mb-4">Knowledge Center</h2>
            <p className="text-4xl md:text-5xl font-bold text-navy leading-tight">Latest Insights</p>
            <div className="w-20 h-1.5 bg-gold mx-auto mt-8 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "The Science of Vastu for Modern Offices",
                category: "Vastu Tips",
                image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2069"
              },
              {
                title: "Financial Planning in Your 30s",
                category: "Finance",
                image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2071"
              },
              {
                title: "Digital Transformation for Small Businesses",
                category: "Business",
                image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2015"
              }
            ].map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-8 h-64 rounded-sm shadow-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-gold text-navy text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-lg">
                    {post.category}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-navy mb-6 group-hover:text-gold transition-colors leading-tight">{post.title}</h4>
                <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-black tracking-[0.2em] text-navy group-hover:gap-4 transition-all border-b border-gold pb-1">
                  LEARN MORE <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-20">
            <Link to="/blog" className="bg-navy hover:bg-gold text-white hover:text-navy px-12 py-4 rounded-sm font-bold text-xs tracking-[0.2em] transition-all inline-block shadow-xl">
              VIEW ALL ARTICLES
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-navy mb-8">Ready to Transform Your Future?</h2>
          <p className="text-xl text-navy/80 mb-10 max-w-2xl mx-auto">
            Join hundreds of clients who have achieved success through our integrated consulting approach.
          </p>
          <button
            onClick={() => triggerConsultationModal()}
            className="bg-navy text-white px-10 py-4 rounded-sm font-bold text-lg hover:bg-navy/90 transition-all inline-block shadow-lg cursor-pointer"
          >
            GET STARTED TODAY
          </button>
        </div>
      </section>
    </main>
  );
}
