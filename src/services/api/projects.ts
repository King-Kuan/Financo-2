import { Project } from "@/types";
import { API_ENDPOINTS } from "@/constants/endpoints";

export const projectService = {
  async getAll(): Promise<Project[]> {
    // Mock API call
    return [];
  },
  async getById(id: string): Promise<Project | null> {
    return null;
  },
  async create(data: Partial<Project>): Promise<Project> {
    return {} as Project;
  },
  async update(id: string, data: Partial<Project>): Promise<Project> {
    return {} as Project;
  },
};
