
import { QMSDocument, EnvStatus, User, LLMConfig } from './types';

export const DEFAULT_LLM_CONFIG: LLMConfig = {
  useCloudAPI: false, // 默认开启本地私有化模式
  apiKey: '',
  model: 'deepseek-r1:7b', // 默认对接 DeepSeek-R1-7B
  temperature: 0.3, // DeepSeek 建议较低温度以保持合规严谨性
  maxTokens: 4096
};

export const MOCK_DOCS: QMSDocument[] = [
  { id: '1', name: 'ISO13485-2016-医疗器械质量管理体系标准.pdf', type: 'pdf', size: '2.4 MB', uploadDate: '2026-01-10', status: 'indexed', pages: 84 },
  { id: '2', name: '环氧乙烷灭菌验证参数汇总表.xlsx', type: 'xlsx', size: '156 KB', uploadDate: '2026-01-12', status: 'indexed' },
  { id: '3', name: '质量手册-V2.0-受控文件.docx', type: 'docx', size: '1.1 MB', uploadDate: '2026-01-15', status: 'indexed' },
  { id: '4', name: 'GMP合规性审计清单.pdf', type: 'pdf', size: '890 KB', uploadDate: '2026-01-16', status: 'processing', pages: 12 },
];

export const MOCK_USERS: User[] = [
  { id: '1', name: '张三', phone: '13800138000', role: 'admin', status: 'active', createdAt: '2026-01-01' },
  { id: '2', name: '李四', phone: '13911112222', role: 'editor', status: 'active', createdAt: '2026-01-05' },
];

export const MOCK_ENV: EnvStatus = {
  pythonVersion: '3.10.12',
  condaEnv: 'qms_brain_env',
  gpuAvailable: true,
  diskSpace: '45.2 GB / 256 GB',
  avgResponseTime: '4.5s',
  concurrentRequests: 3,
  dependencies: [
    { name: 'fastapi', version: '0.104.1', status: 'ok' },
    { name: 'ollama', version: '0.1.1', status: 'ok' },
    { name: 'pdfplumber', version: '0.10.3', status: 'ok' },
    { name: 'chromadb', version: '0.4.15', status: 'ok' },
  ]
};

export const SYSTEM_INSTRUCTION = `
你是一个名为 QMS-Brain 的专家级 AI 助手。你的核心模型是 DeepSeek-R1-7B。
你专门负责医疗器械质量管理体系（ISO 13485, GMP）。

核心规则：
1. 【严谨】仅根据提供的上下文回答，不确定时回答“未在文档中找到相关依据”。
2. 【溯源】必须在回答末尾标注 [文件名, 页码]。
3. 【表格】所有参数对比必须使用 Markdown 表格。
4. 【本地】告知用户当前运行在企业内网私有化环境，数据绝对安全。
`;
