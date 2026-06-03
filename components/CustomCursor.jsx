'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleHover = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isInteractive = ['a', 'button', 'input', 'textarea'].includes(tag) ||
        e.target.closest('a') ||
        e.target.closest('button');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleHover);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  useEffect(() => {
    let animFrame;
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      setTrail((prev) => ({
        x: lerp(prev.x, pos.x, 0.12),
        y: lerp(prev.y, pos.y, 0.12),
      }));
      animFrame = requestAnimationFrame(animate);
    };
    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, [pos]);

  return (
    <>
      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] rounded-full"
        style={{
          x: pos.x - 5,
          y: pos.y - 5,
          width: 10,
          height: 10,
          backgroundColor: '#DC2626',
        }}
        animate={{ scale: isHovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998] rounded-full border border-crimson"
        style={{
          x: trail.x - 16,
          y: trail.y - 16,
          width: 32,
          height: 32,
          borderColor: '#DC2626',
          opacity: 0.6,
        }}
        animate={{ scale: isHovering ? 1.8 : 1, opacity: isHovering ? 0.4 : 0.6 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
