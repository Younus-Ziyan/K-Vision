import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown, Building2, Cpu, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ModelContent {
  id: number;
  name: string;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  video: string; // Added video property
}

const models: ModelContent[] = [
  {
    id: 1,
    name: 'Seoul Tower',
    icon: Landmark,
    title: 'Incheon Smart Tower',
    description: 'Songdo\'s digital and global heartbeat.',
    color: '#ffc0cb',
    // REPLACE with your actual video file path
    video: '/assets/videos/incheon-smart-tower.mp4', 
  },
  {
    id: 2,
    name: 'Smart City',
    icon: Building2,
    title: 'Busan Eco Delta',
    description: 'Robotic smart city water frontier',
    color: '#ffffff',
    // REPLACE with your actual video file path
    video: '/assets/videos/busan-eco-hub.mp4',
  },
  {
    id: 3,
    name: 'Innovation Hub',
    icon: Cpu,
    title: 'Gwanggyo Power Center',
    description: 'Sustainable vertical park hill city',
    color: '#ffc0cb',
    // REPLACE with your actual video file path
    video: '/assets/videos/gwanggyo-power-center.mp4',
  },
];

const HeroSection = () => {
  const [activeModel, setActiveModel] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-rotate content
  useEffect(() => {
    if (!isAutoRotating) return;

    const interval = setInterval(() => {
      setActiveModel((prev) => (prev + 1) % models.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [isAutoRotating]);

  const handleModelChange = (index: number) => {
    setActiveModel(index);
    setIsAutoRotating(false);
    setTimeout(() => setIsAutoRotating(true), 10000);
  };

  const currentModel = models[activeModel];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-charcoal/50 via-black to-black" />

      {/* Particle effect background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-pink/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              opacity: Math.random() * 0.3 + 0.1,
            }}
            animate={{
              y: [null, -20, 20],
              opacity: [null, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 4 + 4,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8">
            {/* Heading with staggered animation */}
            <div className="space-y-2">
              {['SOUTH KOREA', 'NATIONAL VISION', 'EXPLORATION'].map((line, index) => (
                <motion.div
                  key={line}
                  initial={{ clipPath: 'inset(0 100% 0 0)', x: -50 }}
                  animate={{ clipPath: 'inset(0 0% 0 0)', x: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wider">
                    {index === 2 ? (
                      <span className="gradient-text">{line}</span>
                    ) : (
                      line
                    )}
                  </h1>
                </motion.div>
              ))}
            </div>

            {/* Subheading */}
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/70 text-lg leading-relaxed max-w-xl"
            >
              Discover how South Korea transformed from a war-torn nation to a global
              technology leader through visionary planning and innovation.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Link
                to="/models"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/20 rounded-full text-white font-medium transition-all duration-300 hover:bg-pink/10 hover:border-pink hover:shadow-glow-pink"
              >
                Begin Journey
                <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Right side - Video Display (Replacing 3D Model) */}
          <div className="relative flex items-center justify-center">
            {/* Main Container */}
            <motion.div
              initial={{ rotateY: 10, scale: 0.9, opacity: 0 }}
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg aspect-video md:aspect-square lg:aspect-video"
              style={{ perspective: '1000px' }}
            >
              {/* Glow effect underneath */}
              <div
                className="absolute inset-4 rounded-3xl blur-3xl opacity-40 animate-pulse-glow"
                style={{ backgroundColor: currentModel.color }}
              />

              {/* Video Box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModel}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-charcoal"
                >
                  <video
                    src={currentModel.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Subtle overlay to ensure text contrast if you ever add text on top */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Caption/Info below video */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModel}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-center w-full"
                >
                  <h3 className="font-orbitron text-lg font-semibold text-white">
                    {currentModel.title}
                  </h3>
                  <p className="text-white/60 text-sm mt-1">{currentModel.description}</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Selector buttons (Right side vertical) */}
            <div className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
              {models.map((model, index) => (
                <motion.button
                  key={model.id}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.6 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleModelChange(index)}
                  className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
                    activeModel === index
                      ? 'border-pink bg-pink/10 shadow-glow-pink'
                      : 'border-white/20 hover:border-white/40 bg-black/40'
                  }`}
                >
                  <model.icon
                    className={`w-6 h-6 transition-colors duration-300 ${
                      activeModel === index ? 'text-pink' : 'text-white/60'
                    }`}
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-wider">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-pink/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;