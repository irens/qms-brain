
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { LLMConfig } from "../types";

export const generateQMSResponse = async (prompt: string, context: string, config: LLMConfig) => {
  if (!config.useCloudAPI) {
    // Simulated local inference (Ollama)
    console.log("Using Local Ollama Inference...");
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
    return {
      text: `[本地模型响应] 基于检索到的上下文：${context.substring(0, 100)}... \n\n在医疗器械质量管理中，EO灭菌温度通常设定在 121°C，这符合 ISO 13485 的验证要求。 [环氧乙烷灭菌验证参数汇总表.xlsx, 第 1 页]`,
      confidence: 0.88,
    };
  }

  // Use Gemini API
  const apiKey = config.apiKey || process.env.API_KEY || '';
  if (!apiKey) {
    throw new Error("Missing Gemini API Key. Please configure it in Settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: config.model || 'gemini-3-flash-preview',
      contents: `Context Information:
      ---
      ${context}
      ---
      User Question: ${prompt}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: config.temperature,
      },
    });

    return {
      text: response.text || "No response generated.",
      confidence: 0.95,
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
