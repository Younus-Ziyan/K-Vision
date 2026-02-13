import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Cpu, Leaf, Monitor, TrendingUp, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  content: string;
  stats: { label: string; value: string }[];
  buttons: { label: string; href: string; variant: 'primary' | 'secondary' }[];
  icon: React.ElementType;
}

const slides: Slide[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200&h=675&fit=crop',
    title: 'The Miracle on the Han River',
    subtitle: 'South Korea\'s Transformation',
    content: 'From one of Asia\'s poorest nations in the 1960s to the world\'s most industrialized country. South Korea achieved remarkable GDP growth rates exceeding 8-10% annually during peak industrialization periods.',
    stats: [
      { label: 'Development Timeline', value: '50+ Years' },
      { label: 'GDP Growth Peak', value: '8-10%' },
    ],
    buttons: [
      { label: 'Learn More', href: '/research', variant: 'primary' },
      { label: 'View Projects', href: '/models', variant: 'secondary' },
    ],
    icon: TrendingUp,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=675&fit=crop',
    title: 'Technology Sovereignty',
    subtitle: '12 Strategic Technologies',
    content: 'South Korea established the National Strategic Technology Nurture Plan, identifying 12 critical technology domains including AI, semiconductors, 5G/6G, quantum computing, and hydrogen technology.',
    stats: [
      { label: 'Strategic Tech Domains', value: '12' },
      { label: 'R&D Investment', value: '265B Won' },
    ],
    buttons: [
      { label: 'Explore Technologies', href: '/research', variant: 'primary' },
    ],
    icon: Cpu,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=675&fit=crop',
    title: '2050 Carbon Neutrality',
    subtitle: 'Green Growth Framework',
    content: 'Comprehensive strategy for environmental sustainability with targets of 53-61% GHG reduction by 2035 and $2.7 trillion in investment by 2050. Complete coal phase-out by 2035.',
    stats: [
      { label: 'GHG Reduction Target', value: '53-61%' },
      { label: 'Investment by 2050', value: '$2.7T' },
    ],
    buttons: [
      { label: 'View Goals', href: '/research', variant: 'primary' },
    ],
    icon: Leaf,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=675&fit=crop',
    title: 'Digital Korea Strategy',
    subtitle: 'World-Class Digital Economy',
    content: 'Pan-governmental effort to establish Korea as a global leader in digital innovation. Targets include 30% of local companies adopting AI by 2030 and 100 companies supplying AI solutions globally.',
    stats: [
      { label: 'AI Adoption Target', value: '30%' },
      { label: 'AI Companies Goal', value: '100' },
    ],
    buttons: [
      { label: 'Read More', href: '/research', variant: 'primary' },
    ],
    icon: Monitor,
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=1200&h=675&fit=crop',
    title: 'Vision 2030 Comparison',
    subtitle: 'South Korea vs Saudi Arabia',
    content: 'Two nations, two paths, one goal: transformation. Compare South Korea\'s 50+ year journey with Saudi Arabia\'s ambitious 14-year Vision 2030 transformation plan.',
    stats: [
      { label: 'Korea Timeline', value: '50+ Years' },
      { label: 'Saudi Timeline', value: '14 Years' },
    ],
    buttons: [
      { label: 'Compare Visions', href: '/comparison', variant: 'primary' },
    ],
    icon: Target,
  },
];

const ImageSliderSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, 8000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const currentSlideData = slides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-black to-charcoal-dark py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-4">
            Vision <span className="text-pink">Highlights</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Explore the key pillars of South Korea's national vision
          </p>
        </motion.div>

        {/* Content Slider */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Main content card */}
          <div className="relative bg-charcoal rounded-3xl overflow-hidden border border-white/10">
            <div className="grid lg:grid-cols-2">
              {/* Image side */}
              <div className="relative aspect-video lg:aspect-auto lg:min-h-[500px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide}
                    src={currentSlideData.image}
                    alt={currentSlideData.title}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-charcoal" />

                {/* Icon badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute top-6 left-6 w-14 h-14 rounded-2xl bg-pink/20 backdrop-blur-sm border border-pink/30 flex items-center justify-center"
                >
                  <IconComponent className="w-7 h-7 text-pink" />
                </motion.div>
              </div>

              {/* Content side */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    {/* Subtitle */}
                    <span className="text-pink text-sm font-medium tracking-wider uppercase">
                      {currentSlideData.subtitle}
                    </span>

                    {/* Title */}
                    <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-white">
                      {currentSlideData.title}
                    </h3>

                    {/* Content */}
                    <p className="text-white/70 leading-relaxed">
                      {currentSlideData.content}
                    </p>

                    {/* Stats */}
                    <div className="flex gap-6">
                      {currentSlideData.stats.map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                        >
                          <p className="font-orbitron text-2xl font-bold text-pink">
                            {stat.value}
                          </p>
                          <p className="text-white/40 text-xs">{stat.label}</p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 pt-4">
                      {currentSlideData.buttons.map((button, index) => (
                        <motion.div
                          key={button.label}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                        >
                          <Link
                            to={button.href}
                            className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${button.variant === 'primary'
                                ? 'bg-pink/10 border border-pink text-pink hover:bg-pink hover:text-black hover:shadow-glow-pink'
                                : 'bg-white/5 border border-white/20 text-white hover:bg-white/10 hover:border-white/40'
                              }`}
                          >
                            {button.label}
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-pink/20 hover:border-pink transition-all duration-300 z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-pink/20 hover:border-pink transition-all duration-300 z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Slide indicators with labels */}
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`group flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${currentSlide === index
                    ? 'bg-pink/20 border border-pink text-pink'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
              >
                <slide.icon className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:inline">{slide.subtitle}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageSliderSection;
