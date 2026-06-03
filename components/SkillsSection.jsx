'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { use3dScroll } from '@/hooks/use3dScroll';
import {
  Scissors,
  Layers,
  Palette,
  Music,
  Monitor,
  Zap,
  Film,
  Type,
} from 'lucide-react';

const skills = [
  {
    icon: Scissors,
    title: 'Video Editing',
    desc: 'Precision cutting, pacing, and narrative arc construction for compelling stories.',
  },
  {
    icon: Layers,
    title: 'Motion Graphics & VFX',
    desc: 'Node-based compositing, animated titles, and particle-driven visual effects.',
  },
  {
    icon: Palette,
    title: 'Color Grading',
    desc: 'Primary/secondary corrections, LUT creation, and cinematic color science.',
  },
  {
    icon: Music,
    title: 'Audio Mixing',
    desc: 'Sound design, dialogue cleanup, music sync, and immersive audio landscapes.',
  },
  {
    icon: Monitor,
    title: 'DaVinci Resolve',
    desc: 'Expert-level proficiency across Cut, Edit, Fusion, Color, Fairlight, and Deliver.',
  },
  {
    icon: Zap,
    title: 'Transitions & VFX',
    desc: 'Custom transitions, optical flow retiming, and seamless visual continuity.',
  },
  {
    icon: Film,
    title: 'Storytelling & Pacing',
    desc: 'Rhythmic editing that drives emotional impact and audience engagement.',
  },
  {
    icon: Type,
    title: 'Titles & Lower Thirds',
    desc: 'Animated typography, kinetic text, and broadcast-ready lower third packages.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const { ref: scrollRef, transforms } = use3dScroll({
    rotateXRange: [0, -10],
    rotateYRange: [0, 6],
    scaleRange: [1, 0.94],
    yRange: [0, 100],
    opacityRange: [1, 0.85],
    offset: ['start center', 'end center'],
  });

  return (
    <section id="skills" className="relative py-28 bg-noir overflow-hidden">
      <div className="section-divider mb-20 mx-auto max-w-5xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-blue-dark/10 blur-[160px] pointer-events-none" />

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
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="font-body text-xs tracking-[0.3em] uppercase text-crimson mb-4 font-medium"
          >
            What I Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-bebas text-[clamp(3rem,7vw,6rem)] leading-none text-white tracking-wide"
          >
            SKILLS &amp; <span className="text-blue">EXPERTISE</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative p-6 border border-white/8 bg-navy/30 card-glow transition-all duration-300 hover:border-blue/40"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="mb-4 inline-flex p-3 border border-blue/20 bg-blue/5 group-hover:border-blue/50 group-hover:bg-blue/10 transition-all duration-300">
                  <Icon size={22} className="text-blue" />
                </div>
                <h3 className="font-bebas text-xl tracking-widest text-white mb-2">
                  {skill.title}
                </h3>
                <p className="font-body text-sm text-white/55 leading-relaxed">
                  {skill.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      </motion.div>
    </section>
  );
}
