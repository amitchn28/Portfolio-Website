import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { Login } from './components/Login';
import { Layout, TabKey } from './components/Layout';
import { Loader2 } from 'lucide-react';

// Views
import { OverviewView } from './views/OverviewView';
import { ProfileView } from './views/ProfileView';
import { AboutView } from './views/AboutView';
import { EducationView } from './views/EducationView';
import { SkillsView } from './views/SkillsView';
import { ProjectsView } from './views/ProjectsView';
import { ExperienceView } from './views/ExperienceView';
import { CertificationsView } from './views/CertificationsView';
import { AchievementsView } from './views/AchievementsView';
import { ResumeView } from './views/ResumeView';
import { ContactView } from './views/ContactView';
import { SocialsView } from './views/SocialsView';
import { BlogView } from './views/BlogView';
import { AppearanceView } from './views/AppearanceView';
import { SeoView } from './views/SeoView';
import { AnalyticsView } from './views/AnalyticsView';
import { AccountView } from './views/AccountView';

const AdminApp: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0D10] flex flex-col items-center justify-center text-[#A1AAB5]">
        <div className="mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#13171D] border border-[#29313B] flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-[#8792FF] animate-spin" />
          </div>
        </div>
        <div className="text-sm font-semibold tracking-tight text-[#F3F5F7]">Amit Chauhan CMS</div>
        <div className="text-xs text-[#A1AAB5] font-mono mt-1">Verifying admin session...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView onNavigate={(tab) => setActiveTab(tab as TabKey)} />;
      case 'profile':
        return <ProfileView />;
      case 'about':
        return <AboutView />;
      case 'education':
        return <EducationView />;
      case 'skills':
        return <SkillsView />;
      case 'projects':
        return <ProjectsView />;
      case 'experience':
        return <ExperienceView />;
      case 'certifications':
        return <CertificationsView />;
      case 'achievements':
        return <AchievementsView />;
      case 'resume':
        return <ResumeView />;
      case 'contact':
        return <ContactView />;
      case 'socials':
        return <SocialsView />;
      case 'blog':
        return <BlogView />;
      case 'appearance':
        return <AppearanceView />;
      case 'seo':
        return <SeoView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'account':
        return <AccountView />;
      default:
        return <OverviewView onNavigate={(tab) => setActiveTab(tab as TabKey)} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderActiveView()}
    </Layout>
  );
};

export const App: React.FC = () => {
  return (
    <ToastProvider>
      <AuthProvider>
        <AdminApp />
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;
