import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Globe, Phone, Mail, Award, Navigation, Info, Users, Shield, Star, Sparkles } from 'lucide-react';
import { triggerConsultationModal } from './ConsultationModal';

interface Hub {
  id: string;
  city: string;
  name: string;
  type: string;
  address: string;
  phone: string;
  email: string;
  coordinates: { x: number; y: number }; // Percentage coordinate on our custom stylized map
  lead: string;
  specialty: string;
  reachRadius: string;
  projectsActive: number;
}

const HUBS_DATA: Hub[] = [
  {
    id: 'patna',
    city: 'Patna, Bihar',
    name: 'Nova Scape Central Corporate HQ',
    type: 'Headquarters',
    address: 'At Swaraj World School Opposite Building, East Lakshmi Nagar, ADM Road, Ramkrishan Nagar, Patna 800030',
    phone: '+91 70916 74769',
    email: 'hq@novascape.com',
    coordinates: { x: 55, y: 38 }, // Center-east of India-like grid
    lead: 'Prem Kumar Gupta (Founder & Chief Architect)',
    specialty: 'Architecture, Real Estate Master-planning, Vastu & Astrology Advisory',
    reachRadius: 'Entire East India & Bihar Region',
    projectsActive: 280
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru, Karnataka',
    name: 'South India Tech & Innovation Hub',
    type: 'Regional Office',
    address: 'Prestige Tech Park, Outer Ring Road, Bengaluru, Karnataka 560103',
    phone: '+91 80 4912 7300',
    email: 'south@novascape.com',
    coordinates: { x: 42, y: 80 }, // South India
    lead: 'R. K. Swamy (Sr. Tech Consultant)',
    specialty: 'Enterprise IT, Custom Software & Fintech Architectures',
    reachRadius: 'Karnataka, Tamil Nadu & Telangana',
    projectsActive: 195
  },
  {
    id: 'rishikesh',
    city: 'Rishikesh, Uttarakhand',
    name: 'Himalayan Holistic Wellness & Design Retreat',
    type: 'Specialized Center',
    address: 'Near Laxman Jhula, Tapovan, Rishikesh, Uttarakhand 249192',
    phone: '+91 135 243 9011',
    email: 'wellness@novascape.com',
    coordinates: { x: 34, y: 15 }, // North India
    lead: 'Acharya V. Shastri (Lead Energetics & Vastu consultant)',
    specialty: 'Vastu Shastra Audits, Biophilic Eco-Resort Designs & Wellness Consulting',
    reachRadius: 'North India & Himalayan Foothills',
    projectsActive: 64
  },
  {
    id: 'noida',
    city: 'Greater Noida, UP',
    name: 'NCR Urban Planning & Real Estate Cell',
    type: 'Advisory Office',
    address: 'Knowledge Park II, Greater Noida, Uttar Pradesh 201310',
    phone: '+91 120 4889 210',
    email: 'ncr@novascape.com',
    coordinates: { x: 30, y: 28 }, // Near North-West
    lead: 'Sanjeev Kumar Sinha (Advisory Director)',
    specialty: 'Zoning Approvals, Industrial Liaisons & Real Estate Clearance',
    reachRadius: 'Delhi NCR & Western Uttar Pradesh',
    projectsActive: 120
  },
  {
    id: 'ranchi',
    city: 'Ranchi, Jharkhand',
    name: 'Eastern Wealth & Mineral Zone Liaison',
    type: 'Advisory Hub',
    address: 'Harmu Road, Opposite Ground, Ranchi, Jharkhand 834001',
    phone: '+91 651 223 4101',
    email: 'ranchi@novascape.com',
    coordinates: { x: 62, y: 45 }, // Slightly south-east of Patna
    lead: 'Dinesh Prasad (Corporate Wealth Partner)',
    specialty: 'Financial Literacy, Corporate Advisory & Land Acquisitions',
    reachRadius: 'Jharkhand, Odisha & Chhattisgarh',
    projectsActive: 88
  },
  {
    id: 'muzaffarpur',
    city: 'Muzaffarpur, Bihar',
    name: 'North Bihar Commercial & Retail Cell',
    type: 'Consulting Outlet',
    address: 'Mithanpura, Club Road, Muzaffarpur, Bihar 842002',
    phone: '+91 621 228 9912',
    email: 'muzaffarpur@novascape.com',
    coordinates: { x: 57, y: 34 }, // North of Patna
    lead: 'Manoj Gupta (Commercial Operations lead)',
    specialty: 'Commercial Vastu Shastra, Retail Planning & Local Career Guidance',
    reachRadius: 'North Bihar & Indo-Nepal Border Region',
    projectsActive: 110
  }
];

