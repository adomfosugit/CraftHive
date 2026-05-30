'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Frame, Wrench, Building2, Compass } from 'lucide-react';

const services = [
  {
    icon: Frame,
    num: '01',
    title: 'Custom Framing',
    desc: 'Museum-grade frames, mount boards, UV-protective glass options, and luxury finishing tailored to every artwork—from watercolours to large-format photography.',
    accent: 'Frame from GHS 450',
  },
  {
    icon: Wrench,
    num: '02',
    title: 'Art Restoration',
    desc: 'Careful preservation for aged, water-damaged, or sentimentally precious works. We stabilise, clean, and revive with archival materials.',
    accent: 'Free assessment',
  },
  {
    icon: Building2,
    num: '03',
    title: 'Corporate Installations',
    desc: 'Gallery-level presentation for hotels, offices, and curated interiors. We handle curation, framing, delivery, and white-glove installation.',
    accent: 'Bespoke quotes',
  },
  {
    icon: Compass,
    num: '04',
    title: 'Gallery Consultation',
    desc: 'Curation and placement support for private collectors, residential spaces, and commercial environments. We help your art tell a coherent story.',
    accent: 'Book a session',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-24 md:py-40 px-6 md:px-16 border-t border-white/5">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <p className="text-gold font-body text-xs tracking-[0.25em] uppercase mb-4">What we do</p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory leading-[0.9]">
              Services
              <br />
              <em>& craft</em>
            </h2>
          </div>
          <p className="font-body text-ivory-dim text-base md:text-lg max-w-md leading-relaxed">
            Every service is guided by the same principle: the frame should serve the artwork, never compete with it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <motion.article
              key={s.num}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.07] hover:border-gold/30 rounded-3xl p-8 transition-all duration-500 cursor-default overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/5 to-transparent rounded-3xl" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <span className="font-display text-gold/40 text-4xl">{s.num}</span>
                  <s.icon className="text-gold/50 group-hover:text-gold transition-colors duration-300" size={22} />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-ivory mb-4">{s.title}</h3>
                <p className="font-body text-ivory-dim text-sm leading-relaxed mb-6">{s.desc}</p>
                <span className="font-body text-xs text-gold tracking-widest uppercase">{s.accent} →</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
