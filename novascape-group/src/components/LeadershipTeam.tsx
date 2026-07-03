import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail, ShieldCheck, Briefcase, Award, RefreshCw, User } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin?: string;
  email: string;
  credentials?: string[];
}

const teamData: TeamMember[] = [
  {
    name: "Prem Kumar Gupta",
    role: "Founder & Managing Director",
    image: "https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg",
    bio: "Pioneered Nova Scape's integrated multi-industry consulting framework. Over a decade of leadership guiding corporate strategy, financial structuring, and architectural synergies.",
    email: "prem@novascape.com",
    credentials: ["Chief Strategist", "Investment Advisor"]
  },
  {
    name: "Roshan Anand",
    role: "Chief Executive Officer (CEO)",
    image: "https://plain-apac-prod-public.komododecks.com/202607/02/BckvEkK2BZMoqOBKXZGN/image.png",
    bio: "Guides Nova Scape's strategic corporate vision, global partnerships, and growth operations across all business, technology, design, and energetic consulting pillars.",
    email: "roshan@novascape.com",
    credentials: ["Chief Executive Officer", "Management Consultant"]
  },
  {
    name: "Nisha",
    role: "Sales And Marketing Head",
    image: "https://plain-apac-prod-public.komododecks.com/202607/02/VHuIRulI1flx2rXB9Pqw/image.png",
    bio: "Drives Nova Scape's strategic market expansion, client relationship programs, and integrated digital marketing outreach. Dedicated to establishing corporate growth and high-performance sales initiatives.",
    email: "nisha@novascape.com",
    credentials: ["Brand Strategist", "MBA Marketing"]
  },
  {
    name: "CHUNNOO KUMAR",
    role: "Corporate Manager",
    image: "https://plain-apac-prod-public.komododecks.com/202607/02/7fZkaK7IhTn9kbbEZ6nc/image.jpg",
    bio: "Oversees Nova Scape's strategic corporate alignments, administrative operations, and cross-functional client integrations. Dedicated to enhancing organizational synergy and premium service delivery.",
    email: "chunnoo@novascape.com",
    credentials: ["Corporate Manager", "MBA Operations"]
  }
];

