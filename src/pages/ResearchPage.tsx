import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  AlertTriangle,
  Lightbulb,
  Users,
  ChevronRight,
  Menu,
  X,
  History,
  Cpu, // Added for the technologies tab
} from 'lucide-react';

interface Section {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

const ResearchPage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const sections: Section[] = [
    {
      id: 'overview',
      title: 'Vision Overview',
      icon: BookOpen,
      content: <OverviewContent />,
    },
    {
      id: 'understanding',
      title: 'Understanding the Vision',
      icon: History,
      content: <UnderstandingVisionContent />,
    },
    {
      id: 'technologies',
      title: '12 Strategic Technologies',
      icon: Cpu,
      content: <StrategicTechnologiesContent />,
    },
    {
      id: 'challenges',
      title: 'Challenges',
      icon: AlertTriangle,
      content: <ChallengesContent />,
    },
    {
      id: 'impact',
      title: 'Impact on Citizens',
      icon: Users,
      content: <ImpactContent />,
    },
    {
      id: 'future',
      title: 'Future & Youth',
      icon: Lightbulb,
      content: <FutureContent />,
    },
  ];

  const activeContent = sections.find((s) => s.id === activeSection)?.content;

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Page header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            Research <span className="text-pink">Center</span>
          </h1>
          <p className="text-white/60 max-w-2xl">
            Comprehensive analysis of South Korea's national vision, its goals, challenges,
            and comparison with Saudi Vision 2030.
          </p>
        </motion.div>

