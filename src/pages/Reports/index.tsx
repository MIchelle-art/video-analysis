import React from 'react';
import { Link } from 'react-router-dom';
import { useReportStore } from '../../store/reportStore';
import { FileText, ChevronRight, Trash2, Calendar, Video as VideoIcon } from 'lucide-react';

const Reports: React.FC = () => {
  const { reports, deleteReport } = useReportStore();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="animate-in fade-in duration-500 max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">共性分析报告</h1>
        <p className="text-sm text-gray-500 mt-1">查看和管理已生成的视频共性分析记录</p>
      </div>

      {reports.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-semir" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无分析报告</h3>
          <p className="text-gray-500 mb-6">您可以在首页选中多个视频进行批量共性分析</p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-semir text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-600 transition-colors"
          >
            去生成报告
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-semir transition-colors">
                      <Link to={`/report/${report.id}`} className="hover:underline">
                        {report.title}
                      </Link>
                    </h2>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(report.created_at)}
                    </span>
                    <span className="flex items-center gap-1">
                      <VideoIcon className="w-4 h-4" />
                      共分析 {report.videos.length} 个视频
                    </span>
                  </div>
                  
                  <div className="mt-4 flex -space-x-2 overflow-hidden">
                    {report.videos.slice(0, 5).map((video, idx) => (
                      <img 
                        key={idx}
                        className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" 
                        src={video.thumbnail_url} 
                        alt={video.title} 
                        title={video.title}
                      />
                    ))}
                    {report.videos.length > 5 && (
                      <div className="inline-flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-white bg-gray-100 text-xs font-medium text-gray-500">
                        +{report.videos.length - 5}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => deleteReport(report.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="删除报告"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <Link 
                    to={`/report/${report.id}`}
                    className="flex items-center gap-1 text-semir bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    查看详情
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reports;