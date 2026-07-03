import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Zap, Users } from 'lucide-react';
import Divisions from '../components/Divisions';

const values = [
  { title: "Knowledge", icon: <Zap size={24} />, desc: "Deep expertise across multiple domains." },
  { title: "Innovation", icon: <Target size={24} />, desc: "Modern solutions for complex challenges." },
  { title: "Integrity", icon: <ShieldCheck size={24} />, desc: "Honest and transparent advisory." },
  { title: "Growth", icon: <Users size={24} />, desc: "Committed to our clients' prosperity." },
  { title: "Client Success", icon: <Eye size={24} />, desc: "Your goals are our primary focus." }
];

export default function About() {
  return (
    <main className="pt-10">
      {/* Header */}
      <section className="bg-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Nova Scape is a premier Multi-Industry Consulting organization that integrates strategic innovation with deep expertise.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-32 bg-white overflow-hidden">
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
                <h2 className="text-xs font-bold text-gold tracking-[0.4em] uppercase">Meet Our Founder</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-navy mb-10 leading-tight">
                Prem Kumar <br />
                <span className="text-gold italic font-serif">Gupta</span>
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Founded by **Prem Kumar Gupta**, Nova Scape emerged from a vision to provide a single platform for diverse consulting needs. Based in Patna, Bihar, we have grown into a trusted name for clients seeking holistic solutions.
              </p>
              <p className="text-gray-600 mb-12 leading-relaxed opacity-90">
                With over a decade of experience in integrating strategic consulting with modern requirements in Architecture, Finance, and Technology, Mr. Gupta has pioneered a unique consulting model that addresses the multifaceted challenges of contemporary life and business.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="border-l-2 border-gold pl-6">
                  <h4 className="text-xl font-bold text-navy mb-2 tracking-tight">Vision</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">To be the global leader in integrated consulting, harmonizing life and business.</p>
                </div>
                <div className="border-l-2 border-gold pl-6">
                  <h4 className="text-xl font-bold text-navy mb-2 tracking-tight">Mission</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">To deliver strategic, innovative, and wisdom-backed solutions for sustainable growth.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 p-2 rounded-full bg-gradient-to-b from-gold to-gold/20 shadow-2xl overflow-hidden aspect-square w-full max-w-[500px] mx-auto">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-navy/10">
                  <img
                    src="https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg"
                    alt="Prem Kumar Gupta - Founder"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-navy p-8 text-white shadow-2xl transform hover:-translate-y-1 transition-transform min-w-[280px] text-center rounded-sm">
                <p className="text-gold font-black text-2xl tracking-tighter mb-1">Prem Kumar Gupta</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Founder & Managing Director</p>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story (Simplified) */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #0B1F3B 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-px bg-gold" />
              <h2 className="text-xs font-bold text-gold tracking-[0.4em] uppercase">Our Journey</h2>
              <div className="w-12 h-px bg-gold" />
            </div>
            <p className="text-2xl md:text-3xl font-bold text-navy mb-10 leading-relaxed">
              Bridging the gap between <span className="text-gold italic font-serif">innovation</span> and modern strategy.
            </p>
            <div className="space-y-8 text-gray-600 text-lg leading-relaxed">
              <p>
                Nova Scape was born out of the necessity to bridge the gap between traditional industry practices and modern strategic needs. We believe that true prosperity comes from an integrated approach that considers both the structural and strategic aspects of your business.
              </p>
              <p>
                Today, we serve a global clientele, providing them with the tools and insights needed to navigate the complexities of the modern world while staying rooted in timeless principles.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Divisions />

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy">Our Core Values</h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 text-center shadow-sm hover:shadow-md transition-all"
              >
                <div className="text-gold flex justify-center mb-4">{value.icon}</div>
                <h3 className="font-bold text-navy mb-2">{value.title}</h3>
                <p className="text-xs text-gray-500">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
