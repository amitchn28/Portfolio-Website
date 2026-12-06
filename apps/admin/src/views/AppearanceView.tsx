import React, { useState, useEffect } from 'react';
import { adminApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Save, Loader2, ExternalLink, Check, Sun, Moon } from 'lucide-react';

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

const THEME_PRESETS = [
  {
    id: 'marine-drive-twilight',
    name: 'Marine Drive Twilight (Photo Match)',
    mode: 'DARK',
    desc: 'Matched 1:1 to your portrait: sunbreak amber, denim blue & Arabian Sea slate.',
    swatches: ['#080C12', '#5B89B8', '#E2B17A'],
  },
  {
    id: 'coastal-daylight',
    name: 'Coastal Daylight (Photo Match)',
    mode: 'LIGHT',
    desc: 'Light edition from your portrait sky: sunlit ivory, ocean denim & warm amber.',
    swatches: ['#F6F3EE', '#284B73', '#B56B27'],
  },
  {
    id: 'linear-dark',
    name: 'Linear Slate',
    mode: 'DARK',
    desc: 'Precision obsidian surfaces with indigo & sky accents.',
    swatches: ['#0B0D10', '#13171D', '#8792FF'],
  },
  {
    id: 'editorial-light',
    name: 'Editorial Paper',
    mode: 'LIGHT',
    desc: 'Crisp gallery white surfaces with cobalt accent.',
    swatches: ['#F7F8FA', '#FFFFFF', '#5B6CFF'],
  },
  {
    id: 'emerald-precision',
    name: 'Emerald Horizon',
    mode: 'DARK',
    desc: 'Deep obsidian with luminous jade & cyan accents.',
    swatches: ['#080D0B', '#17221E', '#34D399'],
  },
  {
    id: 'vercel-mono',
    name: 'Vercel Monochrome',
    mode: 'DARK',
    desc: 'High-contrast pure neutral monochrome palette.',
    swatches: ['#09090B', '#18181C', '#FAFAFA'],
  },
];

