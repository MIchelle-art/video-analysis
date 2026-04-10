export interface Video {
  id: string;
  title: string;
  description: string;
  douyin_id: string;
  thumbnail_url: string;
  play_count: number;
  like_count: number;
  comment_count: number;
  share_count: number;
  publish_time: string;
  video_url: string;
  metadata: {
    duration: number;
    tags: string[];
    bgm: string;
    region?: string;
  };
}

export interface Analysis {
  id: string;
  video_id: string;
  frame_analysis: {
    color_scheme: string[];
    main_elements: string[];
    scene_changes: number;
    pacing: string;
  };
  script_analysis: {
    hook: string;
    body: string;
    cta: string;
    keywords: string[];
  };
  success_factors: string[];
  ai_summary: string;
}

export interface VideoFilters {
  keyword?: string;
  dateRange?: [string, string];
  playCountRange?: [number, number];
  tags?: string[];
  region?: string;
  sortBy?: 'play_count' | 'like_count' | 'publish_time';
}
