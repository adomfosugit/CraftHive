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
        mediaSrc="/CraftHive.png"
        title="Preserve what your walls deserve"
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
