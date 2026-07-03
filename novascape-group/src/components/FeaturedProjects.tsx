import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Plus, 
  Edit3, 
  Trash2, 
  X, 
  Check, 
  FolderPlus, 
  RefreshCw, 
  SlidersHorizontal,
  Image as ImageIcon,
  HelpCircle,
  Briefcase,
  Layers,
  Sparkles,
  TrendingUp,
  GraduationCap,
  Globe,
  HeartPulse
} from 'lucide-react';
const heritageGrandHub = "/src/assets/images/heritage_grand_hub_1782971683123.jpg";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  image: string;
  stats: {
    label: string;
    value: string;
  }[];
  keyFeature: string;
}

const DEFAULT_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Aura Luxury Residency',
    category: 'Architecture',
    description: 'A bespoke premium villa design that harmonizes natural negative space with luxurious modern elements, prioritizing Vastu-compliant ventilation and sun-path tracking.',
    location: 'Patna, Bihar',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Area', value: '8,500 Sq Ft' },
      { label: 'Completed', value: '2025' }
    ],
    keyFeature: '100% Vastu Aligned'
  },
  {
    id: '2',
    title: 'Zenith Corporate Plaza',
    category: 'Architecture',
    description: 'A futuristic biophilic office headquarters featuring energy-balancing structural layout, modular workspaces, and a high-volume, sunlit glass atrium.',
    location: 'Bengaluru, Karnataka',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Floors', value: '12 Stories' },
      { label: 'Rating', value: 'IGBC Gold' }
    ],
    keyFeature: 'Biophilic Office Design'
  },
  {
    id: '3',
    title: 'Imperial Heights Sanctuary',
    category: 'Real Estate',
    description: 'Strategic planning, land zoning, and developer advisory for an elite residential community complete with modern organic clubhouses and smart energy grids.',
    location: 'Greater Noida, UP',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Acreage', value: '15 Acres' },
      { label: 'Units', value: '450+ Premium' }
    ],
    keyFeature: 'Gated Master Plan'
  },
  {
    id: '4',
    title: 'Celestial Meadows Premium Plots',
    category: 'Real Estate',
    description: 'End-to-end investment and commercial clearance advisory for a high-yield plotting layout with built-in solar infrastructure, green belts, and premium landscaping.',
    location: 'Ranchi, Jharkhand',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Project Value', value: '₹85 Crore' },
      { label: 'Status', value: '100% Sold' }
    ],
    keyFeature: 'High-Yield Investment'
  },
  {
    id: '5',
    title: 'Serene Wellness Resort',
    category: 'Architecture',
    description: 'A luxury hillside wellness retreat designed with integrated Vastu energy flows, localized stone masonry, infinity decks, and sound-insulated meditation pods.',
    location: 'Rishikesh, Uttarakhand',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Premium Suites', value: '75 Keys' },
      { label: 'Land Area', value: '12 Acres' }
    ],
    keyFeature: 'Vastu-Based Spa Design'
  },
  {
    id: '6',
    title: 'Heritage Grand Commercial Hub',
    category: 'Real Estate',
    description: 'Comprehensive financial, architectural flow, and strategic tenant-mix advisory for a modern high-traffic shopping mall and entertainment block.',
    location: 'Muzaffarpur, Bihar',
    image: heritageGrandHub,
    stats: [
      { label: 'Footprint', value: '1.2M Sq Ft' },
      { label: 'Tenants', value: '120+ Brands' }
    ],
    keyFeature: 'Commercial Asset Management'
  }
];

