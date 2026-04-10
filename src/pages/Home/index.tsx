import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VideoCard from '../../components/VideoCard';
import FilterPanel from '../../components/FilterPanel';
import { Video, VideoFilters } from '../../types';
import { mockVideos } from '../../mock/data';
import { useReportStore, Report } from '../../store/reportStore';
import { Layers, Loader2 } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const addReport = useReportStore((state) => state.addReport);

  const [videos, setVideos] = useState<Video[]>([]);
  const [filters, setFilters] = useState<VideoFilters>({ sortBy: 'play_count' });
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // In a real app, this would be an API call with filters
    // Here we just use the mock data and apply sorting
    let result = [...mockVideos];
    
    // Filter by region
    if (filters.region) {
      result = result.filter(video => video.metadata.region === filters.region);
    }
    
    if (filters.sortBy) {
      result.sort((a, b) => {
        if (filters.sortBy === 'publish_time') {
          return new Date(b.publish_time).getTime() - new Date(a.publish_time).getTime();
        }
        return (b[filters.sortBy as keyof Video] as number) - (a[filters.sortBy as keyof Video] as number);
      });
    }
    
    setVideos(result);
  }, [filters]);

  const handleToggleSelect = (videoId: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(videoId)) {
        next.delete(videoId);
      } else {
        next.add(videoId);
      }
      return next;
    });
  };

  const handleGenerateReport = () => {
    if (selectedIds.size < 2) return;
    
    setIsGenerating(true);
    // 模拟接口调用生成报告
    setTimeout(() => {
      const selectedVideos = videos.filter(v => selectedIds.has(v.id));
      const newReport: Report = {
        id: `rep_${Date.now()}`,
        title: `视频共性分析报告 - ${new Date().toLocaleDateString()}`,
        created_at: new Date().toISOString(),
        videos: selectedVideos,
        common_factors: [
          '高频使用"痛点+解决方案"结构',
          '视觉风格统一，主打品牌色调与生活化场景',
          '前3秒设置了强力Hook，成功吸引留存',
          '通过互动性提问，评论率平均高出同行20%'
        ],
        ai_summary: '基于您选择的视频内容，AI分析发现这批视频在目标受众定位上具有高度一致性。它们普遍采用了紧凑的剪辑节奏，并在文案中强调了产品的功能性卖点（如“显瘦”、“百搭”等）。建议在后续的内容策划中，继续沿用这种强反差、高信息密度的叙事逻辑。'
      };
      
      addReport(newReport);
      setIsGenerating(false);
      navigate(`/report/${newReport.id}`);
    }, 1500);
  };

  return (
    <div className="animate-in fade-in duration-500 pb-24">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-gray-900">视频列表</h1>
        <button
          onClick={() => {
            setIsSelectionMode(!isSelectionMode);
            setSelectedIds(new Set());
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isSelectionMode 
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
              : 'bg-orange-50 text-semir hover:bg-orange-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          {isSelectionMode ? '退出多选' : '批量共性分析'}
        </button>
      </div>

      <FilterPanel filters={filters} onFilterChange={setFilters} />

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map(video => (
          <VideoCard 
            key={video.id} 
            video={video} 
            isSelectionMode={isSelectionMode}
            isSelected={selectedIds.has(video.id)}
            onToggleSelect={handleToggleSelect}
          />
        ))}
      </div>

      {videos.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-500">没有找到符合条件的视频</p>
        </div>
      )}

      {/* Floating Action Bar for Batch Selection */}
      {isSelectionMode && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] p-4 z-50 animate-in slide-in-from-bottom-full duration-300">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="text-sm">
              已选择 <span className="font-bold text-semir text-lg">{selectedIds.size}</span> 个视频
              {selectedIds.size < 2 && <span className="text-gray-400 ml-2">(请至少选择2个视频进行共性分析)</span>}
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setIsSelectionMode(false);
                  setSelectedIds(new Set());
                }}
                className="px-6 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                disabled={selectedIds.size < 2 || isGenerating}
                onClick={handleGenerateReport}
                className="flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium text-white bg-semir hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Layers className="w-4 h-4" />}
                {isGenerating ? '生成中...' : '生成分析报告'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;