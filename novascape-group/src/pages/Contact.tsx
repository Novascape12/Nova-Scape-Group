import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a server
    alert("Thank you for your inquiry. Our team will contact you shortly.");
    setFormData({ name: '', phone: '', email: '', service: 'General Inquiry', message: '' });
  };

  return (
    <main className="pt-10">
      <section className="bg-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Get in touch with our experts for personalized consulting and strategic solutions.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-navy mb-8">Get In Touch</h2>
              <p className="text-gray-600 mb-12 leading-relaxed">
                Whether you're looking for astrological guidance, architectural design, or financial planning, our team is here to help you navigate your path to prosperity.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="bg-gold/10 p-4 rounded-sm text-gold">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">Call Us</h4>
                    <p className="text-gray-600">
                      <a href="tel:+917091674769" className="hover:text-gold transition-colors">+91 7091674769</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-gold/10 p-4 rounded-sm text-gold">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">Email Us</h4>
                    <p className="text-gray-600">info@novascape.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-gold/10 p-4 rounded-sm text-gold">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">Visit Us</h4>
                    <p className="text-gray-600">At Swaraj World School Opposite Building, East Lakshmi Nagar, ADM Road, Ramkrishan Nagar, Patna 800030</p>
                  </div>
                </div>
              </div>

              <div className="mt-16">
                <h4 className="font-bold text-navy mb-4 uppercase tracking-widest text-sm">Follow Us</h4>
                <div className="flex gap-4">
                  {[
                    { Icon: Linkedin, name: 'LinkedIn' },
                    { Icon: Instagram, name: 'Instagram' },
                    { Icon: Youtube, name: 'YouTube' },
                    { Icon: Facebook, name: 'Facebook' }
                  ].map(({ Icon, name }) => (
                    <a key={name} href="#" className="w-10 h-10 bg-navy text-white flex items-center justify-center rounded-sm hover:bg-gold transition-colors group">
                      <span className="sr-only">{name}</span>
                      <Icon size={18} className="group-hover:text-navy transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 shadow-2xl border border-gray-100"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-navy mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-200 focus:border-gold outline-none transition-colors"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy mb-2">Phone Number</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 border border-gray-200 focus:border-gold outline-none transition-colors"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-200 focus:border-gold outline-none transition-colors"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Service Interested In</label>
                  <select
                    className="w-full px-4 py-3 border border-gray-200 focus:border-gold outline-none transition-colors bg-white"
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                  >
                    <option>Astrology & Numerology</option>
                    <option>Vastu Consulting</option>
                    <option>Architecture & Interior</option>
                    <option>Financial Consulting</option>
                    <option>Digital Marketing</option>
                    <option>Education & Training</option>
                    <option>Real Estate</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-200 focus:border-gold outline-none transition-colors"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-navy text-white py-4 font-bold hover:bg-gold hover:text-navy transition-all flex items-center justify-center gap-2"
                >
                  SEND MESSAGE <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
