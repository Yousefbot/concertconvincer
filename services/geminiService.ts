
import { GoogleGenAI, Type } from "@google/genai";
import { DadPersonality, PitchData } from "../types";

export const generatePitch = async (
  personality: DadPersonality,
  concertName: string,
  cost: number = 100
): Promise<PitchData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Help me convince my dad to let me go to a concert called "${concertName}". 
    The cost is exactly ${cost} Riyals. 
    My dad's personality is "${personality}".
    
    Create a professional, persuasive, and respectful presentation script.
    Focus on the value of ${cost} Riyals (which is quite reasonable).
    Include specific counter-arguments for a dad with this personality.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          openingStatement: { type: Type.STRING },
          keyArguments: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          counterArgs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                concern: { type: Type.STRING },
                rebuttal: { type: Type.STRING }
              }
            }
          },
          closingDeal: { type: Type.STRING }
        },
        required: ["openingStatement", "keyArguments", "counterArgs", "closingDeal"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}') as PitchData;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Persuasion engine failed. Try again!");
  }
};
