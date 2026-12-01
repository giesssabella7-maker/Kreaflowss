import AboutSection from './components/AboutSection';
import ContactFooter from './components/ContactFooter';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import SkillsSection from './components/SkillsSection';
import WorksSection from './components/WorksSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9FA] text-[#1F151A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorksSection />
      </main>
      <ContactFooter />
    </div>
  );
}
