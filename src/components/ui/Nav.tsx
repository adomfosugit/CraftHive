'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 transition-all duration-500 ${
          scrolled
            ? 'bg-ink/90 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <a
          href="#home"
          className="font-display text-2xl md:text-3xl text-ivory tracking-wide"
        >
          Maison<span className="text-gold italic"> Frame</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-xs tracking-[0.18em] uppercase text-ivory-dim hover:text-gold transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#preview"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/40 text-gold font-body text-xs tracking-widest uppercase hover:bg-gold/10 transition-all duration-300"
          >
            Frame Preview
          </a>
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-ivory"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-6 text-ivory-dim hover:text-ivory"
            >
              <X size={24} />
            </button>
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-display text-4xl text-ivory hover:text-gold transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#preview"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.07 }}
              className="mt-4 px-8 py-3 rounded-full bg-gold text-ink font-body text-sm tracking-widest uppercase font-semibold"
            >
              Frame Preview
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
