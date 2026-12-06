import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Profiles } from './components/Profiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import {
  portfolioApi,
  FALLBACK_PROFILE,
  FALLBACK_EDUCATION,
  FALLBACK_SKILLS,
  FALLBACK_PROJECTS,
  FALLBACK_SOCIALS,
} from './services/api';

const PortfolioInner: React.FC = () => {
  const { siteSettings } = useTheme();
  const [profile, setProfile] = useState<any>(() => {
    try {
      const cached = localStorage.getItem('amit_cached_profile');
      if (cached) return JSON.parse(cached);
    } catch {}
    return FALLBACK_PROFILE;
  });
  const [education, setEducation] = useState<any[]>(FALLBACK_EDUCATION);
  const [skills, setSkills] = useState<any[]>(FALLBACK_SKILLS);
  const [projects, setProjects] = useState<any[]>(FALLBACK_PROJECTS);
  const [socials, setSocials] = useState<any[]>(FALLBACK_SOCIALS);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    portfolioApi.recordEvent('PAGE_VIEW', '/');

    async function loadPortfolioData() {
      try {
        const [profData, eduData, skillsData, projData, socData] = await Promise.allSettled([
          portfolioApi.getProfile(),
          portfolioApi.getEducation(),
          portfolioApi.getSkills(),
          portfolioApi.getProjects(),
          portfolioApi.getSocialLinks(),
        ]);

        if (profData.status === 'fulfilled' && profData.value) {
          setProfile(profData.value);
          try {
            localStorage.setItem('amit_cached_profile', JSON.stringify(profData.value));
          } catch {}
        }
        if (eduData.status === 'fulfilled' && Array.isArray(eduData.value) && eduData.value.length > 0) {
          setEducation(eduData.value);
        }
        if (skillsData.status === 'fulfilled' && Array.isArray(skillsData.value) && skillsData.value.length > 0) {
          const val = skillsData.value as any;
          if (val[0]?.skills) {
            const flattened: any[] = [];
            val.forEach((catGroup: any) => {
              (catGroup.skills || []).forEach((s: any) => {
                flattened.push({
                  ...s,
                  category: catGroup.name,
                });
              });
            });
            if (flattened.length > 0) setSkills(flattened);
          } else {
            setSkills(val);
          }
        }
        if (projData.status === 'fulfilled' && Array.isArray(projData.value) && projData.value.length > 0) {
          setProjects(projData.value);
        }
        if (socData.status === 'fulfilled' && Array.isArray(socData.value) && socData.value.length > 0) {
          setSocials(socData.value);
        }
      } catch (err) {
        console.warn('API sync fallback active:', err);
      }
    }

    loadPortfolioData();
  }, []);

  const isMaintenance = Boolean(siteSettings?.isMaintenance);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-[var(--color-accent)] selection:text-[var(--color-accent-ink)]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-accent)] focus:text-[var(--color-accent-ink)] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Maintenance Mode Notice Banner (Pinned top, zero overlap with Navbar) */}
      {isMaintenance && (
        <div
          role="status"
          className="fixed top-0 inset-x-0 z-[60] h-9 bg-amber-500 text-slate-950 px-4 flex items-center justify-center text-xs font-medium tracking-wide border-b border-amber-600/30"
        >
          <span className="truncate">Maintenance notice: Scheduled portfolio updates are in progress.</span>
        </div>
      )}

      {/* Clean Sticky Navigation */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content" className={isMaintenance ? 'pt-9' : ''}>
        <Hero profileData={profile} onOpenResume={() => setResumeOpen(true)} socialsList={socials} />
        <Projects projectsList={projects} />
        <About profileData={profile} />
        <Skills skillsList={skills} />
        <Education educationList={education} />
        <Profiles profileData={profile} socialsList={socials} />
        <Contact />
      </main>

      <Footer profileData={profile} socialsList={socials} />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeUrl={profile?.resumeUrl}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioInner />
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
