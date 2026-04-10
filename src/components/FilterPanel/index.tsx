import React from 'react';
import { Filter, Calendar, TrendingUp } from 'lucide-react';
import { VideoFilters } from '../../types';

interface FilterPanelProps {
  filters: VideoFilters;
  onFilterChange: (filters: VideoFilters) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange }) => {
  const handleSortChange = (sortBy: VideoFilters['sortBy']) => {
    onFilterChange({ ...filters, sortBy });
  };

  const handleRegionChange = (region: string) => {
    onFilterChange({ ...filters, region: region === '全部' ? undefined : region });
  };

  const regions = ['全部', '华东', '华南', '华北', '西南'];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Quick Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <div className="flex items-center text-gray-500 mr-2 shrink-0">
            <Filter className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">筛选</span>
          </div>
          
          <button 
            className="px-3 py-1.5 text-sm rounded-full bg-orange-50 text-semir border border-orange-100 whitespace-nowrap"
          >
            全部视频
          </button>
          <button 
            className="px-3 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100 whitespace-nowrap"
          >
            近7天
          </button>
          <button 
            className="px-3 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100 whitespace-nowrap"
          >
            近30天
          </button>
          <button 
            className="px-3 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100 whitespace-nowrap"
          >
            播放量 &gt; 100w
          </button>
        </div>

        {/* Right: Sort Options */}
        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-sm text-gray-500 mr-2">排序：</span>
          <select 
            className="text-sm border-gray-200 rounded-md py-1.5 pl-3 pr-8 focus:ring-semir focus:border-semir bg-gray-50"
            value={filters.sortBy || 'play_count'}
            onChange={(e) => handleSortChange(e.target.value as VideoFilters['sortBy'])}
          >
            <option value="play_count">播放量从高到低</option>
            <option value="like_count">点赞数从高到低</option>
            <option value="publish_time">最新发布</option>
          </select>
        </div>
      </div>

      {/* Region Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto hide-scrollbar pt-2 border-t border-gray-50">
        <span className="text-sm text-gray-500 mr-2 shrink-0">大区：</span>
        {regions.map((region) => {
          const isSelected = filters.region === region || (!filters.region && region === '全部');
          return (
            <button
              key={region}
              onClick={() => handleRegionChange(region)}
              className={`px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-colors ${
                isSelected 
                  ? 'bg-orange-50 text-semir border border-orange-100 font-medium' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-transparent'
              }`}
            >
              {region}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FilterPanel;