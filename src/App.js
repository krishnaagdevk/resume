import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { 
  Menu, X, Github, Linkedin, Mail, Phone, MapPin, 
  ExternalLink, Trophy, Award, Code2, Smartphone, Database, 
  Cloud, Zap, ChevronRight, Send, ArrowUp, Sparkles, Star,
  Globe, Wallet, MapPinned, Heart, TrendingUp
} from 'lucide-react';
import './App.css';

// Profile Data
const profileData = {
  name: "Krishna Agarwal",
  title: "Flutter Developer & Mobile Engineer",
  tagline: "Building production-grade cross-platform apps",
  email: "krishnaagdevk@gmail.com",
  phone: "+91-9412354539",
  linkedin: "https://www.linkedin.com/in/krishna-agarwal-580ab425b/",
  github: "https://github.com/Krishna-devk",
  profileImage: "",
  sihImage: "",
};

const skills = [
  { name: "Flutter", icon: Smartphone, level: 95, category: "Mobile" },
  { name: "Dart", icon: Code2, level: 93, category: "Mobile" },
  { name: "Bloc/Cubit", icon: Zap, level: 90, category: "State Mgmt" },
  { name: "GetX", icon: Zap, level: 88, category: "State Mgmt" },
  { name: "Firebase", icon: Cloud, level: 88, category: "Backend" },
  { name: "REST APIs", icon: Database, level: 90, category: "Backend" },
  { name: "SQLite", icon: Database, level: 85, category: "Data" },
  { name: "Python", icon: Code2, level: 78, category: "Languages" },
];

const experiences = [
  {
    company: "FamCare",
    role: "Flutter Developer",
    period: "Mar 2026 – May 2026",
    description: [
      "Developing and maintaining cross-platform mobile features for FamCare's healthcare platform, ensuring high performance and seamless UX across Android and iOS.",
      "Collaborating with product and backend teams to integrate REST APIs and implement real-time features using WebSockets and Firebase.",
      "Applying clean architecture principles and Bloc/Cubit state management to build scalable, maintainable codebases aligned with production standards."
    ],
    tech: ["Flutter", "Dart", "Bloc/Cubit", "Firebase", "WebSockets", "REST APIs"]
  },
  {
    company: "Centre for Future Studies and Research",
    role: "Software Engineer (Mobile & Systems)",
    period: "Oct 2024 – Present",
    description: [
      "Engineered modular, production-ready Flutter codebases with strict architectural state decoupling, boosting client responsiveness by 30%.",
      "Designed an offline-first client-side storage architecture utilizing SQLite to securely cache transaction data, lowering local state synchronization latency to sub-100ms.",
      "Implemented token-refresh loops via JWT authentication, secure payload encryption, and global interceptors for robust REST API error boundary handling."
    ],
    tech: ["Flutter", "Dart", "SQLite", "JWT", "REST APIs", "GetX"]
  }
];

const projects = [
  {
    title: "TrackMate",
    description: "National Award-Winning Transit Platform — Cross-platform transit app capturing multi-modal trip chains. Optimized background location isolates for strict battery thresholds, automated trip-detection state machine with dynamic polyline rendering, and self-healing SQLite sync mechanism.",
    tech: ["Flutter 3.x", "Dart", "GetX", "Google Maps SDK", "Background Location API", "SQLite"],
    github: "https://github.com/Krishna-devk/Trackmate",
    icon: MapPinned,
    featured: true,
    color: "#A855F7"
  },
  {
    title: "Real-Time Stateful Chat Client",
    description: "High-concurrency real-time messaging app with LLM integrations. Features live active presence indicators, typing debouncers, read/delivered ticks, dynamic unread counters, and streaming UI components that feed off LLM token updates incrementally.",
    tech: ["Flutter", "Dart", "Firebase", "Bloc/Cubit", "GetIt", "WebSockets"],
    github: "https://github.com/Krishna-devk/Realtime-chat",
    icon: Zap,
    featured: true,
    color: "#10B981"
  },
  {
    title: "FamCare Mobile Platform",
    description: "Production healthcare mobile platform for FamCare. Cross-platform features with high-performance UX across Android and iOS, real-time features via WebSockets and Firebase, built with clean architecture and Bloc/Cubit state management.",
    tech: ["Flutter", "Dart", "Bloc/Cubit", "Firebase", "WebSockets", "REST APIs"],
    icon: Heart,
    featured: true,
    color: "#F59E0B"
  }
];