const PRESET_IMAGES = [
  { name: 'Luxury Modern House', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
  { name: 'Corporate Skyscraper', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
  { name: 'Cozy Living Room', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' },
  { name: 'Lush Plot / Meadow', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800' },
  { name: 'Vastu Temple/Architect', url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800' },
  { name: 'Modern Wellness Resort', url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800' },
  { name: 'Commercial Building Front', url: heritageGrandHub },
  { name: 'Financial Office Setting', url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800' },
  { name: 'Cosmic / Sky / Astrology', url: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=800' }
];

export default function FeaturedProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Form states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Architecture');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [formDescription, setFormDescription] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formImage, setFormImage] = useState(PRESET_IMAGES[0].url);
  const [formKeyFeature, setFormKeyFeature] = useState('');
  
  // Stats inputs
  const [stat1Label, setStat1Label] = useState('Area');
  const [stat1Value, setStat1Value] = useState('');
  const [stat2Label, setStat2Label] = useState('Completed');
  const [stat2Value, setStat2Value] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  // Initialize and load from local storage with initial load simulation
  useEffect(() => {
    setIsLoading(true);
    const saved = localStorage.getItem('novascape_portfolio_projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const migrated = parsed.map((p: any) => {
          if (p.id === '6' && (p.image.includes('photo-1555637138-afc8f2443020') || p.image === '')) {
            return { ...p, image: heritageGrandHub };
          }
          return p;
        });
        setProjects(migrated);
      } catch (e) {
        setProjects(DEFAULT_PROJECTS);
      }
    } else {
      setProjects(DEFAULT_PROJECTS);
    }
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Utility to simulate loading transition (e.g. on filter change or manual refresh)
  const triggerLoadingState = () => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
  };

  // Save utility
  const saveProjects = (updatedList: Project[]) => {
    setProjects(updatedList);
    localStorage.setItem('novascape_portfolio_projects', JSON.stringify(updatedList));
  };

  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  // Get distinct categories
  const categories: string[] = ['All', ...Array.from(new Set<string>(projects.map(p => p.category)))];

  // If active tab was deleted, reset to 'All'
  useEffect(() => {
    if (!categories.includes(activeTab)) {
      setActiveTab('All');
    }
  }, [projects, activeTab, categories]);

  const filteredProjects = projects.filter(project => {
    if (activeTab === 'All') return true;
    return project.category === activeTab;
  });

  // Reset form helper
  const resetForm = () => {
    setEditingId(null);
    setFormTitle('');
    setFormCategory('Architecture');
    setCustomCategory('');
    setShowCustomCategory(false);
    setFormDescription('');
    setFormLocation('');
    setFormImage(PRESET_IMAGES[0].url);
    setFormKeyFeature('');
    setStat1Label('Area');
    setStat1Value('');
    setStat2Label('Completed');
    setStat2Value('');
  };

  // Trigger edit mode inside panel
  const handleEditClick = (project: Project) => {
    setEditingId(project.id);
    setFormTitle(project.title);
    
    const isPresetCategory = ['Architecture', 'Real Estate', 'Astrology', 'Vastu', 'Finance', 'Tech', 'Education'].includes(project.category);
    if (isPresetCategory) {
      setFormCategory(project.category);
      setShowCustomCategory(false);
    } else {
      setFormCategory('Custom');
      setCustomCategory(project.category);
      setShowCustomCategory(true);
    }

    setFormDescription(project.description);
    setFormLocation(project.location);
    setFormImage(project.image);
    setFormKeyFeature(project.keyFeature);
    
    setStat1Label(project.stats[0]?.label || 'Area');
    setStat1Value(project.stats[0]?.value || '');
    setStat2Label(project.stats[1]?.label || 'Completed');
    setStat2Value(project.stats[1]?.value || '');
  };

  // Handle Save (Create / Update)
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) {
      showToast('Please enter both a project title and description.');
      return;
    }

    const finalCategory = (formCategory === 'Custom' ? customCategory.trim() : formCategory) || 'General';

    const projectStats = [];
    if (stat1Label && stat1Value) projectStats.push({ label: stat1Label, value: stat1Value });
    if (stat2Label && stat2Value) projectStats.push({ label: stat2Label, value: stat2Value });

    const newProject: Project = {
      id: editingId || Date.now().toString(),
      title: formTitle,
      category: finalCategory,
      description: formDescription,
      location: formLocation || 'Consulting Hub',
      image: formImage || PRESET_IMAGES[0].url,
      stats: projectStats.length > 0 ? projectStats : [{ label: 'Status', value: 'Active' }],
      keyFeature: formKeyFeature || 'Premium Quality'
    };

    let updated: Project[];
    if (editingId) {
      updated = projects.map(p => p.id === editingId ? newProject : p);
      showToast('Project updated successfully!');
    } else {
      updated = [newProject, ...projects];
      showToast('New project added successfully!');
    }

    saveProjects(updated);
    resetForm();
  };

  // Handle delete
  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const updated = projects.filter(p => p.id !== id);
      saveProjects(updated);
      showToast('Project removed.');
      if (editingId === id) resetForm();
    }
  };

  // Restore defaults
  const handleRestoreDefaults = () => {
    if (confirm('This will replace all your current portfolio items with the default showcase. Continue?')) {
      saveProjects(DEFAULT_PROJECTS);
      resetForm();
      showToast('Default portfolio showcase restored.');
    }
  };

  // Select dynamic Lucide Icon category visual representation
  const renderCategoryIcon = (categoryName: string) => {
    const c = categoryName.toLowerCase();
    if (c.includes('arch')) return <Building2 size={12} className="text-gold" />;
    if (c.includes('estate') || c.includes('land') || c.includes('prop')) return <Layers size={12} className="text-gold" />;
    if (c.includes('astrology') || c.includes('star') || c.includes('num')) return <Sparkles size={12} className="text-gold" />;
    if (c.includes('fin') || c.includes('wealth') || c.includes('tax')) return <TrendingUp size={12} className="text-gold" />;
    if (c.includes('edu') || c.includes('career') || c.includes('school')) return <GraduationCap size={12} className="text-gold" />;
    if (c.includes('tech') || c.includes('software') || c.includes('it')) return <Globe size={12} className="text-gold" />;
    if (c.includes('well') || c.includes('health')) return <HeartPulse size={12} className="text-gold" />;
    return <Briefcase size={12} className="text-gold" />;
  };

  return (
    <section className="py-32 bg-white relative overflow-hidden" id="featured-projects">
      {/* Structural visual cues */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-gold" />
              <span className="text-xs font-bold text-gold tracking-[0.4em] uppercase">Interactive Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy tracking-tight leading-none">
              Portfolio Showcase
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl text-base">
              Explore dynamic, high-impact consulting projects organized by our business sectors. Turn on management mode to customize and upload your own success stories!
            </p>
          </div>

          {/* Interactive Actions & Filter Tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 self-start md:self-auto w-full md:w-auto">
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-gray-50 border border-gray-100 rounded-lg max-w-full overflow-x-auto">
              {categories.map((tab) => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); triggerLoadingState(); }}
                  className={`px-4 py-2 rounded-md text-[11px] font-bold tracking-wider uppercase transition-all duration-300 relative whitespace-nowrap ${
                    activeTab === tab ? 'text-navy' : 'text-gray-400 hover:text-navy'
                  }`}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeProjectTab"
                      className="absolute inset-0 bg-white border border-gray-200/50 shadow-sm rounded-md"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {tab !== 'All' && renderCategoryIcon(tab)}
                    {tab}
                  </span>
                </button>
              ))}
            </div>

            {/* Simulated Refresh Tool */}
            <button
              onClick={() => triggerLoadingState()}
              disabled={isLoading}
              className="flex items-center justify-center p-3 border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 hover:text-navy rounded-lg transition-all duration-300 shadow-sm disabled:opacity-50 cursor-pointer"
              title="Simulate data fetch with skeleton loader"
            >
              <RefreshCw size={14} className={isLoading ? "animate-spin text-gold" : ""} />
            </button>

            {/* Manage Portfolio Control Trigger */}
            <button
              onClick={() => setIsManagerOpen(true)}
              className="flex items-center justify-center gap-2 px-5 py-3 border border-gold bg-gold/5 hover:bg-gold text-navy hover:text-navy font-bold text-xs uppercase tracking-widest rounded-lg transition-all duration-300 shadow-sm"
              id="manage-portfolio-btn"
            >
              <SlidersHorizontal size={14} />
              Manage Work
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {isLoading ? (
              // 3 Skeletons for initial/re-loading screen representation
              Array.from({ length: 3 }).map((_, idx) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  key={`skeleton-project-${idx}`}
                  className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-[0_10px_30px_-10px_rgba(11,31,59,0.05)] flex flex-col justify-between h-[520px] relative animate-pulse"
                >
                  <div>
                    {/* Image placeholder with shimmering animation indicator */}
                    <div className="relative h-60 w-full bg-gray-200/60 overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/30 to-transparent -translate-x-full animate-shimmer" />
                      <ImageIcon size={36} className="text-gray-300/60" />
                      
                      {/* Floating sector badge skeleton */}
                      <div className="absolute top-4 left-4 bg-gray-300/80 w-24 h-6 rounded-sm" />
                      {/* Floating key feature skeleton */}
                      <div className="absolute bottom-4 right-4 bg-gray-300/80 w-20 h-5 rounded-sm" />
                    </div>

                    {/* Body Content skeleton */}
                    <div className="p-6 lg:p-8 space-y-4">
                      {/* Location row */}
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 bg-gray-200 rounded-full" />
                        <div className="h-3 bg-gray-200 w-28 rounded-sm" />
                      </div>

                      {/* Title block */}
                      <div className="space-y-2 pt-1">
                        <div className="h-5.5 bg-gray-200 w-11/12 rounded-sm" />
                        <div className="h-5.5 bg-gray-200 w-2/3 rounded-sm" />
                      </div>

                      {/* Description block */}
                      <div className="space-y-2 pt-3">
                        <div className="h-3.5 bg-gray-200/70 w-full rounded-sm" />
                        <div className="h-3.5 bg-gray-200/70 w-full rounded-sm" />
                        <div className="h-3.5 bg-gray-200/70 w-4/5 rounded-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Footer Stats block */}
                  <div className="px-6 lg:px-8 pb-8 pt-5 border-t border-gray-50 bg-gray-50/40">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border-l-2 border-gray-200 pl-3 space-y-2">
                        <div className="h-2.5 bg-gray-200 w-12 rounded-sm" />
                        <div className="h-4 bg-gray-300/70 w-16 rounded-sm" />
                      </div>
                      <div className="border-l-2 border-gray-200 pl-3 space-y-2">
                        <div className="h-2.5 bg-gray-200 w-14 rounded-sm" />
                        <div className="h-4 bg-gray-300/70 w-12 rounded-sm" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : filteredProjects.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-1 md:col-span-2 lg:col-span-3 py-20 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200"
              >
                <Briefcase size={40} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-bold text-navy">No projects found</h3>
                <p className="text-gray-400 text-sm mt-1 max-w-md mx-auto">
                  There are no showcase projects registered in the "{activeTab}" category. Click "Manage Work" to add your first custom showcase!
                </p>
                <button
                  onClick={() => { resetForm(); setIsManagerOpen(true); }}
                  className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 bg-navy text-white hover:bg-gold hover:text-navy text-xs font-bold rounded-md uppercase tracking-wider transition-all"
                >
                  <Plus size={14} /> Add First Showcase
                </button>
              </motion.div>
            ) : (
              filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-[0_10px_30px_-10px_rgba(11,31,59,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(201,162,74,0.15)] hover:border-gold/30 transition-all duration-500 flex flex-col justify-between group relative"
                >
                  <div>
                    {/* Image Container */}
                    <div className="relative overflow-hidden h-60 w-full bg-gray-100">
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      
                      {/* Floating sector badge */}
                      <div className="absolute top-4 left-4 bg-navy text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-sm shadow-md border border-white/10 flex items-center gap-1.5 z-10">
                        {renderCategoryIcon(project.category)}
                        {project.category}
                      </div>

                      {/* Floating key feature badge */}
                      <div className="absolute bottom-4 right-4 bg-gold text-navy text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-md z-10">
                        {project.keyFeature}
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3 font-semibold">
                        <MapPin size={13} className="text-gold" />
                        {project.location}
                      </div>
                      
                      <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                      
                      <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer and Stats */}
                  <div className="px-6 lg:px-8 pb-8 pt-4 border-t border-gray-50 bg-gray-50/50 group-hover:bg-gold/5 transition-colors duration-500">
                    <div className="grid grid-cols-2 gap-4">
                      {project.stats.map((stat, i) => (
                        <div key={i} className="border-l-2 border-gold/40 pl-3">
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                            {stat.label}
                          </p>
                          <p className="text-sm font-extrabold text-navy">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Floating global dynamic actions toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-navy text-white text-xs font-semibold px-5 py-3.5 rounded-lg shadow-2xl border border-gold/20 flex items-center gap-3 z-50"
          >
            <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center">
              <Check size={12} className="text-gold" />
            </div>
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MANAGEMENT DASHBOARD MODAL/DRAWER OVERLAY */}
      <AnimatePresence>
        {isManagerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsManagerOpen(false)}
              className="fixed inset-0 bg-navy/60 backdrop-blur-md z-50"
              id="modal-backdrop"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%', opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.9 }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-xl md:max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto flex flex-col"
              id="portfolio-manager-panel"
            >
              {/* Header */}
              <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-20">
                <div>
                  <h3 className="text-lg font-black text-navy uppercase tracking-wider">
                    Portfolio Configuration
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Directly modify, add, or delete projects and business sectors.
                  </p>
                </div>
                <button
                  onClick={() => setIsManagerOpen(false)}
                  className="p-2 text-gray-400 hover:text-navy bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Close Manager"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 p-6 space-y-8">
                {/* Section 1: Form (Add or Edit) */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                  <h4 className="text-xs font-black text-gold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <Plus size={14} />
                    {editingId ? 'Modify Project Showcase' : 'Add New Project'}
                  </h4>

                  <form onSubmit={handleSaveProject} className="space-y-4">
                    {/* Project Title */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                        Project Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="e.g. Royal Imperial Residency, Zenith Hub"
                        className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-md focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                      />
                    </div>

                    {/* Sector Category */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Business Sector / Category
                        </label>
                        <select
                          value={formCategory}
                          onChange={(e) => {
                            setFormCategory(e.target.value);
                            setShowCustomCategory(e.target.value === 'Custom');
                          }}
                          className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-md bg-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                        >
                          <option value="Architecture">Architecture</option>
                          <option value="Real Estate">Real Estate</option>
                          <option value="Astrology">Astrology</option>
                          <option value="Vastu">Vastu</option>
                          <option value="Finance">Finance</option>
                          <option value="Tech">Tech</option>
                          <option value="Education">Education</option>
                          <option value="Custom">Create Custom Category...</option>
                        </select>
                      </div>

                      {/* Custom Category input */}
                      {showCustomCategory && (
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1">
                            <FolderPlus size={10} className="text-gold" /> Name of Custom Sector *
                          </label>
                          <input
                            type="text"
                            required={showCustomCategory}
                            value={customCategory}
                            onChange={(e) => setCustomCategory(e.target.value)}
                            placeholder="e.g. Astrology, Corporate, Hospitality"
                            className="w-full text-sm px-4 py-2.5 border border-gold/40 focus:border-gold rounded-md outline-none focus:ring-1 focus:ring-gold transition-all"
                          />
                        </div>
                      )}
                    </div>

                    {/* Location & Key Feature */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Location / Region
                        </label>
                        <input
                          type="text"
                          value={formLocation}
                          onChange={(e) => setFormLocation(e.target.value)}
                          placeholder="e.g. Patna, Bihar"
                          className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-md focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Key Accent / Highlight Highlight
                        </label>
                        <input
                          type="text"
                          value={formKeyFeature}
                          onChange={(e) => setFormKeyFeature(e.target.value)}
                          placeholder="e.g. 100% Vastu, Eco-Friendly, Smart Energy"
                          className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-md focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                        Project Highlight Description *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        placeholder="Describe the highlights, advisory support, physical layouts, or energy harmony provided..."
                        className="w-full text-sm px-4 py-2.5 border border-gray-200 rounded-md focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                      />
                    </div>

                    {/* Preset Image Row Selector */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center justify-between">
                        <span>Cover Showcase Image</span>
                        <span className="text-[9px] text-gray-400 text-right">Click to select presets</span>
                      </label>
                      
                      {/* Image URL Input */}
                      <input
                        type="url"
                        value={formImage}
                        onChange={(e) => setFormImage(e.target.value)}
                        placeholder="Paste custom image link (https://...)"
                        className="w-full text-xs px-4 py-2.5 border border-gray-200 rounded-md focus:border-gold outline-none mb-3 transition-all"
                      />

                      {/* Presets */}
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                        {PRESET_IMAGES.map((preset) => {
                          const isSelected = formImage === preset.url;
                          return (
                            <button
                              key={preset.name}
                              type="button"
                              onClick={() => setFormImage(preset.url)}
                              className={`relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                                isSelected ? 'border-gold scale-95 shadow-md' : 'border-transparent hover:scale-105'
                              }`}
                              title={preset.name}
                            >
                              <img src={preset.url} alt="" className="w-full h-full object-cover" />
                              {isSelected && (
                                <div className="absolute inset-0 bg-gold/25 flex items-center justify-center">
                                  <Check size={14} className="text-navy stroke-[3]" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* High-Fidelity Numeric Project Stats */}
                    <div className="border-t border-gray-200/50 pt-4">
                      <label className="block text-[10px] font-bold uppercase tracking-[0.1em] text-navy mb-3">
                        Project Metric Tags (Optional)
                      </label>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Stat 1 */}
                        <div className="p-3 bg-white rounded-lg border border-gray-100 space-y-2">
                          <span className="text-[9px] font-black text-navy uppercase tracking-widest block">Metric 1</span>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={stat1Label}
                              onChange={(e) => setStat1Label(e.target.value)}
                              placeholder="Label (e.g. Area)"
                              className="w-full text-xs px-2.5 py-1.5 border border-gray-200 rounded outline-none focus:border-gold"
                            />
                            <input
                              type="text"
                              value={stat1Value}
                              onChange={(e) => setStat1Value(e.target.value)}
                              placeholder="Value (e.g. 8,500 Sq Ft)"
                              className="w-full text-xs px-2.5 py-1.5 border border-gray-200 rounded outline-none focus:border-gold"
                            />
                          </div>
                        </div>

                        {/* Stat 2 */}
                        <div className="p-3 bg-white rounded-lg border border-gray-100 space-y-2">
                          <span className="text-[9px] font-black text-navy uppercase tracking-widest block">Metric 2</span>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={stat2Label}
                              onChange={(e) => setStat2Label(e.target.value)}
                              placeholder="Label (e.g. Value)"
                              className="w-full text-xs px-2.5 py-1.5 border border-gray-200 rounded outline-none focus:border-gold"
                            />
                            <input
                              type="text"
                              value={stat2Value}
                              onChange={(e) => setStat2Value(e.target.value)}
                              placeholder="Value (e.g. Completed)"
                              className="w-full text-xs px-2.5 py-1.5 border border-gray-200 rounded outline-none focus:border-gold"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200/50">
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-navy uppercase tracking-wider"
                        >
                          Cancel Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="flex items-center gap-1 px-5 py-2.5 bg-navy text-white hover:bg-gold hover:text-navy font-bold text-xs uppercase tracking-widest rounded-md transition-colors"
                      >
                        <Check size={14} />
                        {editingId ? 'Save Changes' : 'Publish to Portfolio'}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Section 2: Manage Current Project list */}
                <div>
                  <h4 className="text-xs font-black text-navy uppercase tracking-[0.2em] mb-4 flex items-center justify-between">
                    <span>Active Portfolio Items ({projects.length})</span>
                    <button
                      onClick={handleRestoreDefaults}
                      className="text-[9px] font-black text-red-500 hover:text-red-700 flex items-center gap-1 uppercase tracking-widest border border-red-200 px-2 py-1 rounded bg-red-50/50"
                      title="Reset everything back to starting templates"
                    >
                      <RefreshCw size={10} /> Reset Defaults
                    </button>
                  </h4>

                  <div className="space-y-3">
                    {projects.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between p-3.5 bg-white border border-gray-100 rounded-lg hover:border-gold/30 transition-all shadow-[0_2px_10px_-4px_rgba(11,31,59,0.03)]"
                      >
                        <div className="flex items-center gap-3 overflow-hidden mr-4">
                          <img
                            src={p.image}
                            alt=""
                            className="w-10 h-10 object-cover rounded-md flex-shrink-0"
                          />
                          <div className="overflow-hidden">
                            <h5 className="text-xs font-extrabold text-navy truncate">{p.title}</h5>
                            <span className="inline-flex items-center gap-1 text-[9px] text-gold font-bold uppercase tracking-wider mt-0.5">
                              {renderCategoryIcon(p.category)}
                              {p.category}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-1.5 text-navy hover:bg-navy/5 rounded transition-colors"
                            title="Edit project details"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                            title="Remove project"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
