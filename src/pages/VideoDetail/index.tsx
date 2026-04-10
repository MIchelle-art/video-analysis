import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Heart, MessageCircle, Share2, Sparkles, Image as ImageIcon, FileText, Target, Download, Copy, Check } from 'lucide-react';
import TrendChart from '../../components/Charts/TrendChart';
import { mockVideos, getMockAnalysis } from '../../mock/data';
import { Video, Analysis } from '../../types';

const VideoDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [video, setVideo] = useState<Video | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [activeTab, setActiveTab] = useState<'frame' | 'script' | 'factors' | 'summary'>('summary');
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (id) {
      const foundVideo = mockVideos.find(v => v.id === id);
      if (foundVideo) {
        setVideo(foundVideo);
        setAnalysis(getMockAnalysis(id));
      }
    }
  }, [id]);

  if (!video || !analysis) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-semir"></div>
      </div>
    );
  }

  // Mock trend data
  const trendData = Array.from({ length: 7 }, (_, i) => 
    Math.floor(video.play_count * (0.5 + Math.random() * 0.5 * (i / 7)))
  );
  const trendDates = Array.from({ length: 7 }, (_, i) => `第${i + 1}天`);

  const handleExportReport = () => {
    // 模拟生成报告并显示分享弹窗
    setShowShareModal(true);
    setCopied(false);
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/share/report/${video.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="animate-in fade-in duration-500 pb-12 relative">
      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">分析报告已生成</h3>
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                复制下方链接即可将完整的分析报告（包含数据趋势、画面分析、脚本分析等）分享给团队成员：
              </p>
              <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <input 
                  type="text" 
                  readOnly 
                  value={`${window.location.origin}/share/report/${video.id}`}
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

      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight line-clamp-1">{video.title}</h1>
            <p className="text-sm text-gray-500 mt-1">发布于 {new Date(video.publish_time).toLocaleDateString()} · ID: {video.douyin_id}</p>
          </div>
        </div>
        
        <button 
          onClick={handleExportReport}
          className="flex items-center justify-center space-x-2 bg-semir hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm shadow-sm"
        >
          <Download className="w-4 h-4" />
          <span>导出分析报告</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Video & Stats */}
        <div className="lg:col-span-1 space-y-6">
          {/* Video Player Mock */}
          <div className="bg-black rounded-2xl aspect-[9/16] overflow-hidden relative shadow-lg">
            <img 
              src={video.thumbnail_url} 
              alt={video.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-medium text-gray-900 mb-4">核心数据</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-center text-semir mb-1">
                  <Play className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">播放量</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{(video.play_count / 10000).toFixed(1)}w</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center text-gray-500 mb-1">
                  <Heart className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">点赞</span>
                </div>
                <div className="text-xl font-bold text-gray-900">{(video.like_count / 10000).toFixed(1)}w</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center text-gray-500 mb-1">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">评论</span>
                </div>
                <div className="text-xl font-bold text-gray-900">{(video.comment_count / 10000).toFixed(1)}w</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center text-gray-500 mb-1">
                  <Share2 className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">分享</span>
                </div>
                <div className="text-xl font-bold text-gray-900">{(video.share_count / 10000).toFixed(1)}w</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Analysis */}
        <div className="lg:col-span-2 space-y-6">
          {/* Trend Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-medium text-gray-900 mb-4">数据趋势 (发布后7天)</h3>
            <TrendChart title="" data={trendData} xAxis={trendDates} />
          </div>

          {/* Analysis Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex border-b border-gray-100">
              <button 
                onClick={() => setActiveTab('summary')}
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center border-b-2 transition-colors ${activeTab === 'summary' ? 'border-semir text-semir bg-orange-50/30' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              >
                <Sparkles className="w-4 h-4 mr-2" /> AI 总结
              </button>
              <button 
                onClick={() => setActiveTab('frame')}
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center border-b-2 transition-colors ${activeTab === 'frame' ? 'border-semir text-semir bg-orange-50/30' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              >
                <ImageIcon className="w-4 h-4 mr-2" /> 画面分析
              </button>
              <button 
                onClick={() => setActiveTab('script')}
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center border-b-2 transition-colors ${activeTab === 'script' ? 'border-semir text-semir bg-orange-50/30' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              >
                <FileText className="w-4 h-4 mr-2" /> 脚本分析
              </button>
              <button 
                onClick={() => setActiveTab('factors')}
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center border-b-2 transition-colors ${activeTab === 'factors' ? 'border-semir text-semir bg-orange-50/30' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              >
                <Target className="w-4 h-4 mr-2" /> 成功要素
              </button>
            </div>

            <div className="p-6 min-h-[300px]">
              {activeTab === 'summary' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                  <div className="bg-orange-50 border border-orange-100 p-5 rounded-xl">
                    <h4 className="text-semir font-medium flex items-center mb-3">
                      <Sparkles className="w-5 h-5 mr-2" />
                      核心洞察
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {analysis.ai_summary}
                    </p>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-medium text-gray-900 mb-3">视频描述</h4>
                    <p className="text-gray-600 bg-gray-50 p-4 rounded-lg text-sm leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'frame' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">核心元素</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.frame_analysis.main_elements.map((el, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {el}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">主色调</h4>
                    <div className="flex gap-3">
                      {analysis.frame_analysis.color_scheme.map((color, i) => (
                        <div key={i} className="flex flex-col items-center">
                          <div 
                            className="w-12 h-12 rounded-full border border-gray-200 shadow-sm"
                            style={{ backgroundColor: color }}
                          ></div>
                          <span className="text-xs text-gray-500 mt-1">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">场景切换数</div>
                      <div className="text-xl font-bold text-gray-900">{analysis.frame_analysis.scene_changes} 次</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">节奏特征</div>
                      <div className="text-gray-900 font-medium">{analysis.frame_analysis.pacing}</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'script' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-semir">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">HOOK (前3秒黄金开头)</h4>
                    <p className="text-gray-900 font-medium">{analysis.script_analysis.hook}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">BODY (主体内容)</h4>
                    <p className="text-gray-700">{analysis.script_analysis.body}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-400">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">CTA (行动号召)</h4>
                    <p className="text-gray-700 italic">{analysis.script_analysis.cta}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">高频关键词</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.script_analysis.keywords.map((kw, i) => (
                        <span key={i} className="bg-orange-50 text-semir border border-orange-100 px-3 py-1 rounded-md text-sm">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'factors' && (
                <div className="animate-in fade-in slide-in-from-bottom-2">
                  <ul className="space-y-4">
                    {analysis.success_factors.map((factor, i) => (
                      <li key={i} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 text-semir flex items-center justify-center font-bold text-sm mr-3 mt-0.5">
                          {i + 1}
                        </div>
                        <p className="text-gray-700 text-lg">{factor}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;