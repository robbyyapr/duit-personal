import { GoogleGenAI } from "@google/genai";
import { DashboardData } from "../types";

export const getFinancialInsights = async (data: DashboardData): Promise<string> => {
  if (!process.env.API_KEY) {
    return "AI Insights Unavailable: API Key missing.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Simplify data for the prompt to save tokens
    const summary = {
      balance: data.totalBalance,
      income: data.monthlyIncome,
      expense: data.monthlyExpense,
      topCategories: data.categoryBreakdown.slice(0, 3).map(c => `${c.name}: ${c.value}`),
      savingsRate: data.savingsRate.toFixed(2) + '%'
    };

    const prompt = `
      Act as a smart, concise financial advisor for the app "duit".
      Analyze this monthly financial summary JSON: ${JSON.stringify(summary)}.
      
      Provide 3 short, actionable, bullet-point insights/warnings. 
      Tone: Professional but conversational.
      Format: Plain text with emojis.
      Focus on spending patterns or savings opportunities.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate insights at the moment.";
  }
};