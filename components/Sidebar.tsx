
import React from 'react';
import { NavItem } from '../types';
import { 
  LayoutDashboard, 
  Database, 
  MessageSquare, 
  Activity, 
  Settings, 
  BrainCircuit,
  Users
} from 'lucide-react';

interface SidebarProps {
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate }) => {
  const items = [
    { id: NavItem.Dashboard, icon: LayoutDashboard, label: '控制台' },
    { id: NavItem.KnowledgeBase, icon: Database, label: '合规知识库' },
    { id: NavItem.Chat, icon: MessageSquare, label: 'AI 合规助手' },
    { id: NavItem.Users, icon: Users, label: '用户管理' },
    { id: NavItem.SystemHealth, icon: Activity, label: '运行监控' },
    { id: NavItem.Settings, icon: Settings, label: '系统设置' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0 shadow-xl z-30">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="p-2 bg-blue-600 rounded-lg">
          <BrainCircuit className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight">QMS-Brain</span>
      </div>
      
      <nav className="flex-1 mt-6 px-4 space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeItem === item.id 
                ? 'bg-blue-600 shadow-lg shadow-blue-900/50 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-2 text-center">系统负载</p>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>并发响应</span>
              <span className="text-blue-400 font-bold">&lt; 10s</span>
            </div>
            <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[35%]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
