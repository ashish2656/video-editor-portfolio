import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';

export function use3dScroll(config = {}) {
  const {
    rotateXRange = [0, -15],
    rotateYRange = [0, 8],
    scaleRange = [1, 0.92],
    yRange = [0, 120],
    opacityRange = [1, 0],
    offset = ['start start', 'end start'],
  } = config;

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });

  const rotateX = useTransform(scrollYProgress, [0, 1], rotateXRange);
  const rotateY = useTransform(scrollYProgress, [0, 1], rotateYRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const opacity = useTransform(scrollYProgress, [0, 1], opacityRange);

  return {
    ref,
    transforms: {
      rotateX,
      rotateY,
      scale,
      y,
      opacity,
    },
  };
}
