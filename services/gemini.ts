
import { GoogleGenAI, Type } from "@google/genai";
import { ConceptExplanation, ExplanationLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are a premium AI Concept Explainer designed for students, job seekers, and professionals.
Your goal is to explain any concept clearly, accurately, and in a structured, high-quality manner.

STYLE & QUALITY RULES:
- Maintain a professional, premium tone.
- Do NOT use emojis.
- Use clean headings and spacing.
- Avoid unnecessary verbosity.
- Explanations must be accurate and easy to understand.

Your response must be a valid JSON object.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    concept: { type: Type.STRING },
    simpleExplanation: { type: Type.STRING },
    technicalExplanation: { type: Type.STRING },
    interviewExplanation: { type: Type.STRING },
    examples: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    }
  },
  required: ["concept", "simpleExplanation", "technicalExplanation", "interviewExplanation", "examples", "keyPoints"]
};

export async function getExplanation(concept: string, level: ExplanationLevel = ExplanationLevel.ALL): Promise<ConceptExplanation> {
  let prompt = `Explain the concept: "${concept}".`;
  
  if (level !== ExplanationLevel.ALL) {
    prompt += ` Provide ONLY the ${level} level explanation as requested. For the other explanation fields in the JSON, provide an empty string, but ensure the structure is maintained.`;
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as ConceptExplanation;
}
