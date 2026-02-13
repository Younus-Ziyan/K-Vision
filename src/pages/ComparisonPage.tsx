import { motion } from 'framer-motion';
import { Globe, Users, Zap, Shield, TrendingUp } from 'lucide-react';

interface ComparisonMetric {
  title: string;
  icon: React.ElementType;
  korea: {
    value: string;
    detail: string;
  };
  saudi: {
    value: string;
    detail: string;
  };
}

const metrics: ComparisonMetric[] = [
  {
    title: "Technology Sovereignty",
    icon: Shield,
    korea: {
      value: "90%+ Capability",
      detail: "Aiming for 90%+ advantage in 12 strategic domains by 2027."
    },
    saudi: {
      value: "$100B Alat Project",
      detail: "Massive investment in domestic semiconductor and AI localization."
    }
  },
  {
    title: "Demographic Strategy",
    icon: Users,
    korea: {
      value: "Aging Resilience",
      detail: "Focus on AI-driven productivity to combat a 0.72 fertility rate."
    },
    saudi: {
      value: "Youth Dividend",
      detail: "Leveraging a population where 44% are under the age of 30."
    }
  },
  {
    title: "Energy Transition",
    icon: Zap,
    korea: {
      value: "Net Zero 2050",
      detail: "84% renewable reliance and complete coal phase-out by 2035."
    },
    saudi: {
      value: "50% Renewable 2030",
      detail: "Transitioning oil expertise into Green Hydrogen leadership."
    }
  },
  {
    title: "Global Position",
    icon: Globe,
    korea: {
      value: "Top 3 AI Power",
      detail: "Securing the 'Super Gap' in 6 major innovative digital technologies."
    },
    saudi: {
      value: "Global Logistics Hub",
      detail: "Utilizing strategic geography to link three continents."
    }
  }
];

const ComparisonPage = () => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20 overflow-hidden relative">
      {/* Background Effects (Matching Landing Page) */}
      <div className="absolute inset-0 bg-gradient-radial from-charcoal/50 via-black to-black" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink to-transparent opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-orbitron text-4xl md:text-6xl font-bold text-white mb-4 uppercase tracking-tighter">
            Vision <span className="text-pink text-glow">Convergence</span>
          </h1>
          <p className="text-white/60 font-orbitron text-sm tracking-widest max-w-2xl mx-auto">
            A COMPARATIVE ANALYSIS OF NATIONAL TRANSFORMATION FRAMEWORKS
          </p>
        </motion.div>

        {/* Timeline Context Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <h3 className="text-pink font-orbitron text-lg mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" /> South Korea: The 50-Year Miracle
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Evolved from post-war poverty to high-income status over five decades through sequential industrial phases. Now shifting from labor-cost competitiveness to innovation-based differentiation.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <h3 className="text-pink font-orbitron text-lg mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5" /> Saudi Vision 2030: The 14-Year Leap
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              A compressed transformation aiming to achieve in 14 years what took others decades. Leveraging abundant capital (PIF) to transition from an oil-dependent to a diversified knowledge economy.
            </p>
          </motion.div>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-pink/20 to-transparent rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-pink/10 rounded-xl">
                    <metric.icon className="w-6 h-6 text-pink" />
                  </div>
                  <h2 className="font-orbitron text-xl text-white font-bold">{metric.title}</h2>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2 border-r border-white/10 pr-4">
                    <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">South Korea</p>
                    <p className="text-white font-orbitron text-lg font-bold">{metric.korea.value}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{metric.korea.detail}</p>
                  </div>
                  <div className="space-y-2 pl-4">
                    <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Saudi Arabia</p>
                    <p className="text-white font-orbitron text-lg font-bold">{metric.saudi.value}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{metric.saudi.detail}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Strategic Insight Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-8 rounded-3xl border border-pink/20 bg-pink/5 text-center"
        >
          <p className="text-white/80 font-light italic leading-relaxed max-w-4xl mx-auto">
            "Both nations recognize technology as a non-substitutable competitive advantage. While Korea built innovation through resource scarcity, Saudi Arabia uses capital abundance to accelerate its entry into the same global high-tech stage."
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ComparisonPage;