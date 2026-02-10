
import React, { useState, useEffect } from 'react';
import { NavItem, LLMConfig } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import KnowledgeBase from './components/KnowledgeBase';
import ChatInterface from './components/ChatInterface';
import UserManagement from './components/UserManagement';
import SystemHealth from './components/SystemHealth';
import { DEFAULT_LLM_CONFIG } from './constants';
import { Bell, Search, ShieldCheck, Cpu, Cloud, Key, Sliders, Save, Info, Brain } from 'lucide-react';

const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<NavItem>(NavItem.Dashboard);
  const [llmConfig, setLlmConfig] = useState<LLMConfig>(() => {
    const saved = localStorage.getItem('qms_llm_config');
    return saved ? JSON.parse(saved) : DEFAULT_LLM_CONFIG;
  });

  const handleSaveConfig = () => {
    localStorage.setItem('qms_llm_config', JSON.stringify(llmConfig));
    alert("配置已应用！系统当前运行在 DeepSeek-R1 引擎上。");
  };

  const renderContent = () => {
    switch (activeItem) {
      case NavItem.Dashboard: return <Dashboard />;
      case NavItem.KnowledgeBase: return <KnowledgeBase />;
      case NavItem.Chat: return <ChatInterface config={llmConfig} />;
      case NavItem.Users: return <UserManagement />;
      case NavItem.SystemHealth: return <SystemHealth />;
      case NavItem.Settings:
        return (
          <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-800">DeepSeek 引擎配置</h1>
              <p className="text-slate-500 mt-1">管理员可在此调整本地私有化部署的 LLM 性能参数</p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Brain size={18} className="text-indigo-400" />
                    <h3 className="font-bold">DeepSeek-R1 本地推理</h3>
                  </div>
                  <span className="text-[10px] font-black uppercase px-2 py-1 rounded bg-emerald-500 text-white">
                    {llmConfig.useCloudAPI ? 'Cloud API' : 'Ollama Local'}
                  </span>
                </div>

                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
                        <Cpu size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-700">私有化本地部署 (推荐)</p>
                        <p className="text-[10px] text-slate-400 font-medium">使用本地显卡资源，无需连接公网</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={!llmConfig.useCloudAPI} onChange={(e) => setLlmConfig({...llmConfig, useCloudAPI: !e.target.checked})} />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">模型标签</label>
                      <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm" value={llmConfig.model} onChange={(e) => setLlmConfig({...llmConfig, model: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">推理温度: {llmConfig.temperature}</label>
                      <input type="range" min="0" max="1" step="0.1" className="w-full h-2 bg-slate-200 rounded-lg accent-indigo-600 mt-4" value={llmConfig.temperature} onChange={(e) => setLlmConfig({...llmConfig, temperature: parseFloat(e.target.value)})} />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                    <button onClick={handleSaveConfig} className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-xl hover:bg-black shadow-lg transition-all active:scale-95 text-sm font-bold">
                      <Save size={16} /> 保存配置并应用
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar activeItem={activeItem} onNavigate={setActiveItem} />
      <div className="ml-64 flex flex-col min-h-screen">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center gap-4 bg-slate-100 px-4 py-2.5 rounded-xl w-[400px]">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="搜索 QMS 知识库..." className="bg-transparent border-none outline-none text-sm w-full font-medium" />
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 mr-4 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
               <Brain size={14} className="text-indigo-500" />
               <span className="text-[10px] font-black text-indigo-600 uppercase">DeepSeek Active</span>
            </div>
            <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800 leading-none">Admin</p>
                <span className="text-[10px] text-emerald-500 uppercase font-black">在线</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center border-2 border-white shadow-md text-white font-bold">Q</div>
            </div>
          </div>
        </header>
        <main className="p-8 flex-1"><div className="max-w-7xl mx-auto">{renderContent()}</div></main>
      </div>
    </div>
  );
};

export default App;