export default function LeadershipTeam() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  const triggerTeamLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 900);
  };

  return (
    <section className="py-32 bg-gray-50 relative overflow-hidden" id="leadership-team">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #0B1F3B 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="absolute -top-40 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-1/4 w-96 h-96 bg-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24 relative">
          {/* Interactive loading simulator button */}
          <div className="absolute right-4 top-0 z-20">
            <button
              onClick={triggerTeamLoading}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 bg-white hover:bg-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-500 hover:text-navy transition-all rounded shadow-sm disabled:opacity-50 cursor-pointer"
              title="Simulate team loading screen with skeletons"
            >
              <RefreshCw size={11} className={isLoading ? "animate-spin text-gold" : ""} />
              {isLoading ? "Loading..." : "Simulate Team Load"}
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full"
          >
            <ShieldCheck size={12} className="text-gold" /> Meet Our Leadership
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-navy tracking-tight leading-none mb-6"
          >
            The Minds Behind Nova Scape
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-base"
          >
            Our leadership team blends decade-long industry expertise, rigorous strategic insight, and a passion for multi-industry innovation to drive your enterprise forward.
          </motion.p>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8 rounded-full" />
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {isLoading ? (
            // Render 4 beautiful modern skeletons for leadership members
            Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={`skeleton-member-${idx}`}
                className="bg-white rounded-xl border border-gray-100 p-8 text-center flex flex-col justify-between shadow-[0_15px_30px_-15px_rgba(11,31,59,0.04)] animate-pulse relative h-[480px]"
              >
                <div>
                  {/* Circular headshot container placeholder */}
                  <div className="relative w-40 h-40 mx-auto mb-8">
                    <div className="absolute inset-0 rounded-full border border-dashed border-gray-200 -m-2" />
                    <div className="w-full h-full rounded-full p-1.5 bg-gray-200 overflow-hidden flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center text-gray-400">
                        <User size={48} className="opacity-30 animate-pulse" />
                      </div>
                    </div>
                  </div>

                  {/* Info block skeleton */}
                  <div className="space-y-3 mb-6">
                    <div className="h-5 bg-gray-300 w-32 mx-auto rounded" />
                    <div className="h-3.5 bg-gray-200 w-24 mx-auto rounded" />
                  </div>

                  {/* Bio skeleton lines */}
                  <div className="space-y-2 mb-6 px-2">
                    <div className="h-3 bg-gray-200/80 w-full rounded" />
                    <div className="h-3 bg-gray-200/80 w-11/12 mx-auto rounded" />
                    <div className="h-3 bg-gray-200/80 w-4/5 mx-auto rounded" />
                  </div>
                </div>

                {/* Bottom Credentials & Contact info skeleton */}
                <div>
                  {/* Credentials tags skeletons */}
                  <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                    <div className="h-5.5 bg-gray-100 w-16 rounded-full" />
                    <div className="h-5.5 bg-gray-100 w-20 rounded-full" />
                  </div>

                  {/* Social buttons skeletons */}
                  <div className="flex items-center justify-center gap-3 border-t border-gray-100 pt-5">
                    <div className="w-9 h-9 rounded-full bg-gray-100 animate-pulse" />
                    <div className="w-9 h-9 rounded-full bg-gray-100 animate-pulse" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            teamData.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-xl border border-gray-100 p-8 text-center flex flex-col justify-between shadow-[0_15px_30px_-15px_rgba(11,31,59,0.04)] hover:shadow-[0_25px_50px_-15px_rgba(201,162,74,0.15)] hover:border-gold/30 transition-all duration-500 group relative"
              >
                <div>
                  {/* Circular headshot container */}
                  <div className="relative w-40 h-40 mx-auto mb-8">
                    {/* Rotating decorative gold border */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-gold/40 group-hover:rotate-180 transition-transform duration-1000 ease-in-out -m-2" />
                    
                    {/* Outer circle layout */}
                    <div className="w-full h-full rounded-full p-1.5 bg-gradient-to-tr from-gold to-gold/20 shadow-lg overflow-hidden relative z-10">
                      <div className="w-full h-full rounded-full overflow-hidden bg-gray-50 border-2 border-white">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Info block */}
                  <div className="mb-6">
                    <h3 className="text-xl font-extrabold text-navy tracking-tight group-hover:text-gold transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-xs text-gold font-bold uppercase tracking-widest mt-1.5">
                      {member.role}
                    </p>
                  </div>

                  {/* Mini bio */}
                  <p className="text-gray-500 text-xs leading-relaxed mb-6 font-medium px-2">
                    {member.bio}
                  </p>
                </div>

                {/* Bottom Credentials & Contact info */}
                <div>
                  {/* Credentials list */}
                  {member.credentials && (
                    <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                      {member.credentials.map((cred) => (
                        <span
                          key={cred}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-navy/5 text-navy text-[9px] font-extrabold rounded-full uppercase tracking-wider"
                        >
                          <Award size={8} className="text-gold" />
                          {cred}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action / social buttons */}
                  <div className="flex items-center justify-center gap-3 border-t border-gray-50 pt-5">
                    <a
                      href={`mailto:${member.email}`}
                      className="w-9 h-9 rounded-full bg-gray-50 hover:bg-gold hover:text-navy text-gray-400 flex items-center justify-center transition-all duration-300 shadow-sm"
                      title={`Email ${member.name}`}
                    >
                      <Mail size={14} />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-gray-50 hover:bg-navy hover:text-white text-gray-400 flex items-center justify-center transition-all duration-300 shadow-sm"
                      title={`LinkedIn Profile`}
                    >
                      <Linkedin size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
