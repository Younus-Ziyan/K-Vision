import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Settings,
  TrendingUp,
  Leaf,
  Cpu,
  Users,
  Info,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface Parameter {
  id: string;
  name: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  category: string;
  icon: React.ElementType;
}

interface SimulationData {
  year: number;
  gdp: number;
  tech: number;
  env: number;
  population: number;
}

const InsightMakerPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentYear, setCurrentYear] = useState(2025);
  const [speed, setSpeed] = useState(0.5);
  const [showSettings, setShowSettings] = useState(false);
  const [simulationData, setSimulationData] = useState<SimulationData[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  const [parameters, setParameters] = useState<Parameter[]>([
    // R&D ≈ 4.8% of GDP – plausible stylized baseline for South Korea
    { id: 'rd', name: 'R&D Investment', value: 4.8, min: 2, max: 10, unit: '% of GDP', category: 'Economy', icon: TrendingUp },
    // Renewable share ≈ 20% – stylized starting point for energy transition
    { id: 'renewable', name: 'Renewable Energy', value: 20, min: 0, max: 100, unit: '%', category: 'Environment', icon: Leaf },
    // AI adoption, youth employment values are scenario parameters, not official stats
    { id: 'ai', name: 'AI Adoption', value: 15, min: 0, max: 100, unit: '%', category: 'Technology', icon: Cpu },
    { id: 'workforce', name: 'Youth Employment', value: 65, min: 40, max: 90, unit: '%', category: 'Society', icon: Users },
  ]);

  // Generate simulation data based on parameters (stylized scenario model, not a forecast)
  useEffect(() => {
    const data: SimulationData[] = [];
    const rdValue = parameters.find((p) => p.id === 'rd')?.value || 4.8;
    const renewableValue = parameters.find((p) => p.id === 'renewable')?.value || 20;
    const aiValue = parameters.find((p) => p.id === 'ai')?.value || 15;
    const workforceValue = parameters.find((p) => p.id === 'workforce')?.value || 65;

    for (let year = 2025; year <= 2050; year++) {
      const progress = (year - 2025) / 25;

      // GDP growth calculation
      // R&D investment drives long-term growth, aging population creates drag
      // Economic cycles occur roughly every 7 years
      const agingDrag = progress * 0.3; // Aging reduces growth potential over time
      const rdBoost = rdValue * 12; // R&D drives productivity and innovation
      const economicCycle = Math.sin(progress * Math.PI * 3.5) * 8; // ~7-year business cycles
      const gdpValue = 100 + progress * rdBoost - progress * agingDrag * 20 + economicCycle;

      // Tech index calculation
      // AI adoption drives advancement with consistent market volatility
      const volatility = Math.sin(year * 0.5) * 3; // Year-based variation (not random)
      const techValue = aiValue + progress * (100 - aiValue) * 0.85 + volatility;

      data.push({
        year,
        gdp: gdpValue,
        tech: techValue,
        // Environment score improves toward 100 with higher renewables
        env: renewableValue + progress * (100 - renewableValue) * 0.9,
        // Population: realistic decline from ~52M to ~47M (Statistics Korea projections)
        // Youth employment significantly affects birth rates and demographic trends
        population: 52 - progress * 5 + (workforceValue - 65) * 0.08,
      });
    }
    setSimulationData(data);
  }, [parameters]);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const draw = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let i = 0; i < height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      if (simulationData.length > 0) {
        const currentIndex = Math.min(
          Math.floor((currentYear - 2025) / 25 * simulationData.length),
          simulationData.length - 1
        );

        // Draw lines for each metric
        const metrics = [
          { key: 'gdp', color: '#ffc0cb', label: 'GDP Growth' },
          { key: 'tech', color: '#ffffff', label: 'Tech Index' },
          { key: 'env', color: '#90EE90', label: 'Environment' },
          { key: 'population', color: '#87CEEB', label: 'Population' },
        ];

        metrics.forEach((metric) => {
          ctx.strokeStyle = metric.color;
          ctx.lineWidth = 2;
          ctx.beginPath();

          const maxValue = Math.max(...simulationData.map((d) => d[metric.key as keyof SimulationData] as number));
          const minValue = Math.min(...simulationData.map((d) => d[metric.key as keyof SimulationData] as number));

          simulationData.slice(0, currentIndex + 1).forEach((data, i) => {
            const x = (i / (simulationData.length - 1)) * width;
            const value = data[metric.key as keyof SimulationData] as number;
            const y = height - ((value - minValue) / (maxValue - minValue)) * height * 0.8 - height * 0.1;

            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          });

          ctx.shadowColor = metric.color;
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;
        });

        // Draw current year indicator
        const indicatorX = (currentIndex / (simulationData.length - 1)) * width;
        ctx.strokeStyle = '#ffc0cb';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(indicatorX, 0);
        ctx.lineTo(indicatorX, height);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      time++;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [simulationData, currentYear]);

  // Simulation playback
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentYear((prev) => {
        if (prev >= 2050) {
          setIsPlaying(false);
          return 2050;
        }
        return prev + speed;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleParameterChange = (id: string, value: number) => {
    setParameters((prev) =>
      prev.map((p) => (p.id === id ? { ...p, value } : p))
    );
  };

  const resetSimulation = () => {
    setCurrentYear(2025);
    setIsPlaying(true);
  };

  const handlePresetClick = (presetName: string) => {
    let newValues: { [key: string]: number } = {};

    switch (presetName) {
      case 'Conservative':
        // Steady, moderate growth - moderate values across the board
        newValues = {
          rd: 4.5,
          renewable: 30,
          ai: 25,
          workforce: 70,
        };
        break;
      case 'Aggressive':
        // High investment, rapid change - maximum growth focus
        newValues = {
          rd: 8.5,
          renewable: 50,
          ai: 80,
          workforce: 75,
        };
        break;
      case 'Green First':
        // Environment priority - highest renewable energy
        newValues = {
          rd: 5.5,
          renewable: 85,
          ai: 40,
          workforce: 68,
        };
        break;
    }

    setParameters((prev) =>
      prev.map((p) => ({
        ...p,
        value: newValues[p.id] !== undefined ? newValues[p.id] : p.value,
      }))
    );

    // Reset simulation to see the new scenario from the start and auto-play
    setCurrentYear(2025);
    setIsPlaying(true);
  };

  const currentData = simulationData[Math.min(
    Math.floor((currentYear - 2025) / 25 * simulationData.length),
    simulationData.length - 1
  )] || simulationData[0];

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Page header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-pink">Simulation</span>
          </h1>
          <p className="text-white/60 max-w-2xl">
            Explore South Korea's development trajectory through interactive systems modeling.
            Adjust parameters and observe how policy decisions affect the nation's future.
          </p>
        </motion.div>

        {/* Main simulation interface */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Visualization */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Canvas container */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-pink/20 bg-charcoal-dark">
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

              {/* Overlay info */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pink animate-pulse" />
                <span className="text-white/60 text-sm">Live Simulation</span>
              </div>

              {/* Year display */}
              <div className="absolute top-4 right-4 px-4 py-2 glass rounded-lg">
                <span className="font-orbitron text-2xl font-bold text-pink">
                  {Math.floor(currentYear)}
                </span>
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 flex gap-4">
                {[
                  { color: '#ffc0cb', label: 'GDP' },
                  { color: '#ffffff', label: 'Tech' },
                  { color: '#90EE90', label: 'Env' },
                  { color: '#87CEEB', label: 'Pop' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-white/60 text-xs">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current stats */}
            <div className="grid grid-cols-4 gap-4">
              {currentData && [
                { label: 'GDP Index', value: currentData.gdp.toFixed(1), color: 'text-pink' },
                { label: 'Tech Index', value: currentData.tech.toFixed(1), color: 'text-white' },
                { label: 'Env Score', value: currentData.env.toFixed(1), color: 'text-green-400' },
                { label: 'Population', value: `${currentData.population.toFixed(1)}M`, color: 'text-blue-400' },
              ].map((stat) => (
                <div key={stat.label} className="p-4 glass rounded-xl text-center">
                  <p className="text-white/40 text-xs mb-1">{stat.label}</p>
                  <p className={`font-orbitron text-xl font-bold ${stat.color}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Playback controls */}
            <div className="flex items-center gap-4 p-4 glass rounded-xl">
              <button
                onClick={() => {
                  // If simulation is at the end, restart it
                  if (currentYear >= 2050 && !isPlaying) {
                    setCurrentYear(2025);
                    setIsPlaying(true);
                  } else {
                    setIsPlaying(!isPlaying);
                  }
                }}
                className="w-12 h-12 rounded-full bg-pink/20 border border-pink flex items-center justify-center text-pink hover:bg-pink hover:text-black transition-all duration-300"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>

              <button
                onClick={resetSimulation}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all duration-300"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="flex-1 mx-4">
                <input
                  type="range"
                  min={2025}
                  max={2050}
                  step={0.1}
                  value={currentYear}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentYear(parseFloat(e.target.value));
                  }}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-pink"
                />
                <div className="flex justify-between mt-1">
                  <span className="text-white/40 text-xs">2025</span>
                  <span className="text-white/40 text-xs">2050</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm">Speed:</span>
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="bg-white/5 border border-white/20 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:border-pink"
                >
                  <option value={0.25} className="bg-charcoal text-white">0.5x</option>
                  <option value={0.5} className="bg-charcoal text-white">1x</option>
                  <option value={1} className="bg-charcoal text-white">2x</option>
                  <option value={2.5} className="bg-charcoal text-white">5x</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Parameters panel */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            {/* Settings toggle */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="w-full flex items-center justify-between p-4 glass rounded-xl text-white hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-pink" />
                <span className="font-medium">Parameters</span>
              </div>
              {showSettings ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>

            {showSettings && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-4"
              >
                {parameters.map((param) => {
                  const IconComponent = param.icon;
                  return (
                    <div key={param.id} className="p-4 glass rounded-xl">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-pink/10 flex items-center justify-center">
                          <IconComponent className="w-4 h-4 text-pink" />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{param.name}</p>
                          <p className="text-white/40 text-xs">{param.category}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={param.min}
                          max={param.max}
                          step={(param.max - param.min) / 100}
                          value={param.value}
                          onChange={(e) => handleParameterChange(param.id, parseFloat(e.target.value))}
                          className="flex-1 h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-pink"
                        />
                        <span className="text-pink font-orbitron text-sm w-16 text-right">
                          {param.value.toFixed(1)}{param.unit}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* Info panel */}
            <div className="p-4 glass rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-4 h-4 text-pink" />
                <span className="text-white font-medium text-sm">About This Model</span>
              </div>
              <p className="text-white/60 text-xs leading-relaxed">
                This simulation models the interaction between key policy parameters and their
                effects on South Korea's development indicators from 2025 to 2050. Adjust the
                sliders to explore different scenarios. The simulation uses projected values so results are not guaranteed.
              </p>
            </div>

            {/* Presets */}
            <div className="p-4 glass rounded-xl">
              <p className="text-white/40 text-xs mb-3">Quick Presets</p>
              <div className="space-y-2">
                {[
                  { name: 'Conservative', desc: 'Steady, moderate growth' },
                  { name: 'Aggressive', desc: 'High investment, rapid change' },
                  { name: 'Green First', desc: 'Environment priority' },
                ].map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handlePresetClick(preset.name)}
                    className="w-full p-3 bg-white/5 rounded-lg text-left hover:bg-white/10 transition-colors"
                  >
                    <p className="text-white text-sm">{preset.name}</p>
                    <p className="text-white/40 text-xs">{preset.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default InsightMakerPage;
