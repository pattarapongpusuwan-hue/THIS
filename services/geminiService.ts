
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiDM {
  // Use gemini-3-pro-preview for complex D&D reasoning
  private model: string = 'gemini-3-pro-preview';

  constructor() {}

  async *generateStreamResponse(history: ChatMessage[]) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: msg.parts.map(part => {
          if (part.text) return { text: part.text };
          return { text: "" };
        })
      }));

      const stream = await ai.models.generateContentStream({
        model: this.model,
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 1.0, // High temperature for creative sandbox
          topP: 0.95,
          topK: 64,
          maxOutputTokens: 4096,
        },
      });

      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) yield text;
      }
    } catch (error: any) {
      console.error("Gemini DM Stream Error:", error);
      if (error?.status === 'RESOURCE_EXHAUSTED' || error?.message?.includes('429')) {
        yield "\n\n[API QUOTA EXHAUSTED]: พลังเวทมนตร์ของ Architect หมดลงชั่วคราว โปรดรอสักครู่แล้วลองใหม่อีกครั้ง หรือตรวจสอบโควต้า API ของคุณ";
      } else {
        yield `\n\n[DM Error]: เกิดความขัดข้องในมิติข้อมูล (${error?.message || 'Unknown Error'})`;
      }
    }
  }
}

export const dmService = new GeminiDM();
