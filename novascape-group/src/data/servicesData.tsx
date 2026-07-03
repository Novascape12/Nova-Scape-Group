import React from 'react';
import { 
  Code, 
  Server, 
  Brain, 
  Globe, 
  Smartphone, 
  Terminal, 
  Layers, 
  Shield, 
  Settings, 
  Cpu, 
  Sparkles, 
  Home as HomeIcon, 
  Building2, 
  TrendingUp, 
  GraduationCap, 
  HeartPulse, 
  Landmark, 
  Coffee,
  Palette,
  Video,
  Share2
} from 'lucide-react';

export interface DivisionModule {
  id: string;
  title: string;
  icon: React.ReactNode;
  shortDesc: string;
  details: string[];
  capabilities: string[];
}

export interface Division {
  id: string;
  title: string;
  tagline: string;
  icon: React.ReactNode;
  heroText: string;
  summary: string;
  modules: DivisionModule[];
  toolStack: { name: string; category: string; icon: string }[];
  process: { step: number; name: string; desc: string }[];
  estimationOptions: string[];
  estimationFormula: (scale: 'prototype' | 'midsize' | 'enterprise', urgency: 'standard' | 'fasttrack', projectType: string) => {
    timeline: number;
    teamSize: number;
    cost: string;
    architecture: string;
  };
}

