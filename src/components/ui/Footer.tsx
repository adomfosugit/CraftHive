export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#home" className="font-display text-2xl text-ivory">
          Maison<span className="text-gold italic"> Frame</span>
        </a>
        <p className="font-body text-ivory-dim/40 text-xs text-center">
          © {new Date().getFullYear()} Maison Frame Studio. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Instagram'].map((l) => (
            <a key={l} href="#" className="font-body text-xs text-ivory-dim/40 hover:text-gold transition-colors tracking-wider uppercase">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
