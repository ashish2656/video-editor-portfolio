'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { use3dScroll } from '@/hooks/use3dScroll';
import { Instagram, Linkedin, Mail, Send, CheckCircle, MessageCircle } from 'lucide-react';

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:ashishdodiya5151@gmail.com' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/919601452032' },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { ref: scrollRef, transforms } = use3dScroll({
    rotateXRange: [0, -6],
    rotateYRange: [0, 3],
    scaleRange: [1, 0.98],
    yRange: [0, 40],
    opacityRange: [1, 0.92],
    offset: ['start center', 'end center'],
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...form }).toString(),
      });

      if (response.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', message: '' });
      } else {
        console.error('Form submission error:', response.status);
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-noir">
      <div className="section-divider mb-20 mx-auto max-w-5xl" />

      {/* Animated gradient pulse */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, rgba(220,38,38,0.1) 50%, transparent 70%)',
          }}
        />
      </div>

      <motion.div
        ref={scrollRef}
        style={{
          rotateX: transforms.rotateX,
          rotateY: transforms.rotateY,
          scale: transforms.scale,
          transformStyle: 'preserve-3d',
        }}
      >
        <div ref={ref} className="relative max-w-3xl mx-auto px-6 text-center">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="font-body text-xs tracking-[0.3em] uppercase text-crimson mb-4 font-medium"
        >
          Get In Touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-bebas text-[clamp(2.2rem,6vw,5rem)] leading-none text-white tracking-wide mb-4"
        >
          LET'S CREATE SOMETHING{' '}
          <span className="text-crimson glow-red">CINEMATIC</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="font-body text-white/60 text-base mb-12"
        >
          Have a project in mind? Let's talk about bringing your vision to life.
        </motion.p>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-16">
              <CheckCircle size={48} className="text-blue" />
              <p className="font-bebas text-3xl tracking-widest text-white">Message Sent!</p>
              <p className="font-body text-white/60 text-sm">I'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
              <input type="hidden" name="form-name" value="contact" />
              <p style={{ display: 'none' }}>
                <label>Don't fill this out: <input name="bot-field" /></label>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-white/50 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-navy/40 border border-white/10 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-blue/60 placeholder:text-white/25 transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-white/50 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-navy/40 border border-white/10 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-blue/60 placeholder:text-white/25 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block font-body text-xs tracking-widest uppercase text-white/50 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-navy/40 border border-white/10 text-white font-body text-sm px-4 py-3 focus:outline-none focus:border-blue/60 placeholder:text-white/25 transition-colors resize-none"
                />
              </div>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 w-full bg-crimson text-white font-body font-semibold text-sm tracking-widest uppercase py-4 hover:bg-crimson-light transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>
                    <Send size={14} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-5 mt-14"
        >
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="group p-3 border border-blue/20 text-blue hover:border-crimson hover:text-crimson transition-all duration-200 hover:bg-crimson/10"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <p className="font-body text-white/60 text-sm mb-2">
            📧 Email: <a href="mailto:ashishdodiya5151@gmail.com" className="text-blue hover:text-crimson transition-colors">ashishdodiya5151@gmail.com</a>
          </p>
          <p className="font-body text-white/60 text-sm">
            📱 WhatsApp only: <a href="https://wa.me/919601452032" className="text-blue hover:text-crimson transition-colors">+91 9601452032</a>
          </p>
        </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
