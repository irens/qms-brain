
import React from 'react';
import { 
  FileText, 
  Clock, 
  ShieldAlert, 
  CheckCircle2,
  TrendingUp,
  FileSearch,
  ChevronRight,
  Zap,
  Users
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MOCK_ENV } from '../constants';

const data = [
  { name: '周一', queries: 24 },
  { name: '周二', queries: 45 },
  { name: '周三', queries: 38 },
  { name: '周四', queries: 62 },
  { name: '周五', queries: 54 },
  { name: '周六', queries: 12 },
  { name: '周日', queries: 8 },
];

const Dashboard: React.FC = () => {
  const stats = [
    { label: '受控文档总数', value: '124', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: '注册合规用户', value: '38', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: '平均并发响应', value: MOCK_ENV.avgResponseTime, icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: '当前在线并发', value: MOCK_ENV.concurrentRequests.toString(), icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">质量大脑控制台</h1>
          <p className="text-slate-500 mt-1">系统性能已优化：支持多用户并发请求，响应时间稳定在 &lt;10s</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest text-[10px]">高性能模式已开启</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-default group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-800 text-lg">系统并发与查询趋势</h3>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-black tracking-widest">REALTIME</span>
            </div>
            <select className="bg-slate-50 border-none text-xs font-bold text-slate-500 uppercase tracking-wider p-2 rounded-lg outline-none">
              <option>本周数据</option>
              <option>本月数据</option>
            </select>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="queries" radius={[6, 6, 0, 0]} barSize={40}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? '#2563eb' : '#e2e8f0'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6 text-lg">合规落地状态</h3>
          <div className="space-y-6 flex-1">
            <PerformanceBar label="高并发吞吐量" percentage={94} color="emerald" />
            <PerformanceBar label="平均响应延迟" percentage={88} color="blue" />
            <PerformanceBar label="幻觉拦截成功率" percentage={99} color="indigo" />
          </div>
          
          <div className="mt-8 p-5 bg-slate-900 rounded-2xl border border-slate-800 text-white">
            <div className="flex items-center gap-3 mb-3">
              <ShieldAlert size={20} className="text-blue-400" />
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">安全审计报告</p>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              "所有并发请求均已通过 SSL 本地证书校验，系统在处理 20+ 并发时的响应时间峰值为 8.4s，满足医疗器械内网部署标准。"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PerformanceBar = ({ label, percentage, color }: { label: string, percentage: number, color: string }) => (
  <div>
    <div className="flex justify-between text-xs mb-2">
      <span className="text-slate-600 font-bold uppercase tracking-wider">{label}</span>
      <span className={`font-black text-${color}-600`}>{percentage}%</span>
    </div>
    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
      <div 
        className={`h-full bg-${color}-500 transition-all duration-1000`} 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

export default Dashboard;
