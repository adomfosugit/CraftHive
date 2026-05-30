'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="py-24 md:py-40 px-6 md:px-16 border-t border-white/5">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-gold font-body text-xs tracking-[0.25em] uppercase mb-4">Contact</p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory leading-[0.9]">
            Start with an artwork.
            <br />
            <em>Leave with a statement.</em>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl text-ivory mb-4">Visit the Studio</h3>
              <p className="font-body text-ivory-dim leading-relaxed">
                Our studio is open by appointment. We invite you to bring your artwork in person for a hands-on consultation.
              </p>
            </div>

            {[
              { icon: MapPin, label: 'Location', value: 'Gallery Quarter, Accra, Ghana' },
              { icon: Phone, label: 'Phone', value: '+233 24 000 0000' },
              { icon: Mail, label: 'Email', value: 'hello@maisonframe.com' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                  <item.icon size={16} className="text-gold" />
                </div>
                <div>
                  <p className="font-body text-ivory-dim/50 text-xs tracking-widest uppercase mb-0.5">{item.label}</p>
                  <p className="font-body text-ivory text-sm">{item.value}</p>
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-white/[0.07]">
              <p className="font-body text-ivory-dim/40 text-xs tracking-widest uppercase mb-3">Studio Hours</p>
              <div className="space-y-1 font-body text-sm text-ivory-dim">
                <p>Mon – Fri &nbsp;&nbsp;9:00am – 6:00pm</p>
                <p>Saturday &nbsp;10:00am – 4:00pm</p>
                <p className="text-ivory-dim/40">Sunday — Closed</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8"
          >
            <h3 className="font-display text-2xl text-ivory mb-6">Send a Message</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  className="bg-white/[0.04] border border-white/[0.09] rounded-2xl px-4 py-4 font-body text-ivory text-sm placeholder:text-ivory-dim/30 focus:outline-none focus:border-gold/40 transition-colors"
                  placeholder="First name"
                />
                <input
                  className="bg-white/[0.04] border border-white/[0.09] rounded-2xl px-4 py-4 font-body text-ivory text-sm placeholder:text-ivory-dim/30 focus:outline-none focus:border-gold/40 transition-colors"
                  placeholder="Last name"
                />
              </div>
              <input
                className="w-full bg-white/[0.04] border border-white/[0.09] rounded-2xl px-4 py-4 font-body text-ivory text-sm placeholder:text-ivory-dim/30 focus:outline-none focus:border-gold/40 transition-colors"
                placeholder="Email address"
              />
              <input
                className="w-full bg-white/[0.04] border border-white/[0.09] rounded-2xl px-4 py-4 font-body text-ivory text-sm placeholder:text-ivory-dim/30 focus:outline-none focus:border-gold/40 transition-colors"
                placeholder="Phone number (optional)"
              />
              <select className="w-full bg-white/[0.04] border border-white/[0.09] rounded-2xl px-4 py-4 font-body text-ivory-dim text-sm focus:outline-none focus:border-gold/40 transition-colors appearance-none">
                <option value="">Service of interest</option>
                <option>Custom Framing</option>
                <option>Art Restoration</option>
                <option>Corporate Installation</option>
                <option>Gallery Consultation</option>
              </select>
              <textarea
                className="w-full bg-white/[0.04] border border-white/[0.09] rounded-2xl px-4 py-4 font-body text-ivory text-sm placeholder:text-ivory-dim/30 focus:outline-none focus:border-gold/40 transition-colors min-h-[120px] resize-none"
                placeholder="Tell us about your artwork, its size, and what you have in mind..."
              />
              <button className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gold text-ink font-body text-sm tracking-widest uppercase font-semibold hover:bg-gold/90 transition-colors">
                Send Message <ArrowRight size={16} />
              </button>
            </div>
            <p className="font-body text-ivory-dim/30 text-xs text-center mt-4">
              We reply within 24 hours, usually much sooner.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
