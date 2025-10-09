
import { GoogleGenAI, Type } from "@google/genai";
import { Formula, Mode } from "../types";

// Ensure the API_KEY is available in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: apiKey! });

export const getAiAssistance = async (prompt: string): Promise<string> => {
  if (!apiKey) {
      return "API key is not configured. Please set the API_KEY environment variable.";
  }
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful assistant for a calculator app. Keep your answers concise and related to math, physics, or statistics. Question: ${prompt}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    return "Sorry, I couldn't fetch a response. Please check the console for details.";
  }
};

export const getAiFormula = async (query: string, mode: Mode): Promise<Formula[]> => {
  if (!apiKey) {
      throw new Error("API key is not configured.");
  }
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert in scientific formulas. A user is looking for a formula related to "${query}" in the context of "${mode}". Find relevant formulas and return them as a JSON array. Each object in the array should have three keys: "name" (the formula's common name), "equation" (the formula in a math.js compatible format), and "description" (a brief explanation). If you can't find a formula, return an empty array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              equation: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["name", "equation", "description"],
          },
        },
      }
    });
    
    const jsonString = response.text.trim();
    if (!jsonString) {
      return [];
    }
    const formulas = JSON.parse(jsonString);
    return formulas as Formula[];

  } catch (error) {
    console.error("Error fetching formulas from Gemini API:", error);
    throw new Error("Failed to fetch formulas from AI. Please try again.");
  }
};