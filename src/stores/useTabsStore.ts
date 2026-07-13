import { create } from 'zustand';
import type { TabData, TabGroup } from '../../shared/types';

interface TabsState {
  tabs: TabData[];
  activeTabId: string | null;
  tabGroups: TabGroup[];

  addTab: (tab: TabData) => void;
  removeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  updateTab: (id: string, updates: Partial<TabData>) => void;
  reorderTabs: (fromIndex: number, toIndex: number) => void;
  setTabGroup: (tabId: string, groupId: string | null) => void;

  addGroup: (group: TabGroup) => void;
  updateGroup: (id: string, updates: Partial<TabGroup>) => void;
  removeGroup: (id: string) => void;
}

export const useTabsStore = create<TabsState>((set) => ({
  tabs: [],
  activeTabId: null,
  tabGroups: [],

  addTab: (tab) => set((s) => ({ tabs: [...s.tabs, tab], activeTabId: tab.id })),
  removeTab: (id) => set((s) => {
    const idx = s.tabs.findIndex((t) => t.id === id);
    const newTabs = s.tabs.filter((t) => t.id !== id);
    let newActive = s.activeTabId;
    if (s.activeTabId === id) {
      if (newTabs.length === 0) newActive = null;
      else if (idx > 0) newActive = newTabs[Math.min(idx - 1, newTabs.length - 1)].id;
      else newActive = newTabs[0]?.id || null;
    }
    return { tabs: newTabs, activeTabId: newActive };
  }),
  setActiveTab: (id) => set({ activeTabId: id }),
  updateTab: (id, updates) => set((s) => ({
    tabs: s.tabs.map((t) => (t.id === id ? { ...t, ...updates } : t)),
  })),
  reorderTabs: (from, to) => set((s) => {
    const newTabs = [...s.tabs];
    const [moved] = newTabs.splice(from, 1);
    newTabs.splice(to, 0, moved);
    return { tabs: newTabs.map((t, i) => ({ ...t, orderIndex: i })) };
  }),
  setTabGroup: (tabId, groupId) => set((s) => ({
    tabs: s.tabs.map((t) => (t.id === tabId ? { ...t, groupId } : t)),
  })),

  addGroup: (group) => set((s) => ({ tabGroups: [...s.tabGroups, group] })),
  updateGroup: (id, updates) => set((s) => ({
    tabGroups: s.tabGroups.map((g) => (g.id === id ? { ...g, ...updates } : g)),
  })),
  removeGroup: (id) => set((s) => ({
    tabGroups: s.tabGroups.filter((g) => g.id !== id),
    tabs: s.tabs.map((t) => (t.groupId === id ? { ...t, groupId: null } : t)),
  })),
}));
