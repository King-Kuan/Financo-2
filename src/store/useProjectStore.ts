import { create } from 'zustand';
import { Project, ProjectStatus } from '@/types';

interface ProjectState {
  projects: Project[];
  activeProjectId: string | null;
  isLoading: boolean;
  setProjects: (projects: Project[]) => void;
  setActiveProject: (id: string | null) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [
    {
      id: 'p1',
      name: 'Phoenix Initiative',
      description: 'Core infrastructure rebuild for the cloud migration project.',
      status: ProjectStatus.IN_PROGRESS,
      ownerId: '1',
      teamIds: ['1', '2'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: 65,
    },
    {
      id: 'p2',
      name: 'Customer Portal V2',
      description: 'Redesigning the primary customer-facing interface with AI insights.',
      status: ProjectStatus.PLANNING,
      ownerId: '1',
      teamIds: ['1', '3'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: 15,
    }
  ],
  activeProjectId: null,
  isLoading: false,
  setProjects: (projects) => set({ projects }),
  setActiveProject: (id) => set({ activeProjectId: id }),
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    })),
  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    })),
}));
