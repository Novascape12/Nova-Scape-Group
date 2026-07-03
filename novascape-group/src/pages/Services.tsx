import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  Home as HomeIcon, 
  Building2, 
  TrendingUp, 
  Globe, 
  GraduationCap, 
  HeartPulse, 
  Landmark, 
  Coffee, 
  Cpu, 
  Send, 
  Bot, 
  X, 
  CheckCircle2, 
  Clock, 
  Users, 
  DollarSign, 
  Layers 
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { triggerConsultationModal } from '../components/ConsultationModal';
import { novaDivisions } from '../data/servicesData';

interface TraditionalService {
  id: string;
  title: string;
  tagline: string;
  icon: React.ReactNode;
  description: string;
  details: string[];
}

const traditionalServices: TraditionalService[] = [
  {
    id: 'astrology',
    title: "Astrology & Numerology",
    tagline: "Cosmic alignments for business & destiny.",
    icon: <Sparkles className="text-gold" size={28} />,
    description: "Deep cosmic charting, planetary transit audits, and brand/numerological naming to optimize life and business paths.",
    details: [
      "Precise birth chart calculations (Kundli) & dasha balance audits",
      "Corporate naming synergy based on numeric and syllabic frequencies",
      "Electoral astrology to pinpoint low-risk business launch timestamps"
    ]
  },
  {
    id: 'vastu',
    title: "Vastu Consulting",
    tagline: "Harmonizing structures with energetic grids.",
    icon: <HomeIcon className="text-gold" size={28} />,
    description: "Residential, commercial, and industrial energy diagnostics and non-demolition remedial balancing.",
    details: [
      "16-zone spatial mapping checks & compass alignments",
      "Underfloor geopathic stress scanning and sealing treatments",
      "Strategic placing of metallic wires (brass, copper) as non-demolition remedies"
    ]
  },
  {
    id: 'architecture',
    title: "Architecture & Interior Design",
    tagline: "Bespoke structural plans & photorealistic renders.",
    icon: <Building2 className="text-gold" size={28} />,
    description: "Bespoke spatial environments blending luxury aesthetics and functional blueprints with Vastu guidelines.",
    details: [
      "High-precision AutoCAD structural drafts & BIM Revit layouts",
      "Stunning photorealistic interior & exterior renderings via 3ds Max/V-Ray",
      "Physical material selections tailored to local zoning limits"
    ]
  },
  {
    id: 'finance',
    title: "Financial Consulting",
    tagline: "Tax optimization, asset modeling, options hedging.",
    icon: <TrendingUp className="text-gold" size={28} />,
    description: "Strategic asset planning, tax optimization strategies, and professional derivatives & options hedging mentoring.",
    details: [
      "Strategic mutual fund allocations and custom asset index modeling",
      "Quantitative portfolio health audits and volatility mitigation profiles",
      "Private derivatives trading instruction focusing on option decay equations"
    ]
  },
  {
    id: 'marketing',
    title: "Digital Marketing & Design",
    tagline: "Corporate branding, high-retention video editing, social curation, and PPC funnels.",
    icon: <Globe className="text-gold" size={28} />,
    description: "High-ROI meta/google campaigns, gorgeous corporate visual branding, premium motion graphics/video reel editing, and automated client lead acquisition funnels.",
    details: [
      "Bespoke brand manuals, vector logos, and custom graphics design guidelines",
      "High-retention vertical reels, corporate product video production, and After Effects motion graphics",
      "Organic social media channel curation (LinkedIn, Instagram) with custom content calendars",
      "High-conversion Meta & Google advertising campaign configuration and conversion tracking setups"
    ]
  },
  {
    id: 'education',
    title: "Education Academy",
    tagline: "Stock market trading, executive camps, psychometrics.",
    icon: <GraduationCap className="text-gold" size={28} />,
    description: "Certified stock market trading workshops, student executive camps, and psychometric career trajectory counseling.",
    details: [
      "Hands-on technical candlestick chart reading masterclasses",
      "Youth career path mapping utilizing cognitive aptitude profiling",
      "Strategic corporate public-speaking and negotiation bootcamps"
    ]
  },
  {
    id: 'wellness',
    title: "Health & Wellness",
    tagline: "Circadian layout tuning & metabolic wellness advising.",
    icon: <HeartPulse className="text-gold" size={28} />,
    description: "Workspace stress-mitigation audits, corporate mindfulness seminars, and custom metabolic wellness plans.",
    details: [
      "Ergonomic desk postural checks & blue light spectrum metrics scans",
      "Personalized heart rate variability (HRV) stress assessment tracking",
      "Circadian spectrum layout recommendations for offices"
    ]
  },
  {
    id: 'realestate',
    title: "Real Estate Consulting",
    tagline: "Independent comparable valuations & deeds checks.",
    icon: <Landmark className="text-gold" size={28} />,
    description: "Secure property selection, independent valuation audits, and legal title trace municipal inspections.",
    details: [
      "30-year deed and title trace municipal registry checks",
      "Independent fair-market comparable valuations matching square-foot sales",
      "Joint venture partnership contract structuring reviews"
    ]
  },
  {
    id: 'hospitality',
    title: "Hospitality Management",
    tagline: "Operational resort SOP blueprints & margins auditing.",
    icon: <Coffee className="text-gold" size={28} />,
    description: "Resort standard operating procedures, luxury guest satisfaction checklists, and menu margin optimization.",
    details: [
      "Full resort operational SOP manual writing & service trainings",
      "Food & Beverage ingredient cost auditing to boost kitchen margins",
      "Dynamic pricing integrations within online booking engines"
    ]
  },
  {
    id: 'tech_software',
    title: "IT & Software Engineering",
    tagline: "SaaS platforms, mobile apps, secure cloud, and AI agents.",
    icon: <Cpu className="text-gold" size={28} />,
    description: "Bespoke high-performance web systems, custom mobile applications, multi-cloud structural setups, cybersecurity integrations, and generative AI advisor pipelines.",
    details: [
      "Enterprise SaaS platforms & multi-tenant database layouts (React, Next.js, Postgres)",
      "Premium iOS & Android mobile applications with offline sync engines",
      "Resilient multi-region Cloud setups (AWS/GCP), containerization, and zero-trust firewall configurations",
      "State-of-the-art Gemini LLM agents and Pinecone vectorized RAG search pipelines"
    ]
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState<string>('tech_software');
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [showITSuite, setShowITSuite] = useState<boolean>(false);
  const [selectedService, setSelectedService] = useState<TraditionalService | null>(null);

  // AI Consulting State
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const aiResultRef = useRef<HTMLDivElement>(null);

  // Estimator State
  const [projectType, setProjectType] = useState<string>('Enterprise Web Portal');
  const [projectScale, setProjectScale] = useState<'prototype' | 'midsize' | 'enterprise'>('midsize');
  const [projectUrgency, setProjectUrgency] = useState<'standard' | 'fasttrack'>('standard');

  const selectedCategory = novaDivisions.find(s => s.id === activeTab) || novaDivisions[9];

  // Auto scroll to target division from home page routing parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const showIt = params.get('show-it');
    const serviceId = params.get('service');

    if (showIt === 'true') {
      setShowITSuite(true);
      setActiveTab('tech_software');
      setTimeout(() => {
        const target = document.getElementById('blueprint-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    } else if (serviceId) {
      // Map 'tech' -> 'tech_software'
      const mappedId = serviceId === 'tech' ? 'tech_software' : serviceId;
      const traditionalMatch = traditionalServices.find(s => s.id === mappedId);
      if (traditionalMatch) {
        setSelectedService(traditionalMatch);
      }
      setShowITSuite(true);
      setActiveTab(mappedId);
      setTimeout(() => {
        const target = document.getElementById('blueprint-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }
  }, []);

  // Update Estimator default option when active division changes
  useEffect(() => {
    const activeDiv = novaDivisions.find(d => d.id === activeTab);
    if (activeDiv && activeDiv.estimationOptions.length > 0) {
      setProjectType(activeDiv.estimationOptions[0]);
    }
  }, [activeTab]);

  const handleITClick = () => {
    setShowITSuite(true);
    setActiveTab('tech_software');
    setTimeout(() => {
      const target = document.getElementById('blueprint-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  const handleAIConsult = async (presetText?: string) => {
    const textToSend = presetText || aiPrompt;
    if (!textToSend.trim() || aiLoading) return;

    if (presetText) {
      setAiPrompt(presetText);
    }

    setAiLoading(true);
    setAiResponse('');

    try {
      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analyze the following business challenge or request: "${textToSend}". Provide a comprehensive multi-disciplinary advisory proposal matching the query to Nova Scape's services.`,
        config: {
          systemInstruction: `You are the official Nova Scape AI Advisor, representing MD Prem Kumar Gupta's elite consulting firm.
We provide 10 integrated services:
1. Astrology & Numerology: Destiny charts, timing, brand/business naming.
2. Vastu Consulting: Workspace spatial energy grids, physical site assessments, non-demolition remedies.
3. Architecture & Interior Design: Complete CAD layouts, 3D renderings, interior build executions.
4. Financial Consulting: Mutual funds, equity allocations, tax strategies, trading mentoring.
5. Digital Marketing: Targeted social/web campaigns, local SEO scaling, brand client funnels.
6. Education Academy: certified stock market trading seminar, youth finance skill camps, leadership bootcamps.
7. Health & Wellness: Stress assessments, ergonomic office layouts, custom lifestyle vitality planning.
8. Real Estate Consulting: Secure property selections, municipal zoning verifications, valuation audits.
9. Hospitality Management: SOP manuals, yield analysis, guest operations checklists.
10. IT & Software Engineering: custom SaaS, mobile apps, multi-region cloud security, cyber compliance SOC2, machine learning, AI agents.

Respond in an elegant, objective, and deeply professional consulting tone. Format your output clearly:
- **Expert Assessment**: Brief strategic analysis of their specific business/personal goals.
- **Combined Synergistic Roadmap**: Select 2 to 4 of Nova Scape's services and explain how they interact (e.g., aligning Vastu layout with modern Architecture design, or building custom Software backed by focused Digital Marketing and Financial audits).
- **Direct Recommendation**: Suggest Booking an executive advisory call with Managing Director Prem Kumar Gupta.

Keep the response complete, high-yield, formatted in beautiful clean paragraphs. Do NOT use headers above H3 level. Word limit: 250 words maximum. Speak with calm, absolute professional authority.`,
        }
      });

      setAiResponse(response.text || "Our advisor is analyzing your request. Please try again.");
      setTimeout(() => {
        aiResultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error("AI service consultant error:", err);
      setAiResponse("We are experiencing high demand on our advisory servers. Please describe your needs directly in our chat assistant or book a live consultation.");
    } finally {
      setAiLoading(false);
    }
  };

  const getEstimation = () => {
    return selectedCategory.estimationFormula(projectScale, projectUrgency, projectType);
  };

  const estimatedValues = getEstimation();

  return (
    <main className="bg-white min-h-screen text-navy antialiased">
      {/* Hero Section */}
      <section className="bg-navy text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #C9A24A 1.5px, transparent 1.5px)', backgroundSize: '30px 30px' }} />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-gold/40 bg-gold/5 text-gold text-[10px] font-black tracking-[0.3em] uppercase mb-6 rounded-full">
            Our Portfolio
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Consulting <span className="text-gold italic font-serif">Services</span>
          </h1>
          <p className="text-gray-300 mt-6 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Nova Scape merges technical software engineering with ancient spatial wisdom, secure asset structures, and marketing funnels under MD Prem Kumar Gupta.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => {
                setShowITSuite(true);
                setTimeout(() => {
                  document.getElementById('blueprint-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 200);
              }}
              className="px-6 py-3 bg-gold hover:bg-white text-navy font-black text-xs tracking-widest uppercase rounded shadow-lg transition-all cursor-pointer"
            >
              Interactive Blueprint Engine
            </button>
            <button
              onClick={() => triggerConsultationModal()}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-black text-xs tracking-widest uppercase border border-white/20 rounded transition-all cursor-pointer"
            >
              Schedule Advisory Call
            </button>
          </div>
        </div>
      </section>

      {/* Grid of Divisions */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-navy uppercase tracking-wide">Multi-Industry Portfolios</h2>
          <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">Click Specifications for technical audits, or click Blueprint Engine to model timelines and costs in real time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {traditionalServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              onClick={() => setSelectedService(service)}
              className="bg-white p-8 rounded-xl border border-gray-200/80 shadow-[0_10px_35px_-12px_rgba(11,31,59,0.03)] hover:shadow-[0_20px_45px_-10px_rgba(201,162,74,0.12)] hover:border-gold/30 transition-all duration-500 cursor-pointer flex flex-col justify-between h-full group"
              id={`service-card-${service.id}`}
            >
              <div>
                <div className="mb-6 flex justify-between items-start">
                  <div className="p-3 bg-gold/5 group-hover:bg-gold/10 transition-colors rounded-lg">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-black tracking-widest text-gold/60 uppercase border-b border-gold/10 pb-1">
                    Nova Division
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-navy mb-2 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-xs text-gold font-bold italic mb-4">{service.tagline}</p>
                <p className="text-gray-500 text-xs leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>
              
              <div className="flex items-center justify-between mt-6 border-t border-gray-150 pt-4">
                <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-navy group-hover:text-gold transition-colors">
                  SPECIFICATIONS <ChevronRight size={10} />
                </div>
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(service.id);
                    setShowITSuite(true);
                    setTimeout(() => {
                      document.getElementById('blueprint-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 150);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 hover:bg-gold hover:text-navy rounded text-[9px] font-black uppercase tracking-wider text-gold transition-all duration-300"
                >
                  BLUEPRINT ENGINE <ArrowRight size={10} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE BLUEPRINT PANEL SECTION */}
      <AnimatePresence>
        {showITSuite && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="py-24 bg-navy text-white relative border-t-4 border-gold overflow-hidden scroll-mt-20"
            id="blueprint-section"
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/30 text-gold text-[9px] font-black tracking-[0.25em] uppercase rounded-full mb-3">
                    <Cpu size={12} className="animate-spin" /> Interactive Console
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tight">Division Blueprint Control Panel</h2>
                  <p className="text-gray-400 text-xs md:text-sm mt-2 max-w-2xl">Toggle between our 10 divisions to analyze technical toolstacks, custom process roadmaps, and forecast scope estimates.</p>
                </div>
                <button
                  onClick={() => setShowITSuite(false)}
                  className="px-4 py-2 hover:bg-white/5 border border-white/10 hover:border-white/20 text-xs font-bold uppercase rounded flex items-center gap-2 transition-all cursor-pointer"
                >
                  <X size={14} /> Close Console
                </button>
              </div>

              {/* Grid of 12 Interactive Division Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 bg-white/5 p-2 rounded-xl border border-white/10 mb-10">
                {novaDivisions.map((div) => {
                  const isActive = activeTab === div.id;
                  return (
                    <button
                      key={div.id}
                      onClick={() => setActiveTab(div.id)}
                      className={`py-3.5 px-2.5 rounded-lg flex flex-col items-center justify-center gap-2 text-center border transition-all duration-300 cursor-pointer ${
                        isActive 
                          ? 'bg-gold border-gold text-navy shadow-[0_0_20px_rgba(201,162,74,0.3)] scale-[1.03]' 
                          : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10'
                      }`}
                    >
                      <span className={isActive ? 'text-navy' : 'text-gold'}>
                        {div.icon}
                      </span>
                      <span className="text-[9px] font-black uppercase tracking-wider leading-tight">
                        {div.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Division Content Board */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Panel: Description, Modules and Capabilities */}
                <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gold/10 border border-gold/30 rounded-lg text-gold">
                      {selectedCategory.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black tracking-tight text-white">{selectedCategory.title}</h3>
                      <p className="text-gold text-xs font-bold italic">{selectedCategory.tagline}</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-8">{selectedCategory.summary}</p>

                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold mb-6 border-b border-white/10 pb-2">Technical Core Modules</h4>
                  
                  <div className="space-y-6 mb-8">
                    {selectedCategory.modules.map((mod) => (
                      <div key={mod.id} className="bg-white/5 border border-white/10 p-5 rounded-lg">
                        <div className="flex items-center gap-2.5 mb-3">
                          {mod.icon}
                          <h5 className="text-sm font-black text-white">{mod.title}</h5>
                        </div>
                        <p className="text-gray-400 text-xs leading-relaxed mb-4">{mod.shortDesc}</p>
                        <ul className="space-y-2.5">
                          {mod.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed">
                              <CheckCircle2 size={13} className="text-gold shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/5">
                          {mod.capabilities.map((cap, idx) => (
                            <span key={idx} className="text-[8px] font-black bg-gold/15 text-gold border border-gold/20 px-2 py-0.5 rounded uppercase tracking-wider">
                              {cap}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Panel: Toolstack, Roadmap and Scope Estimator */}
                <div className="lg:col-span-5 space-y-8">
                  
                  {/* Scope Estimator Card */}
                  <div className="bg-white p-8 rounded-xl text-navy shadow-2xl border-2 border-gold relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 bg-gold/20 text-gold text-[8px] font-black tracking-widest uppercase rounded-bl">
                      Interactive Estimator
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-wide mb-6 text-navy border-b border-gray-100 pb-2">Scope & Resource Forecaster</h3>
                    
                    <div className="space-y-4">
                      {/* Project Options Toggle */}
                      <div>
                        <label className="block text-[9px] font-black uppercase text-gray-500 tracking-wider mb-2">Scope Specialty Option</label>
                        <select
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 p-3 rounded text-xs font-semibold focus:outline-none focus:border-gold"
                        >
                          {selectedCategory.estimationOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      {/* Scale Grid */}
                      <div>
                        <label className="block text-[9px] font-black uppercase text-gray-500 tracking-wider mb-2">Venture Scale</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['prototype', 'midsize', 'enterprise'] as const).map((scale) => (
                            <button
                              key={scale}
                              onClick={() => setProjectScale(scale)}
                              className={`py-2 border text-center rounded text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                                projectScale === scale
                                  ? 'bg-navy text-white border-navy shadow'
                                  : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
                              }`}
                            >
                              {scale}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Urgency Grid */}
                      <div>
                        <label className="block text-[9px] font-black uppercase text-gray-500 tracking-wider mb-2">Delivery Urgency</label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['standard', 'fasttrack'] as const).map((urgency) => (
                            <button
                              key={urgency}
                              onClick={() => setProjectUrgency(urgency)}
                              className={`py-2 border text-center rounded text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                                projectUrgency === urgency
                                  ? 'bg-gold text-navy border-gold shadow'
                                  : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
                              }`}
                            >
                              {urgency === 'fasttrack' ? '⚡ Fast-Track' : '📅 Standard'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Calculated Estimates Display Panel */}
                      <div className="bg-gray-50 border border-gray-200/80 p-5 rounded-lg space-y-4 mt-6">
                        <div className="grid grid-cols-3 gap-3">
                          <div className="text-center">
                            <div className="flex justify-center text-gold mb-1"><Clock size={16} /></div>
                            <p className="text-[8px] font-black uppercase text-gray-400">Timeline</p>
                            <p className="text-base font-black text-navy">{estimatedValues.timeline} Weeks</p>
                          </div>
                          <div className="text-center border-x border-gray-200">
                            <div className="flex justify-center text-gold mb-1"><Users size={16} /></div>
                            <p className="text-[8px] font-black uppercase text-gray-400">Team Size</p>
                            <p className="text-base font-black text-navy">{estimatedValues.teamSize} Experts</p>
                          </div>
                          <div className="text-center">
                            <div className="flex justify-center text-gold mb-1"><DollarSign size={16} /></div>
                            <p className="text-[8px] font-black uppercase text-gray-400">Budget Tier</p>
                            <span className="text-base font-black tracking-widest text-navy bg-gold/10 px-2 py-0.5 rounded text-xs">
                              {estimatedValues.cost}
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-[8px] font-black uppercase text-gray-400 tracking-wider mb-1">Architectural Rationale / Methodology</p>
                          <p className="text-[11px] text-gray-600 font-medium leading-relaxed">{estimatedValues.architecture}</p>
                        </div>
                      </div>

                      {/* CTA Form Trigger */}
                      <button
                        onClick={() => triggerConsultationModal()}
                        className="w-full bg-gold hover:bg-navy hover:text-white text-navy font-black text-[10px] tracking-widest uppercase py-3.5 rounded transition-all cursor-pointer shadow mt-4"
                      >
                        Reserve Engineering Consultation
                      </button>
                    </div>
                  </div>

                  {/* Modern Tool Stack Card */}
                  <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold mb-5 border-b border-white/10 pb-2">Technical Tool Stack</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedCategory.toolStack.map((tool) => (
                        <div
                          key={tool.name}
                          onMouseEnter={() => setHoveredTech(tool.name)}
                          onMouseLeave={() => setHoveredTech(null)}
                          className={`p-3 rounded border text-xs font-semibold flex items-center gap-2.5 transition-all duration-300 ${
                            hoveredTech === tool.name 
                              ? 'bg-gold border-gold text-navy shadow-md scale-[1.02]' 
                              : 'bg-white/5 border-white/10 text-gray-200'
                          }`}
                        >
                          <span className="text-base">{tool.icon}</span>
                          <div className="min-w-0">
                            <p className="truncate font-black text-[11px]">{tool.name}</p>
                            <p className={`text-[8px] truncate ${hoveredTech === tool.name ? 'text-navy/70' : 'text-gray-400'}`}>{tool.category}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Roadmap Progress Steps */}
                  <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold mb-6 border-b border-white/10 pb-2">Implementation Roadmap</h3>
                    <div className="space-y-6">
                      {selectedCategory.process.map((p) => (
                        <div key={p.step} className="flex gap-4 relative">
                          {p.step < selectedCategory.process.length && (
                            <div className="absolute top-6 left-3 w-0.5 h-10 bg-white/10" />
                          )}
                          <div className="w-6 h-6 rounded-full bg-gold text-navy flex items-center justify-center font-black text-[10px] shrink-0">
                            {p.step}
                          </div>
                          <div>
                            <h4 className="text-xs font-black text-white">{p.name}</h4>
                            <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">{p.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* AI Consulting Section */}
      <section className="bg-navy text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold tracking-widest text-gold uppercase mb-3">
              <Bot size={12} /> Live AI Integration
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">Nova Scape AI <span className="text-gold italic font-serif">Advisor</span></h2>
            <p className="text-gray-300 text-sm max-w-xl mx-auto">Input your business challenges, life milestones, or technical targets. Our AI Consultant will immediately map a multi-disciplinary synergy strategy across our divisions.</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-xl shadow-2xl backdrop-blur-md">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase text-gold tracking-[0.2em] mb-3">Describe Your Venture Goals or Problem</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAIConsult()}
                    placeholder="e.g., I want to launch a fintech startup. I need high-security software, Vastu guidance for the office, and financial advice."
                    className="flex-1 bg-white/5 border border-white/10 text-sm p-4 rounded focus:outline-none focus:border-gold placeholder:text-gray-500"
                  />
                  <button
                    onClick={() => handleAIConsult()}
                    disabled={aiLoading}
                    className="bg-gold hover:bg-white text-navy font-black px-6 rounded transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-xs tracking-widest uppercase"
                  >
                    {aiLoading ? 'Analyzing...' : 'Analyze'} <Send size={14} />
                  </button>
                </div>
              </div>

              {/* Presets */}
              <div>
                <p className="text-[9px] font-black uppercase text-gray-400 tracking-wider mb-2">Or select preset consulting queries:</p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => handleAIConsult("Fintech Startup Launch & Office Design")}
                    disabled={aiLoading}
                    className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/50 text-xs font-semibold text-gray-200 rounded transition-all cursor-pointer"
                  >
                    🚀 Fintech Launch + Office Vastu
                  </button>
                  <button
                    onClick={() => handleAIConsult("Expanding an offline retail brand online with extreme cyber security")}
                    disabled={aiLoading}
                    className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/50 text-xs font-semibold text-gray-200 rounded transition-all cursor-pointer"
                  >
                    🔒 Cyber Secure E-Commerce Expansion
                  </button>
                  <button
                    onClick={() => handleAIConsult("Personal wealth building and astrologically aligned career changes")}
                    disabled={aiLoading}
                    className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/50 text-xs font-semibold text-gray-200 rounded transition-all cursor-pointer"
                  >
                    📈 Aligned Wealth & Career Path
                  </button>
                </div>
              </div>

              {/* Result Container */}
              <AnimatePresence>
                {(aiLoading || aiResponse) && (
                  <motion.div
                    ref={aiResultRef}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="mt-8 border-t border-white/10 pt-8"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-gold/15 text-gold rounded">
                        <Bot size={16} />
                      </div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-white">Nova Scape Synergy Proposal</h4>
                    </div>
                    {aiLoading ? (
                      <div className="flex items-center gap-3 py-4 text-gray-400 text-xs">
                        <div className="w-2 h-2 bg-gold rounded-full animate-ping" />
                        Analyzing multi-disciplinary synergies across 10 divisions...
                      </div>
                    ) : (
                      <div className="text-gray-300 text-xs md:text-sm leading-relaxed prose prose-invert max-w-none whitespace-pre-line bg-white/5 p-5 border border-white/5 rounded-lg">
                        {aiResponse}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </section>

      {/* Founder's Vision */}
      <section className="py-24 bg-gray-50 border-t border-gray-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full">
            Founder's Vision
          </div>
          <blockquote className="text-xl md:text-2xl font-black text-navy italic tracking-tight leading-relaxed">
            "We do not separate structural aesthetics from energetic principles, or software development from quantitative market hedges. Nova Scape is a singular unified consultancy designed to provide modular, absolute answers to complex life and commerce goals."
          </blockquote>
          <div className="mt-8">
            <p className="text-sm font-black text-navy uppercase tracking-widest">Prem Kumar Gupta</p>
            <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] mt-1">Managing Director & Strategic Architect</p>
          </div>
        </div>
      </section>

      {/* Traditional Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/85 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white text-navy w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden border border-gray-100"
            >
              <div className="p-6 bg-navy text-white flex justify-between items-center border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gold text-navy rounded">
                    {selectedService.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight">{selectedService.title}</h3>
                    <p className="text-[10px] text-gold uppercase font-black tracking-wider">Specifications Audit</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 rounded-full transition-all text-gray-400 hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gold mb-2">Scope Summary</h4>
                  <p className="text-xs text-gray-600 font-semibold italic">{selectedService.tagline}</p>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">{selectedService.description}</p>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gold mb-3">Service Standardizations Included</h4>
                  <ul className="space-y-3">
                    {selectedService.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs text-gray-600 leading-relaxed font-medium">
                        <CheckCircle2 size={14} className="text-gold shrink-0 mt-0.5 animate-pulse" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      const id = selectedService.id;
                      setSelectedService(null);
                      setActiveTab(id);
                      setShowITSuite(true);
                      setTimeout(() => {
                        document.getElementById('blueprint-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 150);
                    }}
                    className="flex-1 bg-gold hover:bg-navy hover:text-white text-navy font-black text-[10px] tracking-widest uppercase py-3.5 rounded text-center transition-all cursor-pointer shadow"
                  >
                    Launch Interactive Blueprint & Estimator
                  </button>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      triggerConsultationModal();
                    }}
                    className="sm:px-6 bg-gray-100 hover:bg-gray-200 text-navy font-black text-[10px] tracking-widest uppercase py-3.5 rounded text-center transition-all cursor-pointer"
                  >
                    Direct Consultation Call
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
