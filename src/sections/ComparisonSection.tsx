import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Target, Clock, ArrowRight } from 'lucide-react';

interface Metric {
  label: string;
  koreaValue: string;
  saudiValue: string;
  icon: React.ElementType;
}

const metrics: Metric[] = [
  {
    label: 'Development Timeline',
    koreaValue: '50+ years',
    saudiValue: '14 years',
    icon: Clock,
  },
  {
    label: 'Economic Focus',
    koreaValue: 'Technology & Manufacturing',
    saudiValue: 'Diversification & Innovation',
    icon: TrendingUp,
  },
  {
    label: 'Population Strategy',
    koreaValue: 'Aging Society Solutions',
    saudiValue: 'Youth Empowerment',
    icon: Users,
  },
  {
    label: 'Vision Status',
    koreaValue: 'Developed Nation',
    saudiValue: 'In Transformation',
    icon: Target,
  },
];

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const Counter = ({ end, suffix = '', duration = 2000 }: CounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const ComparisonSection = () => {
  return (
    <section className="relative min-h-screen bg-black py-20 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-4">
            Global Vision <span className="text-pink">Comparison</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Two nations, two paths, one goal: transformation
          </p>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* South Korea Card */}
          <motion.div
            initial={{ x: -100, opacity: 0, rotateY: 15 }}
            whileInView={{ x: 0, opacity: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -15, transition: { duration: 0.3 } }}
            className="group relative"
          >
            <div className="relative p-8 rounded-3xl glass border-gradient overflow-hidden">
              {/* Flag icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <span className="text-2xl">🇰🇷</span>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-orbitron text-2xl font-bold text-white mb-2">
                    South Korea
                  </h3>
                  <p className="text-pink text-sm">The Miracle on the Han River</p>
                </div>

                <p className="text-white/60 text-sm leading-relaxed">
                  From one of Asia's poorest nations in the 1960s to the world's most
                  industrialized country through sustained government-led development.
                </p>

                {/* Metrics */}
                <div className="space-y-4">
                  {metrics.map((metric, index) => {
                    const IconComponent = metric.icon;
                    return (
                      <motion.div
                        key={metric.label}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
                      >
                        <div className="w-10 h-10 rounded-lg bg-pink/10 flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-pink" />
                        </div>
                        <div>
                          <p className="text-white/40 text-xs">{metric.label}</p>
                          <p className="text-white font-medium">{metric.koreaValue}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="font-orbitron text-2xl font-bold text-pink">
                      <Counter end={53} suffix="%" />
                    </p>
                    <p className="text-white/40 text-xs">GHG Reduction Target</p>
                  </div>
                  <div>
                    <p className="font-orbitron text-2xl font-bold text-pink">
                      <Counter end={12} />
                    </p>
                    <p className="text-white/40 text-xs">Strategic Technologies</p>
                  </div>
                </div>
              </div>

              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </motion.div>

          {/* Saudi Arabia Card */}
          <motion.div
            initial={{ x: 100, opacity: 0, rotateY: -15 }}
            whileInView={{ x: 0, opacity: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -15, transition: { duration: 0.3 } }}
            className="group relative"
          >
            <div className="relative p-8 rounded-3xl glass border-gradient overflow-hidden">
              {/* Flag icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <span className="text-2xl">🇸🇦</span>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-orbitron text-2xl font-bold text-white mb-2">
                    Saudi Arabia
                  </h3>
                  <p className="text-pink text-sm">Vision 2030</p>
                </div>

                <p className="text-white/60 text-sm leading-relaxed">
                  Leveraging existing capital and strategic geography toward economic
                  diversification and enhanced citizen welfare by 2030.
                </p>

                {/* Metrics */}
                <div className="space-y-4">
                  {metrics.map((metric, index) => {
                    const IconComponent = metric.icon;
                    return (
                      <motion.div
                        key={metric.label}
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
                      >
                        <div className="w-10 h-10 rounded-lg bg-pink/10 flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-pink" />
                        </div>
                        <div>
                          <p className="text-white/40 text-xs">{metric.label}</p>
                          <p className="text-white font-medium">{metric.saudiValue}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="font-orbitron text-2xl font-bold text-pink">
                      <Counter end={50} suffix="%" />
                    </p>
                    <p className="text-white/40 text-xs">Non-Oil GDP Target</p>
                  </div>
                  <div>
                    <p className="font-orbitron text-2xl font-bold text-pink">
                      $<Counter end={500} suffix="B+" />
                    </p>
                    <p className="text-white/40 text-xs">NEOM Investment</p>
                  </div>
                </div>
              </div>

              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </motion.div>
        </div>

        {/* Learn more link */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="/comparison"
            className="group inline-flex items-center gap-2 text-pink hover:text-white transition-colors duration-300"
          >
            <span className="relative">
              Explore detailed comparison
              <span className="absolute bottom-0 left-0 w-full h-px bg-pink transform origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-300" />
              <span className="absolute bottom-0 left-0 w-full h-px bg-white transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;