const achievements = [
  { title: "KIET Hackathon Winner", subtitle: "1st Place – Production-grade transit research mobile client", icon: Trophy, highlight: true },
  { title: "Bug Sensing Competition, IMS", subtitle: "1st Place – Uncovered production-level vulnerabilities and memory leaks", icon: Trophy, highlight: true },
  { title: "CodeCrunch 2024", subtitle: "4th Position – Top-tier competitive programming at AKGEC", icon: Award, highlight: false },
  { title: "B.Tech Computer Science", subtitle: "AKGEC Ghaziabad – CGPA 8.0", icon: Award, highlight: false }
];

// Particle Background for Hero
const ParticleField = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += 0.02;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        const glow = Math.sin(p.pulse) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * glow, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity * glow})`;
        ctx.fill();
        
        // Draw connections
        particles.forEach((p2, j) => {
          if (i >= j) return;
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="particle-canvas" />;
};

// Animated text reveal
const AnimatedText = ({ text, className, delay = 0 }) => {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      {text}
    </motion.span>
  );
};

// Animated Counter
const Counter = ({ end, suffix = "", duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Navigation
const Navigation = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Achievements', 'Contact'];

  return (
    <motion.nav 
      className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      data-testid="navigation"
    >
      <div className="nav-container">
        <a href="#hero" className="nav-logo" data-testid="nav-logo">
          <span className="gradient-text">KA</span>
        </a>
        
        <div className={`nav-links ${isOpen ? 'nav-open' : ''}`}>
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
              data-testid={`nav-${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </div>
        
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} data-testid="nav-toggle">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </motion.nav>
  );
};

