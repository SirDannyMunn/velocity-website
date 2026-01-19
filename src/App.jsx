import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Zap, 
  Shield, 
  Globe, 
  Check, 
  ChevronRight, 
  Play,
  Cpu,
  BarChart3,
  Rocket,
  Lock,
  Eye,
  FileText,
  Server,
  Scale,
  Coins,
  AlertTriangle
} from 'lucide-react';

const TRY_VELOCITY_URL = 'https://tryvelocity.app';

const goToTryVelocity = () => {
  window.location.href = TRY_VELOCITY_URL;
};

// --- Component Patterns ---

const Button = ({ children, variant = 'primary', className = '', icon: Icon, ...props }) => {
  const variants = {
    primary: "bg-[var(--neon-lime)] text-[var(--void-black)] hover:bg-[var(--muted-lime)] font-medium border-transparent",
    secondary: "bg-transparent border border-[var(--neon-lime)] text-[var(--neon-lime)] hover:bg-[var(--neon-lime)] hover:text-[var(--void-black)] font-medium",
    ghost: "bg-[var(--charcoal)] text-white border border-[var(--steel-gray)]/30 hover:border-[var(--neon-lime)]",
    danger: "bg-[var(--hot-pink)] text-white hover:bg-[var(--hot-pink)]/80 border-transparent",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`px-6 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 border ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </motion.button>
  );
};

const Card = ({ title, description, children, className = '' }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`glass-panel p-6 rounded-lg transition-all duration-300 ${className}`}
  >
    {children}
    {title && <h3 className="text-xl font-bold text-white mb-2">{title}</h3>}
    {description && <p className="text-[var(--steel-gray)]">{description}</p>}
  </motion.div>
);

const Badge = ({ children, variant = 'default' }) => {
  const styles = {
    default: "bg-[var(--neon-lime)]/10 text-[var(--neon-lime)] border-[var(--neon-lime)]/30",
    purple: "bg-[var(--electric-purple)]/10 text-[var(--electric-purple)] border-[var(--electric-purple)]/30",
    blue: "bg-[var(--cyber-blue)]/10 text-[var(--cyber-blue)] border-[var(--cyber-blue)]/30",
  };
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs border ${styles[variant]} font-medium uppercase tracking-wider`}>
      {children}
    </span>
  );
};

