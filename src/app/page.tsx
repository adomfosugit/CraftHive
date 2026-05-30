import Nav from '@/components/ui/Nav';
import Footer from '@/components/ui/Footer';
import ScrollExpandHero from '@/components/blocks/ScrollExpandHero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import FramingPreview from '@/components/sections/FramingPreview';
import Portfolio from '@/components/sections/Portfolio';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Nav />

      {/* Hero with scroll-expand */}
      <ScrollExpandHero
        mediaSrc="https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?auto=format&fit=crop&w=1400&q=80"
        bgImageSrc="https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?auto=format&fit=crop&w=1920&q=80"
        title="Preserve what your walls deserve"
        subtitle="Luxury art framing · Museum-grade craft"
        scrollToExpand="Scroll to discover"
      >
        {/* Content revealed after hero expands */}
        <div id="home" />
      </ScrollExpandHero>

      <About />
      <Services />
      <FramingPreview />
      <Portfolio />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
