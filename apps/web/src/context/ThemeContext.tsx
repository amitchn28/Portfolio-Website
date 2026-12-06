import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { portfolioApi } from '../services/api';

export interface ThemeConfig {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  tagline: string;
  accentColor: string;
}

export const THEMES: Record<string, ThemeConfig> = {
  'linear-dark': {
    id: 'linear-dark',
    name: 'Linear Slate Dark',
    mode: 'dark',
    tagline: 'Precision charcoal surfaces with indigo accent',
    accentColor: '#8792FF',
  },
  'editorial-light': {
    id: 'editorial-light',
    name: 'Editorial Paper Light',
    mode: 'light',
    tagline: 'Clean gallery white surfaces with cobalt accent',
    accentColor: '#5B6CFF',
  },
  'coastal-slate': {
    id: 'coastal-slate',
    name: 'Coastal Slate Dark',
    mode: 'dark',
    tagline: 'Refined dark slate with warm sand highlight',
    accentColor: '#D4A373',
  },
  'vercel-mono': {
    id: 'vercel-mono',
    name: 'Vercel Monochrome',
    mode: 'dark',
    tagline: 'High-contrast crisp monochrome engineering',
    accentColor: '#FAFAFA',
  },
  'emerald-precision': {
    id: 'emerald-precision',
    name: 'Emerald Precision',
    mode: 'dark',
    tagline: 'Deep obsidian with restrained emerald highlight',
    accentColor: '#34D399',
  },
  'swiss-light': {
    id: 'swiss-light',
    name: 'Swiss Neutral Light',
    mode: 'light',
    tagline: 'Minimalist Swiss typographic contrast',
    accentColor: '#18181B',
  },
};

const LEGACY_THEME_MAP: Record<string, string> = {
  'sapphire-glow': 'linear-dark',
  'mumbai-twilight': 'coastal-slate',
  'cyber-dark': 'linear-dark',
  'vibrant-aurora': 'emerald-precision',
  'sunset-blaze': 'coastal-slate',
  'emerald-matrix': 'emerald-precision',
  'dark': 'linear-dark',
};

function normalizeThemeId(rawId: string): string {
  if (THEMES[rawId]) return rawId;
  if (LEGACY_THEME_MAP[rawId]) return LEGACY_THEME_MAP[rawId];
  return 'linear-dark';
}

interface ThemeContextType {
  theme: ThemeConfig;
  colorMode: 'dark' | 'light';
  toggleColorMode: () => void;
  setThemeById: (id: string) => void;
  headingFont: string;
  setHeadingFont: (font: string) => void;
  bodyFont: string;
  setBodyFont: (font: string) => void;
  showcaseFont: string;
  setShowcaseFont: (font: string) => void;
  accentFont: string;
  setAccentFont: (font: string) => void;
  siteSettings: any;
  refreshSettings: () => Promise<void>;
}

const getInitialTheme = (): string => {
  try {
    const cached = localStorage.getItem('amit_site_theme');
    if (cached) return normalizeThemeId(cached);
  } catch {}
  return 'linear-dark';
};

const getInitialColorMode = (themeId: string): 'dark' | 'light' => {
  try {
    const override = sessionStorage.getItem('amit_visitor_color_mode');
    if (override === 'light' || override === 'dark') return override;
  } catch {}
  return THEMES[themeId]?.mode || 'dark';
};

