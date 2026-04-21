import { useState, useEffect, useRef } from 'react';
import { Scene } from './types';
import { PROJECTS } from './constants';
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform, MotionValue } from 'motion/react';

interface SceneCardProps {
  scene: Scene;
  index: number;
  total: number;
  rotationSpring: MotionValue<number>;
  hoveredScene: Scene | null;
  setHoveredScene: (s: Scene | null) => void;
  onClick: (s: Scene) => void;
  key?: any;
}

function SceneCard({ scene, index, total, rotationSpring, hoveredScene, setHoveredScene, onClick }: SceneCardProps) {
  const angleStep = 360 / total;
  const itemRotation = index * angleStep;
  const translateZ = 500; // Increased radius to restore the circular/cylindrical look

  // Calculate distance from center to apply progressive blur/dimming
  const distance = useTransform(rotationSpring, (r) => {
    const screenAngle = ((itemRotation + r) % 360 + 360) % 360;
    return Math.min(screenAngle, 360 - screenAngle); // 0 (front) to 180 (back)
  });

  const distanceBlur = useTransform(distance, [0, 90, 180], ["blur(0px)", "blur(6px)", "blur(15px)"]);
  const distanceOpacity = useTransform(distance, [0, 120, 180], [1, 0.3, 0.05]);
  const distanceBrightness = useTransform(distance, [0, 180], ["brightness(1)", "brightness(0.1)"]);

  const isSelected = hoveredScene?.id === scene.id;

  return (
    <motion.div
      key={scene.id}
      className="absolute pointer-events-auto group"
      style={{
        transform: `rotateY(${itemRotation}deg) translateZ(${translateZ}px)`,
        backfaceVisibility: 'visible',
        filter: distanceBlur,
        opacity: distanceOpacity
      }}
      onMouseEnter={() => setHoveredScene(scene)}
      onMouseLeave={() => setHoveredScene(null)}
      onClick={() => onClick(scene)}
    >
      <motion.div
        className="relative w-72 h-44 md:w-96 md:h-56 overflow-hidden border border-white/10 bg-black shadow-2xl shadow-white/5 cursor-pointer"
        style={{ filter: distanceBrightness }}
        whileHover={{ scale: 1.05, z: 50 }}
        animate={{
          filter: hoveredScene && !isSelected ? 'blur(8px) brightness(0.2)' : 'none',
          opacity: hoveredScene && !isSelected ? 0.3 : 1,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 25 }}
      >
        {/* Film Roll Perferations */}
        <div className="absolute left-0 top-0 bottom-0 w-2.5 flex flex-col justify-between py-3 opacity-60 z-20">
          {[...Array(8)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-white/80 rounded-sm" />)}
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-2.5 flex flex-col justify-between py-3 opacity-60 z-20">
          {[...Array(8)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-white/80 rounded-sm" />)}
        </div>

        <img
          src={scene.imageUrl}
          alt={scene.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-[9px] uppercase tracking-[3px] text-white/50 mb-1">{scene.category}</p>
          <p className="text-base font-medium text-white tracking-tight">{scene.title}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative">
        <div className="w-1.5 h-1.5 rounded-full bg-red-accent animate-pulse shadow-[0_0_12px_rgba(255,0,0,0.8)]" />
        <div className="absolute inset-0 rounded-full bg-red-accent blur-[6px] opacity-60 group-hover:opacity-100 transition-opacity" />
      </div>
      <span className="text-[11px] font-medium tracking-[0.5em] uppercase text-white">
        minjoo <span className="text-red-accent italic ml-0.5 lowercase tracking-wider opacity-80">archive</span>
      </span>
    </div>
  );
}

function Prologue({ onComplete }: { onComplete: () => void }) {
  const [isAnimating, setIsAnimating] = useState(false);

  const startAnimation = () => {
    setIsAnimating(true);
    setTimeout(onComplete, 2200);
  };

  return (
    <motion.div 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden grayscale-[0.3]"
    >
      {/* Old Film Effects Layers */}
      <div className="film-grain" />
      <div className="film-flicker" />
      
      {/* Vertical Film Scratches */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] z-[260]">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white/20 blur-[0.5px]" />
        <div className="absolute right-1/3 top-0 bottom-0 w-px bg-white/10 blur-[1px]" />
      </div>

      <AnimatePresence>
        {!isAnimating ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              x: [0, -1, 1, -0.5, 0.5, 0], // Subtle jitter
              y: [0, 0.5, -0.5, 1, -1, 0]
            }}
            transition={{ 
              opacity: { duration: 1.2 },
              scale: { duration: 1.2 },
              x: { duration: 0.2, repeat: Infinity, repeatType: "mirror" },
              y: { duration: 0.15, repeat: Infinity, repeatType: "mirror" }
            }}
            className="flex flex-col items-center gap-16 relative z-[270]"
          >
            <div className="text-center space-y-6">
              <h1 className="text-[10px] uppercase tracking-[0.8em] text-white/30 font-light translate-x-[4px]">Direction Archive</h1>
              <div className="h-px w-10 bg-white/10 mx-auto" />
            </div>

            <button 
              onClick={startAnimation}
              className="relative group flex items-center justify-center"
            >
              <div className="w-24 h-24 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center transition-all duration-700 group-hover:border-white/20 group-hover:bg-white/[0.05]">
                <div className="w-5 h-5 rounded-full bg-[#cc0000] shadow-[0_0_20px_rgba(204,0,0,0.4)] group-hover:scale-125 transition-transform duration-700" />
              </div>
              
              <svg className="absolute w-32 h-32 opacity-10 group-hover:opacity-40 transition-opacity duration-1000" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8" className="animate-[spin_20s_linear_infinite]" />
              </svg>

              <span className="absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.6em] text-white/20 group-hover:text-white/80 transition-all duration-700">Begin Frame</span>
            </button>
          </motion.div>
        ) : (
          <div className="absolute inset-0 flex flex-col pointer-events-none z-[270]">
             {/* The Film Strip Transition Mask - Muted Gray */}
             <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 2.2, ease: [0.77, 0, 0.175, 1] }}
              className="absolute inset-y-0 w-full bg-[#d1d1d1] z-[310] mix-blend-difference"
             />

             {/* Background Film Reels Spinning with sudden jumps */}
             <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
                <motion.div
                  animate={{ 
                    rotate: 1080,
                    x: [0, 10, -10, 0],
                    y: [0, -5, 5, 0]
                  }}
                  transition={{ 
                    rotate: { duration: 2.2, ease: "easeInOut" },
                    x: { duration: 0.1, repeat: 20 },
                    y: { duration: 0.08, repeat: 25 }
                  }}
                  className="w-[120vh] h-[120vh] border border-white rounded-full flex items-center justify-center"
                >
                  <div className="w-[80vh] h-[80vh] border border-white rounded-full opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center scale-150">
                    <div className="w-full h-px bg-white/20" />
                    <div className="w-px h-full bg-white/20" />
                  </div>
                </motion.div>
             </div>

             {/* Sprocket Holes / Strip Elements with jitter */}
             <div className="absolute inset-x-0 top-0 bottom-0 py-20 flex flex-col justify-between opacity-20">
                {[...Array(4)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ x: i % 2 === 0 ? '-20%' : '20%' }}
                    animate={{ 
                      x: i % 2 === 0 ? '20%' : '-20%',
                      y: [0, 2, -2, 0] 
                    }}
                    transition={{ 
                      x: { duration: 2, ease: "linear" },
                      y: { duration: 0.1, repeat: Infinity }
                    }}
                    className="flex gap-4"
                  >
                    {[...Array(20)].map((_, j) => (
                      <div key={j} className="w-20 h-14 border border-white/40 rounded-sm shrink-0 flex items-center justify-center">
                        <span className="text-[6px] text-white/10 font-mono italic">FR {j+100}</span>
                      </div>
                    ))}
                  </motion.div>
                ))}
             </div>
             
             {/* Central Focus Reel - Dramatic Zoom Out */}
             <motion.div
               animate={{ 
                rotate: 1440,
                scale: [1, 1.2, 0.8, 60],
                opacity: [0, 0.8, 0.8, 0]
               }}
               transition={{ duration: 2.2, ease: "easeInOut" }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[305]"
             >
                <div className="w-64 h-64 rounded-full border-[8px] border-white/20 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="absolute w-0.5 h-full bg-white/20" style={{ transform: `rotate(${i * 22.5}deg)` }} />
                  ))}
                  <div className="w-40 h-40 rounded-full border border-white/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-red-600/40" />
                  </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function App() {
  const [showPrologue, setShowPrologue] = useState(() => {
    return !sessionStorage.getItem('hasSeenIntro');
  });
  const [hoveredScene, setHoveredScene] = useState<Scene | null>(null);
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'scenes' | 'contact'>('home');
  const [activeIndex, setActiveIndex] = useState(0);
  
  const handlePrologueComplete = () => {
    sessionStorage.setItem('hasSeenIntro', 'true');
    setShowPrologue(false);
  };
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const lastStepTime = useRef(0);
  const isLocked = useRef(false);
  
  const rotationSpring = useSpring(0, {
    stiffness: 40,
    damping: 20,
    mass: 1.5
  });

  const angleStep = 360 / PROJECTS.length;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      if (!selectedScene && currentPage === 'home') {
        const xRel = (e.clientX / window.innerWidth) - 0.5;
        const now = Date.now();
        
        // Unlock when mouse returns near center
        if (Math.abs(xRel) < 0.1) {
          isLocked.current = false;
        }

        // Only step if not locked and throttled
        if (!isLocked.current && now - lastStepTime.current > 600) {
          if (Math.abs(xRel) > 0.3) {
            if (xRel > 0) {
              setActiveIndex(prev => prev + 1);
            } else {
              setActiveIndex(prev => prev - 1);
            }
            lastStepTime.current = now;
            isLocked.current = true; // Lock until returned to center
          }
        }
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, selectedScene, currentPage]);

  useEffect(() => {
    rotationSpring.set(-activeIndex * angleStep);
  }, [activeIndex, angleStep, rotationSpring]);

  // Handle hovered scene selection based on rotation
  useEffect(() => {
    if (currentPage === 'home' && !selectedScene) {
      const normalizedIndex = ((activeIndex % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
      setHoveredScene(PROJECTS[normalizedIndex]);
    }
  }, [activeIndex, currentPage, selectedScene]);

  const handleNav = (page: 'home' | 'about' | 'scenes' | 'contact') => {
    setCurrentPage(page);
    setSelectedScene(null);
  };

  const navItemClass = (page: string) => `
    text-[11px] uppercase tracking-[3px] transition-all duration-300
    ${currentPage === page ? 'text-white font-bold text-glow-white' : 'text-white/60 hover:text-white'}
  `;

  return (
    <div className="relative w-full h-screen bg-[#0a0a0a] text-[#f2f2f2] overflow-hidden font-sans selection:bg-white selection:text-black">
      <AnimatePresence mode="wait">
        {showPrologue ? (
          <Prologue onComplete={handlePrologueComplete} />
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="flex w-full h-full border-l border-white/5 mx-auto max-w-[1800px]"
          >
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] grain-bg z-50 rotate-90" />
            
              <aside className="w-24 h-full border-r border-white/5 flex flex-col items-center justify-between py-12 flex-shrink-0 z-50">
                <button onClick={() => handleNav('home')} className="hover:scale-110 transition-transform">
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-red-accent animate-pulse shadow-[0_0_15px_rgba(255,0,0,0.4)]" />
                    <div className="absolute inset-0 rounded-full bg-red-accent blur-[6px] opacity-60" />
                  </div>
                </button>
                <div className="vertical-text text-[9px] uppercase tracking-[6px] font-bold text-white/70 whitespace-nowrap">
                  Kim Minjoo <span className="text-red-accent mx-2 drop-shadow-[0_0_8px_rgba(255,0,0,0.5)]">/</span> Archives — 2026
                </div>
                <div className="w-[1px] h-12 bg-red-accent/40" />
              </aside>

            <div className="flex-1 flex flex-col min-w-0">
              <header className="h-24 border-b border-white/5 flex items-center justify-between px-16 flex-shrink-0 z-50 backdrop-blur-sm bg-[#0a0a0a]/40">
                <nav className="flex gap-16">
                  {['home', 'about', 'scenes', 'contact'].map((page) => (
                        <button 
                          key={page}
                          onClick={() => handleNav(page as any)} 
                          className={`${navItemClass(page as any)} uppercase tracking-[4px] text-[10px] flex items-center gap-2 group`}
                        >
                          <span className={`w-1 h-1 rounded-full transition-all duration-500 ${currentPage === page ? 'bg-red-accent scale-150 shadow-[0_0_8px_rgba(255,0,0,0.8)]' : 'bg-white opacity-0 group-hover:opacity-30'}`} />
                          {page}
                        </button>
                  ))}
                </nav>
                <Logo />
              </header>

              <main className="flex-1 relative overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              {selectedScene ? (
                <motion.section
                  key="detail"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="flex-1 overflow-y-auto px-16 py-16 scrollbar-hide z-40 bg-[#0a0a0a]"
                >
                  <button 
                    onClick={() => setSelectedScene(null)}
                    className="mb-20 text-[10px] uppercase tracking-[3px] opacity-40 hover:opacity-100 flex items-center gap-4 group"
                  >
                    <span className="group-hover:-translate-x-2 transition-transform">←</span> Return to Stage
                  </button>

                  <div className="max-w-5xl">
                    <div className="flex justify-between items-start mb-4 text-white/60 text-[10px] uppercase tracking-[2px] font-bold">
                      <span className="text-red-accent italic">/ {selectedScene.title}</span>
                      <span>{selectedScene.category}</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16 uppercase italic">
                      {selectedScene.sceneType === 'experience' ? <span className="text-red-accent">Experience</span> : 
                       selectedScene.sceneType === 'concept' ? <span className="text-red-accent">Stage</span> :
                       selectedScene.sceneType === 'redirecting' ? <span className="text-red-accent">Re-Directing</span> :
                       <span className="text-red-accent">Direction</span>}
                      <span className="text-white ml-4">{selectedScene.sceneType === 'experience' ? 'Archive' : 
                       selectedScene.sceneType === 'concept' ? 'Concept' :
                       selectedScene.sceneType === 'redirecting' ? 'Project' :
                       'Note'}</span>
                    </h1>
                    
                    <div className="mb-24 relative group overflow-hidden border border-white/5">
                      <img 
                        src={selectedScene.imageUrl} 
                        alt={selectedScene.title}
                        className="w-full aspect-[21/9] object-cover grayscale brightness-75 mb-1 transition-transform duration-1000 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                    </div>

                    {/* Scene Specific Layouts */}
                    {selectedScene.sceneType === 'experience' && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                        <div className="md:col-span-4 space-y-12">
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Performance</h3>
                            <p className="text-xl font-light">{selectedScene.performance}</p>
                            <p className="text-xs opacity-40 mt-1">{selectedScene.artist}</p>
                          </section>
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Atmosphere</h3>
                            <p className="text-sm font-light leading-relaxed">{selectedScene.atmosphere}</p>
                          </section>
                          <section className="p-6 bg-white/5 border-l-2 border-white/20 italic text-sm font-light">
                            <h3 className="not-italic text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Immersion Point</h3>
                            "{selectedScene.immersionPoints}"
                          </section>
                        </div>
                        <div className="md:col-span-8 flex flex-col gap-16 border-l border-white/5 pl-16">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Stage Structure</h3>
                              <p className="text-base font-light leading-relaxed">{selectedScene.setStructure}</p>
                            </section>
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Lighting</h3>
                              <p className="text-base font-light leading-relaxed">{selectedScene.lighting}</p>
                            </section>
                          </div>
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Memorable Scene</h3>
                            <p className="text-xl font-light italic leading-relaxed">{selectedScene.impressiveScenes}</p>
                          </section>
                          <section className="pt-12 border-t border-white/5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                              <section>
                                <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40 text-red-500/60">Observations & Regrets</h3>
                                <p className="text-sm font-light leading-relaxed opacity-60">{selectedScene.regrets}</p>
                              </section>
                              <section>
                                <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40 text-blue-500/60">Director's Proposal</h3>
                                <p className="text-sm font-medium leading-relaxed italic">{selectedScene.myProposal}</p>
                              </section>
                            </div>
                          </section>
                        </div>
                      </div>
                    )}

                    {selectedScene.sceneType === 'concept' && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-20">
                        <div className="md:col-span-6 space-y-16">
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-6 opacity-40">Concept Description</h3>
                            <p className="text-2xl font-light leading-tight">{selectedScene.description}</p>
                          </section>
                          <div className="grid grid-cols-1 gap-12">
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Lighting Strategy</h3>
                              <p className="text-base font-light leading-relaxed">{selectedScene.lightingIdea}</p>
                            </section>
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Movement Flow</h3>
                              <p className="text-base font-light leading-relaxed">{selectedScene.flowPlan}</p>
                            </section>
                          </div>
                        </div>
                        <div className="md:col-span-6 border-l border-white/5 pl-16 space-y-16">
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-6 opacity-40">Spatial Idea</h3>
                            <p className="text-lg font-light leading-relaxed">{selectedScene.spatialIdea}</p>
                          </section>
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40 font-mono">Tools Utilized</h3>
                            <div className="text-[11px] tracking-widest font-mono uppercase opacity-60">{selectedScene.tools}</div>
                          </section>
                        </div>
                      </div>
                    )}

                    {selectedScene.sceneType === 'redirecting' && (
                      <div className="space-y-24">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 border-b border-white/5 pb-20">
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Original Production</h3>
                            <p className="text-sm font-light mb-4">{selectedScene.originalIntro}</p>
                            <h4 className="text-[9px] uppercase tracking-[2px] opacity-20 mb-2">Key Features</h4>
                            <p className="text-xs font-light opacity-50">{selectedScene.originalFeatures}</p>
                          </section>
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40 text-red-500/40">Critical Deficit</h3>
                            <p className="text-lg font-light italic">{selectedScene.issues}</p>
                          </section>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                          <div className="md:col-span-8 space-y-16">
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">New Direction Concept</h3>
                              <h4 className="text-3xl font-light mb-6">{selectedScene.newConcept}</h4>
                              <p className="text-base font-light leading-relaxed opacity-70">{selectedScene.intent}</p>
                            </section>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
                              <section>
                                <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Set Transformation</h3>
                                <p className="text-sm font-light leading-relaxed">{selectedScene.setChanges}</p>
                              </section>
                              <section>
                                <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Lighting & Flow</h3>
                                <p className="text-sm font-light leading-relaxed">{selectedScene.lightingFlowChanges}</p>
                              </section>
                            </div>
                          </div>
                          <div className="md:col-span-4 bg-white/5 p-10 flex flex-col justify-center gap-12">
                            <div className="space-y-2">
                              <h5 className="text-[9px] uppercase tracking-[2px] opacity-30">Archive / Before</h5>
                              <p className="text-xs font-light opacity-40 strike-through">{selectedScene.comparison.before}</p>
                            </div>
                            <div className="w-8 h-[1px] bg-white/10" />
                            <div className="space-y-2">
                              <h5 className="text-[9px] uppercase tracking-[2px] opacity-60 text-blue-400">Archive / After</h5>
                              <p className="text-sm font-medium italic">{selectedScene.comparison.after}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedScene.sceneType === 'notes' && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
                        <div className="md:col-span-12 mb-16">
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-6 opacity-40">Direction Philosophy</h3>
                            <p className="text-3xl md:text-5xl font-light tracking-tighter leading-tight italic max-w-4xl">
                              "{selectedScene.style}"
                            </p>
                          </section>
                        </div>
                        <div className="md:col-span-4 space-y-12">
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Key Elements</h3>
                            <p className="text-base font-light">{selectedScene.keyElements}</p>
                          </section>
                          <section>
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Stage Definition</h3>
                            <p className="text-base font-light italic leading-relaxed opacity-60">{selectedScene.stageDefinition}</p>
                          </section>
                        </div>
                        <div className="md:col-span-8 border-l border-white/5 pl-16 space-y-16">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Lighting</h3>
                              <p className="text-sm font-light leading-relaxed">{selectedScene.lightingThoughts}</p>
                            </section>
                            <section>
                              <h3 className="text-[10px] uppercase tracking-[3px] mb-4 opacity-40">Audience Immersion</h3>
                              <p className="text-sm font-light leading-relaxed">{selectedScene.immersionThoughts}</p>
                            </section>
                          </div>
                          <section className="pt-12 border-t border-white/5">
                            <h3 className="text-[10px] uppercase tracking-[3px] mb-6 opacity-40">Influences</h3>
                            <p className="text-sm tracking-widest font-mono opacity-60">{selectedScene.influences}</p>
                          </section>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.section>
              ) : (
                <>
                  {currentPage === 'home' && (
                    <motion.section
                      key="home"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 relative flex flex-col overflow-hidden"
                    >
                      {/* Interactive 3D Reel Stage - Home Only */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ perspective: '1400px' }}>
                        <motion.div 
                          className="relative w-96 h-56 flex items-center justify-center transform-gpu"
                          style={{ 
                            transformStyle: 'preserve-3d',
                            rotateY: rotationSpring,
                          }}
                        >
                          {PROJECTS.map((scene, index) => (
                            <SceneCard 
                              key={scene.id}
                              scene={scene}
                              index={index}
                              total={PROJECTS.length}
                              rotationSpring={rotationSpring}
                              hoveredScene={hoveredScene}
                              setHoveredScene={setHoveredScene}
                              onClick={setSelectedScene}
                            />
                          ))}
                        </motion.div>
                        <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent pointer-events-none z-30" />
                        <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent pointer-events-none z-30" />
                      </div>
                    </motion.section>
                  )}

                  {currentPage === 'scenes' && (
                    <motion.section
                      key="scenes"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 overflow-y-auto px-16 py-20 scrollbar-hide flex flex-col items-center"
                    >
                      <div className="w-full max-w-4xl space-y-24 pb-32">
                        <div className="flex justify-between items-baseline border-b border-white/5 pb-10">
                          <h2 className="text-[10px] uppercase tracking-[6px] opacity-40 font-medium">Film Archive / Scene Sequence</h2>
                          <p className="text-[10px] opacity-20 uppercase tracking-[2px]">Negative Stock / 0{PROJECTS.length}</p>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          {PROJECTS.map((scene, idx) => (
                            <motion.div 
                              key={scene.id}
                              initial={{ opacity: 0, y: 40 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: "-100px" }}
                              onClick={() => setSelectedScene(scene)}
                              className="relative w-full aspect-[21/9] bg-black border-y border-white/10 group cursor-pointer overflow-hidden"
                            >
                              {/* Perforations (The Film Look) */}
                              <div className="absolute top-0 left-0 right-0 h-10 flex justify-around items-center px-6 z-20 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
                                {[...Array(12)].map((_, i) => <div key={i} className="w-3 h-4 bg-white/20 rounded-sm" />)}
                              </div>

                              <img 
                                src={scene.imageUrl} 
                                alt={scene.title}
                                className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-1000 scale-105 group-hover:scale-100"
                                referrerPolicy="no-referrer"
                              />
                              
                              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700" />
                              
                              <div className="absolute inset-x-0 bottom-12 px-14 flex justify-between items-end z-30">
                                <div className="flex flex-col">
                                  <span className="text-[9px] uppercase tracking-[4px] opacity-30 mb-2">Frame {idx + 1}</span>
                                  <h3 className="text-4xl font-light tracking-tighter uppercase group-hover:translate-x-4 transition-transform duration-500">{scene.title}</h3>
                                </div>
                                <span className="text-[10px] uppercase tracking-[4px] opacity-0 group-hover:opacity-40 transition-opacity translate-y-[-10px]">Note →</span>
                              </div>

                              <div className="absolute bottom-0 left-0 right-0 h-10 flex justify-around items-center px-6 z-20 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
                                {[...Array(12)].map((_, i) => <div key={i} className="w-3 h-4 bg-white/20 rounded-sm" />)}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.section>
                  )}

                  {currentPage === 'about' && (
                    <motion.section
                      key="about"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex-1 px-16 py-20 overflow-y-auto scrollbar-hide"
                    >
                      <div className="max-w-5xl">
                        <section className="mb-24">
                          <h2 className="text-xs uppercase tracking-[5px] mb-12 text-white/70 font-semibold italic">Identity</h2>
                          <div className="flex flex-col md:flex-row gap-12 md:items-end justify-between">
                            <div>
                              <p className="text-[10px] uppercase tracking-[4px] text-red-accent font-bold mb-2">Spatial Director</p>
                              <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 uppercase text-white">Kim Minjoo</h1>
                              <p className="text-xl md:text-2xl font-light tracking-tight text-white/80">2006.12.11</p>
                            </div>
                            <div className="max-w-md">
                              <p className="text-base font-light leading-relaxed text-white/70 italic">
                                "공간은 비어있을 때 비로소 연출가의 언어로 채워집니다. 
                                저는 무대 위의 침묵과 빛을 설계하는 공간연출가를 꿈꿉니다."
                              </p>
                            </div>
                          </div>
                        </section>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
                          <section>
                            <h2 className="text-[10px] uppercase tracking-[4px] mb-12 text-red-accent font-bold">Archives / History</h2>
                            <div className="space-y-12">
                              <div className="group border-l border-red-accent/30 pl-8 transition-colors hover:border-red-accent">
                                <span className="text-[9px] uppercase tracking-[3px] opacity-30">Current State</span>
                                <h3 className="text-xl font-medium tracking-tight mb-2 text-white">Hansung University</h3>
                                <p className="text-sm font-light opacity-50">한성대학교 대학생 / 서울 생활 시작</p>
                              </div>
                              <div className="group border-l border-white/10 pl-8 transition-colors hover:border-red-accent">
                                <span className="text-[9px] uppercase tracking-[3px] opacity-30">The Foundation / Suwon</span>
                                <h3 className="text-xl font-medium tracking-tight mb-2 text-white">Suwon Journey</h3>
                                <p className="text-sm font-light opacity-50 mb-4 leading-relaxed">
                                  수원에서 출생하여 19년의 시간을 보냈습니다. 
                                  유년기부터 청소년기까지의 모든 기록이 이곳에 담겨 있습니다.
                                </p>
                                <ul className="space-y-1 text-[10px] uppercase tracking-[2px] opacity-40">
                                  <li>Jowon High School (조원고등학교)</li>
                                  <li>Suil Girls' Middle School (수일여자중학교)</li>
                                  <li>Hanil Elementary School (한일초등학교)</li>
                                  <li>Jo-eun Kindergarten (조은유치원)</li>
                                </ul>
                              </div>
                            </div>
                          </section>

                          <section>
                            <h2 className="text-[10px] uppercase tracking-[4px] mb-12 opacity-40">Keywords</h2>
                            <div className="flex flex-wrap gap-x-8 gap-y-12">
                                <div className="basis-[40%]">
                                  <h4 className="text-[9px] uppercase tracking-[3px] opacity-30 mb-4">Focus</h4>
                                  <div className="flex flex-wrap gap-2 text-[11px] font-mono tracking-widest uppercase text-white/40">
                                    <span>#Space</span> <span>#Lighting</span> <span>#Narrative</span>
                                  </div>
                                </div>
                                <div className="basis-[40%]">
                                  <h4 className="text-[9px] uppercase tracking-[3px] opacity-30 mb-4">Influences</h4>
                                  <p className="text-[11px] font-light leading-relaxed opacity-50">
                                    Stage Mechanics, Cinematic Layouts, Emotional Resonance.
                                  </p>
                                </div>
                            </div>
                          </section>
                        </div>
                      </div>
                    </motion.section>
                  )}

                  {currentPage === 'contact' && (
                    <motion.section
                      key="contact"
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -40 }}
                      className="flex-1 flex flex-col justify-center items-center text-center px-16"
                    >
                      <h2 className="text-xs uppercase tracking-[8px] mb-12 text-red-accent font-bold">Connect</h2>
                      <a href="mailto:s2_rlo_h0@naver.com" className="text-5xl md:text-7xl font-bold tracking-tighter hover:text-red-accent transition-colors underline-offset-[12px] decoration-2 underline decoration-white/10 hover:decoration-red-accent">
                        s2_rlo_h0@naver.com
                      </a>
                    </motion.section>
                  )}
                </>
              )}
            </AnimatePresence>
          </main>

          <footer className="h-20 border-t border-white/5 flex items-center justify-between px-16 flex-shrink-0 z-50">
            <span className="text-[10px] text-white/60 uppercase tracking-[2.5px] font-semibold">Director Collective <span className="text-red-accent text-glow-red">2026</span></span>
            <div className="text-[10px] text-white/60 uppercase tracking-[2.5px] font-semibold">
              {selectedScene ? <><span className="text-red-accent text-glow-red">Note</span> / Scene {selectedScene.id}</> : <><span className="text-red-accent text-glow-red">Index</span> / Sequence 01</>}
            </div>
          </footer>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</div>
  );
}


