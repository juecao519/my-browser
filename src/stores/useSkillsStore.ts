import { create } from 'zustand';
import type { Skill } from '@shared/types';

interface SkillsState {
  skills: Skill[];
  setSkills: (s: Skill[]) => void;
  addSkill: (s: Skill) => void;
  updateSkill: (id: string, updates: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
}

export const useSkillsStore = create<SkillsState>((set) => ({
  skills: [],
  setSkills: (skills) => set({ skills }),
  addSkill: (s) => set((st) => ({ skills: [...st.skills, s] })),
  updateSkill: (id, updates) => set((st) => ({
    skills: st.skills.map(s => s.id === id ? { ...s, ...updates } : s),
  })),
  removeSkill: (id) => set((st) => ({ skills: st.skills.filter(s => s.id !== id) })),
}));
