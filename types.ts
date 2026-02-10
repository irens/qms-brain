
export enum NavItem {
  Dashboard = 'dashboard',
  KnowledgeBase = 'knowledge-base',
  Chat = 'chat',
  Users = 'users',
  SystemHealth = 'system-health',
  Settings = 'settings'
}

export interface LLMConfig {
  useCloudAPI: boolean;
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface QMSDocument {
  id: string;
  name: string;
  type: 'pdf' | 'xlsx' | 'docx';
  size: string;
  uploadDate: string;
  status: 'indexed' | 'processing' | 'error';
  pages?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: SourceReference[];
  confidence?: number;
  timestamp: Date;
  feedback?: 'like' | 'dislike';
}

export interface SourceReference {
  fileName: string;
  page?: number;
  snippet?: string;
  relevance: number;
}

export interface EnvStatus {
  pythonVersion: string;
  condaEnv: string;
  dependencies: { name: string; version: string; status: 'ok' | 'warning' | 'error' }[];
  gpuAvailable: boolean;
  diskSpace: string;
  avgResponseTime: string;
  concurrentRequests: number;
}
