import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LucideIcon } from 'lucide-react';
import { Zap, FileText, Square, Snowflake, Terminal } from 'lucide-react';

export type ThemeType = 'fard' | 'true-classic' | 'monolith' | 'nordic-light' | 'cli';

export type CliStyleType = 'classic' | 'amber' | 'hacker';

interface ThemeStore {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  isTransitioning: boolean;
  setIsTransitioning: (value: boolean) => void;
  cliStyle: CliStyleType;
  setCliStyle: (style: CliStyleType) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'fard',
      isTransitioning: false,
      setTheme: (theme) => set({ theme }),
      setIsTransitioning: (value) => set({ isTransitioning: value }),
      cliStyle: 'classic',
      setCliStyle: (style) => set({ cliStyle: style }),
    }),
    {
      name: 'portfolio-theme',
      partialize: (state) => ({
        theme: state.theme,
        cliStyle: state.cliStyle,
      }),
    }
  )
);

export type ThemeMode = 'dark' | 'light';

export const themes = [
  { id: 'fard',          name: 'Fard',         class: 'theme-fard',          icon: Zap,       mode: 'dark',  bg: 'hsl(220 20% 10%)' },
  { id: 'true-classic',  name: 'True Classic', class: 'theme-true-classic',  icon: FileText,  mode: 'light', bg: 'hsl(40 20% 96%)' },
  { id: 'monolith',      name: 'Monolith',     class: 'theme-monolith',      icon: Square,    mode: 'dark',  bg: 'hsl(0 0% 5%)' },
  { id: 'nordic-light',  name: 'Nordic Light', class: 'theme-nordic-light',  icon: Snowflake, mode: 'light', bg: 'hsl(210 20% 97%)' },
  { id: 'cli',           name: 'Terminal',     class: 'theme-cli',           icon: Terminal,  mode: 'dark',  bg: 'hsl(215 35% 7%)' },
] as const satisfies readonly { id: ThemeType; name: string; class: string; icon: LucideIcon; mode: ThemeMode; bg: string }[];

export const themeMode = (id: ThemeType): ThemeMode => themes.find((t) => t.id === id)?.mode ?? 'dark';
