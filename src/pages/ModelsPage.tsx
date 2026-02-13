import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TowerControl, Droplets, Building2} from 'lucide-react';

interface BuildingVideo {
  id: number;
  name: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  vision: string; 
  benefit: string;
  color: string;
  videoPath: string;
}

const buildings: BuildingVideo[] = [
  {
    id: 1,
    name: 'G-Tower',
    icon: TowerControl,
    title: 'Incheon Smart Tower',
    subtitle: 'Digital Sovereignty Command',
    vision: "A cornerstone of the 'Digital Korea Strategy' to secure a 'Super Gap' in 6 major innovative technologies. It serves as the physical manifestation of South Korea's goal to become a top-3 global AI power by 2030[cite: 20, 22].",
    benefit: "Directly combats the demographic crisis by using AI-driven automation to maintain city services despite a shrinking workforce[cite: 27, 29]. It integrates 5G/6G networks to manage real-time disaster response and traffic for the IFEZ[cite: 19].",
    color: '#00d1ff',
    videoPath: '/assets/videos/incheon-smart-tower.mp4',
  },
  {
    id: 2,
    name: 'Eco Delta',
    icon: Droplets,
    title: 'Busan Eco Hub',
    subtitle: 'Net-Zero Industrial Frontier',
    vision: "The primary testing ground for the '2050 Carbon Neutrality Vision.' It demonstrates the 'Water-Energy Nexus,' aiming for 84% renewable energy reliance and a complete transition to hydrogen technology[cite: 15, 17].",
    benefit: "Solves energy import dependency by scaling domestic green hydrogen and hydro-thermal energy[cite: 28, 149]. It creates a circular economy model that revitalizes regional industrial zones into sustainable, high-tech export hubs[cite: 17].",
    color: '#10b981',
    videoPath: '/assets/videos/busan-eco-hub.mp4',
  },
  {
    id: 3,
    name: 'Power Center',
    icon: Building2,
    title: 'Gwanggyo Power Center',
    subtitle: 'Genuine Growth Architecture',
    vision: "Implements the 'Genuine Growth' pillar by creating inclusive, technology-driven urban spaces. It addresses 'Vertical Urbanism' to combat extreme land scarcity and sky-high metropolitan housing prices[cite: 23, 703].",
    benefit: "Reverses urban heat island effects and manages micro-climates through advanced sensors[cite: 19]. It acts as a blueprint for future metropolitan expansion that balances high-density living with environmental resilience[cite: 23].",
    color: '#f43f5e',
    videoPath: '/assets/videos/gwanggyo-power-center.mp4',
  },
];

const ModelsPage = () => {
  const [activeBuilding, setActiveBuilding] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  const current = buildings[activeBuilding];

  useEffect(() => {
    if (!isAutoRotating) return;
    const interval = setInterval(() => {
      setActiveBuilding((prev) => (prev + 1) % buildings.length);
    }, 15000); 
    return () => clearInterval(interval);
  }, [isAutoRotating]);

  const handleManualSelect = (index: number) => {
    setActiveBuilding(index);
    setIsAutoRotating(false);
    setTimeout(() => setIsAutoRotating(true), 15000);
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-radial from-charcoal/50 via-black to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Changed grid-cols-12 to allow more fine-tuned control over spacing */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side - Text Content (Taking up 5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-2"
            >
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wider uppercase">
                Future <br />
                <span className="text-pink">Blueprints</span>
              </h1>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeBuilding}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="font-orbitron text-2xl font-bold text-white mb-2">
                    {current.title}
                  </h2>
                  <p className="text-pink font-orbitron text-sm tracking-widest uppercase font-bold">
                    {current.subtitle}
                  </p>
                </div>

                <div className="space-y-6 border-l-2 border-white/10 pl-6">
                  <div>
                    <h3 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">National Vision</h3>
                    <p className="text-white/80 text-base leading-relaxed font-light">
                      {current.vision}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">Strategic Benefit</h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {current.benefit}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side - Video Display (Taking up 7 columns) */}
          <div className="lg:col-span-7 relative flex items-center pr-12"> 
            {/* Added pr-12 to push the video away from the navigation buttons */}
            
            <motion.div
              className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-900"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="absolute inset-0 rounded-3xl blur-3xl opacity-20 transition-colors duration-1000"
                style={{ backgroundColor: current.color }}
              />

              <AnimatePresence mode="wait">
                <motion.video
                  key={current.videoPath}
                  autoPlay
                  muted
                  loop
                  playsInline
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative w-full h-full object-cover z-10"
                >
                  <source src={current.videoPath} type="video/mp4" />
                </motion.video>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-20 pointer-events-none" />
            </motion.div>

            {/* Selector Buttons (Now positioned outside the video pr-12 area) */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-30">
              {buildings.map((building, index) => {
                const isActive = activeBuilding === index;
                return (
                  <motion.button
                    key={building.id}
                    onClick={() => handleManualSelect(index)}
                    className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
                      isActive
                        ? 'border-pink bg-pink/10 shadow-[0_0_15px_rgba(255,192,203,0.3)] scale-110'
                        : 'border-white/20 hover:border-white/40 bg-black/40'
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <building.icon 
                      className={`w-6 h-6 transition-colors duration-300 ${
                        isActive ? 'text-pink' : 'text-white/60'
                      }`} 
                    />
                  </motion.button>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelsPage;