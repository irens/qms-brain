
import React from 'react';
import { MOCK_ENV } from '../constants';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Cpu, 
  HardDrive, 
  Terminal,
  Info,
  Server
} from 'lucide-react';

const SystemHealth: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">系统运行监控</h1>
          <p className="text-slate-500">监控本地私有化部署环境的健康状态</p>
        </div>
        <div className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 border border-emerald-200 shadow-sm">
          <CheckCircle2 size={16} />
          所有服务运行正常
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <HealthCard 
          icon={Terminal} 
          label="Python 运行环境" 
          value={MOCK_ENV.pythonVersion} 
          subValue={`虚拟环境: ${MOCK_ENV.condaEnv}`}
          color="blue"
        />
        <HealthCard 
          icon={Cpu} 
          label="硬件加速 (推理)" 
          value={MOCK_ENV.gpuAvailable ? 'NVIDIA GPU (CUDA)' : 'CPU 推理'} 
          subValue="驱动版本: 535.129.03"
          color="indigo"
        />
        <HealthCard 
          icon={HardDrive} 
          label="存储空间 (向量库)" 
          value={MOCK_ENV.diskSpace.split(' / ')[0]} 
          subValue={`总量: ${MOCK_ENV.diskSpace.split(' / ')[1]}`}
          color="orange"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Server size={20} className="text-slate-400" />
            <h3 className="font-bold text-slate-800 text-lg">Python 核心依赖检测</h3>
          </div>
          <button className="text-sm text-blue-600 font-bold hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
            立即执行自检
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {MOCK_ENV.dependencies.map((dep, i) => (
            <div key={i} className="px-8 py-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center gap-4">
                {dep.status === 'ok' ? (
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-emerald-600" />
                  </div>
                ) : dep.status === 'warning' ? (
                  <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
                    <AlertTriangle size={18} className="text-yellow-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                    <XCircle size={18} className="text-red-600" />
                  </div>
                )}
                <div>
                  <p className="font-bold text-slate-700">{dep.name}</p>
                  <p className="text-xs text-slate-400">已安装版本: {dep.version}</p>
                </div>
              </div>
              <div className="text-right">
                {dep.status === 'ok' ? (
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">Healthy</span>
                ) : dep.status === 'warning' ? (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-100">Update Available</span>
                    <p className="text-[10px] text-slate-400 font-medium">检测到新版本 v0.1.5</p>
                  </div>
                ) : (
                  <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">Missing</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600">
          <Info size={24} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 text-base">私有化部署建议</h4>
          <p className="text-sm text-blue-800 mt-1 leading-relaxed">
            检测到当前运行环境为 <strong>Windows (WSL2)</strong>。对于高并发的 PDF 表格解析任务，建议确保宿主机的内存余量不少于 8GB。
            当前向量数据库索引路径为：<code>/home/user/qms_brain/vector_db</code>，建议每周一进行全量冷备份。
          </p>
        </div>
      </div>
    </div>
  );
};

const HealthCard = ({ icon: Icon, label, value, subValue, color }: any) => {
  const colorMap: any = {
    blue: 'bg-blue-100 text-blue-600',
    indigo: 'bg-indigo-100 text-indigo-600',
    orange: 'bg-orange-100 text-orange-600'
  };
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center gap-5">
      <div className={`p-4 rounded-xl ${colorMap[color]}`}>
        <Icon size={28} />
      </div>
      <div>
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">{label}</p>
        <p className="text-xl font-bold text-slate-800">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{subValue}</p>
      </div>
    </div>
  );
};

export default SystemHealth;