// Hero Section — Redesigned with particles, grid lines, and floating elements
const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const titles = ["Flutter Developer", "Mobile Engineer", "Hackathon Winner"];
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout;
    
    if (!isDeleting && typedText === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timeout = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentTitle.substring(0, typedText.length - 1)
            : currentTitle.substring(0, typedText.length + 1)
        );
      }, isDeleting ? 50 : 100);
    }
    
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex]);

  return (
    <section id="hero" className="hero" data-testid="hero-section">
      {/* Particle Background */}
      <ParticleField />
      
      {/* Grid overlay */}
      <div className="hero-grid-overlay" />
      
      {/* Animated gradient orbs */}
      <div className="hero-bg-effects">
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="glow-orb glow-orb-3" />
      </div>
      
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <Trophy size={16} className="gold-icon" />
            <span>KIET Hackathon Winner</span>
            <Sparkles size={14} className="gold-icon" />
          </motion.div>
          
          <h1 className="hero-title">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm{' '}
            </motion.span>
            <motion.span 
              className="gradient-text hero-name"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {profileData.name.split(' ')[0]}
            </motion.span>
          </h1>
          
          <h2 className="hero-subtitle">
            <span className="hero-typed">{typedText}</span>
            <span className="cursor">|</span>
          </h2>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {profileData.tagline}. Crafting immersive mobile experiences with Flutter, Firebase & modern technologies.
          </motion.p>
          
          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#contact" className="btn btn-primary btn-glow" data-testid="hero-contact-btn">
              Get In Touch <ChevronRight size={18} />
            </a>
            <a href="#projects" className="btn btn-outline" data-testid="hero-projects-btn">
              View Work
            </a>
          </motion.div>
          
          <motion.div 
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="social-link" data-testid="hero-github">
              <Github size={20} />
            </a>
            <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" data-testid="hero-linkedin">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profileData.email}`} className="social-link" data-testid="hero-email">
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div
          className="hero-terminal-wrapper"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <div className="hero-terminal">
            <div className="terminal-header">
              <span className="t-dot t-red" />
              <span className="t-dot t-yellow" />
              <span className="t-dot t-green" />
              <span className="t-title">krishna@portfolio ~ </span>
            </div>
            <div className="terminal-body">
              <div className="t-line"><span className="t-prompt">❯</span> <span className="t-cmd">whoami</span></div>
              <div className="t-line t-output t-white">Flutter Developer &amp; Mobile Engineer</div>
              <div className="t-spacer" />
              <div className="t-line"><span className="t-prompt">❯</span> <span className="t-cmd">cat skills.json</span></div>
              <div className="t-line t-output"><span className="t-key">"mobile"</span><span className="t-colon">:</span> <span className="t-val-purple">Flutter · Dart · Android SDK</span></div>
              <div className="t-line t-output"><span className="t-key">"state"</span><span className="t-colon">:</span> <span className="t-val-cyan">Bloc/Cubit · GetX · Clean Arch</span></div>
              <div className="t-line t-output"><span className="t-key">"data"</span><span className="t-colon">:</span> <span className="t-val-blue">SQLite · Firebase · REST APIs</span></div>
              <div className="t-line t-output"><span className="t-key">"auth"</span><span className="t-colon">:</span> <span className="t-val-green">JWT · WebSockets · OAuth</span></div>
              <div className="t-spacer" />
              <div className="t-line"><span className="t-prompt">❯</span> <span className="t-cmd">cat wins.log</span></div>
              <div className="t-line t-output"><span className="t-gold-text">🏆</span> <span className="t-val-gold">KIET Hackathon — 1st Place</span></div>
              <div className="t-line t-output"><span className="t-gold-text">🏆</span> <span className="t-val-gold">Bug Sensing IMS — 1st Place</span></div>
              <div className="t-line t-output"><span className="t-muted">⬡</span>  CodeCrunch 2024 — 4th / AKGEC</div>
              <div className="t-spacer" />
              <div className="t-line"><span className="t-prompt">❯</span> <span className="t-cursor-blink">▊</span></div>
            </div>
          </div>

          <motion.div className="hero-float-badge hfb-1" animate={{ y: [-8, 8, -8] }} transition={{ duration: 3, repeat: Infinity }}>
            <Smartphone size={15} /><span>Flutter 3.x</span>
          </motion.div>
          <motion.div className="hero-float-badge hfb-2" animate={{ y: [8, -8, 8] }} transition={{ duration: 3.5, repeat: Infinity }}>
            <Database size={15} /><span>Offline-First</span>
          </motion.div>
          <motion.div className="hero-float-badge hfb-3" animate={{ y: [-6, 6, -6] }} transition={{ duration: 4, repeat: Infinity }}>
            <Trophy size={15} className="gold-icon" /><span>2x Winner</span>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Stats strip */}
      <motion.div 
        className="hero-stats-strip"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={5} suffix="+" /></span>
          <span className="hero-stat-label">Apps Built</span>
        </div>
        <div className="hero-stat-divider" />
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={2} suffix="+" /></span>
          <span className="hero-stat-label">Companies</span>
        </div>
        <div className="hero-stat-divider" />
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={2} suffix="x" /></span>
          <span className="hero-stat-label">Hackathon Wins</span>
        </div>
        <div className="hero-stat-divider" />
        <div className="hero-stat-item">
          <span className="hero-stat-number gradient-text"><Counter end={8} suffix="/10" /></span>
          <span className="hero-stat-label">CGPA</span>
        </div>
      </motion.div>
      
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span>Scroll Down</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
};

// Mobile Phone Reveal Section
const MobileReveal = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.2, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [50, 0, -50]);

  return (
    <section ref={containerRef} className="mobile-reveal-section" data-testid="mobile-reveal-section">
      <div className="mobile-reveal-container">
        <motion.div 
          className="reveal-text-container"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="reveal-text">
            <span className="gradient-text">Building</span> the Future
          </h2>
          <p className="reveal-subtext">One App at a Time</p>
        </motion.div>

        <motion.div 
          className="mobile-phone-wrapper"
          style={{ scale, opacity, y }}
        >
          <div className="mobile-phone">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <div className="phone-app-grid">
                <div className="phone-app flutter-app">
                  <Smartphone size={24} />
                  <span>Flutter</span>
                </div>
                <div className="phone-app firebase-app">
                  <Cloud size={24} />
                  <span>Firebase</span>
                </div>
                <div className="phone-app code-app">
                  <Code2 size={24} />
                  <span>Code</span>
                </div>
                <div className="phone-app api-app">
                  <Database size={24} />
                  <span>APIs</span>
                </div>
              </div>
              <div className="phone-stats">
                <div className="stat-row">
                  <span>Apps Built</span>
                  <span className="stat-value">5+</span>
                </div>
                <div className="stat-row">
                  <span>Hackathon Wins</span>
                  <span className="stat-value">2x</span>
                </div>
                <div className="stat-row">
                  <span>Code Quality</span>
                  <span className="stat-value">A+</span>
                </div>
              </div>
            </div>
            <div className="phone-button"></div>
          </div>
          
          <motion.div 
            className="floating-badge badge-1"
            animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Trophy size={20} className="gold-icon" />
            <span>Hackathon Winner</span>
          </motion.div>
          
          <motion.div 
            className="floating-badge badge-2"
            animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Zap size={20} />
            <span>30% Faster</span>
          </motion.div>
        </motion.div>

        <div className="reveal-glow-1"></div>
        <div className="reveal-glow-2"></div>
      </div>
    </section>
  );
};

