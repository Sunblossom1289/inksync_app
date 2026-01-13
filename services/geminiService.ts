
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getWritingAssistance = async (title: string, currentContent: string, task: string) => {
  try {
    const prompt = `
      You are an expert editor and co-author on a collaborative writing platform.
      The article is titled: "${title}".
      The current content is: "${currentContent}".
      
      Your task is: ${task}.
      
      Please provide a helpful, creative, and concise response to help the author move forward. 
      Keep the tone friendly and professional.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "I couldn't generate a response right now. Try again!";
  } catch (error) {
    console.error("Gemini assistance error:", error);
    return "Error getting AI assistance. Check your connection or API key.";
  }
};

export const suggestCollaborators = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest 3 fictional personas who would be great co-authors for a topic about "${topic}". For each, provide a Name, a short Tagline, and a Reason why they are a good fit. Return as a clean JSON array with keys: name, tagline, reason.`,
      config: {
        responseMimeType: "application/json"
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return [];
  }
};
