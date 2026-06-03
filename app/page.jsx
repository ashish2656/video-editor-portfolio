import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import DaVinciSection from '@/components/DaVinciSection';
import PortfolioSection from '@/components/PortfolioSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import { getDemoVideos } from '@/lib/demoVideos';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const demoVideos = await getDemoVideos();

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <DaVinciSection initialDemoVideos={demoVideos} />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
