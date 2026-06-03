'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { use3dScroll } from '@/hooks/use3dScroll';
import {
  Cpu,
  Eye,
  Wand2,
  GitBranch,
  Users,
  Headphones,
  KeySquare,
  Camera,
  Puzzle,
} from 'lucide-react';

const modules = [
  {
    id: 'cut',
    label: 'Cut Page',
    color: '#3B82F6',
    desc: 'Ultra-fast assembly editing designed for speed. Source tape workflow, smart indicators, and AI-assisted scene detection let you rough-cut an entire project in minutes.',
  },
  {
    id: 'edit',
    label: 'Edit Page',
    color: '#2563EB',
    desc: 'Full-featured timeline editor with magnetic timeline, multicam, curve-based effects, and complete audio mixing. The professional\'s workhorse for polished narrative edits.',
  },
  {
    id: 'fusion',
    label: 'Fusion',
    color: '#1E3A8A',
    desc: 'Node-based VFX and motion graphics compositor. Build complex visual effects, 3D compositing, and animated graphics with a procedural, non-destructive node graph.',
  },
  {
    id: 'color',
    label: 'Color Page',
    color: '#DC2626',
    desc: 'Industry-leading color grading environment. Primary & secondary corrections, custom curves, power windows, qualifiers, and real-time scopes for broadcast-accurate color.',
  },
  {
    id: 'fairlight',
    label: 'Fairlight',
    color: '#EF4444',
    desc: 'Professional audio post-production DAW with 3D audio mixing, ADR tools, noise reduction, and support for Dolby Atmos, auro 3D, and 360° spatial audio.',
  },
  {
    id: 'deliver',
    label: 'Deliver',
    color: '#22C55E',
    desc: 'Multi-format export engine with render queue, platform upload, Netflix delivery specs, IMF packaging, and full codec support from H.264 to BRAW.',
  },
];

const features = [
  { icon: Eye, label: 'HDR & Wide Color Gamut' },
  { icon: Wand2, label: 'AI Magic Mask & Speed Warp' },
  { icon: GitBranch, label: 'Node-Based Color Workflow' },
  { icon: Users, label: 'Real-Time Collaboration' },
  { icon: Headphones, label: '3D Audio in Fairlight' },
  { icon: KeySquare, label: 'Keyframe Animation Tools' },
  { icon: Camera, label: 'Multicam Editing' },
  { icon: Puzzle, label: 'OpenFX Plugin Support' },
  { icon: Cpu, label: 'AI Super Scale & Noise Reduction' },
];