// --- Page Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (sectionId) {
          const element = document.getElementById(sectionId);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${
      scrolled 
        ? 'bg-[var(--deep-void)]/90 backdrop-blur-md border-[var(--charcoal)] py-4' 
        : 'bg-transparent border-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link 
          to="/"
          className="text-2xl font-bold tracking-tighter flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <div className="w-8 h-8 bg-[var(--neon-lime)] rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-[var(--void-black)] fill-current" />
          </div>
          <span className="text-white">VELOCITY</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Product', 'Solutions', 'Developers', 'Pricing'].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item.toLowerCase())}
              className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm font-medium"
            >
              {item}
            </button>
          ))}
          <Button variant="secondary" className="px-5 py-2 text-sm h-10" onClick={goToTryVelocity}>Sign In</Button>
          <Button variant="primary" className="px-5 py-2 text-sm h-10" onClick={goToTryVelocity}>Get Started</Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--deep-void)] border-b border-[var(--charcoal)]"
          >
            <div className="px-6 py-8 space-y-4">
              {['Product', 'Solutions', 'Developers', 'Pricing'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => handleNavClick(item.toLowerCase())}
                  className="block text-lg text-white font-medium hover:text-[var(--neon-lime)] w-full text-left"
                >
                  {item}
                </button>
              ))}
              <div className="pt-4 space-y-3">
                <Button variant="secondary" className="w-full justify-center" onClick={goToTryVelocity}>Sign In</Button>
                <Button variant="primary" className="w-full justify-center" onClick={goToTryVelocity}>Get Started</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--electric-purple)]/5 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <Badge variant="default">v2.0 Now Available</Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight text-white"
        >
          Accelerate your <br />
          <span className="text-[var(--neon-lime)] drop-shadow-[0_0_15px_rgba(217,255,0,0.3)]">
            Social Growth
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-[var(--steel-gray)] mb-10 max-w-2xl mx-auto"
        >
          Schedule, analyze, and dominate across Facebook, Instagram, LinkedIn, Pinterest, and X with the velocity your brand deserves.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="primary" icon={Rocket} className="neon-shadow">
            Start Scheduling
          </Button>
          <Button variant="secondary" icon={Play}>
            Watch Demo
          </Button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 rounded-xl overflow-hidden border border-[var(--steel-gray)]/20 shadow-2xl relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent z-10" />
          <div className="bg-[var(--charcoal)] h-[400px] md:h-[600px] w-full flex items-center justify-center">
             <div className="text-[var(--steel-gray)] flex flex-col items-center gap-4">
                <BarChart3 size={64} className="text-[var(--neon-lime)] opacity-50" />
                <span className="font-mono text-sm">SOCIAL_SCHEDULER_PREVIEW_ACTIVE</span>
             </div>
          </div>
          
          {/* Decorative floating UI elements */}
          <div className="absolute bottom-12 left-8 z-20 glass-panel p-4 rounded-lg hidden md:block animate-bounce duration-[3000ms]">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-mono text-[var(--neon-lime)]">APIs Connected</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Multi-Platform Sync",
      desc: "Post to Facebook, LinkedIn, Instagram, Pinterest, and Twitter/X simultaneously.",
      icon: Globe,
      color: "text-[var(--cyber-blue)]"
    },
    {
      title: "Smart Compliance",
      desc: "Auto-check content against platform-specific API guidelines before posting.",
      icon: Shield,
      color: "text-[var(--neon-lime)]"
    },
    {
      title: "Instant Analytics",
      desc: "Real-time engagement metrics across all your connected social channels.",
      icon: Cpu,
      color: "text-[var(--hot-pink)]"
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Engineered for <span className="text-[var(--neon-lime)]">Reach</span>
          </h2>
          <p className="text-[var(--steel-gray)] text-lg max-w-2xl">
            Our platform handles the complexity of social APIs so you can focus on creating content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative bg-[var(--charcoal)] rounded-lg p-8 border border-[var(--steel-gray)]/20 hover:border-[var(--neon-lime)]/50 transition-colors group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-lime)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-lg bg-[var(--void-black)] border border-[var(--steel-gray)]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-[var(--steel-gray)] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6 bg-[var(--deep-void)] border-y border-[var(--charcoal)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-[var(--steel-gray)]">Start for free, scale your audience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Starter */}
          <Card className="flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">Creator</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-white">$0</span>
              <span className="text-[var(--steel-gray)]">/mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {['3 Social Accounts', '10 Scheduled Posts', 'Basic Analytics'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[var(--steel-gray)] text-sm">
                  <Check className="w-4 h-4 text-[var(--neon-lime)]" /> {item}
                </li>
              ))}
            </ul>
            <Button variant="ghost" className="w-full" onClick={goToTryVelocity}>Get Started</Button>
          </Card>

          {/* Pro */}
          <div className="relative transform md:-translate-y-4">
             <div className="absolute -inset-[1px] bg-gradient-to-b from-[var(--neon-lime)] to-[var(--cyber-blue)] rounded-lg opacity-75 blur-sm" />
             <div className="relative bg-[var(--charcoal)] rounded-lg p-8 h-full flex flex-col border border-[var(--neon-lime)]/50">
                <div className="absolute top-0 right-0 p-4">
                  <Badge variant="default">POPULAR</Badge>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Agency</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[var(--neon-lime)]">$29</span>
                  <span className="text-[var(--steel-gray)]">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {['25 Social Accounts', 'Unlimited Scheduling', 'Advanced Analytics', 'Team Collaboration'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white text-sm">
                      <Check className="w-4 h-4 text-[var(--neon-lime)]" /> {item}
                    </li>
                  ))}
                </ul>
                <Button variant="primary" className="w-full">Upgrade to Agency</Button>
             </div>
          </div>

          {/* Enterprise */}
          <Card className="flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-white">Custom</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Unlimited Accounts', 'Dedicated API Manager', 'White Label Reports', 'Custom Contracts'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[var(--steel-gray)] text-sm">
                  <Check className="w-4 h-4 text-[var(--neon-lime)]" /> {item}
                </li>
              ))}
            </ul>
            <Button variant="ghost" className="w-full">Contact Sales</Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto glass-panel rounded-2xl p-12 text-center border border-[var(--neon-lime)]/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--neon-lime)] to-transparent opacity-50" />
      
      <h2 className="text-4xl font-bold text-white mb-6">
        Ready to accelerate?
      </h2>
      <p className="text-xl text-[var(--steel-gray)] mb-10 max-w-lg mx-auto">
        Join the thousands of influencers and brands building the future on VELOCITY today.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button variant="primary" className="px-8 py-3 text-lg">Start Free Trial</Button>
        <Button variant="secondary" className="px-8 py-3 text-lg">Read Docs</Button>
      </div>
    </div>
  </section>
);

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionClick = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--charcoal)] pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-[var(--neon-lime)] rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-[var(--void-black)] fill-current" />
            </div>
            <span className="text-xl font-bold text-white">VELOCITY</span>
          </Link>
          <p className="text-[var(--steel-gray)] text-sm mb-6">
            The next-generation social scheduler for high-velocity teams.
          </p>
        </div>
        
        {/* Product Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="space-y-4">
            <li>
              <button onClick={() => handleSectionClick('features')} className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm text-left">
                Features
              </button>
            </li>
            <li>
              <button onClick={() => handleSectionClick('pricing')} className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm text-left">
                Pricing
              </button>
            </li>
            <li>
              <button onClick={() => handleSectionClick('product')} className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm text-left">
                Integrations
              </button>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4">
            <li>
              <Link to="/" className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm">
                About
              </Link>
            </li>
            <li>
              <Link to="/" className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/" className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Legal</h4>
          <ul className="space-y-4">
            <li>
              <Link to="/privacy" className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/" className="text-[var(--steel-gray)] hover:text-[var(--neon-lime)] transition-colors text-sm">
                Security
              </Link>
            </li>
          </ul>
        </div>
      </div>
    
      <div className="max-w-7xl mx-auto pt-8 border-t border-[var(--charcoal)] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[var(--steel-gray)] text-sm">© 2026 VELOCITY Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="https://twitter.com/velocityapp" target="_blank" rel="noopener noreferrer" className="text-[var(--steel-gray)] hover:text-white transition-colors">Twitter</a>
          <a href="https://linkedin.com/company/velocityapp" target="_blank" rel="noopener noreferrer" className="text-[var(--steel-gray)] hover:text-white transition-colors">LinkedIn</a>
          <a href="https://instagram.com/velocityapp" target="_blank" rel="noopener noreferrer" className="text-[var(--steel-gray)] hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

// --- Privacy Policy Component ---

const PrivacyPolicy = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-32 pb-24 px-6 min-h-screen"
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-[var(--steel-gray)] mb-12 text-lg">Last Updated: January 18, 2026</p>

        <div className="space-y-12">
          {/* 1. Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              VELOCITY (“we”, “us”, “our”) operates a social media scheduling and automation platform that allows users to connect, manage, schedule, publish, and analyze content across supported social media platforms, including Facebook, Instagram, LinkedIn, Pinterest, and X/Twitter (collectively, the “Platforms”).
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mt-4">
              This Privacy Policy explains how we collect, use, store, share, and protect personal data, including data accessed via third-party platform APIs. By using VELOCITY, you consent to the practices described in this policy.
            </p>
          </section>

          {/* 2. Data Controller */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Data Controller</h2>
            <p className="text-[var(--text-secondary)] mb-4">
              VELOCITY is the data controller for personal data processed under this policy.
            </p>
            <div className="bg-[var(--charcoal)] p-4 rounded-lg inline-block">
              <p className="text-white font-bold mb-1">Contact:</p>
              <p className="text-[var(--steel-gray)]">Email: privacy@velocity.app</p>
              <p className="text-[var(--steel-gray)] italic mt-2 text-sm">(Additional company details such as legal entity name and registered address should be listed here if applicable.)</p>
            </div>
          </section>

          {/* 3. Information We Collect */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">3. Information We Collect</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-3">3.1 Account Information</h3>
                <p className="text-[var(--steel-gray)] mb-2">When you create an account, we collect:</p>
                <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 ml-2">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Encrypted password</li>
                  <li>Billing and payment metadata (processed via third-party payment processors)</li>
                </ul>
                <p className="text-[var(--steel-gray)] mt-2 italic">We do not store full payment card details.</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-3">3.2 Social Platform Data (via OAuth APIs)</h3>
                <p className="text-[var(--steel-gray)] mb-4">When you connect a social media account, we collect and store only the data required to provide our services:</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[var(--charcoal)] p-5 rounded-lg">
                    <h4 className="font-bold text-[var(--neon-lime)] mb-2">Authentication & Access</h4>
                    <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 text-sm">
                      <li>OAuth access tokens and refresh tokens</li>
                      <li>Platform account identifiers (e.g., user IDs, page IDs, board IDs)</li>
                    </ul>
                  </div>

                  <div className="bg-[var(--charcoal)] p-5 rounded-lg">
                    <h4 className="font-bold text-[var(--neon-lime)] mb-2">Profile Information</h4>
                    <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 text-sm">
                      <li>Account username</li>
                      <li>Profile image</li>
                      <li>Account type (personal, business, page)</li>
                    </ul>
                  </div>

                  <div className="bg-[var(--charcoal)] p-5 rounded-lg">
                    <h4 className="font-bold text-[var(--neon-lime)] mb-2">Content Data</h4>
                    <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 text-sm">
                      <li>Text, images, and videos you upload for scheduling</li>
                      <li>Posts and pins created via VELOCITY</li>
                    </ul>
                  </div>

                  <div className="bg-[var(--charcoal)] p-5 rounded-lg">
                    <h4 className="font-bold text-[var(--neon-lime)] mb-2">Analytics & Insights</h4>
                    <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 text-sm">
                      <li>Engagement metrics such as impressions, likes, saves, comments, and shares, as provided by the Platforms</li>
                    </ul>
                  </div>
                </div>
                <p className="text-[var(--steel-gray)] mt-4 border-l-2 border-[var(--neon-lime)] pl-4">
                  We do not collect private messages or access data beyond the permissions explicitly authorized by the user.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Platform-Specific Data Usage */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">4. Platform-Specific Data Usage</h2>
            <div className="grid gap-6">
              {[
                { 
                  name: "Facebook & Instagram (Meta APIs)", 
                  items: [
                    "Publish posts, stories, and reels on your behalf",
                    "Retrieve insights and engagement metrics",
                    "We do not access private messages or non-authorized data"
                  ]
                },
                { 
                  name: "X / Twitter", 
                  items: [
                    "Publish tweets and threads",
                    "Retrieve public engagement metrics (likes, reposts, replies)"
                  ]
                },
                { 
                  name: "LinkedIn", 
                  items: [
                    "Publish posts and articles to personal profiles or organization pages",
                    "Access organization URNs strictly for publishing and analytics"
                  ]
                },
                { 
                  name: "Pinterest", 
                  items: [
                    "Access boards and board IDs for content publishing",
                    "Create new Pins on your behalf",
                    "Retrieve Pin-level analytics",
                    "We do not modify or delete Pins not created through VELOCITY"
                  ],
                  note: "Pinterest data is used solely to provide user-requested functionality and is not sold, shared, or reused outside the service."
                },
              ].map(platform => (
                <div key={platform.name} className="glass-panel p-6 rounded-lg">
                  <h3 className="font-bold text-white mb-3 text-lg">{platform.name}</h3>
                  <ul className="list-disc list-inside text-[var(--steel-gray)] space-y-2 mb-3">
                    {platform.items.map((item, idx) => <li key={idx}>{item}</li>)}
                  </ul>
                  {platform.note && (
                    <p className="text-[var(--neon-lime)] text-sm font-medium mt-2">{platform.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 5. How We Use Your Data */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. How We Use Your Data</h2>
            <p className="text-[var(--steel-gray)] mb-3">We process personal data for the following purposes:</p>
            <ul className="space-y-3 text-[var(--text-secondary)]">
              {[
                "Executing scheduled posts at user-defined times",
                "Authenticating and maintaining connections to third-party platforms",
                "Displaying analytics and performance dashboards",
                "Monitoring API errors, failed posts, and token expiration",
                "Providing customer support and service communications",
                "Improving platform reliability, performance, and security"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <Check className="w-5 h-5 text-[var(--neon-lime)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[var(--steel-gray)] mt-4 font-medium">We do not use platform data for advertising, profiling unrelated to the service, or resale.</p>
          </section>

          {/* 6. Legal Basis for Processing (GDPR) */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Legal Basis for Processing (GDPR)</h2>
            <p className="text-[var(--steel-gray)] mb-3">Where applicable, we process personal data under the following lawful bases:</p>
            <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2 ml-2">
              <li><strong className="text-white">Contractual necessity:</strong> to provide the services requested by the user</li>
              <li><strong className="text-white">User consent:</strong> when connecting third-party social media accounts</li>
              <li><strong className="text-white">Legitimate interests:</strong> securing, maintaining, and improving the platform</li>
              <li><strong className="text-white">Legal obligations:</strong> compliance with applicable laws and regulations</li>
            </ul>
          </section>

          {/* 7. Data Sharing & Third Parties */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Data Sharing & Third Parties</h2>
            <p className="text-white font-bold mb-2">We do not sell personal data.</p>
            <p className="text-[var(--steel-gray)] mb-3">We may share limited data with trusted third-party service providers strictly for:</p>
            <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 ml-2 mb-4">
              <li>Cloud hosting and infrastructure</li>
              <li>Analytics and error monitoring</li>
              <li>Payment processing</li>
              <li>Customer support tools</li>
            </ul>
            <p className="text-[var(--steel-gray)]">All third parties are contractually bound to protect data and process it only on our instructions.</p>
            <p className="text-[var(--neon-lime)] mt-2">Data obtained from social media APIs is never shared with third parties except as required to deliver the service to the user.</p>
          </section>

          {/* 8. Cookies & Tracking Technologies */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Cookies & Tracking Technologies</h2>
            <p className="text-[var(--steel-gray)] mb-2">VELOCITY may use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 ml-2 mb-4">
              <li>Maintain user sessions</li>
              <li>Secure authentication flows</li>
              <li>Analyze platform usage and performance</li>
            </ul>
            <p className="text-[var(--steel-gray)]">Users can control cookies through browser settings. Disabling cookies may impact functionality.</p>
            <p className="text-[var(--steel-gray)]">If required by law, a separate cookie notice or consent mechanism will be provided.</p>
          </section>

          {/* 9. Data Retention */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Data Retention</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-3">
              Account and platform data is retained only while the account remains active.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Upon account deletion, all personal data and authentication tokens are permanently deleted within 30 days, unless legal retention is required.
            </p>
          </section>

          {/* 10. Security Measures */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Security Measures</h2>
            <p className="text-[var(--steel-gray)] mb-3">We implement industry-standard technical and organizational measures, including:</p>
            <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 ml-2">
              <li>AES-256 encryption at rest for authentication tokens</li>
              <li>Secure transmission via HTTPS/TLS</li>
              <li>Role-based access controls</li>
              <li>Regular monitoring for unauthorized access</li>
            </ul>
            <p className="text-[var(--steel-gray)] mt-3 font-medium">We do not store social media account passwords.</p>
          </section>

          {/* 11. User Rights */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. User Rights</h2>
            <p className="text-[var(--steel-gray)] mb-3">Depending on jurisdiction, users may have the right to:</p>
            <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1 ml-2 mb-4">
              <li>Access their personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of personal data</li>
              <li>Withdraw consent for platform connections</li>
              <li>Object to or restrict processing</li>
            </ul>
            <p className="text-[var(--text-secondary)]">Requests can be submitted to: <span className="text-[var(--neon-lime)]">privacy@velocity.app</span></p>
          </section>

          {/* 12. International Data Transfers */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">12. International Data Transfers</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              If data is transferred outside your jurisdiction, we ensure appropriate safeguards are in place in accordance with applicable data protection laws.
            </p>
          </section>

          {/* 13. Changes to This Policy */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">13. Changes to This Policy</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              We may update this Privacy Policy from time to time. Material changes will be communicated through the platform or by email.
            </p>
          </section>

          {/* 14. Contact */}
          <section className="glass-panel p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-white mb-4">14. Contact</h2>
            <p className="text-[var(--steel-gray)] mb-2">For privacy-related questions or requests:</p>
            <a href="mailto:privacy@velocity.app" className="text-[var(--neon-lime)] hover:underline font-medium text-lg">
              privacy@velocity.app
            </a>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

// --- Terms of Service Component ---

const TermsOfService = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-32 pb-24 px-6 min-h-screen"
    >
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms of Service</h1>
        <p className="text-[var(--steel-gray)] mb-12 text-lg">Effective Date: January 18, 2026</p>

        <div className="space-y-12">
          {/* Introduction */}
          <section className="glass-panel p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-6 h-6 text-[var(--neon-lime)]" />
              <h2 className="text-2xl font-bold text-white">1. Agreement to Terms</h2>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              By accessing or using VELOCITY ("Service"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the Service.
            </p>
          </section>

          {/* Service Description */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Cpu className="w-6 h-6 text-[var(--cyber-blue)]" />
              <h2 className="text-2xl font-bold text-white">2. Service Description</h2>
            </div>
            <div className="pl-4 border-l-2 border-[var(--charcoal)] space-y-4">
              <p className="text-[var(--steel-gray)]">
                VELOCITY provides a suite of social media tools including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[var(--text-secondary)] ml-2">
                <li>Automated scheduling for social media platforms.</li>
                <li>AI-powered SEO content generation ("Magic Write").</li>
                <li>Analytics and performance reporting.</li>
              </ul>
            </div>
          </section>

          {/* SEO Content Generation */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-[var(--hot-pink)]" />
              <h2 className="text-2xl font-bold text-white">3. Content Generation</h2>
            </div>
            <p className="text-[var(--text-secondary)] mb-4">
              You retain ownership of all content generated via our AI tools. However, you acknowledge that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--steel-gray)] ml-2">
              <li>AI-generated content may not be unique across different users.</li>
              <li>You are responsible for fact-checking and ensuring generated content complies with platform rules.</li>
              <li>VELOCITY is not liable for penalties incurred from using AI-generated content (e.g., search engine penalties).</li>
            </ul>
          </section>

          {/* Payment, Tokens, and Refunds - STRICT */}
          <section className="glass-panel p-8 rounded-lg border border-[var(--hot-pink)]/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-[var(--hot-pink)]" />
            <div className="flex items-center gap-3 mb-6">
              <Coins className="w-6 h-6 text-[var(--hot-pink)]" />
              <h2 className="text-2xl font-bold text-white">4. Payments, Tokens & Refunds</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">4.1 Token System</h3>
                <p className="text-[var(--steel-gray)]">
                  Certain features, such as AI Content Generation, utilize a proprietary credit system ("Tokens"). Tokens are purchased in bundles and deducted upon usage of the respective feature.
                </p>
              </div>

              <div className="bg-[var(--void-black)] p-6 rounded-lg border border-[var(--hot-pink)]/20">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[var(--hot-pink)] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">4.2 NO REFUNDS POLICY</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                      <strong>ALL TOKEN SALES ARE FINAL AND NON-REFUNDABLE.</strong>
                    </p>
                    <p className="text-[var(--steel-gray)] text-sm leading-relaxed mt-2">
                      Because Tokens are digital goods that grant immediate access to server resources and computational power, the "Performance of Service" is deemed to have commenced immediately upon purchase.
                    </p>
                    <p className="text-[var(--steel-gray)] text-sm leading-relaxed mt-2">
                      YOU HEREBY WAIVE ANY RIGHT OF WITHDRAWAL OR COOLING-OFF PERIOD ASSOCIATED WITH DIGITAL GOODS PURCHASES TO THE FULLEST EXTENT PERMITTED BY LAW. WE DO NOT PROVIDE REFUNDS FOR UNUSED TOKENS, ACCIDENTAL PURCHASES, OR DISSATISFACTION WITH AI-GENERATED OUTPUTS.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* User Conduct */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-[var(--electric-purple)]" />
              <h2 className="text-2xl font-bold text-white">5. User Conduct</h2>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
              You agree not to misuse the Service or help anyone else do so. Specifically, you must not use the Service to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[var(--steel-gray)] ml-2">
              <li>Post content that violates the Terms of Service of Facebook, Instagram, LinkedIn, Pinterest, or X.</li>
              <li>Generate spam or misleading content using our SEO tools.</li>
              <li>Attempt to reverse engineer our Token system or API.</li>
            </ul>
          </section>

          {/* Contact */}
          <section className="bg-[var(--deep-void)] border border-[var(--charcoal)] p-8 rounded-lg text-center">
            <h2 className="text-xl font-bold text-white mb-4">Legal Inquiries</h2>
            <p className="text-[var(--steel-gray)] mb-6">
              For questions regarding these Terms, please contact our legal team.
            </p>
            <a href="mailto:legal@velocity.app" className="text-[var(--neon-lime)] hover:underline font-medium">
              legal@velocity.app
            </a>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

// --- Page Components with SEO ---

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>VELOCITY - Accelerate Your Social Growth</title>
        <meta name="description" content="Schedule, analyze, and dominate across Facebook, Instagram, LinkedIn, Pinterest, and X with the velocity your brand deserves." />
        <link rel="canonical" href="https://www.velocity.app/" />
      </Helmet>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Hero />
        <Features />
        <Pricing />
        <CTA />
      </motion.main>
    </>
  );
};

const PrivacyPolicyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - VELOCITY</title>
        <meta name="description" content="Learn how VELOCITY protects your data and privacy. We are committed to maintaining the security and confidentiality of your information." />
        <link rel="canonical" href="https://www.velocity.app/privacy" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <PrivacyPolicy />
    </>
  );
};

const TermsOfServicePage = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - VELOCITY</title>
        <meta name="description" content="Read the Terms of Service for VELOCITY. Understand your rights and responsibilities when using our social media scheduling platform." />
        <link rel="canonical" href="https://www.velocity.app/terms" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <TermsOfService />
    </>
  );
};

// --- Main Application ---

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--void-black)] text-white selection:bg-[var(--neon-lime)] selection:text-[var(--void-black)] overflow-x-hidden">
      <Navbar />
      
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsOfServicePage />} />
        </Routes>
      </AnimatePresence>
      
      <Footer />
    </div>
  );
}
