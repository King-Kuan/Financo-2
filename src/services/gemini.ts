import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;

export class AIService {
  private static genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;
  private static model = AIService.genAI?.getGenerativeModel({ model: "gemini-1.5-flash" });

  static async generateInsight(context: string) {
    if (!this.model) return "AI service is currently unavailable. Please check your API key.";
    
    try {
      const prompt = `As the Nexus Enterprise AI, provide a short, professional insight (max 1 sentence) for a dashboard based on this data context: ${context}`;
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error("AI Insight Error:", error);
      return "Unable to generate AI insight at this time.";
    }
  }

  static async analyzeLead(leadData: any) {
    if (!this.model) return "AI lead scoring unavailable.";
    
    try {
      const prompt = `Analyze this CRM lead and provide a score (0-100) and a brief reason: ${JSON.stringify(leadData)}`;
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      return "Lead analysis failed.";
    }
  }
}
