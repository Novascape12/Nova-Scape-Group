import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, ArrowRight, X } from 'lucide-react';
import { useState } from 'react';

const posts = [
  {
    title: "The Science of Vastu for Modern Offices",
    category: "Vastu Tips",
    date: "March 25, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2069",
    content: "Vastu Shastra is not just about ancient rituals; it's a science of architecture that balances the five elements of nature. In a modern office setting, the placement of the entrance, the CEO's cabin, and even the direction employees face can significantly impact productivity and mental clarity. For instance, placing the entrance in the North or East attracts positive energy and growth. The finance department should ideally be in the North to ensure a steady flow of wealth. By harmonizing these energies, businesses can create an environment that fosters innovation and reduces workplace stress."
  },
  {
    title: "Understanding Your Birth Chart: A Beginner's Guide",
    category: "Astrology Insights",
    date: "March 20, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bcc0?auto=format&fit=crop&q=80&w=2070",
    content: "A birth chart, or Kundli, is a snapshot of the heavens at the exact moment of your birth. It serves as a cosmic blueprint for your life's journey. Understanding the positions of the nine planets across the twelve houses can reveal your strengths, challenges, and destiny. The first house represents your self and personality, while the tenth house governs your career and public image. By analyzing these planetary alignments, one can gain profound insights into their life purpose and make informed decisions about their future. Astrology is a tool for self-awareness and empowerment, helping you navigate life's ups and downs with grace."
  },
  {
    title: "Financial Planning in Your 30s: Building Wealth",
    category: "Financial Education",
    date: "March 15, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2071",
    content: "Your 30s are a critical decade for wealth building. This is often the time when income increases, but so do responsibilities like home ownership and starting a family. The key to financial success during this period is a balanced approach to saving, investing, and debt management. Prioritize building an emergency fund that covers 6-12 months of expenses. Diversify your investments across stocks, bonds, and real estate to manage risk. Don't forget the power of compounding; even small, consistent investments can grow significantly over time. Strategic financial planning today ensures a secure and prosperous tomorrow for you and your loved ones."
  },
  {
    title: "Modern Architecture Meets Ancient Wisdom",
    category: "Architecture Ideas",
    date: "March 10, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=2071",
    content: "The future of architecture lies in the seamless integration of modern technology and ancient wisdom. At Nova Scape, we believe that buildings should not only be aesthetically pleasing but also energetically balanced. By combining contemporary design principles with Vastu Shastra, we create spaces that promote well-being and success. This involves using sustainable materials, maximizing natural light, and ensuring proper ventilation, all while adhering to the directional guidelines of Vastu. The result is a home or office that feels vibrant, peaceful, and perfectly aligned with the natural world."
  },
  {
    title: "Digital Transformation for Small Businesses",
    category: "Business Growth",
    date: "March 05, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2015",
    content: "In today's digital age, small businesses must adapt or risk becoming obsolete. Digital transformation is not just about having a website; it's about leveraging technology to improve every aspect of your operations. From automating routine tasks to using data analytics for better decision-making, technology can level the playing field for small enterprises. A strong online presence, including social media and SEO, is essential for reaching new customers. Embracing cloud solutions can enhance collaboration and reduce costs. By staying ahead of the digital curve, small businesses can achieve sustainable growth and compete effectively in the global market."
  },
  {
    title: "Holistic Wellness in the Corporate World",
    category: "Wellness",
    date: "March 01, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2020",
    content: "Employee well-being is the foundation of a successful organization. Holistic wellness in the corporate world goes beyond physical health; it encompasses mental, emotional, and spiritual well-being. Companies that prioritize wellness see higher levels of engagement, productivity, and retention. Simple initiatives like mindfulness sessions, ergonomic workspaces, and flexible schedules can make a big difference. At Nova Scape, we also consult on the energetic wellness of the workplace, using Vastu and energy balancing techniques to create a positive atmosphere. A healthy and happy workforce is a company's greatest asset."
  },
  {
    title: "Real Estate Investment Strategies for 2026",
    category: "Real Estate",
    date: "February 25, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&q=80&w=2073",
    content: "The real estate market in 2026 presents unique opportunities for savvy investors. With the rise of smart cities and sustainable living, demand for eco-friendly and tech-enabled properties is at an all-time high. Location remains a key factor, but investors should also look for areas with strong infrastructure development and economic growth potential. Diversifying your real estate portfolio across residential, commercial, and industrial properties can help mitigate risk. Legal vetting and market analysis are crucial before any acquisition. Strategic real estate investment is a proven way to build long-term wealth and generate passive income."
  },
  {
    title: "The Role of Numerology in Branding",
    category: "Numerology",
    date: "February 20, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=2080",
    content: "Your brand's name is its first impression, and numerology can ensure it's a powerful one. Every letter and number carries a specific vibration that can influence how your brand is perceived. By choosing a name that aligns with your business goals and target audience, you can attract success and prosperity. Numerology can also help in selecting the right launch date and even the colors for your brand identity. A name with a positive numerical vibration can enhance brand recall and build trust with customers. At Nova Scape, we help businesses find the perfect numerical alignment for their brand's success."
  },
  {
    title: "The Art of Luxury Interior Design",
    category: "Interior Design",
    date: "February 15, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000",
    content: "Luxury interior design is about more than just expensive furniture; it's about creating an experience that resonates with your soul. At Nova Scape, we blend aesthetic elegance with functional comfort, ensuring that every space we design is a true reflection of our clients' personalities. From selecting the finest materials to implementing bespoke lighting solutions, we pay attention to every detail. Our designs also incorporate Vastu principles to ensure that your home or office is not only beautiful but also energetically balanced, promoting peace and prosperity."
  },
  {
    title: "Mastering the Stock Market: A Trader's Journey",
    category: "Trading Education",
    date: "February 10, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1611974714658-66d2df99ee42?auto=format&fit=crop&q=80&w=2070",
    content: "Trading in the stock market is a skill that requires discipline, patience, and continuous learning. Our Trading Academy is designed to take you from a beginner to a confident trader. We cover everything from technical analysis and chart patterns to risk management and trading psychology. Understanding market trends and knowing when to enter or exit a trade is crucial for success. By providing live trading sessions and personalized mentorship, we empower our students to navigate the complexities of the financial markets and build a sustainable source of income."
  },
  {
    title: "Navigating Career Transitions with Confidence",
    category: "Career Guidance",
    date: "February 05, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2070",
    content: "Career transitions can be daunting, but with the right guidance, they can also be incredibly rewarding. Whether you're a student choosing your first career path or a professional looking for a change, our career guidance services provide the clarity you need. We use a combination of aptitude testing, personality assessment, and industry insights to help you find your true calling. Our mentors provide practical advice on skill mapping, resume building, and interview preparation, ensuring that you are well-equipped to achieve your professional goals."
  },
  {
    title: "Cybersecurity in the Age of AI",
    category: "IT Solutions",
    date: "February 01, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070",
    content: "As businesses become increasingly digital, the importance of cybersecurity cannot be overstated. With the rise of AI-driven threats, organizations must adopt proactive security measures to protect their data and infrastructure. Our IT solutions include comprehensive cybersecurity audits, threat detection, and response planning. We also help businesses implement robust cloud security and data encryption protocols. By staying ahead of the latest security trends and leveraging cutting-edge technology, we ensure that your business remains resilient in the face of evolving cyber threats."
  },
  {
    title: "The Future of Luxury Hospitality",
    category: "Hospitality",
    date: "January 25, 2026",
    author: "Prem Kumar Gupta",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2070",
    content: "Luxury hospitality is evolving beyond opulence to focus on hyper-personalization and meaningful experiences. In 2026, the integration of technology with human-centric service is the key to success. From AI-driven guest preferences to sustainable architecture, hotels must adapt to a new generation of travelers who value authenticity and environmental responsibility. At Nova Scape, we consult with hospitality ventures to blend modern luxury with operational efficiency, ensuring every guest feels uniquely valued while maintaining high profitability."
  }
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<typeof posts[0] | null>(null);

  return (
    <main className="pt-10">
      <section className="bg-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Knowledge Center</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Insights, tips, and educational content from our experts to help you grow.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative h-[500px] mb-20 group cursor-pointer overflow-hidden rounded-sm shadow-2xl"
            onClick={() => setSelectedPost(posts[0])}
          >
            <img
              src={posts[0].image}
              alt={posts[0].title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-3xl">
              <div className="inline-block bg-gold text-navy text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5 mb-6">
                Featured Insight
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight group-hover:text-gold transition-colors">
                {posts[0].title}
              </h2>
              <p className="text-gray-300 text-lg mb-8 line-clamp-2 opacity-90">
                {posts[0].content}
              </p>
              <div className="flex items-center gap-4 text-white/60 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gold" />
                  {posts[0].date}
                </div>
                <div className="w-1 h-1 bg-white/30 rounded-full" />
                <div className="flex items-center gap-2">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" 
                    alt="Prem Kumar Gupta"
                    className="w-6 h-6 rounded-full object-cover border border-gold/30"
                    referrerPolicy="no-referrer"
                  />
                  {posts[0].author}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.slice(1).map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="relative overflow-hidden mb-6 h-64 rounded-sm shadow-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-gold text-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                    {post.category}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <img 
                      src="https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg" 
                      alt="Prem Kumar Gupta"
                      className="w-6 h-6 rounded-full object-cover border border-gold/30"
                      referrerPolicy="no-referrer"
                    />
                    {post.author}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-sm font-bold text-navy group-hover:gap-4 transition-all">
                  Read More <ArrowRight size={16} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-navy/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 text-navy hover:text-gold transition-colors z-10 bg-white/80 p-2 rounded-full"
              >
                <X size={24} />
              </button>
              
              <div className="h-64 sm:h-96 w-full relative">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy p-8">
                  <div className="inline-block bg-gold text-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1 mb-4">
                    {selectedPost.category}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                    {selectedPost.title}
                  </h2>
                </div>
              </div>

              <div className="p-8 sm:p-12">
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-gold" />
                    {selectedPost.date}
                  </div>
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://image2url.com/r2/default/images/1775724505611-e3a545b3-9241-470c-aff4-f33f9758a0cb.jpg" 
                      alt="Prem Kumar Gupta"
                      className="w-10 h-10 rounded-full object-cover border-2 border-gold/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-navy">{selectedPost.author}</p>
                      <p className="text-[10px] text-gold font-bold uppercase tracking-widest">Founder & MD</p>
                    </div>
                  </div>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
                    {selectedPost.content}
                  </p>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="bg-navy text-white px-8 py-3 rounded-sm font-bold text-sm hover:bg-gold hover:text-navy transition-all"
                  >
                    CLOSE ARTICLE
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
