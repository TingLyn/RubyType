import { GoogleGenAI, Type } from "@google/genai";
import { TokenData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTextLayout = async (text: string): Promise<TokenData[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following English text for a language learning layout. 
      Break the text down into individual words and punctuation marks. 
      For each word, provide:
      1. The original word.
      2. The IPA phonetic transcription (American English).
      3. A very concise Chinese meaning (2-4 characters max).
      
      For punctuation marks, set 'isPunctuation' to true, and leave IPA and meaning empty.
      For words, set 'isPunctuation' to false.
      
      Text to analyze:
      "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              original: { type: Type.STRING, description: "The original English word or punctuation mark" },
              ipa: { type: Type.STRING, description: "IPA phonetic symbol. Empty if punctuation." },
              meaning: { type: Type.STRING, description: "Concise Chinese translation. Empty if punctuation." },
              isPunctuation: { type: Type.BOOLEAN, description: "True if this token is just punctuation like , . ? !" }
            },
            required: ["original", "ipa", "meaning", "isPunctuation"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TokenData[];
    }
    throw new Error("No data returned from Gemini");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};