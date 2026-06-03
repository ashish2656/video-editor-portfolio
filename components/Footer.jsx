'use client';

import { motion } from 'framer-motion';

const navLinks = ['Home', 'About', 'Skills', 'DaVinci', 'Work', 'Contact'];
const hrefMap = {
  Home: '#home', About: '#about', Skills: '#skills',
  DaVinci: '#davinci', Work: '#work', Contact: '#contact',
};

export default function Footer() {
  const scrollTo = (section) => {
    document.querySelector(hrefMap[section])?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-noir py-12 overflow-hidden">
      <div className="section-divider mb-0 absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <motion.p
          whileHover={{ scale: 1.03 }}
          className="font-bebas text-xl tracking-widest text-white"
        >
          ASHISH DODIYA<span className="text-crimson">.</span>
        </motion.p>

        {/* Nav */}
        <ul className="flex flex-wrap justify-center gap-6">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="font-body text-xs tracking-widest uppercase text-white/40 hover:text-white transition-colors"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="text-right">
          <p className="font-body text-xs text-white/30">
            © 2025 Ashish Dodiya. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/20 mt-1 italic">
            Built with passion &amp; precision
          </p>
        </div>
      </div>
    </footer>
  );
}
