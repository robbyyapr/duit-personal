import { GoogleGenAI } from "@google/genai";
import { DashboardData, ScannedReceipt } from "../types";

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

export const analyzeReceipt = async (base64Image: string): Promise<ScannedReceipt | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key missing");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    const prompt = `
      Analyze this shopping receipt image. Extract the following details in strict JSON format:
      1. merchant (string): The store name.
      2. date (string): Date in 'DD MMM YYYY' format. If not found, use today.
      3. amount (number): Total amount. Remove currency symbols.
      4. category (string): Suggest one category (Food, Transport, Shopping, Utilities, Entertainment, Others).
      5. items (string array): List of up to 3 main items purchased.
      6. confidence (number): 0 to 1 score of how readable the receipt is.

      Example JSON:
      {
        "merchant": "Starbucks",
        "date": "12 Oct 2023",
        "amount": 55000,
        "category": "Food",
        "items": ["Latte", "Croissant"],
        "confidence": 0.95
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: cleanBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as ScannedReceipt;
  } catch (error) {
    console.error("Receipt Analysis Error:", error);
    return null;
  }
};