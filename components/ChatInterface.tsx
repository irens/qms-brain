
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Bot, User, ShieldCheck, ThumbsUp, ThumbsDown, 
  Info, Sparkles, Search, Cloud, Cpu, Brain
} from 'lucide-react';
import { ChatMessage, LLMConfig } from '../types';
import { generateQMSResponse } from '../services/llmService';

interface ChatInterfaceProps {
  config: LLMConfig;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ config }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 初始欢迎语
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: '您好！我是 QMS-Brain。系统已就绪，当前模型：DeepSeek-R1-7B。您可以上传体系文件，我将为您提供具备原文溯源的合规解答。',
        timestamp: new Date()
      }
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // 在交付版本中，Context 搜索在后端完成，此处只需传 Prompt
      const response = await generateQMSResponse(input, "", config);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        confidence: response.confidence,
        sources: response.sources,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: `系统响应失败: ${error instanceof Error ? error.message : "未知错误"}`,
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderContent = (content: string) => {
    if (content.includes('<think>')) {
      const parts = content.split(/<\/?think>/);
      return (
        <div className="space-y-4">
          <div className="bg-slate-50 border-l-4 border-indigo-400 p-4 rounded-r-xl">
            <p className="text-[10px] font-black text-indigo-500 uppercase flex items-center gap-2 mb-2 tracking-widest">
              <Brain size={14} /> 模型思考链 (Reasoning)
            </p>
            <p className="text-xs text-slate-500 italic leading-relaxed whitespace-pre-wrap">{parts[1].trim()}</p>
          </div>
          <div className="text-[15px] leading-relaxed whitespace-pre-wrap">{parts[2] ? parts[2].trim() : parts[0].trim()}</div>
        </div>
      );
    }
    return <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{content}</p>;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Brain size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-sm tracking-wide uppercase">QMS-Brain Engine</h2>
            <div className="flex items-center gap-1.5 text-[10px] text-indigo-300 font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {config.model} | 本地私有化模式
            </div>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-slate-50/30">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
              }`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className="space-y-3">
                <div className={`p-5 rounded-2xl shadow-sm ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                }`}>
                  {renderContent(msg.content)}
                </div>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="bg-white/80 backdrop-blur border border-indigo-100 rounded-xl p-4 space-y-3 animate-in fade-in slide-in-from-bottom-2">
                    <p className="text-[10px] font-black text-indigo-600 uppercase flex items-center gap-1.5 tracking-widest">
                      <ShieldCheck size={14} /> 合规依据溯源
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((src, i) => (
                        <div key={i} className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-lg text-xs text-indigo-700 font-medium hover:bg-indigo-100 transition-colors cursor-pointer">
                          <Search size={12} /> {src.fileName} (P{src.page})
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 p-5 rounded-2xl rounded-tl-none flex gap-2 shadow-sm">
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            rows={1}
            placeholder="咨询 DeepSeek 关于 QMS 合规性问题..."
            className="w-full pl-6 pr-16 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none shadow-inner"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          />
          <button 
            onClick={handleSend} 
            disabled={!input.trim() || isTyping} 
            className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-3 font-medium">
          AI 助手基于 DeepSeek-R1 本地推理，仅供合规参考，最终决策需以受控文件原件为准。
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
