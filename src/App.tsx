import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CodingProfilesSection } from './components/CodingProfilesSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { NithinkSection } from './components/NithinkSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ContactTopic } from './config/portfolio';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return localStorage.getItem('nithink-theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [selectedContactTopic, setSelectedContactTopic] =
    useState<ContactTopic>('NITHINK SOFTWARE');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem('nithink-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#090B0E' : '#FAFAFA');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-[#0F1419] transition-colors duration-200 dark:bg-[#090B0E] dark:text-[#F4F5F7]">
        {/* Accessible skip link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-orange-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>

        <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

        <main id="main-content">
          <Hero />
          <AboutSection />
          <NithinkSection onSelectContactTopic={setSelectedContactTopic} />
          <ProjectsSection onSelectContactTopic={setSelectedContactTopic} />
          <SkillsSection />
          <CodingProfilesSection />
          <EducationSection />
          <ContactSection
            selectedTopic={selectedContactTopic}
            onTopicChange={setSelectedContactTopic}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
