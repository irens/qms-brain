
import { LLMConfig } from "../types";

// 交付版本：使用相对路径，确保无论通过哪个域名访问都能正确调用 API
const API_BASE = "/api";

export const generateQMSResponse = async (prompt: string, context: string, config: LLMConfig) => {
  try {
    const response = await fetch(`${API_BASE}/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt,
        model: config.model,
        config: {
          temperature: config.temperature,
          max_tokens: config.maxTokens
        }
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || "后端服务异常");
    }

    const data = await response.json();
    return {
      text: data.answer,
      confidence: data.confidence,
      sources: data.sources,
      isLocal: true
    };
  } catch (error) {
    console.error("QMS Query Error:", error);
    throw error;
  }
};

export const uploadToKnowledgeBase = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData
  });

  return await response.json();
};
