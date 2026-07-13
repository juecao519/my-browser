import { create } from 'zustand';
import type { AppSettings } from '@shared/types';
import { DEFAULT_SETTINGS } from '@shared/constants';

interface SettingsState {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  loadSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: DEFAULT_SETTINGS as AppSettings,

  updateSettings: (updates) => set((s) => ({
    settings: { ...s.settings, ...updates },
  })),

  loadSettings: async () => {
    try {
      const res = await fetch('http://127.0.0.1:54765/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.theme) set({ settings: data as AppSettings });
      }
    } catch { /* fallback to defaults */ }
  },
}));
