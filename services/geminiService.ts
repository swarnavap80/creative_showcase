
import { GoogleGenAI, Type } from "@google/genai";

export const geminiService = {
  analyzeImage: async (base64Image: string): Promise<{ title: string; description: string; tags: string[] }> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
    
    // Extract mime type from base64 if present, or default to image/png
    const mimeMatch = base64Image.match(/^data:(image\/[a-z]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';
    const cleanBase64 = base64Image.replace(/^data:image\/[a-z]+;base64,/, "");

    const prompt = "Analyze this image and provide a creative title, a short artistic description (2 sentences max), and 3-5 relevant hashtags/tags.";

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: cleanBase64, mimeType } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              tags: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["title", "description", "tags"]
          }
        }
      });

      const result = JSON.parse(response.text);
      return result;
    } catch (error) {
      console.error("Gemini analysis failed:", error);
      return {
        title: "Untitled Artwork",
        description: "A beautiful memory captured through the lens of creativity.",
        tags: ["art", "creative", "memory"]
      };
    }
  }
};