export default function DaVinciSection({ initialDemoVideos = [] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeModule, setActiveModule] = useState('color');
  const [demoVideos, setDemoVideos] = useState(initialDemoVideos);
  const [workVideos, setWorkVideos] = useState([]);

  const { ref: scrollRef, transforms } = use3dScroll({
    rotateXRange: [0, -12],
    rotateYRange: [0, 7],
    scaleRange: [1, 0.93],
    yRange: [0, 90],
    opacityRange: [1, 0.82],
    offset: ['start center', 'end center'],
  });

  const active = modules.find((m) => m.id === activeModule);

  useEffect(() => {
    let isMounted = true;

    const loadDemoVideos = async () => {
      try {
        const response = await fetch('/api/demo-videos', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (isMounted && Array.isArray(data.videos)) {
          setDemoVideos(data.videos);
        }
      } catch {
        // Keep the server-rendered list if a refresh request fails.
      }
    };

    const loadWorkVideos = async () => {
      try {
        const response = await fetch('/api/work-videos', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (isMounted && Array.isArray(data.videos)) {
          setWorkVideos(data.videos);
        }
      } catch {
        // Keep the existing work videos if a refresh request fails.
      }
    };

    loadDemoVideos();
    loadWorkVideos();
    const refreshId = window.setInterval(() => {
      loadDemoVideos();
      loadWorkVideos();
    }, 10000);

    return () => {
      isMounted = false;
      window.clearInterval(refreshId);
    };
  }, []);

  return (
    <section id="davinci" className="relative py-28 bg-noir overflow-hidden" ref={ref}>
      <div className="section-divider mb-20 mx-auto max-w-5xl" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-dark/15 blur-[180px] pointer-events-none" />

      <motion.div
        ref={scrollRef}
        style={{
          rotateX: transforms.rotateX,
          rotateY: transforms.rotateY,
          scale: transforms.scale,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="font-body text-xs tracking-[0.3em] uppercase text-crimson mb-4 font-medium"
          >
            Deep Dive
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-bebas text-[clamp(2.5rem,6vw,5.5rem)] leading-none text-white tracking-wide mb-4"
          >
            DAVINCI <span className="text-blue">RESOLVE</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-body text-white/60 text-base max-w-2xl leading-relaxed"
          >
            Industry-standard post-production platform by Blackmagic Design. The same
            software trusted by Hollywood blockbusters, Netflix originals, and global
            broadcast networks — all in a single unified application.
          </motion.p>
        </div>

        {/* Core Modules */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="font-bebas text-2xl tracking-widest text-white/60 mb-6 uppercase">
            Core Modules
          </h3>
          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {modules.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`font-body text-xs font-semibold tracking-widest uppercase px-4 py-2 border transition-all duration-200 ${
                  activeModule === mod.id
                    ? 'border-blue bg-blue/15 text-white'
                    : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
                }`}
              >
                {mod.label}
              </button>
            ))}
          </div>
          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-6 border border-blue/20 bg-navy/40"
              style={{ borderLeftColor: active.color, borderLeftWidth: 3 }}
            >
              <h4
                className="font-bebas text-2xl tracking-widest mb-2"
                style={{ color: active.color }}
              >
                {active.label}
              </h4>
              <p className="font-body text-white/70 text-sm leading-relaxed">{active.desc}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="font-bebas text-2xl tracking-widest text-white/60 mb-6 uppercase">
            Key Features
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex flex-col items-center gap-2 p-4 border border-white/8 bg-navy/20 hover:border-blue/40 hover:bg-blue/5 transition-all duration-200 group"
                >
                  <Icon size={20} className="text-blue group-hover:text-blue" />
                  <span className="font-body text-[11px] text-white/60 text-center leading-tight tracking-wide">
                    {f.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Demo Videos */}
        {demoVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="mb-20"
          >
            <h3 className="font-bebas text-2xl tracking-widest text-white/60 mb-6 uppercase">
              Demo Videos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {demoVideos.map((v) => (
                <div key={v.fileName} className="group">
                  <div className="relative border border-white/10 bg-black group-hover:border-blue/40 transition-colors duration-300">
                    <div className="video-embed">
                      <video
                        src={v.src}
                        title={v.label}
                        controls
                        preload="metadata"
                        playsInline
                        className="rounded-none"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="font-body text-[10px] tracking-widest uppercase text-crimson border border-crimson/40 px-2 py-[2px]">
                      {v.tag}
                    </span>
                    <span className="font-body text-sm text-white/70">{v.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Work Videos */}
        {workVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.55 }}
            className="mb-20"
          >
            <h3 className="font-bebas text-2xl tracking-widest text-white/60 mb-6 uppercase">
              Work Videos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workVideos.map((v) => (
                <div key={v.fileName} className="group">
                  <div className="relative border border-white/10 bg-black group-hover:border-blue/40 transition-colors duration-300">
                    <div className="video-embed">
                      <video
                        src={v.src}
                        title={v.label}
                        controls
                        preload="metadata"
                        playsInline
                        className="rounded-none"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="font-body text-[10px] tracking-widest uppercase text-blue border border-blue/40 px-2 py-[2px]">
                      {v.tag}
                    </span>
                    <span className="font-body text-sm text-white/70">{v.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Why I Use It */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65 }}
          className="relative p-8 border border-crimson/20 bg-crimson/5"
        >
          <div className="absolute top-0 left-8 -translate-y-1/2 bg-noir px-3">
            <span className="font-bebas text-sm tracking-widest text-crimson uppercase">
              Why I Use It
            </span>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-1 min-h-[80px] bg-crimson flex-shrink-0 mt-1" />
            <p className="font-body text-white/70 text-base leading-relaxed italic">
              "DaVinci Resolve isn't just software — it's a complete cinematic universe in
              one application. From the moment I discovered it, I never looked back. The
              color science is unmatched, Fusion's node graph gives me infinite creative
              freedom, and Fairlight handles audio with the precision of a dedicated DAW.
              As a CS graduate, I'm drawn to its underlying technical architecture — the way
              it handles 32-bit float color processing and GPU-accelerated playback is
              genuinely impressive. It's the only tool I need."
              <span className="block mt-3 not-italic font-semibold text-white text-sm">
                — Ashish Dodiya
              </span>
            </p>
          </div>
        </motion.div>
      </div>
      </motion.div>
    </section>
  );
}
