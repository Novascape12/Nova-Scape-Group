import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex flex-col mb-8 group">
              <span className="text-2xl font-bold tracking-tighter text-gold group-hover:text-white transition-colors">NOVA SCAPE</span>
              <span className="text-[10px] tracking-[0.4em] font-bold -mt-1 text-white/80 group-hover:text-gold transition-colors uppercase">Multi-Industry Consulting</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 opacity-80">
              A premier multi-industry consulting firm transforming knowledge into prosperity through strategic innovation and deep expertise across diverse sectors.
            </p>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-6 text-gold mt-12">Follow Us</h3>
            <div className="flex space-x-5">
              {[Linkedin, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-navy hover:bg-gold hover:border-gold transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-10 text-gold">Quick Links</h3>
            <ul className="space-y-5 text-sm">
              {['Home', 'About Us', 'Our Services', 'Knowledge Center', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} 
                    className="text-gray-400 hover:text-gold transition-all flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold transition-all group-hover:w-4" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-10 text-gold">Our Services</h3>
            <ul className="space-y-5 text-sm text-gray-400">
              {[
                'Software Application Dev',
                'IT Support & Cloud Services',
                'Data Science & AI Analytics'
              ].map((service) => (
                <li key={service}>
                  <Link to="/services" className="hover:text-white transition-colors flex items-center gap-2 group">
                    <div className="w-1 h-1 bg-gold/30 rounded-full group-hover:bg-gold transition-colors" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-10 text-gold">Contact Info</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                  <MapPin size={18} />
                </div>
                <span className="text-gray-400 leading-relaxed pt-1">At Swaraj World School Opposite Building, East Lakshmi Nagar, ADM Road, Ramkrishan Nagar, Patna 800030</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col text-sm">
                  <a href="tel:+917091674769" className="text-gray-400 hover:text-white transition-colors">+91 7091674769</a>
                </div>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                  <Mail size={18} />
                </div>
                <a href="mailto:info@novascape.com" className="text-gray-400 hover:text-white transition-colors">info@novascape.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Nova Scape. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
            Founded by <span className="text-gold">Prem Kumar Gupta</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
