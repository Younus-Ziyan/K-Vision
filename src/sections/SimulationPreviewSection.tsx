import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Settings, BarChart3, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const SimulationPreviewSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated graph visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    // Animation variables
    let animationId: number;
    let time = 0;

    const draw = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let i = 0; i < height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      // Draw animated lines
      const lines = [
        { color: '#ffc0cb', amplitude: 40, frequency: 0.02, offset: 0 },
        { color: '#ffffff', amplitude: 30, frequency: 0.015, offset: 2 },
        { color: 'rgba(255, 192, 203, 0.5)', amplitude: 25, frequency: 0.025, offset: 4 },
      ];

      lines.forEach((line) => {
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
          const y =
            height / 2 +
            Math.sin(x * line.frequency + time * 0.02 + line.offset) * line.amplitude +
            Math.sin(x * line.frequency * 2 + time * 0.03) * (line.amplitude / 2);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();

        // Add glow effect
        ctx.shadowColor = line.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Draw floating nodes
      const nodes = [
        { x: width * 0.2, y: height * 0.3, radius: 6 },
        { x: width * 0.5, y: height * 0.5, radius: 8 },
        { x: width * 0.8, y: height * 0.7, radius: 5 },
      ];

      nodes.forEach((node, i) => {
        const floatY = Math.sin(time * 0.05 + i * 2) * 10;

        // Node glow
        ctx.shadowColor = '#ffc0cb';
        ctx.shadowBlur = 20;

        ctx.fillStyle = '#ffc0cb';
        ctx.beginPath();
        ctx.arc(node.x, node.y + floatY, node.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Connection lines between nodes
        if (i < nodes.length - 1) {
          ctx.strokeStyle = 'rgba(255, 192, 203, 0.3)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y + floatY);
          ctx.lineTo(nodes[i + 1].x, nodes[i + 1].y + Math.sin(time * 0.05 + (i + 1) * 2) * 10);
          ctx.stroke();
        }
      });

      time++;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const features = [
    { icon: Settings, text: 'Real-time parameter adjustment' },
    { icon: BarChart3, text: 'Multi-variable scenario testing' },
    { icon: RefreshCw, text: 'Visual feedback loops' },
    { icon: Play, text: 'Historical data comparison' },
  ];

  return (
    <section className="relative min-h-[80vh] bg-gradient-radial from-charcoal/50 via-black to-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Heading */}
            <div className="space-y-4">
              <motion.h2
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-orbitron text-3xl md:text-4xl font-bold text-white"
              >
                Interactive <span className="text-pink">Simulation</span>
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-white/70 text-lg leading-relaxed"
              >
                Explore South Korea's development trajectory through our dynamic systems model.
                See how policy decisions ripple through economy, technology, and society over time.
              </motion.p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={feature.text}
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-pink/10 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-pink" />
                    </div>
                    <span className="text-white/80">{feature.text}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Link
                to="/simulation"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-pink/10 border border-pink/30 rounded-full text-white font-medium transition-all duration-300 hover:bg-pink/20 hover:border-pink hover:shadow-glow-pink"
              >
                <Play className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                Launch Simulation
              </Link>
            </motion.div>
          </motion.div>

          {/* Right side - Preview visualization */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Preview container */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-pink/20 bg-charcoal-dark">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink/10 via-transparent to-pink/5" />

              {/* Canvas for animated graph */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
              />

              {/* Overlay UI elements */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                {/* Top bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-pink animate-pulse" />
                    <span className="text-white/60 text-sm">Live Simulation</span>
                  </div>
                  <div className="flex gap-2">
                    {['GDP', 'Tech', 'Env'].map((label) => (
                      <span
                        key={label}
                        className="px-3 py-1 rounded-full bg-white/5 text-white/40 text-xs"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom stats */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Growth Rate', value: '+4.2%' },
                    { label: 'Innovation Index', value: '87.3' },
                    { label: 'Sustainability', value: '72%' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass rounded-xl p-3">
                      <p className="text-white/40 text-xs mb-1">{stat.label}</p>
                      <p className="font-orbitron text-lg font-semibold text-pink">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-pink/30 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-pink/30 rounded-br-3xl" />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SimulationPreviewSection;