        {/* Mobile menu button */}
        {isMobile && (
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="mb-6 flex items-center gap-2 px-4 py-2 glass rounded-lg text-white"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span>Navigation</span>
          </button>
        )}

        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.aside
                initial={isMobile ? { x: -300, opacity: 0 } : { opacity: 0 }}
                animate={isMobile ? { x: 0, opacity: 1 } : { opacity: 1 }}
                exit={isMobile ? { x: -300, opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`${isMobile
                  ? 'fixed inset-y-0 left-0 z-40 w-72 bg-charcoal-dark pt-20 px-6'
                  : 'w-64 flex-shrink-0'
                  }`}
              >
                <nav className="space-y-2">
                  {sections.map((section, index) => {
                    const IconComponent = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                      <motion.button
                        key={section.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => {
                          setActiveSection(section.id);
                          if (isMobile) setIsSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 ${isActive
                          ? 'bg-pink/10 border border-pink/30 text-pink'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                          }`}
                      >
                        <IconComponent className="w-5 h-5" />
                        <span className="font-medium text-sm">{section.title}</span>
                        {isActive && (
                          <ChevronRight className="w-4 h-4 ml-auto animate-pulse" />
                        )}
                      </motion.button>
                    );
                  })}
                </nav>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Overlay for mobile */}
          {isMobile && isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-30"
            />
          )}

          {/* Main content */}
          <main className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-3xl p-8"
              >
                {activeContent}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

// --- New Content Component ---
const StrategicTechnologiesContent = () => {
  const technologies = [
    {
      title: "1. Artificial Intelligence (AI)",
      points: [
        "Aiming to become a Top 3 global AI power by 2030 through massive R&D.",
        "Focus on 'Hyperscale AI' and widespread adoption across 30% of local companies.",
        "Establishing ethics and safety frameworks for trustworthy AI implementation."
      ]
    },
    {
      title: "2. AI Semiconductors",
      points: [
        "Developing 'Super Gap' tech in NPUs (Neural Processing Units) and PIM (Processor-in-Memory).",
        "Establishing 'NPU Farms' to provide domestic computing resources for AI startups.",
        "Reducing dependency on foreign chip architectures for data center infrastructure."
      ]
    },
    {
      title: "3. 5G and 6G Communication",
      points: [
        "Targeting the world's first commercialization of 6G networks by 2028–2030.",
        "Securing leadership in core 6G standard patents and software-based networks.",
        "Expanding Open-RAN (Radio Access Network) to globalize Korean network equipment."
      ]
    },
    {
      title: "4. Quantum Computing & Tech",
      points: [
        "Goal to develop a 50-qubit quantum computer by 2026 for industrial use.",
        "Implementing Quantum Key Distribution (QKD) for ultra-secure national communication.",
        "Advancing quantum sensors for high-precision medical imaging and defense."
      ]
    },
    {
      title: "5. Metaverse & Digital Platforms",
      points: [
        "Nurturing the 'K-Metaverse' ecosystem to capture global virtual market share.",
        "Utilizing Digital Twins for smart city management and urban simulation.",
        "Developing next-gen AR/VR hardware to reduce technical barriers for users."
      ]
    },
    {
      title: "6. Cybersecurity",
      points: [
        "Building AI-powered automated security orchestration and threat response systems.",
        "Securing the digital supply chain for critical infrastructure like energy and transport.",
        "Training 100,000 specialized cybersecurity experts to meet rising global demand."
      ]
    },
    {
      title: "7. Next-Gen Nuclear (SMR)",
      points: [
        "Commercializing the 'i-SMR' (innovative Small Modular Reactor) for carbon-free exports.",
        "Integrating SMRs with hydrogen production plants for a clean energy cycle.",
        "Developing fully passive safety systems that require no external power to stay cool."
      ]
    },
    {
      title: "8. Synthetic Biology",
      points: [
        "Constructing high-speed 'Bio-foundries' to automate and accelerate biotech R&D.",
        "Developing genome-editing technologies for custom pharmaceuticals and fuels.",
        "Leveraging big data and AI to predict and design new biological functions."
      ]
    },
    {
      title: "9. Advanced Sensors",
      points: [
        "Reducing import dependency for core sensors in autonomous vehicles and IoT.",
        "Developing ultra-small, low-power sensors for long-term environmental monitoring.",
        "Advancing high-precision optical and magnetic sensors for smart manufacturing."
      ]
    },
    {
      title: "10. Hydrogen Technology",
      points: [
        "Maintaining world leadership in hydrogen fuel-cell vehicles and charging networks.",
        "R&D into liquid hydrogen storage and transport for long-distance energy supply.",
        "Transitioning to green hydrogen production using renewable energy and electrolysis."
      ]
    },
    {
      title: "11. Battery & Electric Vehicles",
      points: [
        "Leading the development of solid-state batteries for safer, long-range mobility.",
        "Establishing a 'Closed-Loop' recycling system for lithium and rare minerals.",
        "Maintaining a 40%+ global market share in high-performance secondary batteries."
      ]
    },
    {
      title: "12. Space Technology",
      points: [
        "Executing a Moon landing by 2032 and a Mars exploration mission by 2045.",
        "Developing the KSLV-III next-gen launch vehicle with heavy-lift capabilities.",
        "Transitioning to a 'New Space' era led by private-sector aerospace companies."
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-orbitron text-2xl font-bold text-white mb-4">
          The 12 National Strategic Technologies
        </h2>
        <p className="text-white/70 leading-relaxed">
          The South Korean government has identified 12 critical technology domains as part of the
          <strong> National Strategic Technology Nurture Plan</strong>. These sectors are designated
          to receive concentrated R&D investment (265 billion won) to ensure "Technology Sovereignty"
          and national security.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-pink/30 transition-colors"
          >
            <h3 className="font-orbitron text-md font-semibold text-pink mb-4">{tech.title}</h3>
            <ul className="space-y-3">
              {tech.points.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-white/60 text-xs leading-relaxed">
                  <span className="w-1 h-1 rounded-full bg-pink mt-1.5 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Original Content Components ---
const UnderstandingVisionContent = () => (
  <div className="space-y-8">
    <div>
      <h2 className="font-orbitron text-2xl font-bold text-white mb-4">
        The Miracle on the Han River
      </h2>
      <p className="text-white/70 leading-relaxed">
        South Korea's development narrative is one of modern history's most remarkable transformations.
        In the 1960s, the nation’s GDP per capita was comparable to developing nations in Africa and Asia,
        with limited resources and a devastated post-war economy. Through deliberate government
        intervention, the country underwent the "Miracle on the Han River".
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Five Fundamental Pillars</h3>
        <ul className="space-y-3 text-white/60 text-sm">
          <li className="flex gap-2">
            <span className="text-pink">1.</span>
            <span><strong>Government-Led:</strong> Strategic five-year plans starting in 1962.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-pink">2.</span>
            <span><strong>Export-Oriented:</strong> Prioritizing global markets over domestic consumption.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-pink">3.</span>
            <span><strong>Labor Intensity:</strong> Initial focus on textiles and footwear (1960s-80s).</span>
          </li>
          <li className="flex gap-2">
            <span className="text-pink">4.</span>
            <span><strong>Capital Investment:</strong> Heavy focus on shipbuilding, steel, and automobiles.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-pink">5.</span>
            <span><strong>Chaebol Collaboration:</strong> Large family conglomerates executing national strategy.</span>
          </li>
        </ul>
      </div>
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Evolution of the Model</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          This approach achieved growth rates exceeding 8-10% annually, transforming Korea into a high-income nation within a single generation.
        </p>
        <div className="space-y-3">
          <div className="p-3 bg-white/5 rounded-lg">
            <p className="text-pink font-semibold text-xs mb-1">1980s - 2000s</p>
            <p className="text-white/60 text-xs">Shift to knowledge-intensive manufacturing, semiconductors (Samsung, LG), and tech infrastructure.</p>
          </div>
          <div className="p-3 bg-white/5 rounded-lg">
            <p className="text-pink font-semibold text-xs mb-1">Current Era</p>
            <p className="text-white/60 text-xs">Focus on "Technology Sovereignty" to maintain a global "Super Gap" capability in 12 strategic domains.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const OverviewContent = () => (
  <div className="space-y-8">
    <div>
      <h2 className="font-orbitron text-2xl font-bold text-white mb-4">
        South Korea's National Vision
      </h2>
      <p className="text-white/70 leading-relaxed">
        Building upon its industrial foundations, South Korea is now pivoting toward a future defined by "Technology Sovereignty" and "Genuine Growth." This vision marks a transition from labor-intensive manufacturing to a high-value innovation economy. By securing a "super gap" in critical technologies and spearheading the global green transition, the nation aims to ensure long-term economic resilience and a high quality of life in an increasingly digital world.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">2050 Carbon Neutrality</h3>
        <p className="text-white/60 text-sm leading-relaxed">
          Declared in 2020, this vision represents a comprehensive strategy for environmental
          sustainability integrated with economic development. Key targets include 53-61% GHG
          reduction by 2035 and $2.7 trillion in investment by 2050.
        </p>
      </div>
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Technology Sovereignty</h3>
        <p className="text-white/60 text-sm leading-relaxed">
          The National Strategic Technology Nurture Plan identifies 12 critical technology domains
          and 50 sub-specific technologies, with 265 billion won allocated to priority technologies.
        </p>
      </div>
    </div>

    {/* --- Added Subtitle and Description Section --- */}
    <div className="pt-4 border-t border-white/10">
      <h3 className="font-orbitron text-xl font-bold text-white mb-3">
        Strategic National Goals
      </h3>
      <p className="text-white/70 text-sm leading-relaxed">
        To maintain its global competitive edge, the Republic of Korea has established four core
        strategic pillars. These objectives focus on technological leadership, environmental
        responsibility, and enhancing the fundamental quality of life for all citizens.
      </p>
    </div>
    {/* ------------------------------------------- */}

    <div className="space-y-6">
      {[
        {
          title: 'Technology Sovereignty in Critical Domains',
          target: 'Achieve 90%+ capability in 12 strategic technology domains by 2027',
          strategies: [
            'Concentrated Government R&D Investment (265 billion won)',
            'Industry-Government Collaboration through Skills Council',
            'Talent Development and Internationalization',
            'Infrastructure Development with NPU Farms',
            'Support Ecosystem for Innovation',
          ],
        },
        {
          title: 'Sustainable, Carbon-Neutral Economy by 2050',
          target: 'Achieve carbon neutrality through clean energy and structural transformation',
          strategies: [
            'Clean Energy Transition (20% renewable by 2030)',
            'Hydrogen and Advanced Energy Technologies',
            'Carbon Capture and Storage (CCS) Technology',
            'Circular Economy and Industrial Transformation',
            '$2.7 trillion investment commitment',
          ],
        },
        {
          title: 'World-Class Digital Economy and Society',
          target: 'Become exemplary digital innovation nation with integrated capabilities',
          strategies: [
            'Six Major Innovative Digital Technologies focus',
            'Digital Resources and Infrastructure expansion',
            'Digital Platform Ecosystem support',
            'Digital Capital and Startup Support',
            'Digital Talent Development programs',
          ],
        },
        {
          title: 'Enhanced Work-Life Balance and Demographic Resilience',
          target: 'Improve population quality of life and demographic indicators',
          strategies: [
            'Working Hours Reduction (52-hour maximum)',
            'Family Support Programs expansion',
            'Corporate Culture Transformation',
            'Housing and Financial Support',
            'Gender Equality and Diversity initiatives',
          ],
        },
      ].map((goal, index) => (
        <motion.div
          key={goal.title}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className="p-6 bg-white/5 rounded-2xl"
        >
          <h3 className="font-orbitron text-lg font-semibold text-pink mb-2">{goal.title}</h3>
          <p className="text-white/80 text-sm mb-4">{goal.target}</p>
          <ul className="space-y-2">
            {goal.strategies.map((strategy, i) => (
              <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                <ChevronRight className="w-4 h-4 text-pink mt-0.5 flex-shrink-0" />
                {strategy}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </div>
);

const ChallengesContent = () => (
  <div className="space-y-8">
    <div>
      <h2 className="font-orbitron text-2xl font-bold text-white mb-4">Key Challenges</h2>
      <p className="text-white/70 leading-relaxed">
        Despite remarkable achievements, South Korea faces significant challenges that threaten
        its continued growth and development trajectory.
      </p>
    </div>

    <div className="space-y-6">
      {/* 1. Demographic Crisis (Existing) */}
      <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-red-400 mb-3">
          Demographic Crisis
        </h3>
        <p className="text-white/70 text-sm mb-4">
          South Korea's fertility rate of 0.72 births per person (2023) represents the world's
          lowest, with population projected to become most aged globally by 2044.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-white/5 rounded-xl">
            <p className="text-white/40 text-xs mb-1">Old-age dependency ratio</p>
            <p className="font-orbitron text-xl text-white">20% → 70% by 2050</p>
          </div>
          <div className="p-4 bg-white/5 rounded-xl">
            <p className="text-white/40 text-xs mb-1">Labor force trend</p>
            <p className="font-orbitron text-xl text-white">Shrinking rapidly</p>
          </div>
        </div>
      </div>

      {/* 2. Labor Market & Social Pressures */}
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Labor Market & Social Pressures</h3>
        <ul className="space-y-3">
          {[
            'Skills-Jobs Mismatch: Over-education in academic subjects vs practical skills.',
            'Long Working Hours Culture: Extreme competition and high stress contributing to burnout.',
            'Youth Pressure & Talent Drain: Young professionals delaying marriage or leaving the country due to job market intensity.',
            'Cultural Resistance: Strong workplace hierarchies and risk-aversion slowing the adoption of flexible work systems.',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70">
              <AlertTriangle className="w-5 h-5 text-pink mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* 3. Economic Structural Risks */}
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Economic Structural Risks</h3>
        <ul className="space-y-3">
          {[
            'Chaebol Over-Dependence: Dominance of major conglomerates like Samsung and LG limiting startup competitiveness.',
            'Centralized Innovation: Concentration of resources makes the broader economy vulnerable to sector-specific shocks.',
            'AI & Automation Risks: Job displacement fears and skills mismatches for older workers as robotics integration accelerates.',
            'Startup Barriers: High capital intensity and market dominance by established players limiting new entries.',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70">
              <AlertTriangle className="w-5 h-5 text-pink mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Infrastructure & Environmental Challenges */}
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Infrastructure & Environmental Challenges</h3>
        <ul className="space-y-3">
          {[
            'Energy & Climate: Heavy reliance on energy imports and the high cost of transitioning to green energy.',
            'Nuclear Power Debates: Ongoing internal conflict regarding safety versus the necessity of nuclear energy.',
            'Housing & Urban Inequality: Sky-high housing prices in Seoul driving rural depopulation.',
            'Smart City Divide: Future-city plans risking a widening gap between high-tech hubs and underserved regions.',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70">
              <AlertTriangle className="w-5 h-5 text-pink mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* 5. Geopolitical & Global Risks */}
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-3">Geopolitical & Global Risks</h3>
        <ul className="space-y-3">
          {[
            'Security Threats: Persistent military tensions and constant security threats from North Korea.',
            'Diplomatic Balancing Act: The challenge of managing relations between the U.S. (security) and China (trade).',
            'Resource Diversion: Significant military spending diverting potential investment from future tech and welfare.',
            'Global Trade Barriers: Intensifying semiconductor and AI competition from major international powers.',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70">
              <AlertTriangle className="w-5 h-5 text-pink mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const ImpactContent = () => (
  <div className="space-y-8">
    <div>
      <h2 className="font-orbitron text-2xl font-bold text-white mb-4">Impact on Citizens</h2>
      <p className="text-white/70 leading-relaxed">
        South Korea's national vision directly affects citizens through economic opportunities,
        quality of life improvements, and social welfare programs.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {[
        {
          title: 'Economic Opportunities',
          points: [
            'Job creation in emerging technology sectors',
            'Support for startups and entrepreneurship',
            'Skills development and training programs',
            'International competitiveness enhancement',
          ],
        },
        {
          title: 'Quality of Life',
          points: [
            'Reduced working hours (52-hour maximum)',
            'Expanded parental leave policies',
            'Workplace childcare facility support',
            'Housing allocation for newborn households',
          ],
        },
        {
          title: 'Environmental Benefits',
          points: [
            'Cleaner air through renewable energy transition',
            'Green job creation in sustainable sectors',
            'Improved public transportation infrastructure',
            'Carbon reduction contributing to global climate goals',
          ],
        },
        {
          title: 'Digital Access',
          points: [
            'World-class internet infrastructure (5G/6G)',
            'Digital skills training for all ages',
            'E-government services expansion',
            'Smart city technologies in urban areas',
          ],
        },
      ].map((category, index) => (
        <motion.div
          key={category.title}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className="p-6 bg-white/5 rounded-2xl"
        >
          <h3 className="font-orbitron text-lg font-semibold text-pink mb-4">{category.title}</h3>
          <ul className="space-y-2">
            {category.points.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-white/70 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-pink mt-1.5 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </div>
);

const FutureContent = () => (
  <div className="space-y-8">
    <div>
      <h2 className="font-orbitron text-2xl font-bold text-white mb-4">Future & Youth Contribution</h2>
      <p className="text-white/70 leading-relaxed">
        Young people play a crucial role in shaping and implementing South Korea's national vision,
        bringing innovation, energy, and fresh perspectives to ongoing challenges.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-4">How Youth Can Contribute</h3>
        <ul className="space-y-3">
          {[
            'Pursue STEM education in strategic technology fields',
            'Participate in startup ecosystem and entrepreneurship',
            'Engage in lifelong learning and skills development',
            'Contribute to sustainability and green initiatives',
            'Promote work-life balance culture in workplaces',
            'Support gender equality and diversity initiatives',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70 text-sm">
              <Lightbulb className="w-5 h-5 text-pink mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6 bg-white/5 rounded-2xl">
        <h3 className="font-orbitron text-lg font-semibold text-pink mb-4">Future Outlook</h3>
        <div className="space-y-4">
          <div className="p-4 bg-white/5 rounded-xl">
            <p className="text-white/40 text-xs mb-1">By 2030</p>
            <p className="text-white text-sm">30% of local companies adopting AI technologies</p>
          </div>
          <div className="p-4 bg-white/5 rounded-xl">
            <p className="text-white/40 text-xs mb-1">By 2035</p>
            <p className="text-white text-sm">53-61% reduction in greenhouse gas emissions</p>
          </div>
          <div className="p-4 bg-white/5 rounded-xl">
            <p className="text-white/40 text-xs mb-1">By 2050</p>
            <p className="text-white text-sm">Complete carbon neutrality achieved</p>
          </div>
        </div>
      </div>
    </div>

    <div className="p-6 bg-gradient-to-r from-pink/10 to-transparent rounded-2xl border border-pink/20">
      <h3 className="font-orbitron text-lg font-semibold text-white mb-3">
        Reflection: What We Learned
      </h3>
      <p className="text-white/70 text-sm leading-relaxed">
        South Korea's journey demonstrates that national transformation requires decades of sustained
        effort, strategic planning, and adaptability. The key lessons include the importance of
        education-workforce alignment, technology investment, and balancing economic growth with
        social welfare. For Saudi Arabia, this means recognizing that while Vision 2030 sets ambitious
        targets, true transformation is a continuous journey beyond any single deadline.
      </p>
    </div>
  </div>
);


export default ResearchPage;