export const novaDivisions: Division[] = [
  {
    id: 'astrology',
    title: "Astrology & Numerology",
    tagline: "Personalized insights for life guidance and destiny mapping.",
    icon: <Sparkles className="text-gold" size={24} />,
    heroText: "Cosmic Analytics & Destiny Vectoring",
    summary: "We decode cosmic transits and numerological vibrations to align your career moves, brand names, and auspicious timing. Harnessing traditional Vedic calculations with modern path mapping, we construct actionable guides for personal and business clarity.",
    modules: [
      {
        id: 'natal-chart',
        title: "Natal Chart Analysis",
        icon: <Sparkles className="text-gold" size={20} />,
        shortDesc: "Birth time rectification, planetary transit audits, and developmental life-stage alignments.",
        details: [
          "Precise birth-time rectification with event matching algorithms",
          "Comprehensive transit forecasting for critical business quarters",
          "Aura and energy planetary balancing remedy recommendations"
        ],
        capabilities: ["Horoscope Mapping", "Dasha Audits", "Kundli Synthesis"]
      },
      {
        id: 'numerology',
        title: "Numerological Branding",
        icon: <TrendingUp className="text-gold" size={20} />,
        shortDesc: "Business naming resonance audits, signature optimizations, and brand syllable analysis.",
        details: [
          "Quantitative vowel-consonant vibrational balance matching",
          "Acoustic trademark name screening for high customer appeal",
          "Signature and document signing angle energy diagnostics"
        ],
        capabilities: ["Acoustic Branding", "Syllable Screening", "Resonance Audits"]
      },
      {
        id: 'muhurata',
        title: "Muhurata Auspicious Timing",
        icon: <Layers className="text-gold" size={20} />,
        shortDesc: "Pinpointing optimal celestial windows for launch dates, contracts, and investments.",
        details: [
          "Selecting precise Muhurata times for registration and signing",
          "Alignment of executive birth charts with launch timestamps",
          "Strategic avoidance of retrogrades and planetary obstacles"
        ],
        capabilities: ["Panchang Mapping", "Elective Astrologics", "Timing Audits"]
      }
    ],
    toolStack: [
      { name: "Vedic Ephemeris", category: "Engine", icon: "🌌" },
      { name: "AstroPlanner", category: "Charting", icon: "🗺️" },
      { name: "Numerology Matrix", category: "Analytics", icon: "🔢" },
      { name: "Panchang Calendar", category: "Timing", icon: "📅" }
    ],
    process: [
      { step: 1, name: "Birth-Time Rectification", desc: "Verifying exact birth timestamps against historic life milestones." },
      { step: 2, name: "Planetary Strength Audits", desc: "Analyzing planetary strengths (Shadbala) and transit aspects." },
      { step: 3, name: "Syllabic Sound Synthesis", desc: "Drafting high-vibration brand names matching Vedic guidelines." },
      { step: 4, name: "Electoral Window Selecting", desc: "Locking high-yield Muhurata times for company registries." }
    ],
    estimationOptions: ["Vedic Horoscope Map", "Business Name Optimization", "Transit Timing Forecast"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Name") ? 2 : projectType.includes("Forecast") ? 1 : 3;
      let teamSize = 1;
      let cost = scale === 'enterprise' ? '$$' : '$';
      if (scale === 'enterprise') { timeline += 1; teamSize = 2; }
      if (urgency === 'fasttrack') { timeline = Math.max(1, Math.round(timeline * 0.75)); }
      return {
        timeline, teamSize, cost,
        architecture: "Traditional Vedic Ephemeris charting paired with precise geographical lat-long alignments."
      };
    }
  },
  {
    id: 'vastu',
    title: "Vastu Consulting",
    tagline: "Harmonizing physical structures to invite prosperity and peace.",
    icon: <HomeIcon className="text-gold" size={24} />,
    heroText: "Spatial Energy Balancing",
    summary: "Our certified Vastu specialists map spatial flows in offices, factories, and luxury residences. Using geopathic scanners and metal-wire grids, we install remedies without requiring structural demolition.",
    modules: [
      {
        id: 'commercial-vastu',
        title: "Commercial Office Zoning",
        icon: <Building2 className="text-gold" size={20} />,
        shortDesc: "Optimizing MD cabin placements, server zones, and main customer reception areas.",
        details: [
          "Balancing the Northeast entrance zones to maximize cash flow",
          "Aligning executive desks with Southwest support zones",
          "Zoning pantry fire elements to reduce administrative friction"
        ],
        capabilities: ["Entrance Audits", "Desk Alignments", "Zoning Grids"]
      },
      {
        id: 'remedial-vastu',
        title: "Non-Demolition Remedies",
        icon: <Layers className="text-gold" size={20} />,
        shortDesc: "Installing metallic energy balancing wires, helixes, and crystal energy grids.",
        details: [
          "Deploying copper and brass grid lines to seal geopathic stress",
          "Installing energy helixes to nullify negative cosmic flow",
          "Aura scanning to verify pre and post-remedy energy values"
        ],
        capabilities: ["Geopathic Strips", "Metallic Helixes", "Aura Verification"]
      }
    ],
    toolStack: [
      { name: "Magnetic Compass", category: "Direction", icon: "🧭" },
      { name: "Aura Scanner", category: "Energy", icon: "📡" },
      { name: "Brass Grids", category: "Remedies", icon: "🪙" },
      { name: "Copper Pyramids", category: "Remedies", icon: "🔺" }
    ],
    process: [
      { step: 1, name: "Site Energy Scan", desc: "Using advanced bio-energetic scanners to chart geopathic stress points." },
      { step: 2, name: "Quadrants Compass Check", desc: "Mapping the property onto the 16 Vastu directional zones." },
      { step: 3, name: "Metal-Grid Balancing", desc: "Inserting brass, copper, or lead bars under the floors to seal energy leaks." },
      { step: 4, name: "Aura Post-Evaluation", desc: "Re-scanning spatial aura metrics to guarantee a high positive rating." }
    ],
    estimationOptions: ["Residential Energy Scan", "Commercial Office Zoning", "Industrial Factory Balancing"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Residential") ? 2 : projectType.includes("Commercial") ? 3 : 5;
      let teamSize = 1;
      let cost = projectType.includes("Industrial") ? '$$$' : '$$';
      if (scale === 'enterprise') { timeline += 2; teamSize = 2; cost = '$$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(1, Math.round(timeline * 0.7)); }
      return {
        timeline, teamSize, cost,
        architecture: "Non-destructive geopathic frequency balancing coupled with 16-zone spatial mapping."
      };
    }
  },
  {
    id: 'architecture',
    title: "Architecture & Interior Design",
    tagline: "Bespoke spatial environments blending utility with modern aesthetics.",
    icon: <Building2 className="text-gold" size={24} />,
    heroText: "High-End Architectural Drafting",
    summary: "Nova Scape designs spatial environments where luxury interior styling meets structural drafting. We deliver complete CAD drawings, Revit models, and immersive photorealistic 3D renders customized to physical zoning regulations.",
    modules: [
      {
        id: 'drafting',
        title: "Structural CAD Drafting",
        icon: <Layers className="text-gold" size={20} />,
        shortDesc: "Complete structural blueprints, wiring paths, and dimension specifications.",
        details: [
          "Millimeter-precise architectural drafting layouts on AutoCAD",
          "Integrated electrical, drainage, and load bearing structural models",
          "Compliance mapping with local municipal building regulations"
        ],
        capabilities: ["AutoCAD Drafting", "BIM Revit Plans", "Zoning Clearance"]
      },
      {
        id: 'renders',
        title: "Photorealistic 3D Renders",
        icon: <Globe className="text-gold" size={20} />,
        shortDesc: "Stunning interior walkthroughs and high-fidelity exterior simulations.",
        details: [
          "Advanced material textures and lighting setups in V-Ray",
          "Immersive VR walk-through mockups for client reviews",
          "Precision physical dimension rendering matching spatial limits"
        ],
        capabilities: ["3ds Max Design", "V-Ray Lighting", "VR Spatial Tours"]
      }
    ],
    toolStack: [
      { name: "AutoCAD", category: "Blueprints", icon: "📐" },
      { name: "Autodesk Revit", category: "BIM Models", icon: "🏢" },
      { name: "3ds Max", category: "Modeling", icon: "📦" },
      { name: "V-Ray Render", category: "Visuals", icon: "🎨" }
    ],
    process: [
      { step: 1, name: "Concept Moodboarding", desc: "Defining stylistic themes, material specs, and color templates." },
      { step: 2, name: "Drafting Blueprint CADs", desc: "Generating high-precision spatial layouts and electrical schematics." },
      { step: 3, name: "3D Rendering Walkthroughs", desc: "Building photorealistic simulations showing light values and finishes." },
      { step: 4, name: "Site Supervision & Build", desc: "Supervising contracting staff to ensure exact replica of the renders." }
    ],
    estimationOptions: ["Villa Blueprint Drafting", "Photorealistic 3D Renderings", "Turnkey Interior Supervision"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Drafting") ? 6 : projectType.includes("Renderings") ? 4 : 12;
      let teamSize = 3;
      let cost = '$$$';
      if (scale === 'enterprise') { timeline = Math.round(timeline * 1.4); teamSize = 5; cost = '$$$$'; }
      else if (scale === 'prototype') { timeline = Math.round(timeline * 0.6); teamSize = 2; cost = '$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(3, Math.round(timeline * 0.8)); teamSize += 1; }
      return {
        timeline, teamSize, cost,
        architecture: "CAD layout sheets integrated with Revit modeling and bespoke material schedules."
      };
    }
  },
  {
    id: 'finance',
    title: "Financial Consulting",
    tagline: "Strategic wealth protection, capital advisory, and market trading.",
    icon: <TrendingUp className="text-gold" size={24} />,
    heroText: "Quantitative Capital Auditing",
    summary: "Nova Scape manages and structures client portfolios utilizing tax optimization models, strategic asset diversifications, and private coaching on stock derivatives hedging.",
    modules: [
      {
        id: 'portfolio',
        title: "Wealth Portfolio Strategy",
        icon: <TrendingUp className="text-gold" size={20} />,
        shortDesc: "Custom mutual fund, equity allocation, and sovereign bond portfolio matrices.",
        details: [
          "Minimizing volatility indexes through custom asset classes",
          "Independent performance diagnostics of existing wealth holdings",
          "Sourcing high-yielding corporate fixed-income and direct equity indices"
        ],
        capabilities: ["Asset Allocation", "Portfolio Audits", "Mutual Fund Models"]
      },
      {
        id: 'hedging',
        title: "Options Hedging Mentorship",
        icon: <Layers className="text-gold" size={20} />,
        shortDesc: "Private risk management systems and structural derivative options models.",
        details: [
          "Coaching on market technical charts, support levels, and volumes",
          "Deploying risk-neutral options strategies to hedge market drops",
          "Formulating risk-reward math models to preserve startup funds"
        ],
        capabilities: ["Derivatives Hedging", "Risk Mitigation", "Technical Analysis"]
      }
    ],
    toolStack: [
      { name: "TradingView", category: "Charts", icon: "📊" },
      { name: "Excel Solver", category: "Allocations", icon: "💻" },
      { name: "Option Pricing Calc", category: "Pricing", icon: "🧮" },
      { name: "Portfolio Analyzer", category: "Tracking", icon: "💼" }
    ],
    process: [
      { step: 1, name: "Asset & Liability Audit", desc: "Benchmarking current wealth risk thresholds and cash flow structures." },
      { step: 2, name: "Tax Sieve Alignment", desc: "Setting up compliance legal entities to shield capital gains safely." },
      { step: 3, name: "Technical Chart Tutoring", desc: "Familiarizing team on option premium decays and index trends." },
      { step: 4, name: "Allocation Rebalancing", desc: "Deploying capital across highly diversified mutual funds and hedging channels." }
    ],
    estimationOptions: ["Corporate Tax Optimization", "Wealth Portfolio Alignment", "Options Hedging Mentorship"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Tax") ? 4 : projectType.includes("Portfolio") ? 3 : 8;
      let teamSize = 2;
      let cost = '$$';
      if (scale === 'enterprise') { timeline += 3; teamSize = 3; cost = '$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(2, Math.round(timeline * 0.75)); }
      return {
        timeline, teamSize, cost,
        architecture: "Advanced Excel mathematical models and real-time equity/derivative data streams via TradingView."
      };
    }
  },
  {
    id: 'marketing',
    title: "Digital Marketing",
    tagline: "High-ROI digital search, reach, and brand conversion funnels.",
    icon: <Globe className="text-gold" size={24} />,
    heroText: "High-ROI Client Acquisition",
    summary: "Just like we optimize server pipelines, we construct automated customer marketing funnels. Combining targeted Meta/Google PPC campaigns with technical schema SEO, visual branding, creative video storytelling, and organic social media content curation, we scale business leads and customer retention efficiently.",
    modules: [
      {
        id: 'branding-identity',
        title: "Brand Strategy & Visual Identity",
        icon: <Palette className="text-gold" size={20} />,
        shortDesc: "Establishing high-vibrational brand logos, color guidelines, mood boards, and aesthetic corporate templates.",
        details: [
          "Designing pristine vector logos, typography selection, and layout guidelines",
          "Creating comprehensive brand book manuals and presentation deck templates",
          "Syllable and numeric resonance alignments matching business name vibrations"
        ],
        capabilities: ["Logo Design", "Typography", "Brand Book", "Aesthetics Layout"]
      },
      {
        id: 'ad-campaigns',
        title: "PPC Meta & Google Ads",
        icon: <Globe className="text-gold" size={20} />,
        shortDesc: "Deploying high-converting ad copies, tracking pixels, and custom audience segments.",
        details: [
          "Designing high-CTR ad creative banners, landing copies, and lead captures",
          "Setting up Meta Pixel, custom conversions, and Google Tag Manager",
          "A/B split testing ad copies to drive customer acquisition costs down"
        ],
        capabilities: ["Meta Ads Manager", "Google AdWords", "Tag Manager Pixels"]
      },
      {
        id: 'social-media-management',
        title: "Social Media & Community Curation",
        icon: <Share2 className="text-gold" size={20} />,
        shortDesc: "Curating active channels (LinkedIn, Instagram, YouTube) to foster organic customer trust and community interaction.",
        details: [
          "Formulating monthly aesthetic social media content calendars with high-retention copy hooks",
          "Organic page growth strategy, engagement loops, and DM sequence automation setups",
          "Scouting and organizing strategic micro-influencer partnership campaigns"
        ],
        capabilities: ["Instagram Reels", "LinkedIn Content", "Community Growth", "Influencer Strategy"]
      },
      {
        id: 'video-editing',
        title: "Motion Graphics & Video Editing",
        icon: <Video className="text-gold" size={20} />,
        shortDesc: "Constructing high-retention vertical reels, corporate product films, and animated explainer clips.",
        details: [
          "Precision timeline editing, multi-cam trimming, and color grading on Premiere Pro",
          "Designing attention-grabbing intro animations and title motion graphics in After Effects",
          "Sound engineering: noise cancellation, background sound SFX, and pacing alignments"
        ],
        capabilities: ["Reels & Shorts", "Color Grading", "After Effects Motion", "Audio Design"]
      },
      {
        id: 'technical-seo',
        title: "Technical Schema SEO",
        icon: <Terminal className="text-gold" size={20} />,
        shortDesc: "Enhancing organic crawl budgets, site speeds, and local business keyword authority.",
        details: [
          "Restructuring JSON-LD schema markings for search rich snippets",
          "Optimizing Core Web Vitals to rank top on Google mobile search",
          "Analyzing competitors backlink structures and keyword shortfalls"
        ],
        capabilities: ["SEMrush Audits", "Search Console", "Core Web Vitals"]
      },
      {
        id: 'email-automations',
        title: "Email CRM Drip Funnels",
        icon: <Layers className="text-gold" size={20} />,
        shortDesc: "Linking site capture forms with HubSpot workflows and email triggers.",
        details: [
          "Designing responsive email layouts with automated call-to-actions",
          "Structuring lead scores and subscriber tags inside CRMs",
          "Developing automated feedback and online review capture logs"
        ],
        capabilities: ["HubSpot Sequences", "Mailchimp Automation", "CRM Lead Scores"]
      }
    ],
    toolStack: [
      { name: "Adobe Premiere Pro", category: "Video Editing", icon: "🎬" },
      { name: "Adobe After Effects", category: "Motion Graphics", icon: "✨" },
      { name: "Adobe Illustrator", category: "Graphic Design", icon: "🎨" },
      { name: "Figma & Photoshop", category: "Branding & UI", icon: "📐" },
      { name: "Meta Ads Manager", category: "Ads", icon: "🌐" },
      { name: "Google Tag Manager", category: "Tracking", icon: "🏷️" },
      { name: "SEMrush Analytics", category: "SEO", icon: "🔍" },
      { name: "HubSpot Marketing", category: "CRM", icon: "🧡" }
    ],
    process: [
      { step: 1, name: "Identity & Branding Definition", desc: "Crafting beautiful mood boards, logos, guidelines, and syllable harmony." },
      { step: 2, name: "Video & Graphic Production", desc: "Designing viral video shorts, reels, and high-impact graphic design banner assets." },
      { step: 3, name: "Landing Funnel Construction", desc: "Drafting high-speed mobile landing pages with clear call-to-action buttons." },
      { step: 4, name: "Omnichannel Execution", desc: "Deploying Meta Pixel trackers, PPC ad runs, and scheduling structured social content." }
    ],
    estimationOptions: ["Corporate Branding & Graphic Kit", "Social Media Video & Reel Suite", "Automated Conversion Funnel", "High-ROI Meta/Google Ads", "Technical SEO Alignment"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Branding") ? 3 : projectType.includes("Video") ? 4 : projectType.includes("Funnel") ? 6 : projectType.includes("Ads") ? 4 : 8;
      let teamSize = 2;
      let cost = '$$';
      if (scale === 'enterprise') { timeline = Math.round(timeline * 1.3); teamSize = 4; cost = '$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(2, Math.round(timeline * 0.8)); teamSize += 1; }
      return {
        timeline, teamSize, cost,
        architecture: "Meta Conversion API pipelines combined with Adobe Creative Suite graphics, Premiere/After Effects videos, and HubSpot automation."
      };
    }
  },
  {
    id: 'education',
    title: "Education Academy",
    tagline: "Empowering next-gen professionals with financial and career literacy.",
    icon: <GraduationCap className="text-gold" size={24} />,
    heroText: "Certified Financial Trading Bootcamps",
    summary: "Nova Scape Academy hosts bootcamps on price action charts, and coordinates student psychometric profiles to match them with robust corporate roles.",
    modules: [
      {
        id: 'stock-workshops',
        title: "Certified Trading Seminars",
        icon: <GraduationCap className="text-gold" size={20} />,
        shortDesc: "Understanding stock indices, price volumes, candlestick signals, and trading rules.",
        details: [
          "Hands-on training with real-time paper trading chart tools",
          "Step-by-step options premium decaying math explanations",
          "Strict risk management and position sizing protocols"
        ],
        capabilities: ["Price Action Core", "Position Sizing", "Simulator Studies"]
      },
      {
        id: 'psychometrics',
        title: "Career Trajectory Mapping",
        icon: <Brain className="text-gold" size={20} />,
        shortDesc: "Assessing youth skill levels, aptitude benchmarks, and role fits.",
        details: [
          "Administering professional cognitive and logic aptitude profiles",
          "Personalized 1-on-1 career path advisory sessions",
          "Providing resume drafting templates for modern tech jobs"
        ],
        capabilities: ["Aptitude Profiling", "Psychometrics", "Career Advisory"]
      }
    ],
    toolStack: [
      { name: "Trading Simulators", category: "Simulators", icon: "📉" },
      { name: "Psychometric Rubrics", category: "Assessments", icon: "🧠" },
      { name: "LMS Portal System", category: "E-Learning", icon: "📚" },
      { name: "Resume Builder Tool", category: "Tools", icon: "📄" }
    ],
    process: [
      { step: 1, name: "Baseline Skill Diagnosis", desc: "Auditing students logic, stock familiarity, and personal career targets." },
      { step: 2, name: "Intensive Classroom Boot", desc: "Conducting rigorous sessions with structured tests." },
      { step: 3, name: "Mock Trading Simulators", desc: "Running paper trading matches to verify chart reading execution." },
      { step: 4, name: "Certification & Guidance", desc: "Issuing certificates and recommending candidates to elite partners." }
    ],
    estimationOptions: ["Stock Market Certified Seminar", "Executive Leadership Bootcamps", "Student Career Psychometrics"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Seminar") ? 3 : projectType.includes("Bootcamp") ? 4 : 2;
      let teamSize = 2;
      let cost = '$';
      if (scale === 'enterprise') { timeline += 2; teamSize = 3; cost = '$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(1, Math.round(timeline * 0.7)); }
      return {
        timeline, teamSize, cost,
        architecture: "Tailored educational syllabus matrices combined with interactive assessment scoring models."
      };
    }
  },
  {
    id: 'wellness',
    title: "Health & Wellness",
    tagline: "Holistic wellness advising for physical and mental longevity.",
    icon: <HeartPulse className="text-gold" size={24} />,
    heroText: "Corporate Longevity Architecting",
    summary: "Our workspace designs optimize physical posture and light cycles, while our personalized wellness blueprints maximize mental energy and physical endurance.",
    modules: [
      {
        id: 'ergo-design',
        title: "Ergonomic Office Setups",
        icon: <HomeIcon className="text-gold" size={20} />,
        shortDesc: "Analyzing desk alignments, screen heights, and spinal-friendly furniture fits.",
        details: [
          "Verifying dual-zone circadian and color temperature illumination",
          "Postural checks to minimize muscular strain across team desks",
          "Designing quiet physical rest and bio-recharge spatial zones"
        ],
        capabilities: ["Spine Ergonomics", "Circadian Lighting", "Stress Reductions"]
      },
      {
        id: 'longevity',
        title: "Somatic Metabolic Coaching",
        icon: <HeartPulse className="text-gold" size={20} />,
        shortDesc: "Metabolic health advice, stress hormone diagnostics, and longevity meal plans.",
        details: [
          "Analyzing daily heart rate variability metrics to prevent burnout",
          "Somatic breathwork steps to lower executive stress during pitches",
          "Diet planning to support steady cognitive concentration"
        ],
        capabilities: ["HRV Diagnostics", "Metabolic Advisory", "Breathwork Core"]
      }
    ],
    toolStack: [
      { name: "Posture Profilers", category: "Ergonomics", icon: "🪑" },
      { name: "HRV Stress Monitors", category: "Stress", icon: "💓" },
      { name: "Circadian Controllers", category: "Lighting", icon: "💡" },
      { name: "Somatic Breath Timers", category: "Breathwork", icon: "⏱️" }
    ],
    process: [
      { step: 1, name: "Spatial Stress Auditing", desc: "Examining desk spine stresses and blue light output metrics." },
      { step: 2, name: "HRV Diagnostic Scan", desc: "Mapping heart variability levels under simulated business workloads." },
      { step: 3, name: "Ergonomic & Light Setup", desc: "Deploying spinal-friendly chairs and warm circadian light grids." },
      { step: 4, name: "Somatic Habits Training", desc: "Establishing deep 5-minute breathing routines inside team calendars." }
    ],
    estimationOptions: ["Ergonomic Office Audit", "Longevity Nutrition Planning", "Corporate Mindfulness Camps"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Audit") ? 3 : projectType.includes("Nutrition") ? 4 : 2;
      let teamSize = 1;
      let cost = '$';
      if (scale === 'enterprise') { timeline += 2; teamSize = 2; cost = '$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(1, Math.round(timeline * 0.7)); }
      return {
        timeline, teamSize, cost,
        architecture: "Clinical ergonomic postural audits combined with smart light automation and HRV charts."
      };
    }
  },
  {
    id: 'realestate',
    title: "Real Estate Consulting",
    tagline: "Secure land acquisition and independent asset valuations.",
    icon: <Landmark className="text-gold" size={24} />,
    heroText: "Secured Property Valuations",
    summary: "Nova Scape protects land purchases by executing title trace audits, municipal zoning clearances, and independent comparable calculations.",
    modules: [
      {
        id: 'due-diligence',
        title: "Title & Municipal Audits",
        icon: <Landmark className="text-gold" size={20} />,
        shortDesc: "Tracing ownership history, municipal litigation registries, and zoning laws.",
        details: [
          "Executing 30-year legal land title inspections across registries",
          "Verifying zoning limits and building height constraints",
          "Securing encumbrance certification logs before signing deposits"
        ],
        capabilities: ["Zoning Clearance", "Title Trace Checks", "Litigation Audits"]
      },
      {
        id: 'roi-modeling',
        title: "SOW Valuation Audits",
        icon: <TrendingUp className="text-gold" size={20} />,
        shortDesc: "Compiling fair-market real estate pricing data and ROI forecast sheets.",
        details: [
          "Analyzing geographic purchase demand spikes over past years",
          "Drafting independent cost-to-rebuild asset financial sheets",
          "Compiling net-yield projections on premium commercial leases"
        ],
        capabilities: ["ROI Modeling", "Comparable Indexing", "Asset Valuations"]
      }
    ],
    toolStack: [
      { name: "Zoning Registries", category: "Diligence", icon: "🗺️" },
      { name: "SOW Valuation Model", category: "Financials", icon: "💵" },
      { name: "Title Search Indices", category: "Diligence", icon: "📜" },
      { name: "Escrow Safe Portal", category: "Transactions", icon: "🔒" }
    ],
    process: [
      { step: 1, name: "Property Site Sourcing", desc: "Sourcing verified commercial land listings matching client requests." },
      { step: 2, name: "Registry Title Tracing", desc: "Auditing historic property deeds to confirm zero outstanding liens." },
      { step: 3, name: "Comparable Pricing Aud", desc: "Matching developer quotes with surrounding square-foot market sales." },
      { step: 4, name: "Escrow Vetting Close", desc: "Securing contracts and locking funds in compliance bank structures." }
    ],
    estimationOptions: ["Land Title & Municipal Zoning", "Independent SOW Valuations", "Joint Venture Structuring"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Zoning") ? 4 : projectType.includes("Valuations") ? 3 : 6;
      let teamSize = 2;
      let cost = '$$';
      if (scale === 'enterprise') { timeline += 2; teamSize = 3; cost = '$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(2, Math.round(timeline * 0.75)); }
      return {
        timeline, teamSize, cost,
        architecture: "Detailed municipal zoning registers combined with localized commercial market data spreadsheets."
      };
    }
  },
  {
    id: 'hospitality',
    title: "Hospitality Management",
    tagline: "Optimizing operations and guest experiences for premium resorts.",
    icon: <Coffee className="text-gold" size={24} />,
    heroText: "Resort Operational Blueprints",
    summary: "Nova Scape writes operational SOP manuals, conducts F&B margin audits, and deploys dynamic yield-pricing models to boost premium resort revenues.",
    modules: [
      {
        id: 'sop-manuals',
        title: "Luxury SOP Blueprints",
        icon: <Coffee className="text-gold" size={20} />,
        shortDesc: "Standardizing service greeting protocols, food serving checks, and room auditing lists.",
        details: [
          "Drafting step-by-step guest reception script manuals",
          "Formulating room housekeeping inspection checklists",
          "Conducting luxury hospitality trainings for hotel staff"
        ],
        capabilities: ["SOP Checklists", "Staff Guidelines", "Luxury Standards"]
      },
      {
        id: 'yield-mgmt',
        title: "F&B Margin & Pricing Audits",
        icon: <TrendingUp className="text-gold" size={20} />,
        shortDesc: "Analyzing culinary menu margins, kitchen waste volumes, and dynamic occupancy rates.",
        details: [
          "Optimizing dynamic pricing rules inside reservation engines",
          "Auditing food ingredient purchase channels to prune margins",
          "Negotiating bulk supply chain deals with verified providers"
        ],
        capabilities: ["Margin Auditing", "Yield Optimization", "Dynamic Pricing"]
      }
    ],
    toolStack: [
      { name: "PMS Systems", category: "Reservations", icon: "🏨" },
      { name: "Menu Cost Analyzer", category: "Margins", icon: "🍳" },
      { name: "SOP Checklist Engine", category: "Standards", icon: "📋" },
      { name: "Roster Planner Tool", category: "Schedules", icon: "⏰" }
    ],
    process: [
      { step: 1, name: "Hotel Operations Scan", desc: "Evaluating guest reviews and identifying key operational speed bottlenecks." },
      { step: 2, name: "SOP Manual Drafting", desc: "Writing comprehensive brand guidelines and hotel checklists." },
      { step: 3, name: "F&B Supply Chain Tuning", desc: "Renegotiating supplier rates and auditing kitchen food waste logs." },
      { step: 4, name: "Yield Engine Deployment", desc: "Integrating automated room-pricing rules into reservation interfaces." }
    ],
    estimationOptions: ["Luxury Resort SOP Manuals", "Staff F&B Yield Coaching", "Pre-Launch Dynamic Pricing"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("SOP") ? 8 : projectType.includes("Coaching") ? 4 : 6;
      let teamSize = 2;
      let cost = '$$$';
      if (scale === 'enterprise') { timeline += 4; teamSize = 4; cost = '$$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(3, Math.round(timeline * 0.75)); }
      return {
        timeline, teamSize, cost,
        architecture: "Integrated hotel PMS software scripts paired with advanced kitchen margin spreadsheets."
      };
    }
  },
  {
    id: 'tech_software',
    title: "Software Application Development",
    tagline: "High-performance, secure, and beautiful bespoke software engineered for growth.",
    icon: <Code className="text-gold" size={24} />,
    heroText: "Bespoke Software Engineering",
    summary: "We design and launch scalable web interfaces, user portals, and software engines. Utilizing modern typescript, node servers, and robust postgres databases, we turn ideas into solid code.",
    modules: [
      {
        id: 'web-apps',
        title: "Bespoke Web Platforms & SaaS",
        icon: <Globe className="text-gold" size={20} />,
        shortDesc: "Bespoke customer logins, multi-tenant databases, and fast server-rendered web systems.",
        details: [
          "Server-side rendering (SSR) setups via Next.js to load pages instantly",
          "Complex user permissions and multi-tenant DB schemas",
          "Secure user login integrations and encrypted data storage logs"
        ],
        capabilities: ["React.js", "Next.js", "TypeScript", "Node.js", "PostgreSQL"]
      },
      {
        id: 'mobile-apps',
        title: "Premium Mobile Applications",
        icon: <Smartphone className="text-gold" size={20} />,
        shortDesc: "High-performance iOS and Android builds centering responsive screen touch loops.",
        details: [
          "Robust cross-platform development with optimized render loops",
          "Offline synchronization engines with persistent local databases",
          "Biometric security, native camera integrations, and background tasks"
        ],
        capabilities: ["React Native", "Flutter", "SQLite", "Swift", "Kotlin"]
      }
    ],
    toolStack: [
      { name: "React.js", category: "Frontend", icon: "⚛️" },
      { name: "Next.js", category: "Frontend", icon: "🌐" },
      { name: "TypeScript", category: "Language", icon: "🦕" },
      { name: "Node.js", category: "Backend", icon: "🟢" },
      { name: "PostgreSQL", category: "Database", icon: "🐘" },
      { name: "Redis", category: "Cache", icon: "🔴" }
    ],
    process: [
      { step: 1, name: "API & Data Blueprinting", desc: "Structuring database schemas, mapping endpoints, and logging schemas." },
      { step: 2, name: "UX Interactive Wireframes", desc: "Prototyping responsive high-contrast client portals early." },
      { step: 3, name: "Agile Sprints Engineering", desc: "Writing clean, modular, typed code with automated linting tests." },
      { step: 4, name: "Automated QA & Load Testing", desc: "Testing backend speeds, mock database loads, and security paths." }
    ],
    estimationOptions: ["Enterprise Web Portal", "Premium Mobile App", "Bespoke SaaS Engine"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Web") ? 14 : projectType.includes("Mobile") ? 16 : 18;
      let teamSize = 4;
      let cost = '$$$';
      if (scale === 'prototype') { timeline = Math.round(timeline * 0.5); teamSize = 2; cost = '$'; }
      else if (scale === 'enterprise') { timeline = Math.round(timeline * 1.4); teamSize = 6; cost = '$$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(4, Math.round(timeline * 0.75)); teamSize += 1; }
      return {
        timeline, teamSize, cost,
        architecture: "React frontend coupled with modular Express/NestJS APIs and resilient PostgreSQL databases."
      };
    }
  },
  {
    id: 'tech_infra',
    title: "IT Infrastructure & Cloud",
    tagline: "Resilient cloud configurations, managed enterprise networks, and strict cybersecurity.",
    icon: <Server className="text-gold" size={24} />,
    heroText: "Enterprise Cloud Operations",
    summary: "We configure cost-efficient cloud servers, multi-region database backups, automated Docker pipelines, and zero-trust firewall compliance parameters.",
    modules: [
      {
        id: 'cloud-mig',
        title: "Multi-Region Cloud Setup",
        icon: <Layers className="text-gold" size={20} />,
        shortDesc: "Automated Terraform configurations to launch cost-optimized virtual servers.",
        details: [
          "Zero-downtime database and server transfers with validation checks",
          "Deploying autoscaling compute rules to absorb sudden user spikes",
          "Automated server backups mapping to secure geographic mirrors"
        ],
        capabilities: ["AWS Setup", "Google Cloud", "Terraform", "Docker Core"]
      },
      {
        id: 'cybersec',
        title: "Security & Compliance Audits",
        icon: <Shield className="text-gold" size={20} />,
        shortDesc: "Hardening server firewalls, configuring SSLs, and mapping SOC2/HIPAA compliance logs.",
        details: [
          "Configuring multi-factor corporate logins and VPN paths",
          "Scanning databases to block potential SQL and scripts exploits",
          "Compiling system audit logs to pass strict SOC2 validation audits"
        ],
        capabilities: ["Cloudflare WAF", "SSL/TLS Hardening", "IAM Zero Trust"]
      }
    ],
    toolStack: [
      { name: "Amazon AWS", category: "Cloud Services", icon: "☁️" },
      { name: "Docker", category: "Containers", icon: "🐳" },
      { name: "Kubernetes", category: "Orchestration", icon: "☸️" },
      { name: "Terraform", category: "DevOps", icon: "🛠️" },
      { name: "Cloudflare", category: "WAF/CDN", icon: "🧡" },
      { name: "Nginx Server", category: "Server", icon: "⚙️" }
    ],
    process: [
      { step: 1, name: "Infra Bottleneck Auditing", desc: "Analyzing current cloud bills, slow server logs, and security risks." },
      { step: 2, name: "Terraform Script Drafting", desc: "Writing modular infrastructure scripts to manage servers programmatically." },
      { step: 3, name: "Multi-Zone Server Deploy", desc: "Deploying containerized staging nodes and launching safe migrations." },
      { step: 4, name: "WAF & Log Configuration", desc: "Locking firewalls, installing secure SSL certs, and launching telemetry logs." }
    ],
    estimationOptions: ["Cloud Infrastructure Setup", "Enterprise Security Audit", "Managed Backup & SLA Support"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Setup") ? 8 : projectType.includes("Audit") ? 6 : 10;
      let teamSize = 3;
      let cost = '$$';
      if (scale === 'enterprise') { timeline += 4; teamSize = 5; cost = '$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(3, Math.round(timeline * 0.75)); }
      return {
        timeline, teamSize, cost,
        architecture: "Terraform scripting coupled with Multi-Region AWS hosting, Kubernetes, and Cloudflare WAF routing."
      };
    }
  },
  {
    id: 'tech_datascience',
    title: "Data Science & AI Solutions",
    tagline: "Turning high-volume organizational data into predictive insights and intelligent actions.",
    icon: <Brain className="text-gold" size={24} />,
    heroText: "Intelligent AI & Predictive Analytics",
    summary: "We configure server-side Gemini RAG models, vectorize unstructured PDF dossiers, and construct real-time executive analytics dashboards in Recharts and D3.",
    modules: [
      {
        id: 'rag-assistants',
        title: "Gemini AI Agents & RAG",
        icon: <Brain className="text-gold" size={20} />,
        shortDesc: "Automating knowledge retrieval from corporate PDFs using LLMs and Vector DBs.",
        details: [
          "Deploying fast pinecone vector indices of unstructured documents",
          "Writing server-side Gemini prompts to deliver zero-hallucination support",
          "Constructing conversational chatbot widgets for automated client booking"
        ],
        capabilities: ["Gemini 3.5 API", "Pinecone VectorDB", "Node.js RAG Engine"]
      },
      {
        id: 'analytics',
        title: "BI Analytics & ETL",
        icon: <TrendingUp className="text-gold" size={20} />,
        shortDesc: "Pruning raw server data, feeding warehouses, and building web metrics charts.",
        details: [
          "Automating ETL pipelines to load raw SQL logs into BigQuery",
          "Designing high-contrast Recharts visual tracking bars and graphs",
          "Compiling hourly metrics alerts inside team Slack channels"
        ],
        capabilities: ["Postgres SQL", "Google BigQuery", "Recharts Web Viz"]
      }
    ],
    toolStack: [
      { name: "Python", category: "Language", icon: "🐍" },
      { name: "Pinecone", category: "Vector DB", icon: "🌲" },
      { name: "Google BigQuery", category: "Warehousing", icon: "📊" },
      { name: "Recharts", category: "Visualization", icon: "📈" },
      { name: "TensorFlow", category: "AI Modeling", icon: "🧠" },
      { name: "D3.js Viz", category: "Visualization", icon: "🎨" }
    ],
    process: [
      { step: 1, name: "Data Schema Auditing", desc: "Analyzing available database columns, transaction records, and logs formats." },
      { step: 2, name: "Vector Index Embedding", desc: "Ingesting PDFs, splitting texts, and embedding vectors inside Pinecone DB." },
      { step: 3, name: "AI Agent API Constructing", desc: "Writing Gemini server endpoints and tuning response constraints." },
      { step: 4, name: "Dashboard Visual Drafting", desc: "Connecting Recharts components to display data fields with warm gold styles." }
    ],
    estimationOptions: ["AI Custom Assistant (RAG)", "Business Intelligence Dashboard", "Predictive Forecasting Pipeline"],
    estimationFormula: (scale, urgency, projectType) => {
      let timeline = projectType.includes("Assistant") ? 10 : projectType.includes("Dashboard") ? 8 : 12;
      let teamSize = 3;
      let cost = '$$$';
      if (scale === 'enterprise') { timeline += 4; teamSize = 5; cost = '$$$$'; }
      if (urgency === 'fasttrack') { timeline = Math.max(4, Math.round(timeline * 0.75)); }
      return {
        timeline, teamSize, cost,
        architecture: "Server-side Gemini 3.5 LLM prompts matched with Pinecone indices, Express servers, and React charting canvases."
      };
    }
  }
];
