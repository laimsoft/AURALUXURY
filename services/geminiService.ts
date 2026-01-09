
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const getWellnessRecommendation = async (mood: string, concern: string) => {
  if (!API_KEY) return "Please configure an API key to receive a personalized recommendation.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User says they feel "${mood}" and their main concern is "${concern}". Suggest a luxury wellness activity (like a specific massage, meditation technique, or herbal tea) from a luxury spa's perspective. Keep it brief, poetic, and soothing.`,
      config: {
        temperature: 0.8,
        maxOutputTokens: 150,
      }
    });

    return response.text || "May we suggest a moment of silent reflection amidst our cedar groves.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The elements are shifting. Please try again for your recommendation.";
  }
};
