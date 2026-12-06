import { GoogleGenAI } from "@google/genai";
import { env } from "./env.js";

/**
 * The Google Gen AI SDK is configured once and reused across requests.
 * Set GEMINI_API_KEY=demo to use the deterministic local demo engine
 * (useful for local UI development without a Gemini quota).
 */
export const isDemoAI = env.GEMINI_API_KEY.trim().toLowerCase() === "demo";

export const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

export const geminiConfig = {
  model: env.GEMINI_MODEL,
  temperature: 0.1,
  responseMimeType: "application/json",
};