export default function ReachMap() {
  const [selectedHub, setSelectedHub] = useState<Hub>(HUBS_DATA[0]);
  const [hoveredHub, setHoveredHub] = useState<Hub | null>(null);

  return (
    <section className="py-32 bg-gray-50 relative overflow-hidden" id="service-reach-map">
      {/* Visual Backing Gradients */}
      <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-navy/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full"
          >
            <Globe size={11} className="animate-spin-slow text-gold" /> Physical Credibility &amp; Presence
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-navy tracking-tight leading-none"
          >
            Our Service Reach &amp; Offices
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 mt-4 max-w-2xl mx-auto text-base"
          >
            With strategically stationed administrative headquarters, planning zones, and wellness sanctuaries, Nova Scape coordinates seamless multidisciplinary consultations.
          </motion.p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8 rounded-full" />
        </div>

        {/* Dynamic Map and Information Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Stylized Vector Map (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-[0_10px_45px_-12px_rgba(11,31,59,0.06)] relative overflow-hidden group/map min-h-[460px] flex flex-col justify-between">
            
            {/* Map title watermark */}
            <div className="absolute top-4 left-4 z-10 flex flex-col">
              <span className="text-[10px] font-black tracking-widest text-navy/40 uppercase">Interactive Network Map</span>
              <span className="text-[9px] text-gray-400 font-medium">Click on any gold pulse to view office details</span>
            </div>

            {/* Simulated Grid Scale metric */}
            <div className="absolute bottom-4 left-4 z-10 border-l border-b border-gray-200 p-1 pl-2 pb-1.5 flex flex-col text-[8px] font-mono text-gray-400">
              <span>SCALE: 1:5,000,000</span>
              <span className="mt-0.5 font-bold text-navy/60">ACTIVE HUBS: {HUBS_DATA.length}</span>
            </div>

            {/* Stylized Map Container */}
            <div className="relative w-full h-80 sm:h-[400px] flex items-center justify-center mt-6">
              
              {/* Abstract Topographic/Foliation Grid Overlay SVG */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.06] text-navy" fill="none" viewBox="0 0 500 400">
                <defs>
                  <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#gridPattern)" />
                {/* Simulated contour lines for geographic design look */}
                <path d="M 50,50 Q 150,20 250,80 T 450,50" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
                <path d="M 20,150 Q 180,90 320,220 T 480,180" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 10,280 Q 200,320 300,240 T 490,310" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
              </svg>

              {/* High-fidelity Stylized representation of India outlines / node maps */}
              <svg className="w-full h-full max-w-[450px] max-h-[380px] text-navy/10 group-hover/map:text-navy/15 transition-colors duration-500" viewBox="0 0 320 380" fill="none" stroke="currentColor" strokeWidth="1">
                {/* Stylized vector polyline that looks like schematic India boundaries */}
                <polygon 
                  points="140,20 180,30 210,60 220,100 280,110 300,140 250,160 270,190 290,200 250,230 230,220 200,240 160,280 150,320 160,360 140,370 110,340 100,280 80,260 70,220 50,190 40,170 10,140 30,110 50,120 70,80 110,70" 
                  strokeWidth="1.5"
                  className="fill-gray-50/20 transition-all duration-700"
                />
                
                {/* Node interconnection lines showing communications and data reach */}
                <g className="stroke-gold/25" strokeWidth="0.75" strokeDasharray="3 3">
                  <line x1="176" y1="144" x2="134" y2="304" /> {/* Patna HQ to Bengaluru */}
                  <line x1="176" y1="144" x2="108" y2="57" />  {/* Patna HQ to Rishikesh */}
                  <line x1="176" y1="144" x2="96" y2="106" />  {/* Patna HQ to Greater Noida */}
                  <line x1="176" y1="144" x2="198" y2="171" /> {/* Patna HQ to Ranchi */}
                  <line x1="176" y1="144" x2="182" y2="129" /> {/* Patna HQ to Muzaffarpur */}
                </g>
              </svg>

              {/* Dynamic Interactive Pulse Node Elements */}
              {HUBS_DATA.map((hub) => {
                const isSelected = selectedHub.id === hub.id;
                // Convert coordinates to fit inside SVG projection scale safely
                const mapLeft = `${hub.coordinates.x}%`;
                const mapTop = `${hub.coordinates.y}%`;

                return (
                  <div
                    key={hub.id}
                    style={{ left: mapLeft, top: mapTop }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group/node"
                    onClick={() => setSelectedHub(hub)}
                    onMouseEnter={() => setHoveredHub(hub)}
                    onMouseLeave={() => setHoveredHub(null)}
                  >
                    {/* Ring Outer Pulse */}
                    <div className={`absolute -inset-4 rounded-full transition-all duration-300 ${
                      isSelected ? 'bg-gold/30 scale-120 animate-ping' : 'bg-navy/10 group-hover/node:bg-gold/20 scale-100 group-hover/node:scale-110'
                    }`} />

                    {/* Ring Inner outline */}
                    <div className={`absolute -inset-1.5 rounded-full border-2 transition-all duration-300 ${
                      isSelected ? 'border-gold bg-white' : 'border-navy/40 group-hover/node:border-gold'
                    }`} />

                    {/* Core Solid point */}
                    <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg ${
                      isSelected ? 'bg-gold' : 'bg-navy group-hover/node:bg-gold'
                    }`}>
                      <MapPin size={7} className="text-white" />
                    </div>

                    {/* Micro Hover Tag Tooltip */}
                    <AnimatePresence>
                      {hoveredHub?.id === hub.id && !isSelected && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.95 }}
                          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-navy text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-xl border border-gold/30 whitespace-nowrap z-30"
                        >
                          {hub.city}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Quick Map Legend */}
            <div className="flex flex-wrap items-center gap-4 text-[9px] font-bold text-gray-400 mt-4 border-t border-gray-50 pt-4 uppercase tracking-widest">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-gold inline-block animate-pulse" /> Selected Hub</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-navy inline-block" /> Active Branch</span>
              <span className="flex items-center gap-1"><span className="border-b border-dashed border-gold/50 w-6 inline-block" /> Regional Coordination</span>
            </div>
          </div>

          {/* Right Column: Branded Detail Information Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            
            {/* Quick tab filters to choose hub by text */}
            <div className="flex flex-wrap gap-2 mb-2 p-1 bg-gray-100 border border-gray-200/50 rounded-lg">
              {HUBS_DATA.map((hub) => (
                <button
                  key={hub.id}
                  onClick={() => setSelectedHub(hub)}
                  className={`px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-md transition-all ${
                    selectedHub.id === hub.id 
                      ? 'bg-navy text-white shadow' 
                      : 'text-gray-500 hover:text-navy hover:bg-white/50'
                  }`}
                >
                  {hub.id.charAt(0).toUpperCase() + hub.id.slice(1)}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedHub.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-navy text-white p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden"
              >
                {/* Decorative gold mesh vector backing inside details */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none" />

                {/* Branch type badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-black text-navy bg-gold px-3 py-1 uppercase tracking-widest rounded-sm">
                    {selectedHub.type}
                  </span>
                  
                  <span className="flex items-center gap-1.5 text-[10px] text-gold font-extrabold uppercase tracking-widest">
                    <Navigation size={12} className="animate-pulse" />
                    {selectedHub.city}
                  </span>
                </div>

                {/* Office Name */}
                <h3 className="text-2xl font-black text-white tracking-tight leading-tight mb-4">
                  {selectedHub.name}
                </h3>

                {/* Lead Specialist Info */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 space-y-3 mb-6 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                      <Award size={15} />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-gold uppercase tracking-widest">Lead Strategist / Partner</p>
                      <p className="font-extrabold text-white mt-0.5">{selectedHub.lead}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                      <Info size={14} className="text-gray-300" />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Primary Division Expertise</p>
                      <p className="text-xs text-gray-300 mt-0.5 leading-relaxed font-medium">{selectedHub.specialty}</p>
                    </div>
                  </div>
                </div>

                {/* Service Reach Details */}
                <div className="space-y-4 mb-8">
                  {/* Address */}
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin size={16} className="text-gold flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-widest">Office Address</span>
                      <span className="text-xs text-gray-300 font-medium leading-relaxed">{selectedHub.address}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5">
                    {/* Reach radius */}
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-widest">Service Coverage</span>
                      <span className="text-xs text-white font-black mt-1 block">{selectedHub.reachRadius}</span>
                    </div>
                    
                    {/* Projects counter */}
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-widest">Active Consultations</span>
                      <span className="text-xs text-gold font-black mt-1 block">{selectedHub.projectsActive}+ Secured Projects</span>
                    </div>
                  </div>

                  {/* Contact Methods */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/5 text-xs text-gray-300 font-semibold">
                    <a href={`tel:${selectedHub.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-gold transition-colors py-1">
                      <Phone size={13} className="text-gold" />
                      {selectedHub.phone}
                    </a>
                    <a href={`mailto:${selectedHub.email}`} className="flex items-center gap-2 hover:text-gold transition-colors py-1">
                      <Mail size={13} className="text-gold" />
                      {selectedHub.email}
                    </a>
                  </div>
                </div>

                {/* Action button inside details */}
                <button
                  onClick={() => triggerConsultationModal(selectedHub.specialty)}
                  className="w-full py-4 bg-gold hover:bg-white text-navy font-bold text-xs uppercase tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-gold/20"
                >
                  <Navigation size={13} />
                  Connect With This Branch
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Quick credentials footer to establish local credibility */}
            <div className="grid grid-cols-3 gap-4 text-center mt-4">
              <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                <p className="text-xl font-black text-navy leading-none">6+</p>
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400 mt-1.5">Strategic Hubs</p>
              </div>
              <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                <p className="text-xl font-black text-navy leading-none">100%</p>
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400 mt-1.5">Pan-India Support</p>
              </div>
              <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                <p className="text-xl font-black text-navy leading-none">750+</p>
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400 mt-1.5">Advisory Clients</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
