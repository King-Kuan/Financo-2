import { create } from 'zustand';
import { Lead } from '@/types';

interface CRMState {
  leads: Lead[];
  isLoading: boolean;
  setLeads: (leads: Lead[]) => void;
  addLead: (lead: Lead) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
}

export const useCRMStore = create<CRMState>((set) => ({
  leads: [
    {
      id: 'l1',
      company: 'TechFlow Systems',
      contactName: 'James Holden',
      email: 'j.holden@techflow.io',
      value: 45000,
      status: 'negotiating',
      lastInteraction: '2 hours ago',
    },
    {
      id: 'l2',
      company: 'Lunar Logistics',
      contactName: 'Naomi Nagata',
      email: 'naomi@lunar.com',
      value: 120000,
      status: 'won',
      lastInteraction: '1 day ago',
    },
    {
      id: 'l3',
      company: 'Mars Mining Corp',
      contactName: 'Chrisjen Avasarala',
      email: 'avasarala@marsmining.gov',
      value: 850000,
      status: 'new',
      lastInteraction: '5 minutes ago',
    }
  ],
  isLoading: false,
  setLeads: (leads) => set({ leads }),
  addLead: (lead) => set((state) => ({ leads: [...state.leads, lead] })),
  updateLead: (id, updates) =>
    set((state) => ({
      leads: state.leads.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),
}));