// About Section
const About = () => (
  <section id="about" className="section" data-testid="about-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">About Me</span>
        <h2 className="section-title">Passionate about <span className="gradient-text">Mobile Innovation</span></h2>
      </motion.div>
      
      <div className="about-grid">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p>
            I'm a Flutter Developer with hands-on industry experience building production-grade cross-platform mobile applications. Currently pursuing B.Tech in Computer Science at AKGEC Ghaziabad with a CGPA of 8.0.
          </p>
          <p>
            As a National Award-winning developer, I built TrackMate — an optimized transit research platform recognized at the KIET Hackathon. I specialize in offline-first execution models, hardware-integrated services, and explicit state-management paradigms using Bloc/Cubit and GetX.
          </p>
          <p>
            I'm proficient in Flutter, Dart, Firebase, SQLite, WebSockets, JWT authentication, and clean architecture principles. Always eager to contribute to innovative, production-ready projects.
          </p>

          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number gradient-text"><Counter end={2} suffix="+" /></span>
              <span className="stat-label">Hackathons Won</span>
            </div>
            <div className="stat-item">
              <span className="stat-number gradient-text"><Counter end={30} suffix="%" /></span>
              <span className="stat-label">Responsiveness Boost</span>
            </div>
            <div className="stat-item">
              <span className="stat-number gradient-text"><Counter end={5} suffix="+" /></span>
              <span className="stat-label">Projects Shipped</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-image"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="about-image-wrapper">
            <img src={profileData.sihImage} alt="Krishna Agarwal" />
            <div className="image-badge">
              <Trophy size={16} className="gold-icon" />
              <span>Hackathon Winner</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// Skills Section
const Skills = () => (
  <section id="skills" className="section section-dark" data-testid="skills-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Skills</span>
        <h2 className="section-title">Technologies I <span className="gradient-text">Work With</span></h2>
      </motion.div>
      
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(0, 229, 255, 0.5)' }}
            data-testid={`skill-${skill.name.toLowerCase().replace(' ', '-')}`}
          >
            <skill.icon className="skill-icon" size={32} />
            <h3 className="skill-name">{skill.name}</h3>
            <span className="skill-category">{skill.category}</span>
            <div className="skill-bar">
              <motion.div 
                className="skill-progress"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
            <span className="skill-level">{skill.level}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Experience Section
const Experience = () => (
  <section id="experience" className="section" data-testid="experience-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Experience</span>
        <h2 className="section-title">My <span className="gradient-text">Journey</span></h2>
      </motion.div>
      
      <div className="timeline">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            data-testid={`experience-${index}`}
          >
            <div className="timeline-marker" />
            <div className="timeline-content glass">
              <span className="timeline-period">{exp.period}</span>
              <h3 className="timeline-role">{exp.role}</h3>
              <h4 className="timeline-company">{exp.company}</h4>
              <ul className="timeline-description">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="timeline-tech">
                {exp.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Projects Section — Redesigned with icons and colors
const Projects = () => (
  <section id="projects" className="section section-dark" data-testid="projects-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Projects</span>
        <h2 className="section-title">Featured <span className="gradient-text">Work</span></h2>
      </motion.div>
      
      <div className="projects-bento">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className={`project-card ${project.featured ? 'project-featured' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{ '--project-color': project.color }}
            data-testid={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="project-icon-wrapper" style={{ background: `${project.color}20`, borderColor: `${project.color}40` }}>
              <project.icon size={24} style={{ color: project.color }} />
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                <Github size={18} />
                <span>View Code</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Achievements Section
const Achievements = () => (
  <section id="achievements" className="section" data-testid="achievements-section">
    <div className="container">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Achievements</span>
        <h2 className="section-title">Milestones & <span className="gradient-text">Recognitions</span></h2>
      </motion.div>
      
      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.title}
            className={`achievement-card ${achievement.highlight ? 'achievement-highlight' : ''}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            data-testid={`achievement-${index}`}
          >
            <achievement.icon 
              size={40} 
              className={achievement.highlight ? 'gold-icon' : 'icon'} 
            />
            <h3 className="achievement-title">{achievement.title}</h3>
            <p className="achievement-subtitle">{achievement.subtitle}</p>
            {achievement.prize && (
              <span className="achievement-prize">{achievement.prize}</span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.name.trim())                          e.name    = 'Name is required';
    if (!formData.email.trim())                         e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email))     e.email   = 'Enter a valid email';
    if (!formData.message.trim())                       e.message = 'Message is required';
    else if (formData.message.trim().length < 10)       e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 900));

    const body = `Hi Krishna,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n— Sent from your portfolio`;
    const mailto = `mailto:${profileData.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${formData.name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    setLoading(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="section section-dark" data-testid="contact-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Get in touch</h3>
            <p>I'm always open to discussing new projects, creative ideas, or opportunities to collaborate.</p>

            <div className="contact-links">
              <a href={`mailto:${profileData.email}`} className="contact-link" data-testid="contact-email">
                <Mail size={20} />
                <span>{profileData.email}</span>
              </a>
              <a href={`tel:${profileData.phone}`} className="contact-link" data-testid="contact-phone">
                <Phone size={20} />
                <span>{profileData.phone}</span>
              </a>
              <div className="contact-link">
                <MapPin size={20} />
                <span>Ghaziabad, India</span>
              </div>
            </div>

            <div className="contact-socials">
              <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="social-btn" data-testid="contact-github">
                <Github size={22} />
              </a>
              <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" data-testid="contact-linkedin">
                <Linkedin size={22} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="contact-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <div className="success-icon">
                    <motion.svg viewBox="0 0 52 52" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}>
                      <circle cx="26" cy="26" r="25" fill="none" />
                      <motion.path
                        fill="none"
                        d="M14 26 l8 8 l16 -16"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      />
                    </motion.svg>
                  </div>
                  <h3>Email client opened!</h3>
                  <p>Your message is pre-filled and ready to send. Just hit send in your email app.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form glass"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  data-testid="contact-form"
                  noValidate
                >
                  <div className="form-group">
                    <div className={`form-field ${errors.name ? 'form-field-error' : ''}`}>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange('name')}
                        className="form-input"
                        data-testid="contact-name-input"
                      />
                    </div>
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <div className={`form-field ${errors.email ? 'form-field-error' : ''}`}>
                      <input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        className="form-input"
                        data-testid="contact-email-input"
                      />
                    </div>
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <div className={`form-field ${errors.message ? 'form-field-error' : ''}`}>
                      <textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange('message')}
                        rows={5}
                        className="form-input"
                        data-testid="contact-message-input"
                      />
                    </div>
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-full btn-glow"
                    disabled={loading}
                    data-testid="contact-submit-btn"
                  >
                    {loading ? (
                      <>
                        <span className="btn-spinner" />
                        Preparing...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={17} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="footer" data-testid="footer">
    <div className="container">
      <div className="footer-content">
        <span className="footer-logo gradient-text">Krishna Agarwal</span>
        <p>© {new Date().getFullYear()} All Rights Reserved</p>
        <div className="footer-links">
          <a href={profileData.github} target="_blank" rel="noopener noreferrer"><Github size={18} /></a>
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
          <a href={`mailto:${profileData.email}`}><Mail size={18} /></a>
        </div>
      </div>
    </div>
  </footer>
);

// Back to Top Button
const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#hero"
          className="back-to-top"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.1 }}
          data-testid="back-to-top"
        >
          <ArrowUp size={24} />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

// Main App
function App() {
  const [activeSection, setActiveSection] = useState('hero');
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    
    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app" data-testid="app">
      <Toaster position="top-right" theme="dark" />
      <Navigation activeSection={activeSection} />
      <Hero />
      <MobileReveal />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
