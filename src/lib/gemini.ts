// lib/gemini.ts
// Google Gemini integration helpers.

import { Gemini } from '@google/genai';

const geminiApiKey = import.meta.env.VITE_GOOGLE_API_KEY;

if (!geminiApiKey) {
  throw new Error('Gemini API key is required. Set VITE_GOOGLE_API_KEY in your environment.');
}

const geminiClient = new Gemini({ apiKey: geminiApiKey });

export const getGeminiClient = () => geminiClient;

export const generateGeminiText = async (
  prompt: string,
  options?: { maxOutputTokens?: number; temperature?: number },
) => {
  try {
    const response = await geminiClient.generateText({
      model: 'gemini-2.5-flash',
      prompt,
      maxOutputTokens: options?.maxOutputTokens,
      temperature: options?.temperature,
    });

    if (!response || !('candidates' in response) || response.candidates.length === 0) {
      throw new Error('Gemini returned an unexpected response.');
    }

    return response.candidates[0]?.content ?? '';
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Gemini API request failed.';
    throw new Error(`Gemini error: ${message}`);
  }
};
