import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Briefcase, Clock, CheckCircle, Sparkles, Send } from 'lucide-react';

// Custom event to trigger modal from anywhere
export const triggerConsultationModal = (industry?: string) => {
  const event = new CustomEvent('open-consultation', { detail: { industry } });
  window.dispatchEvent(event);
};

export default function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState('Architecture');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.industry) {
        const raw = customEvent.detail.industry.toLowerCase();
        let matched = 'Architecture';
        if (raw.includes('astro') || raw.includes('num')) matched = 'Astrology';
        else if (raw.includes('vastu')) matched = 'Vastu';
        else if (raw.includes('interior') || raw.includes('arch')) matched = 'Architecture';
        else if (raw.includes('invest') || raw.includes('trade') || raw.includes('finance')) matched = 'Finance';
        else if (raw.includes('estate') || raw.includes('land') || raw.includes('property')) matched = 'Real Estate';
        else if (raw.includes('tech') || raw.includes('it') || raw.includes('software') || raw.includes('market')) matched = 'Tech';
        else if (raw.includes('career') || raw.includes('guid') || raw.includes('edu')) matched = 'Education';
        else if (raw.includes('health') || raw.includes('well') || raw.includes('energy')) matched = 'Wellness';
        else if (raw.includes('hotel') || raw.includes('hospitality') || raw.includes('resort')) matched = 'Hospitality';
        
        setSelectedIndustry(matched);
      }
      setIsSubmitted(false);
      setIsOpen(true);
    };

    window.addEventListener('open-consultation', handleOpen);
    return () => {
      window.removeEventListener('open-consultation', handleOpen);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Store locally so the user knows it's saved (optional / nice persistence touch)
      const existing = localStorage.getItem('novascape_consultation_requests');
      const requests = existing ? JSON.parse(existing) : [];
      requests.push({
        id: Date.now().toString(),
        name,
        email,
        phone,
        industry: selectedIndustry,
        preferredTime,
        preferredDate,
        notes,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('novascape_consultation_requests', JSON.stringify(requests));
    }, 1200);
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset form after exit animation completes
    setTimeout(() => {
      setName('');
      setEmail('');
      setPhone('');
      setPreferredTime('');
      setPreferredDate('');
      setNotes('');
      setIsSubmitted(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-navy/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-gray-100 relative max-h-[90vh] flex flex-col"
            >
              {/* Top header accent */}
              <div className="h-2 bg-gradient-to-r from-gold via-navy to-gold w-full" />

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-navy hover:bg-gray-100 rounded-full transition-all duration-300 z-10"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="overflow-y-auto p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div
                      key="consultation-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Form Header */}
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-black text-gold uppercase tracking-[0.3em] bg-gold/5 px-2.5 py-1 rounded-sm border border-gold/20">
                            Enterprise Advisory
                          </span>
                        </div>
                        <h3 className="text-2xl font-black text-navy tracking-tight">
                          Request Consultation
                        </h3>
                        <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                          Secure your strategy slot with our master consultants. Please complete the fields below to coordinate timing.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Name Field */}
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                            <User size={12} className="text-gold" /> Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Roshan Anand"
                            className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                          />
                        </div>

                        {/* Contact Fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                              Email Address
                            </label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="e.g. client@example.com"
                              className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="e.g. +91 7091674769"
                              className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                            />
                          </div>
                        </div>

                        {/* Target Sector / Industry */}
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                            <Briefcase size={12} className="text-gold" /> Sector of Interest
                          </label>
                          <select
                            value={selectedIndustry}
                            onChange={(e) => setSelectedIndustry(e.target.value)}
                            className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg bg-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                          >
                            <option value="Architecture">Architecture & Interior Design</option>
                            <option value="Real Estate">Real Estate & Land Acquisition</option>
                            <option value="Astrology">Astrology & Numerology</option>
                            <option value="Vastu">Vastu Consulting</option>
                            <option value="Finance">Financial Consulting</option>
                            <option value="Tech">Tech Solutions & IT</option>
                            <option value="Education">Education & Career Guidance</option>
                            <option value="Wellness">Holistic Energy Wellness</option>
                            <option value="Hospitality">Hospitality Management</option>
                          </select>
                        </div>

                        {/* Schedule Preference */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                              <Calendar size={12} className="text-gold" /> Preferred Date
                            </label>
                            <input
                              type="date"
                              required
                              value={preferredDate}
                              onChange={(e) => setPreferredDate(e.target.value)}
                              className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:border-gold outline-none transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
                              <Clock size={12} className="text-gold" /> Preferred Time Slot *
                            </label>
                            <select
                              required
                              value={preferredTime}
                              onChange={(e) => setPreferredTime(e.target.value)}
                              className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg bg-white focus:border-gold outline-none transition-all"
                            >
                              <option value="">Select a time slot...</option>
                              <option value="Morning (10:00 AM - 12:30 PM)">Morning (10:00 AM - 12:30 PM)</option>
                              <option value="Midday (12:30 PM - 03:00 PM)">Midday (12:30 PM - 03:00 PM)</option>
                              <option value="Afternoon (03:00 PM - 05:30 PM)">Afternoon (03:00 PM - 05:30 PM)</option>
                              <option value="Evening (05:30 PM - 08:00 PM)">Evening (05:30 PM - 08:00 PM)</option>
                            </select>
                          </div>
                        </div>

                        {/* Consultation Notes */}
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Brief context / expectations
                          </label>
                          <textarea
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Describe any particular requirements or background info..."
                            className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                          />
                        </div>

                        {/* Submit button */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full mt-2 py-3.5 bg-navy text-white hover:bg-gold hover:text-navy disabled:bg-gray-200 disabled:text-gray-400 rounded-lg font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                        >
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin h-4 w-4 text-navy" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Scheduling Secure Slot...
                            </>
                          ) : (
                            <>
                              <Send size={13} /> Secure Consultation
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="consultation-success"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.95, opacity: 0 }}
                      className="text-center py-10 px-4"
                    >
                      <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={36} className="text-gold" />
                      </div>
                      
                      <h3 className="text-2xl font-black text-navy tracking-tight mb-2">
                        Slot Reserved!
                      </h3>
                      
                      <p className="text-gold font-bold text-[10px] uppercase tracking-widest mb-4">
                        Ref Code: NS-{Math.floor(1000 + Math.random() * 9000)}
                      </p>

                      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 text-left space-y-2 mb-8 max-w-sm mx-auto text-xs">
                        <p className="font-semibold text-navy">
                          Dear <span className="text-gold">{name}</span>,
                        </p>
                        <p className="text-gray-500 leading-relaxed">
                          Your request for <span className="font-bold text-navy">{selectedIndustry}</span> consultation has been registered for <span className="font-bold text-navy">{preferredDate}</span> during the <span className="font-bold text-navy">{preferredTime}</span>.
                        </p>
                        <p className="text-[10px] text-gray-400 leading-tight pt-2 border-t border-gray-200/50">
                          One of our dedicated partners will reach out to you directly via your contact coordinates shortly to share the digital secure bridge link.
                        </p>
                      </div>

                      <button
                        onClick={handleClose}
                        className="px-8 py-3 bg-navy text-white hover:bg-gold hover:text-navy rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-md"
                      >
                        Acknowledge & Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
