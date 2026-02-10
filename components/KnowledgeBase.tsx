
import React, { useState, useEffect } from 'react';
import { QMSDocument } from '../types';
import { 
  FileText, 
  Search, 
  Upload, 
  MoreVertical, 
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileSpreadsheet,
  FileCode,
  UploadCloud,
  Loader2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const KnowledgeBase: React.FC = () => {
  const [docs, setDocs] = useState<QMSDocument[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isLoading, setIsLoading] = useState(false);

  // 加载文档列表
  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/documents');
      if (response.ok) {
        const data = await response.json();
        // 转换时间戳为日期格式
        const formattedDocs = data.documents.map((doc: any) => ({
          ...doc,
          uploadDate: new Date(doc.uploadDate * 1000).toISOString().split('T')[0]
        }));
        setDocs(formattedDocs);
      }
    } catch (error) {
      console.error('Failed to load documents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredDocs = docs.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIcon = (type: string) => {
    switch(type) {
      case 'pdf': return <FileText size={20} className="text-red-500" />;
      case 'xlsx': return <FileSpreadsheet size={20} className="text-emerald-500" />;
      default: return <FileCode size={20} className="text-blue-500" />;
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);

        // 模拟上传进度
        for (let progress = 0; progress <= 100; progress += 10) {
          setUploadProgress(progress);
          await new Promise(resolve => setTimeout(resolve, 100));
        }

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error('上传失败');
        }
      }
      
      // 上传完成后重新加载文档列表
      await loadDocuments();
    } catch (error) {
      console.error('上传失败:', error);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // 重置文件输入
      event.target.value = '';
    }
  };

  // 分页逻辑
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredDocs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">合规知识库</h1>
          <p className="text-slate-500">统一管理与索引您的 QMS 质量管理体系文档</p>
        </div>
        <div>
          <input
            type="file"
            id="file-upload"
            className="hidden"
            onChange={handleFileUpload}
            multiple
            accept=".pdf,.docx,.xlsx,.pptx"
          />
          <label htmlFor="file-upload" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 cursor-pointer">
            {isUploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
            {isUploading ? '上传中...' : '上传受控文档'}
          </label>
        </div>
      </div>
      
      {isUploading && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-slate-700">上传进度</span>
            <span className="text-sm font-bold text-blue-600">{uploadProgress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div 
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}


      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="搜索文档名称或编号..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              <Filter size={18} />
              <span className="text-sm">高级筛选</span>
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 text-center">
            <div className="inline-flex p-6 bg-slate-50 rounded-full mb-4">
              <Loader2 size={40} className="text-blue-500 animate-spin" />
            </div>
            <p className="text-slate-400 font-medium">加载文档中...</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-500 text-[11px] uppercase tracking-widest font-bold">
                  <tr>
                    <th className="px-8 py-4">文档名称 / 标题</th>
                    <th className="px-6 py-4">格式</th>
                    <th className="px-6 py-4">索引状态</th>
                    <th className="px-6 py-4">上传日期</th>
                    <th className="px-6 py-4">文件大小</th>
                    <th className="px-8 py-4 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentItems.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="p-2.5 bg-white border border-slate-100 shadow-sm rounded-lg group-hover:scale-110 transition-transform">
                            {getIcon(doc.type)}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-700 block mb-0.5">{doc.name}</span>
                            <span className="text-[10px] text-slate-400 font-medium">ID: QMS-{doc.id.padStart(4, '0')}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase">{doc.type}</span>
                      </td>
                      <td className="px-6 py-5">
                        {doc.status === 'indexed' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-semibold">
                            <CheckCircle2 size={14} /> 已索引
                          </span>
                        ) : doc.status === 'processing' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold animate-pulse">
                            <Clock size={14} /> 解析中
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">
                            <AlertCircle size={14} /> 错误
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5 text-slate-500 text-sm font-medium">{doc.uploadDate}</td>
                      <td className="px-6 py-5 text-slate-500 text-sm font-medium">{doc.size}</td>
                      <td className="px-8 py-5 text-right">
                        <button className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                          <MoreVertical size={18} className="text-slate-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {currentItems.length === 0 && (
              <div className="p-20 text-center">
                <div className="inline-flex p-6 bg-slate-50 rounded-full mb-4">
                  <Search size={40} className="text-slate-200" />
                </div>
                <p className="text-slate-400 font-medium">未找到相关文件，请尝试其他关键词</p>
              </div>
            )}

            {/* 分页控件 */}
            {totalPages > 1 && (
              <div className="px-8 py-6 border-t border-slate-100 flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  显示 {indexOfFirstItem + 1} 到 {Math.min(indexOfLastItem, filteredDocs.length)} 共 {filteredDocs.length} 个文件
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => paginate(1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-full hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={16} className="text-slate-400" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(page => 
                      page === 1 || 
                      page === totalPages || 
                      (page >= currentPage - 2 && page <= currentPage + 2)
                    )
                    .map((page) => (
                      <button
                        key={page}
                        onClick={() => paginate(page)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                          currentPage === page 
                            ? 'bg-blue-600 text-white' 
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  <button 
                    onClick={() => paginate(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-full hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={16} className="text-slate-400" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default KnowledgeBase;
