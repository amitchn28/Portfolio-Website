import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { portfolioApi } from '../services/api';

export interface ThemeConfig {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  tagline: string;
  accentColor: string;
  secondaryColor: string;
  cursorColor: string;
  cursorRing: string;
  canvasOrbs: {
    orb1: string;
    orb2: string;
    orb3: string;
  };
}

export const THEMES: Record<string, ThemeConfig> = {
  'marine-drive-twilight': {
    id: 'marine-drive-twilight',
    name: 'Marine Drive Twilight (Photo Match)',
    mode: 'dark',
    tagline: 'Matched to portrait: warm sunbreak amber, denim slate & Arabian Sea blue',
    accentColor: '#E2B17A',
    secondaryColor: '#5B89B8',
    cursorColor: '#E2B17A',
    cursorRing: '#5B89B8',
    canvasOrbs: {
      orb1: '#E2B17A',
      orb2: '#4A7298',
      orb3: '#8FA5BE',
    },
  },
  'coastal-daylight': {
    id: 'coastal-daylight',
    name: 'Coastal Daylight (Photo Match)',
    mode: 'light',
    tagline: 'Warm sunlit ivory sky, denim blue ink & amber horizon accents',
    accentColor: '#284B73',
    secondaryColor: '#B56B27',
    cursorColor: '#284B73',
    cursorRing: '#B56B27',
    canvasOrbs: {
      orb1: '#C88D55',
      orb2: '#4A7298',
      orb3: '#8FA5BE',
    },
  },
  'linear-dark': {
    id: 'linear-dark',
    name: 'Linear Slate Dark',
    mode: 'dark',
    tagline: 'Precision charcoal surfaces with indigo & sky accents',
    accentColor: '#8792FF',
    secondaryColor: '#38BDF8',
    cursorColor: '#8792FF',
    cursorRing: '#38BDF8',
    canvasOrbs: {
      orb1: '#8792FF',
      orb2: '#38BDF8',
      orb3: '#6366F1',
    },
  },
  'editorial-light': {
    id: 'editorial-light',
    name: 'Editorial Paper Light',
    mode: 'light',
    tagline: 'Clean gallery white surfaces with crisp cobalt accent',
    accentColor: '#5B6CFF',
    secondaryColor: '#0EA5E9',
    cursorColor: '#5B6CFF',
    cursorRing: '#0EA5E9',
    canvasOrbs: {
      orb1: '#5B6CFF',
      orb2: '#0EA5E9',
      orb3: '#6366F1',
    },
  },
  'emerald-precision': {
    id: 'emerald-precision',
    name: 'Emerald Horizon',
    mode: 'dark',
    tagline: 'Deep obsidian with luminous jade & cyan accents',
    accentColor: '#34D399',
    secondaryColor: '#22D3EE',
    cursorColor: '#34D399',
    cursorRing: '#22D3EE',
    canvasOrbs: {
      orb1: '#34D399',
      orb2: '#22D3EE',
      orb3: '#10B981',
    },
  },
  'vercel-mono': {
    id: 'vercel-mono',
    name: 'Vercel Monochrome',
    mode: 'dark',
    tagline: 'High-contrast pure monochrome engineering palette',
    accentColor: '#FAFAFA',
    secondaryColor: '#A1A1AA',
    cursorColor: '#FAFAFA',
    cursorRing: '#A1A1AA',
    canvasOrbs: {
      orb1: '#E4E4E7',
      orb2: '#71717A',
      orb3: '#A1A1AA',
    },
  },
};

const LEGACY_THEME_MAP: Record<string, string> = {
  'sapphire-glow': 'marine-drive-twilight',
  'mumbai-twilight': 'marine-drive-twilight',
  'coastal-slate': 'marine-drive-twilight',
  'cyber-dark': 'linear-dark',
  'vibrant-aurora': 'emerald-precision',
  'sunset-blaze': 'marine-drive-twilight',
  'emerald-matrix': 'emerald-precision',
  'swiss-light': 'coastal-daylight',
  'dark': 'linear-dark',
};

function normalizeThemeId(rawId: string): string {
  if (THEMES[rawId]) return rawId;
  if (LEGACY_THEME_MAP[rawId]) return LEGACY_THEME_MAP[rawId];
  return 'marine-drive-twilight';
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
  return 'marine-drive-twilight';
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
  theme: THEMES['marine-drive-twilight'],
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

        const rawTheme = data.website.theme || 'marine-drive-twilight';
        let targetTheme = 'marine-drive-twilight';
        let targetHeadingFont = 'plus-jakarta-sans';
        let targetBodyFont = 'inter';
        let targetShowcaseFont = 'outfit';
        let targetAccentFont = 'geist-mono';

        if (rawTheme.includes('::')) {
          const parts = rawTheme.split('::');
          targetTheme = normalizeThemeId(parts[0] || 'marine-drive-twilight');
          for (let i = 1; i < parts.length; i++) {
            const p = parts[i];
            if (p.startsWith('h:')) {
              targetHeadingFont = p.replace('h:', '');
            } else if (p.startsWith('b:')) {
              targetBodyFont = p.replace('b:', '');
            } else if (p.startsWith('s:')) {
              targetShowcaseFont = p.replace('s:', '');
            } else if (p.startsWith('a:')) {
              targetAccentFont = p.replace('a:', '');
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
      // Preserve synchronous initial values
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
        theme: THEMES[themeId] || THEMES['marine-drive-twilight'],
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
