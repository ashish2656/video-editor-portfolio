'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { use3dScroll } from '@/hooks/use3dScroll';

const tags = [
  'CS Graduate',
  'DaVinci Resolve',
  'Motion Graphics',
  'Color Grading',
  'Audio Design',
  'Visual Storytelling',
  'Post-Production',
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const { ref: scrollRef, transforms } = use3dScroll({
    rotateXRange: [0, -8],
    rotateYRange: [0, -5],
    scaleRange: [1, 0.95],
    yRange: [0, 80],
    opacityRange: [1, 0.8],
    offset: ['start center', 'end center'],
  });

  return (
    <section id="about" className="relative py-28 bg-noir overflow-hidden">
      <div className="section-divider mb-20 mx-auto max-w-5xl" />

      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-dark/10 blur-[150px] pointer-events-none" />

      <motion.div
        ref={scrollRef}
        style={{
          rotateX: transforms.rotateX,
          rotateY: transforms.rotateY,
          scale: transforms.scale,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          ref={ref}
          className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center"
        >
        {/* Left: Photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] max-w-sm mx-auto">
            {/* Red border frame */}
            <div className="absolute -inset-3 border border-crimson/60" />
            <div className="absolute -inset-6 border border-crimson/20" />
            <div className="w-full h-full bg-navy overflow-hidden relative">
              <img
                src="https://images.pexels.com/photos/3760316/pexels-photo-3760316.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Ashish Dodiya — Video Editor"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            {/* Corner accents */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-crimson" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-crimson" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-crimson" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-crimson" />
          </div>
          {/* Experience badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute -bottom-6 -right-4 bg-crimson px-5 py-3 hidden md:block"
          >
            <p className="font-bebas text-2xl text-white leading-none">5+</p>
            <p className="font-body text-[10px] text-white/80 tracking-widest uppercase">Years Editing</p>
          </motion.div>
        </motion.div>

        {/* Right: Text content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-crimson mb-4 font-medium">
            About Me
          </p>
          <h2 className="font-bebas text-[clamp(3rem,6vw,5rem)] leading-none text-white mb-6 tracking-wide">
            WHO AM <span className="text-blue">I</span>
          </h2>
          <div className="w-16 h-[2px] bg-crimson mb-6" />
          <p className="font-body text-white/70 text-base leading-relaxed mb-4">
            Ashish Dodiya is a Computer Science graduate turned professional video editor.
            With a foundation in programming and a passion for visual storytelling, he bridges
            technical precision with cinematic artistry.
          </p>
          <p className="font-body text-white/70 text-base leading-relaxed mb-8">
            Specializing in post-production, motion graphics, color theory, audio mixing,
            and narrative construction, Ashish transforms raw footage into compelling visual
            experiences. His CS background gives him a unique edge — from scripting automation
            pipelines to understanding the math behind color science.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.4 }}
                className="px-3 py-1 border border-blue/40 text-blue font-body text-xs tracking-widest uppercase hover:border-blue hover:bg-blue/10 transition-all duration-200"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
      </motion.div>
    </section>
  );
}
