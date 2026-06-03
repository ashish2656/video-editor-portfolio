'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence, LayoutGroup } from 'framer-motion';
import { use3dScroll } from '@/hooks/use3dScroll';
import { Play, ExternalLink } from 'lucide-react';

const filters = ['All', 'Motion Graphics', 'Color Grading', 'Short Film', 'Commercial'];

const projects = [
  {
    id: 1,
    title: 'Neon City Reels',
    category: 'Motion Graphics',
    tags: ['Motion Graphics', 'VFX'],
    desc: 'Animated city-scape sequence blending 2D motion design with live footage. Created in DaVinci Resolve Fusion.',
    img: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2024',
  },
  {
    id: 2,
    title: 'Golden Hour Grade',
    category: 'Color Grading',
    tags: ['Color Grading'],
    desc: 'Full cinematic color grade for a short film shot on BRAW. Warm tones, filmic contrast, and custom LUT design.',
    img: 'https://images.pexels.com/photos/1237119/pexels-photo-1237119.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2024',
  },
  {
    id: 3,
    title: 'Echoes — Short Film',
    category: 'Short Film',
    tags: ['Short Film', 'Color Grading'],
    desc: 'Full post-production pipeline for a 12-minute drama short. Edit, color, audio mix, and final delivery.',
    img: 'https://images.pexels.com/photos/274937/pexels-photo-274937.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 4,
    title: 'Product Launch Reel',
    category: 'Commercial',
    tags: ['Commercial', 'Motion Graphics'],
    desc: 'High-energy product reveal for a tech brand. Fast-cut editing, kinetic typography, and custom sound design.',
    img: 'https://images.pexels.com/photos/2882630/pexels-photo-2882630.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 5,
    title: 'Particle Dreams',
    category: 'Motion Graphics',
    tags: ['Motion Graphics'],
    desc: 'Abstract particle-driven opener built entirely in Fusion. Procedural nodes, no third-party plugins.',
    img: 'https://images.pexels.com/photos/924824/pexels-photo-924824.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2024',
  },
  {
    id: 6,
    title: 'Blue Period — Music Video',
    category: 'Short Film',
    tags: ['Short Film', 'Color Grading'],
    desc: 'Desaturated cold grade for an indie music video. Primary corrections, power windows, and moody vignette work.',
    img: 'https://images.pexels.com/photos/1563256/pexels-photo-1563256.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
];

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setTilt({
      x: ((e.clientY - cy) / (rect.height / 2)) * -8,
      y: ((e.clientX - cx) / (rect.width / 2)) * 8,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
    >
      <motion.div
        animate={{ rotateX: hovered ? tilt.x : 0, rotateY: hovered ? tilt.y : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="group relative border border-white/8 hover:border-blue/40 bg-navy/20 overflow-hidden transition-colors duration-300"
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden aspect-video">
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          {/* Hover overlay */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70"
              >
                <p className="font-body text-sm text-white/80 text-center px-4 leading-relaxed">
                  {project.desc}
                </p>
                <button className="flex items-center gap-2 px-5 py-2 bg-crimson text-white font-body text-xs font-semibold tracking-widest uppercase hover:bg-crimson-light transition-colors">
                  <Play size={12} />
                  Watch
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Year badge */}
          <div className="absolute top-3 right-3 bg-black/70 border border-white/10 px-2 py-1">
            <span className="font-body text-[10px] text-white/60">{project.year}</span>
          </div>
        </div>
        {/* Info */}
        <div className="p-4">
          <h3 className="font-bebas text-xl tracking-widest text-white mb-1">{project.title}</h3>
          <div className="flex flex-wrap gap-1">
            {project.tags.map((t) => (
              <span key={t} className="font-body text-[10px] tracking-wider uppercase text-blue border border-blue/30 px-2 py-[2px]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState('All');

  const { ref: scrollRef, transforms } = use3dScroll({
    rotateXRange: [0, -9],
    rotateYRange: [0, -4],
    scaleRange: [1, 0.96],
    yRange: [0, 70],
    opacityRange: [1, 0.88],
    offset: ['start center', 'end center'],
  });

  const filtered = active === 'All' ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <section id="work" className="relative py-28 bg-noir overflow-hidden">
      <div className="section-divider mb-20 mx-auto max-w-5xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-crimson/8 blur-[150px] pointer-events-none" />

      <motion.div
        ref={scrollRef}
        style={{
          rotateX: transforms.rotateX,
          rotateY: transforms.rotateY,
          scale: transforms.scale,
          transformStyle: 'preserve-3d',
        }}
      >
        <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="font-body text-xs tracking-[0.3em] uppercase text-crimson mb-4 font-medium"
          >
            Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-bebas text-[clamp(3rem,7vw,6rem)] leading-none text-white tracking-wide"
          >
            MY <span className="text-blue">WORK</span>
          </motion.h2>
        </div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`font-body text-xs font-semibold tracking-widest uppercase px-4 py-2 border transition-all duration-200 ${
                active === f
                  ? 'border-crimson bg-crimson/15 text-white'
                  : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <LayoutGroup>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
        </div>
      </motion.div>
    </section>
  );
}