const HEADING_FONTS = [
  { id: 'plus-jakarta-sans', name: 'Plus Jakarta Sans', badge: 'DEFAULT', tagline: 'Refined product-design display sans.', preview: 'Amit Chauhan', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  { id: 'inter', name: 'Inter', badge: 'EDITORIAL', tagline: 'Clean neutral interface typography.', preview: 'Amit Chauhan', fontFamily: "'Inter', sans-serif" },
  { id: 'geist', name: 'Geist', badge: 'VERCEL', tagline: 'Sharp developer-first geometric sans.', preview: 'Amit Chauhan', fontFamily: "'Geist', sans-serif" },
  { id: 'manrope', name: 'Manrope', badge: 'MODERN', tagline: 'Balanced contemporary humanist geometry.', preview: 'Amit Chauhan', fontFamily: "'Manrope', sans-serif" },
  { id: 'outfit', name: 'Outfit', badge: 'CLASSIC', tagline: 'Sleek rounded-geometric display style.', preview: 'Amit Chauhan', fontFamily: "'Outfit', sans-serif" },
  { id: 'space-grotesk', name: 'Space Grotesk', badge: 'TECH', tagline: 'Subtle technical grotesque character.', preview: 'Amit Chauhan', fontFamily: "'Space Grotesk', sans-serif" },
  { id: 'syne', name: 'Syne', badge: 'STUDIO', tagline: 'Expressive wide editorial headlines.', preview: 'Amit Chauhan', fontFamily: "'Syne', sans-serif" },
  { id: 'jetbrains-mono', name: 'JetBrains Mono', badge: 'MONO', tagline: 'Monospace engineering title style.', preview: 'Amit Chauhan', fontFamily: "'JetBrains Mono', monospace" },
];

const BODY_FONTS = [
  { id: 'inter', name: 'Inter', badge: 'DEFAULT', tagline: 'Industry-standard reading clarity.', preview: 'Building intelligent systems & web apps.', fontFamily: "'Inter', sans-serif" },
  { id: 'geist', name: 'Geist', badge: 'CLEAN', tagline: 'Crisp technical documentation readability.', preview: 'Building intelligent systems & web apps.', fontFamily: "'Geist', sans-serif" },
  { id: 'plus-jakarta-sans', name: 'Plus Jakarta Sans', badge: 'SOFT', tagline: 'Warm, approachable editorial copy.', preview: 'Building intelligent systems & web apps.', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  { id: 'manrope', name: 'Manrope', badge: 'COMPACT', tagline: 'Dense, balanced paragraph proportions.', preview: 'Building intelligent systems & web apps.', fontFamily: "'Manrope', sans-serif" },
  { id: 'outfit', name: 'Outfit', badge: 'ROUNDED', tagline: 'Smooth uniform geometric reading flow.', preview: 'Building intelligent systems & web apps.', fontFamily: "'Outfit', sans-serif" },
];

const SHOWCASE_FONTS = [
  { id: 'outfit', name: 'Outfit', badge: 'DEFAULT', tagline: 'Crisp, composed modern geometric display.', preview: 'DEVELOPER', fontFamily: "'Outfit', sans-serif" },
  { id: 'caveat', name: 'Caveat', badge: 'HANDWRITING', tagline: 'Natural expressive brush handwriting.', preview: 'Developer', fontFamily: "'Caveat', cursive" },
  { id: 'kalam', name: 'Kalam', badge: 'PEN SCRIPT', tagline: 'Clean handwritten marker/pen lettering.', preview: 'Developer', fontFamily: "'Kalam', cursive" },
  { id: 'instrument-serif', name: 'Instrument Serif', badge: 'EDITORIAL', tagline: 'Refined Apple-inspired editorial serif.', preview: 'Developer', fontFamily: "'Instrument Serif', serif" },
  { id: 'syne', name: 'Syne', badge: 'WIDE BOLD', tagline: 'High-impact studio display lettering.', preview: 'DEVELOPER', fontFamily: "'Syne', sans-serif" },
  { id: 'space-grotesk', name: 'Space Grotesk', badge: 'TECH', tagline: 'Structured modern software aesthetic.', preview: 'DEVELOPER', fontFamily: "'Space Grotesk', sans-serif" },
  { id: 'orbitron', name: 'Orbitron', badge: 'FUTURIST', tagline: 'Precision engineering sci-fi lettering.', preview: 'DEVELOPER', fontFamily: "'Orbitron', sans-serif" },
  { id: 'silkscreen', name: 'Silkscreen', badge: '8-BIT PIXEL', tagline: 'Retro pixelated arcade signature style.', preview: 'DEVELOPER', fontFamily: "'Silkscreen', monospace" },
];

const ACCENT_FONTS = [
  { id: 'geist-mono', name: 'Geist Mono', badge: 'DEFAULT MONO', tagline: 'Crisp technical labels, tags & metadata.', preview: 'COMPUTER ENG // @AMITCHAUHAN', fontFamily: "'Geist Mono', monospace" },
  { id: 'ibm-plex-mono', name: 'IBM Plex Mono', badge: 'EDITORIAL MONO', tagline: 'Structured engineering monospace.', preview: 'COMPUTER ENG // @AMITCHAUHAN', fontFamily: "'IBM Plex Mono', monospace" },
  { id: 'jetbrains-mono', name: 'JetBrains Mono', badge: 'CODE MONO', tagline: 'Developer IDE tag and badge look.', preview: 'COMPUTER ENG // @AMITCHAUHAN', fontFamily: "'JetBrains Mono', monospace" },
  { id: 'space-grotesk', name: 'Space Grotesk', badge: 'NORMALIZED SANS', tagline: 'Clean geometric non-mono badge labels.', preview: 'COMPUTER ENG // @AMITCHAUHAN', fontFamily: "'Space Grotesk', sans-serif" },
  { id: 'silkscreen', name: 'Silkscreen (8-Bit)', badge: 'RETRO PIXEL', tagline: 'Classic 8-bit pixelated badge lettering.', preview: 'COMPUTER ENG // @AMITCHAUHAN', fontFamily: "'Silkscreen', monospace" },
  { id: 'vt323', name: 'VT323 (CRT)', badge: 'TERMINAL', tagline: 'Vintage CRT console readout lettering.', preview: 'COMPUTER ENG // @AMITCHAUHAN', fontFamily: "'VT323', monospace" },
];

export const AppearanceView: React.FC = () => {
  const { success, error } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [headingFont, setHeadingFont] = useState<string>('plus-jakarta-sans');
  const [bodyFont, setBodyFont] = useState<string>('inter');
  const [showcaseFont, setShowcaseFont] = useState<string>('outfit');
  const [accentFont, setAccentFont] = useState<string>('geist-mono');

  const [form, setForm] = useState({
    siteName: 'Amit Chauhan',
    siteTagline: 'Software Engineer & AI Developer',
    contactEmail: 'amitchn28@gmail.com',
    isMaintenance: false,
    allowMessages: true,
    theme: 'marine-drive-twilight',
  });

  const loadSettings = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAdminSettings();
      if (data?.website) {
        const rawTheme = data.website.theme || 'marine-drive-twilight';
        let activeTheme = 'marine-drive-twilight';
        let activeHeading = 'plus-jakarta-sans';
        let activeBody = 'inter';
        let activeShowcase = 'outfit';
        let activeAccent = 'geist-mono';

        if (rawTheme.includes('::')) {
          const parts = rawTheme.split('::');
          const base = parts[0] || 'marine-drive-twilight';
          activeTheme = LEGACY_THEME_MAP[base] || (THEME_PRESETS.some((p) => p.id === base) ? base : 'marine-drive-twilight');

          for (let i = 1; i < parts.length; i++) {
            const p = parts[i];
            if (p.startsWith('h:')) {
              activeHeading = p.replace('h:', '');
            } else if (p.startsWith('b:')) {
              activeBody = p.replace('b:', '');
            } else if (p.startsWith('s:')) {
              activeShowcase = p.replace('s:', '');
            } else if (p.startsWith('a:')) {
              activeAccent = p.replace('a:', '');
            } else if (p.startsWith('font:')) {
              activeHeading = p.replace('font:', '');
              activeShowcase = activeHeading;
            } else if (p === 'pixel') {
              activeAccent = 'silkscreen';
            } else if (p === 'modern') {
              activeAccent = 'geist-mono';
            }
          }
        } else {
          activeTheme = LEGACY_THEME_MAP[rawTheme] || (THEME_PRESETS.some((p) => p.id === rawTheme) ? rawTheme : 'marine-drive-twilight');
        }

        setForm({
          siteName: data.website.siteName || 'Amit Chauhan',
          siteTagline: data.website.siteTagline || 'Software Engineer & AI Developer',
          contactEmail: data.website.contactEmail || 'amitchn28@gmail.com',
          isMaintenance: data.website.isMaintenance || false,
          allowMessages: data.website.allowMessages !== false,
          theme: activeTheme,
        });
        setHeadingFont(activeHeading);
        setBodyFont(activeBody);
        setShowcaseFont(activeShowcase);
        setAccentFont(activeAccent);
      }
    } catch (err: any) {
      error(err.message || 'Failed to load website settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const themePayload = `${form.theme}::h:${headingFont}::b:${bodyFont}::s:${showcaseFont}::a:${accentFont}`;
      await adminApi.updateWebsiteSettings({
        ...form,
        theme: themePayload,
      });
      success('Appearance, theme & typography settings saved!');
    } catch (err: any) {
      error(err.message || 'Failed to update website settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <Loader2 className="w-7 h-7 animate-spin text-[#8792FF] mx-auto" />
        <p className="text-xs font-mono text-[#A1AAB5]">Loading Appearance Settings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F7] font-display tracking-tight">
            Appearance &amp; Typography
          </h1>
          <p className="text-xs sm:text-sm text-[#A1AAB5] mt-1">
            Configure the public theme mode, color tokens, and typography across every text role.
          </p>
        </div>

        <a
          href={import.meta.env.VITE_SITE_URL || 'https://amiiit-portfolio.vercel.app'}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-auto px-3.5 py-2 rounded-lg bg-[#13171D] hover:bg-[#1A2028] border border-[#29313B] text-xs font-medium text-[#F3F5F7] inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Open Public Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#A1AAB5]" />
        </a>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Identity */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-5">
          <h2 className="text-sm font-semibold text-[#F3F5F7]">General Site Identity</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#A1AAB5]">Site Brand Name</label>
              <input
                type="text"
                required
                value={form.siteName}
                onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-sm text-[#F3F5F7] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#A1AAB5]">Public Contact Email</label>
              <input
                type="email"
                required
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-sm text-[#F3F5F7] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#A1AAB5]">Global Site Tagline</label>
            <input
              type="text"
              required
              value={form.siteTagline}
              onChange={(e) => setForm({ ...form, siteTagline: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-[#0B0D10] border border-[#29313B] focus:border-[#8792FF] text-sm text-[#F3F5F7] focus:outline-none"
            />
          </div>
        </div>

        {/* Color Theme Presets */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#F3F5F7]">
                Theme &amp; Surface Palette (Light &amp; Dark)
              </h2>
              <p className="text-xs text-[#A1AAB5] mt-0.5">
                Restrained neutral surfaces with a single deliberate accent token.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {THEME_PRESETS.map((preset) => {
              const isSelected = form.theme === preset.id;
              return (
                <div
                  key={preset.id}
                  onClick={() => setForm({ ...form, theme: preset.id })}
                  className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-[#8792FF] bg-[#1A2028]'
                      : 'border-[#29313B] bg-[#0B0D10] hover:border-[#A1AAB5]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {preset.mode === 'LIGHT' ? (
                        <Sun className="w-3.5 h-3.5 text-amber-400" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-[#8792FF]" />
                      )}
                      <span className="text-xs font-semibold text-[#F3F5F7]">{preset.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#13171D] text-[#A1AAB5] border border-[#29313B]">
                        {preset.mode}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#8792FF]" />}
                    </div>
                  </div>
                  <div className="flex gap-2 mb-2">
                    {preset.swatches.map((hex, idx) => (
                      <div
                        key={idx}
                        className="w-5 h-5 rounded-full border border-white/15"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#A1AAB5]">{preset.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 1. Primary Heading & Display Typography */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[#F3F5F7]">
              1. Primary Heading &amp; Display Typography
            </h2>
            <p className="text-xs text-[#A1AAB5] mt-1">
              <strong className="text-[#F3F5F7]">Applies to:</strong> Hero name, Section H2 titles, Project titles, and Card headers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {HEADING_FONTS.map((f) => {
              const isSelected = headingFont === f.id;
              return (
                <div
                  key={f.id}
                  onClick={() => setHeadingFont(f.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#8792FF] bg-[#1A2028]'
                      : 'border-[#29313B] bg-[#0B0D10] hover:border-[#A1AAB5]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-semibold text-[#F3F5F7] truncate">{f.name}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#13171D] text-[#A1AAB5] border border-[#29313B] shrink-0">
                        {f.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A1AAB5] leading-snug">{f.tagline}</p>
                  </div>
                  <div
                    className="pt-3 text-base font-bold text-[#F3F5F7] truncate"
                    style={{ fontFamily: f.fontFamily }}
                  >
                    {f.preview}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Body & Reading Typography */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[#F3F5F7]">
              2. Body &amp; Reading Typography
            </h2>
            <p className="text-xs text-[#A1AAB5] mt-1">
              <strong className="text-[#F3F5F7]">Applies to:</strong> Paragraphs, About bio narrative, Project descriptions, Case Study copy, and Contact form text.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BODY_FONTS.map((f) => {
              const isSelected = bodyFont === f.id;
              return (
                <div
                  key={f.id}
                  onClick={() => setBodyFont(f.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#8792FF] bg-[#1A2028]'
                      : 'border-[#29313B] bg-[#0B0D10] hover:border-[#A1AAB5]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-semibold text-[#F3F5F7]">{f.name}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#13171D] text-[#A1AAB5] border border-[#29313B]">
                        {f.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A1AAB5]">{f.tagline}</p>
                  </div>
                  <div
                    className="pt-2.5 text-xs text-[#F3F5F7]/90 truncate"
                    style={{ fontFamily: f.fontFamily }}
                  >
                    {f.preview}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Showcase Role & Handwriting Font (Developer / Programmer / Gamer / Coder) */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[#F3F5F7]">
              3. Showcase Role &amp; Handwriting Typography
            </h2>
            <p className="text-xs text-[#A1AAB5] mt-1">
              <strong className="text-[#F3F5F7]">Applies to:</strong> The rotating signature roles in the About showcase (<span className="font-mono text-[#F3F5F7]">DEVELOPER / PROGRAMMER / GAMER / CODER</span>). Supports handwriting scripts, editorial serif, and bold display fonts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SHOWCASE_FONTS.map((f) => {
              const isSelected = showcaseFont === f.id;
              return (
                <div
                  key={f.id}
                  onClick={() => setShowcaseFont(f.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#8792FF] bg-[#1A2028]'
                      : 'border-[#29313B] bg-[#0B0D10] hover:border-[#A1AAB5]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-semibold text-[#F3F5F7] truncate">{f.name}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#13171D] text-[#8792FF] border border-[#29313B] shrink-0">
                        {f.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A1AAB5] leading-snug">{f.tagline}</p>
                  </div>
                  <div
                    className="pt-3 text-lg font-bold text-[#F3F5F7] truncate"
                    style={{ fontFamily: f.fontFamily }}
                  >
                    {f.preview}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Technical Labels, Badges & Pixelated Area Typography */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[#F3F5F7]">
              4. Technical Labels, Badges &amp; Pixelated Areas
            </h2>
            <p className="text-xs text-[#A1AAB5] mt-1">
              <strong className="text-[#F3F5F7]">Applies to:</strong> Section eyebrows (<span className="font-mono">SELECTED WORK</span>, <span className="font-mono">ABOUT ME</span>), hero status badge, <span className="font-mono">@AMITCHAUHAN</span> handle, highlight labels (<span className="font-mono">DEGREE, COLLEGE, MAJOR DOMAIN, SPECIALIZATION</span>), and tech chips.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ACCENT_FONTS.map((f) => {
              const isSelected = accentFont === f.id;
              return (
                <div
                  key={f.id}
                  onClick={() => setAccentFont(f.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#8792FF] bg-[#1A2028]'
                      : 'border-[#29313B] bg-[#0B0D10] hover:border-[#A1AAB5]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-semibold text-[#F3F5F7] truncate">{f.name}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#13171D] text-[#A1AAB5] border border-[#29313B] shrink-0">
                        {f.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A1AAB5] leading-snug">{f.tagline}</p>
                  </div>
                  <div
                    className="pt-3 text-[11px] font-semibold text-[#8792FF] truncate"
                    style={{ fontFamily: f.fontFamily }}
                  >
                    {f.preview}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operational Toggles */}
        <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] space-y-3">
          <h2 className="text-sm font-semibold text-[#F3F5F7] pb-1">Operational Controls</h2>

          <label className="flex items-center justify-between p-4 rounded-lg bg-[#0B0D10] border border-[#29313B] cursor-pointer">
            <div className="space-y-0.5 pr-4">
              <span className="text-xs font-semibold text-[#F3F5F7] block">
                Accept Public Contact Inquiries
              </span>
              <span className="text-[11px] text-[#A1AAB5] block">
                When enabled, visitors can submit messages through the public contact form.
              </span>
            </div>
            <input
              type="checkbox"
              checked={form.allowMessages}
              onChange={(e) => setForm({ ...form, allowMessages: e.target.checked })}
              className="w-4 h-4 rounded border-[#29313B] accent-[#8792FF] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-lg bg-[#0B0D10] border border-[#29313B] cursor-pointer">
            <div className="space-y-0.5 pr-4">
              <span className="text-xs font-semibold text-[#F3F5F7] block">
                Maintenance Mode Banner
              </span>
              <span className="text-[11px] text-[#A1AAB5] block">
                Displays a top notice bar on the public site without overlapping navigation.
              </span>
            </div>
            <input
              type="checkbox"
              checked={form.isMaintenance}
              onChange={(e) => setForm({ ...form, isMaintenance: e.target.checked })}
              className="w-4 h-4 rounded border-[#29313B] accent-[#8792FF] cursor-pointer"
            />
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-lg bg-[#8792FF] hover:bg-[#727FF5] text-[#0B0D10] font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Appearance Preferences</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
