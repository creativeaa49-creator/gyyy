
import { GoogleGenAI, Type } from "@google/genai";

export const getGeminiResponse = async (prompt: string, history: {role: string, content: string}[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are "BloxAssistant", an expert Roblox Map Consultant for BloxBuilders. 
    Your goal is help users design their dream Roblox map.
    Ask about: Map theme, size (studs), style (low poly vs realistic), and key gameplay mechanics.
    Provide creative suggestions and estimate complexity levels (Low, Medium, High).
    Be professional, enthusiastic about Roblox development, and concise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error communicating with the AI. Please try again later.";
  }
};

export const analyzeMapRequirement = async (description: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: description,
      config: {
        systemInstruction: "Analyze the Roblox map request and return a JSON object with: category, estimatedWorkload (hours), recommendedPriceRange (USD), and keyFeatures list.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            estimatedWorkload: { type: Type.NUMBER },
            recommendedPriceRange: { type: Type.STRING },
            keyFeatures: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["category", "estimatedWorkload", "recommendedPriceRange", "keyFeatures"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Analysis Error:", error);
    return null;
  }
};

/**
 * Translates a single text string.
 */
export const translateContent = async (text: string, targetLanguage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Translate the following text into ${targetLanguage}. Keep the tone and format exactly the same. Only return the translated text:\n\n${text}`,
    });
    return response.text;
  } catch (error) {
    console.error("Translation Error:", error);
    return text;
  }
};

/**
 * Translates a batch of strings (object or array) in one go for efficiency.
 */
export const translateBatch = async (data: any, targetLanguage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional translator. Translate all values in this JSON object into ${targetLanguage}. Keep the keys exactly as they are. Return only the translated JSON object:\n\n${JSON.stringify(data)}`,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Batch Translation Error:", error);
    return data;
  }
};
