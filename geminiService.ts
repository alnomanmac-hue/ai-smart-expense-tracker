
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, AIInsight, ChatMessage, CustomCategory } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async parseTransactions(input: string, categories: CustomCategory[]): Promise<Partial<Transaction>[]> {
    const categoryList = categories.map(c => c.label).join(', ');
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Input: "${input}". 
      Task: Extract financial transactions. 
      Income Examples: "বেতন", "বোনাস", "উপহার", "ফ্রিল্যান্সিং", "লাভ".
      Expense Categories: ${categoryList}, Other.
      
      RULES:
      - Recognize Income keywords: বেতন (Salary), ফ্রিল্যান্সিং (Freelancing), উপহার (Gift), বোনাস (Bonus).
      - If it's an Income, map the category to "বেতন", "বোনাস", "ফ্রিল্যান্সিং" or "অন্যান্য আয়".
      - Return date in YYYY-MM-DD format.
      - Return as a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              amount: { type: Type.NUMBER },
              category: { type: Type.STRING },
              note: { type: Type.STRING },
              date: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['Income', 'Expense'] }
            },
            required: ["amount", "category", "note", "date", "type"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  },

  async getDetailedInsights(transactions: Transaction[], budget: number, income: number): Promise<AIInsight> {
    const dataStr = JSON.stringify(transactions);
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyze transactions: ${dataStr}. Budget: ${budget}, Monthly Income: ${income}.
      Generate a detailed strategy in Bengali about savings, overspending, and income source diversity.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            top_category: { type: Type.STRING },
            breakdown: { 
              type: Type.ARRAY, 
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["category", "description"]
              }
            },
            warning: { type: Type.STRING },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["top_category", "breakdown", "warning", "suggestions"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  },

  async askConsultant(transactions: Transaction[], question: string, budget: number): Promise<string> {
    const dataStr = JSON.stringify(transactions);
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: ${dataStr}. Budget: ${budget}. Question: ${question}. Answer as a financial expert in Bengali.`,
    });
    return response.text || "দুঃখিত, কোনো উত্তর পাওয়া যায়নি।";
  }
};
