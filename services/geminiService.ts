import { GoogleGenAI } from "@google/genai";
import { LocationData, AnalysisResult, Language } from '../types';
import { getSystemInstruction } from '../constants';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeImage = async (
  base64Image: string,
  location: LocationData | undefined,
  language: Language
): Promise<AnalysisResult> => {
  try {
    const model = 'gemini-2.5-flash'; // Using Flash for multimodal + tools support

    const promptText = language === 'es' 
      ? "Analiza este objeto. Identifica qué es y su composición material. Dime específicamente cómo reciclarlo localmente según mi ubicación, o dame una idea creativa de upcycling si no se puede reciclar."
      : "Analyze this item. Identify what it is and its material composition. Tell me specifically how to recycle it locally based on my location, or give me a creative upcycling idea if it cannot be recycled.";

    const parts: any[] = [
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image,
        },
      },
      {
        text: promptText,
      },
    ];

    // Configure Tools (Maps & Search)
    const tools: any[] = [{ googleMaps: {} }, { googleSearch: {} }];
    
    // Configure Location for Grounding if available
    let toolConfig = {};
    if (location) {
      toolConfig = {
        retrievalConfig: {
          latLng: {
            latitude: location.latitude,
            longitude: location.longitude,
          },
        },
      };
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts },
      config: {
        systemInstruction: getSystemInstruction(language),
        tools: tools,
        toolConfig: toolConfig,
        // Note: responseMimeType and responseSchema are NOT allowed with googleMaps
      },
    });

    const text = response.text || (language === 'es' ? "No se pudo generar un análisis." : "No analysis could be generated.");
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      text,
      groundingChunks,
      image: base64Image,
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
