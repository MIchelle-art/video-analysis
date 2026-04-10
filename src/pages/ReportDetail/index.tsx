import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Calendar, Video as VideoIcon, CheckCircle2, Copy, Check } from 'lucide-react';
import { useReportStore } from '../../store/reportStore';
import VideoCard from '../../components/VideoCard';

const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const report = useReportStore((state) => state.reports.find((r) => r.id === id));
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!report) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">未找到报告</h2>
        <p className="text-gray-500 mb-6">该报告可能已被删除或链接无效</p>
        <Link to="/reports" className="text-semir hover:underline">
          返回报告列表
        </Link>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/report/${report.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="animate-in fade-in duration-500 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{report.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                生成时间：{formatDate(report.created_at)}
              </span>
              <span className="flex items-center gap-1">
                <VideoIcon className="w-4 h-4" />
                共分析 {report.videos.length} 个视频
              </span>
            </div>
          </div>
        </div>
        
        <button 
          onClick={() => setShowShareModal(true)}
          className="flex items-center justify-center space-x-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg transition-colors font-medium text-sm shadow-sm"
        >
          <Share2 className="w-4 h-4" />
          <span>分享报告</span>
        </button>
      </div>

      <div className="space-y-8">
        {/* AI Summary */}
        <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl border border-orange-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-semir">✨</span>
            AI 共性总结
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {report.ai_summary}
          </p>
        </div>

        {/* Common Factors */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">关键成功共性要素</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {report.common_factors.map((factor, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50">
                <CheckCircle2 className="w-5 h-5 text-semir shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm leading-relaxed">{factor}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Videos */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">分析样本 ({report.videos.length})</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {report.videos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">分享分析报告</h3>
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                复制下方链接即可将完整的分析报告分享给团队成员：
              </p>
              <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <input 
                  type="text" 
                  readOnly 
                  value={`${window.location.origin}/report/${report.id}`}
                  className="flex-1 bg-transparent text-sm text-gray-600 outline-none truncate"
                />
                <button 
                  onClick={handleCopyLink}
                  className="flex-shrink-0 flex items-center justify-center bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  <span className="ml-1 text-xs font-medium">{copied ? '已复制' : '复制'}</span>
                </button>
              </div>
            </div>
            <div className="bg-gray-50 p-4 flex justify-end">
              <button 
                onClick={() => setShowShareModal(false)}
                className="bg-semir text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors"
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportDetail;