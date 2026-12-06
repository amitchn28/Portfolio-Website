import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../services/api';
import { getAssetUrl } from '../utils/assetUrl';
import {
  LayoutDashboard,
  User,
  FileText,
  GraduationCap,
  Wrench,
  FolderGit2,
  Briefcase,
  Award,
  Trophy,
  FileDown,
  Mail,
  Share2,
  BookOpen,
  Palette,
  Search as SearchIcon,
  BarChart3,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Database,
  ChevronRight,
} from 'lucide-react';

export type TabKey =
  | 'overview'
  | 'profile'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'certifications'
  | 'achievements'
  | 'resume'
  | 'contact'
  | 'socials'
  | 'blog'
  | 'appearance'
  | 'seo'
  | 'analytics'
  | 'account';

interface LayoutProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  children: React.ReactNode;
}

interface NavItem {
  id: TabKey;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: number;
  badgeLabel?: string;
}

export const Layout: React.FC<LayoutProps> = ({ activeTab, onTabChange, children }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [searchFilter, setSearchFilter] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchBadge = async () => {
      try {
        const stats = await adminApi.getDashboardOverview();
        if (stats && typeof stats.unreadMessages === 'number') {
          setUnreadCount(stats.unreadMessages);
        }
      } catch {
        // silent fallback
      }
    };

    const fetchAvatar = async () => {
      try {
        const prof = await adminApi.getProfile();
        if (prof?.avatarUrl) {
          setAvatarUrl(getAssetUrl(prof.avatarUrl));
        }
      } catch {
        // silent fallback
      }
    };

    fetchBadge();
    fetchAvatar();
    const interval = setInterval(fetchBadge, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems: { group: string; items: NavItem[] }[] = [
    {
      group: 'Core Content',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'about', label: 'About Narrative', icon: FileText },
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'skills', label: 'Skills Matrix', icon: Wrench },
        { id: 'projects', label: 'Projects & Flagship', icon: FolderGit2 },
      ],
    },
    {
      group: 'Credentials',
      items: [
        { id: 'experience', label: 'Experience', icon: Briefcase, badgeLabel: '0 Active' },
        { id: 'certifications', label: 'Certifications', icon: Award },
        { id: 'achievements', label: 'Achievements', icon: Trophy },
        { id: 'resume', label: 'Resume Files', icon: FileDown },
      ],
    },
    {
      group: 'Engagement',
      items: [
        { id: 'contact', label: 'Messages', icon: Mail, badge: unreadCount },
        { id: 'socials', label: 'Social Profiles', icon: Share2 },
        { id: 'blog', label: 'Blog & Articles', icon: BookOpen },
      ],
    },
    {
      group: 'System',
      items: [
        { id: 'appearance', label: 'Appearance & Fonts', icon: Palette },
        { id: 'seo', label: 'SEO Metadata', icon: SearchIcon },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'account', label: 'Account & Security', icon: ShieldCheck },
      ],
    },
  ];

  const currentItem = navItems.flatMap((g) => g.items).find((i) => i.id === activeTab);

  return (
    <div className="flex h-screen bg-[#0B0D10] text-[#F3F5F7] overflow-hidden font-sans">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col bg-[#101318] border-r border-[#29313B] transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-64'
        } ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-[#29313B]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-lg bg-[#1A2028] border border-[#29313B] flex items-center justify-center text-[#8792FF] font-display font-bold text-xs shrink-0">
              AC
            </div>
            {!collapsed && (
              <div className="truncate flex items-center gap-2">
                <span className="font-display font-semibold text-sm text-[#F3F5F7] truncate">
                  Amit Chauhan
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1A2028] text-[#A1AAB5] border border-[#29313B]">
                  CMS
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 text-[#A1AAB5] hover:text-[#F3F5F7] rounded-md hover:bg-[#1A2028]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Input */}
        {!collapsed && (
          <div className="px-3 pt-3">
            <div className="relative">
              <SearchIcon className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#A1AAB5]" />
              <input
                type="text"
                placeholder="Jump to view..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full bg-[#13171D] border border-[#29313B] rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-[#F3F5F7] placeholder:text-[#A1AAB5]/60 focus:outline-none focus:border-[#8792FF] transition-colors"
              />
            </div>
          </div>
        )}

        {/* Navigation Groups */}
        <nav aria-label="CMS Navigation" className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
          {navItems.map((group, gIdx) => {
            const filteredItems = group.items.filter((item) =>
              item.label.toLowerCase().includes(searchFilter.toLowerCase())
            );
            if (filteredItems.length === 0) return null;

            return (
              <div key={gIdx} className="space-y-1">
                {!collapsed && (
                  <div className="px-2.5 text-[10px] font-mono uppercase tracking-wider text-[#A1AAB5]/70">
                    {group.group}
                  </div>
                )}
                <div className="space-y-0.5">
                  {filteredItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onTabChange(item.id);
                          setSidebarOpen(false);
                        }}
                        title={collapsed ? item.label : undefined}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#1A2028] text-[#F3F5F7] font-medium border border-[#29313B]'
                            : 'text-[#A1AAB5] hover:text-[#F3F5F7] hover:bg-[#13171D] border border-transparent'
                        } ${collapsed ? 'justify-center px-0' : ''}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#8792FF]' : 'text-[#A1AAB5]'
                            }`}
                          />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </div>
                        {!collapsed && (
                          <div className="flex items-center gap-1.5">
                            {item.badge !== undefined && item.badge > 0 && (
                              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#8792FF] text-[#0B0D10]">
                                {item.badge}
                              </span>
                            )}
                            {item.badgeLabel && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#13171D] text-[#A1AAB5] border border-[#29313B]">
                                {item.badgeLabel}
                              </span>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-2.5 border-t border-[#29313B] bg-[#0B0D10] space-y-2">
          {!collapsed && (
            <div className="flex items-center justify-between px-2 py-1 text-[11px] text-[#A1AAB5]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[10px]">PostgreSQL</span>
              </span>
              <span className="font-mono text-[10px] text-emerald-400">Connected</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#13171D] border border-[#29313B]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-full overflow-hidden border border-[#29313B] bg-[#1A2028] flex items-center justify-center text-xs font-semibold text-[#F3F5F7] shrink-0">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Admin"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/avatar.webp';
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{user?.name ? user.name[0].toUpperCase() : 'A'}</span>
                )}
              </div>
              {!collapsed && (
                <div className="truncate">
                  <div className="text-xs font-medium text-[#F3F5F7] truncate">
                    {user?.name || 'Amit Chauhan'}
                  </div>
                  <div className="text-[10px] text-[#A1AAB5] font-mono truncate">
                    {user?.email || 'Administrator'}
                  </div>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign Out"
              aria-label="Sign Out"
              className="p-1.5 text-[#A1AAB5] hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-14 bg-[#101318] border-b border-[#29313B] flex items-center justify-between px-4 sm:px-6 z-10 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 text-[#A1AAB5] hover:text-[#F3F5F7] rounded-md hover:bg-[#1A2028]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-1.5 text-[#A1AAB5] hover:text-[#F3F5F7] rounded-md hover:bg-[#1A2028] transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#A1AAB5] font-mono">CMS</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#29313B]" />
              <span className="font-medium text-[#F3F5F7]">
                {currentItem?.label || activeTab}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#13171D] border border-[#29313B] text-[11px] text-[#A1AAB5] font-mono">
              <Database className="w-3 h-3 text-emerald-400" />
              <span>Prisma DB</span>
            </div>

            <button
              type="button"
              onClick={() => onTabChange('contact')}
              className="relative p-1.5 text-[#A1AAB5] hover:text-[#F3F5F7] rounded-md hover:bg-[#1A2028] transition-colors"
              title={`${unreadCount} Unread Messages`}
              aria-label="View contact messages"
            >
              <Mail className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#8792FF]" />
              )}
            </button>

            <a
              href={import.meta.env.VITE_SITE_URL || 'https://amiiit-portfolio.vercel.app'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1A2028] hover:bg-[#222933] border border-[#29313B] text-[#F3F5F7] transition-colors"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3 text-[#A1AAB5]" />
            </a>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#0B0D10] p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
};