const getInitialFont = (key: string, fallback: string, legacyKey?: string): string => {
  try {
    const val = localStorage.getItem(key) || (legacyKey ? localStorage.getItem(legacyKey) : null);
    if (val) return val;
  } catch {}
  return fallback;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: THEMES['linear-dark'],
  colorMode: 'dark',
  toggleColorMode: () => {},
  setThemeById: () => {},
  headingFont: 'plus-jakarta-sans',
  setHeadingFont: () => {},
  bodyFont: 'inter',
  setBodyFont: () => {},
  showcaseFont: 'outfit',
  setShowcaseFont: () => {},
  accentFont: 'geist-mono',
  setAccentFont: () => {},
  siteSettings: null,
  refreshSettings: async () => {},
});

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialThemeId = getInitialTheme();
  const [themeId, setThemeId] = useState<string>(initialThemeId);
  const [colorMode, setColorMode] = useState<'dark' | 'light'>(() => getInitialColorMode(initialThemeId));

  const [headingFont, setHeadingFont] = useState<string>(() =>
    getInitialFont('amit_heading_font', 'plus-jakarta-sans', 'amit_font_choice')
  );
  const [bodyFont, setBodyFont] = useState<string>(() =>
    getInitialFont('amit_body_font', 'inter')
  );
  const [showcaseFont, setShowcaseFont] = useState<string>(() =>
    getInitialFont('amit_showcase_font', 'outfit')
  );
  const [accentFont, setAccentFont] = useState<string>(() =>
    getInitialFont('amit_accent_font', 'geist-mono')
  );

  const [siteSettings, setSiteSettings] = useState<any>(() => {
    try {
      const cached = localStorage.getItem('amit_cached_settings');
      if (cached) return JSON.parse(cached);
    } catch {}
    return null;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', themeId);
    root.setAttribute('data-color-mode', colorMode);
    root.classList.toggle('dark', colorMode === 'dark');
    root.setAttribute('data-heading-font', headingFont);
    root.setAttribute('data-body-font', bodyFont);
    root.setAttribute('data-showcase-font', showcaseFont);
    root.setAttribute('data-accent-font', accentFont);

    try {
      localStorage.setItem('amit_site_theme', themeId);
      localStorage.setItem('amit_color_mode', colorMode);
      localStorage.setItem('amit_heading_font', headingFont);
      localStorage.setItem('amit_body_font', bodyFont);
      localStorage.setItem('amit_showcase_font', showcaseFont);
      localStorage.setItem('amit_accent_font', accentFont);
    } catch {}
  }, [themeId, colorMode, headingFont, bodyFont, showcaseFont, accentFont]);

  const toggleColorMode = () => {
    setColorMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        sessionStorage.setItem('amit_visitor_color_mode', next);
      } catch {}
      return next;
    });
  };

  const refreshSettings = async () => {
    try {
      const data = await portfolioApi.getSettings();
      if (data?.website) {
        setSiteSettings(data.website);
        try {
          localStorage.setItem('amit_cached_settings', JSON.stringify(data.website));
        } catch {}

        const rawTheme = data.website.theme || 'linear-dark';
        let targetTheme = 'linear-dark';
        let targetHeadingFont = 'plus-jakarta-sans';
        let targetBodyFont = 'inter';
        let targetShowcaseFont = 'outfit';
        let targetAccentFont = 'geist-mono';

        if (rawTheme.includes('::')) {
          const parts = rawTheme.split('::');
          targetTheme = normalizeThemeId(parts[0] || 'linear-dark');
          for (let i = 1; i < parts.length; i++) {
            const p = parts[i];
            if (p.startsWith('h:')) {
              targetHeadingFont = p.replace('h:', '');
            } else if (p.startsWith('b:')) {
              targetBodyFont = p.replace('b:', '');
            } else if (p.startsWith('s:')) {
              targetShowcaseFont = p.replace('s:', '');
            } else if (p.startsWith('a:')) {
              const af = p.replace('a:', '');
              targetAccentFont = af === 'space-grotesk' ? 'space-grotesk' : af;
            } else if (p.startsWith('font:')) {
              targetHeadingFont = p.replace('font:', '');
              targetShowcaseFont = targetHeadingFont;
            } else if (p === 'pixel') {
              targetAccentFont = 'silkscreen';
            } else if (p === 'modern') {
              targetAccentFont = 'geist-mono';
            }
          }
        } else {
          targetTheme = normalizeThemeId(rawTheme);
        }

        setThemeId(targetTheme);
        const visitorOverride = (() => {
          try {
            return sessionStorage.getItem('amit_visitor_color_mode');
          } catch {
            return null;
          }
        })();
        if (!visitorOverride) {
          setColorMode(THEMES[targetTheme]?.mode || 'dark');
        }
        setHeadingFont(targetHeadingFont);
        setBodyFont(targetBodyFont);
        setShowcaseFont(targetShowcaseFont);
        setAccentFont(targetAccentFont);
      }
    } catch {
      // Preserve synchronous initial values on offline fallback
    }
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  const setThemeById = (id: string) => {
    const normalized = normalizeThemeId(id);
    setThemeId(normalized);
    setColorMode(THEMES[normalized]?.mode || 'dark');
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: THEMES[themeId] || THEMES['linear-dark'],
        colorMode,
        toggleColorMode,
        setThemeById,
        headingFont,
        setHeadingFont,
        bodyFont,
        setBodyFont,
        showcaseFont,
        setShowcaseFont,
        accentFont,
        setAccentFont,
        siteSettings,
        refreshSettings,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
