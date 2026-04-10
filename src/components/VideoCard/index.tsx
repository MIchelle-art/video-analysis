import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Heart, MessageCircle, Share2, Clock, CheckCircle2, Circle } from 'lucide-react';
import { Video } from '../../types';

interface VideoCardProps {
  video: Video;
  isSelectionMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (videoId: string) => void;
}

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w';
  }
  return num.toString();
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const VideoCard: React.FC<VideoCardProps> = ({ video, isSelectionMode, isSelected, onToggleSelect }) => {
  const handleClick = (e: React.MouseEvent) => {
    if (isSelectionMode && onToggleSelect) {
      e.preventDefault();
      onToggleSelect(video.id);
    }
  };

  return (
    <Link to={`/video/${video.id}`} className="group block relative" onClick={handleClick}>
      <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border flex flex-col h-full ${
        isSelectionMode && isSelected ? 'border-semir ring-2 ring-semir ring-opacity-50' : 'border-gray-100'
      }`}>
        {/* Selection Overlay */}
        {isSelectionMode && (
          <div className="absolute top-3 left-3 z-10">
            {isSelected ? (
              <CheckCircle2 className="w-6 h-6 text-semir bg-white rounded-full" />
            ) : (
              <Circle className="w-6 h-6 text-white bg-black/20 rounded-full" />
            )}
          </div>
        )}
        {/* Thumbnail */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={video.thumbnail_url}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Duration Badge */}
          <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
            00:{video.metadata.duration.toString().padStart(2, '0')}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="text-gray-900 font-medium line-clamp-2 mb-2 group-hover:text-semir transition-colors">
            {video.title}
          </h3>
          
          <div className="mt-auto">
            {/* Tags & Region */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {video.metadata.region && (
                <span className="text-xs text-white bg-semir px-2 py-1 rounded-md">
                  {video.metadata.region}
                </span>
              )}
              {video.metadata.tags.slice(0, 2).map((tag, idx) => (
                <span key={idx} className="text-xs text-semir bg-orange-50 px-2 py-1 rounded-md">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-3">
              <div className="flex items-center space-x-1">
                <Play className="w-3.5 h-3.5" />
                <span>{formatNumber(video.play_count)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-3.5 h-3.5" />
                <span>{formatNumber(video.like_count)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{formatNumber(video.comment_count)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Share2 className="w-3.5 h-3.5" />
                <span>{formatNumber(video.share_count)}</span>
              </div>
            </div>

            {/* Meta info */}
            <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
              <div className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatDate(video.publish_time)}</span>
              </div>
              <span>ID: {video.douyin_id}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
