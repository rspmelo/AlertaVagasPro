
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateJobDescription = async (title: string, requirements: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Crie uma descrição de vaga profissional para o cargo de "${title}" em português do Brasil. Requisitos: ${requirements.join(', ')}. O texto deve ser conciso, atraente para profissionais de saúde e focado no mercado brasileiro.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erro ao gerar descrição. Por favor, insira manualmente.";
  }
};

export const enhanceResume = async (experience: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Melhore a seguinte experiência profissional de um farmacêutico para um currículo em português do Brasil, tornando-a mais impactante e otimizada com palavras-chave para sistemas de recrutamento (ATS): ${experience}`,
      config: {
        temperature: 0.6,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return experience;
  }
};
