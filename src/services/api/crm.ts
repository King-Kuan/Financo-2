import { Lead } from "@/types";
import { API_ENDPOINTS } from "@/constants/endpoints";

export const crmService = {
  async getAllLeads(): Promise<Lead[]> {
    return [];
  },
  async getLeadById(id: string): Promise<Lead | null> {
    return null;
  },
  async updateLead(id: string, data: Partial<Lead>): Promise<Lead> {
    return {} as Lead;
  },
};
