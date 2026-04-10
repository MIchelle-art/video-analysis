## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[Supabase SDK]
  C --> D[Supabase服务]
  B --> E[抖音开放平台API]

  subgraph "前端层"
    B
  end

  subgraph "服务层"
    D
    E
  end
```

## 2. 技术栈描述

- **前端**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **初始化工具**: vite-init
- **后端**: Supabase (BaaS)
- **UI组件库**: Ant Design@5
- **图表库**: ECharts@5
- **状态管理**: Zustand
- **路由**: React Router@6

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 视频列表页，展示所有抖音爆款视频 |
| /video/:id | 视频详情页，展示单个视频的详细分析 |
| /login | 登录页面，用户身份验证 |
| /dashboard | 仪表板，展示整体数据概览 |
| /settings | 设置页面，用户偏好设置 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
  VIDEOS ||--o{ ANALYSES : has
  VIDEOS ||--o{ TAGS : contains
  USERS ||--o{ FAVORITES : saves
  
  VIDEOS {
    string id PK
    string title
    string description
    string douyin_id
    string thumbnail_url
    integer play_count
    integer like_count
    integer comment_count
    integer share_count
    datetime publish_time
    string video_url
    json metadata
  }
  
  ANALYSES {
    string id PK
    string video_id FK
    json frame_analysis
    json script_analysis
    json success_factors
    text ai_summary
    datetime created_at
  }
  
  TAGS {
    string id PK
    string name
    string category
    string color
  }
  
  USERS {
    string id PK
    string email
    string name
    string role
    datetime created_at
  }
  
  FAVORITES {
    string id PK
    string user_id FK
    string video_id FK
    datetime created_at
  }
```

### 4.2 数据定义语言

视频表 (videos)
```sql
-- 创建视频表
CREATE TABLE videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    douyin_id VARCHAR(100) UNIQUE NOT NULL,
    thumbnail_url TEXT,
    play_count INTEGER DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    share_count INTEGER DEFAULT 0,
    publish_time TIMESTAMP WITH TIME ZONE,
    video_url TEXT,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_videos_douyin_id ON videos(douyin_id);
CREATE INDEX idx_videos_publish_time ON videos(publish_time DESC);
CREATE INDEX idx_videos_play_count ON videos(play_count DESC);
```

分析表 (analyses)
```sql
-- 创建分析表
CREATE TABLE analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id UUID REFERENCES videos(id) ON DELETE CASCADE,
    frame_analysis JSONB,
    script_analysis JSONB,
    success_factors JSONB,
    ai_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_analyses_video_id ON analyses(video_id);
CREATE INDEX idx_analyses_created_at ON analyses(created_at DESC);
```

用户表 (users)
```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('admin', 'analyst', 'user')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

### 4.3 Supabase访问权限

```sql
-- 授予匿名用户读取权限
GRANT SELECT ON videos TO anon;
GRANT SELECT ON analyses TO anon;

-- 授予认证用户完整权限
GRANT ALL PRIVILEGES ON videos TO authenticated;
GRANT ALL PRIVILEGES ON analyses TO authenticated;
GRANT ALL PRIVILEGES ON users TO authenticated;

-- 创建行级安全策略
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

-- 视频表策略
CREATE POLICY "公开视频可读" ON videos FOR SELECT USING (true);
CREATE POLICY "认证用户可管理视频" ON videos FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 分析表策略
CREATE POLICY "分析数据可读" ON analyses FOR SELECT USING (true);
CREATE POLICY "认证用户可管理分析" ON analyses FOR ALL TO authenticated USING (true) WITH CHECK (true);
```

## 5. 前端架构

### 5.1 组件结构
```
src/
├── components/           # 通用组件
│   ├── VideoCard/     # 视频卡片组件
│   ├── FilterPanel/   # 筛选面板组件
│   ├── VideoPlayer/   # 视频播放器组件
│   └── Charts/        # 图表组件
├── pages/              # 页面组件
│   ├── Home/          # 视频列表页
│   ├── VideoDetail/   # 视频详情页
│   └── Login/         # 登录页
├── hooks/              # 自定义Hooks
│   ├── useVideos.ts   # 视频数据管理
│   └── useAnalysis.ts # 分析数据管理
├── services/           # API服务
│   ├── supabase.ts    # Supabase客户端
│   └── douyin.ts      # 抖音API服务
└── stores/             # 状态管理
    └── videoStore.ts  # 视频状态管理
```

### 5.2 核心功能实现

视频数据获取Hook
```typescript
export const useVideos = (filters?: VideoFilters) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  
  const fetchVideos = async () => {
    setLoading(true);
    const query = supabase
      .from('videos')
      .select('*')
      .order('play_count', { ascending: false });
    
    if (filters?.dateRange) {
      query.gte('publish_time', filters.dateRange.start)
           .lte('publish_time', filters.dateRange.end);
    }
    
    const { data, error } = await query;
    if (!error) setVideos(data);
    setLoading(false);
  };
  
  return { videos, loading, fetchVideos };
};
```

## 6. 部署配置

### 6.1 环境变量
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_DOUYIN_APP_KEY=your_douyin_app_key
VITE_DOUYIN_APP_SECRET=your_douyin_app_secret
```

### 6.2 构建配置
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
```