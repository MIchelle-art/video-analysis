import { Video, Analysis } from '../types';

const thumbnails = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=800'
];

export const mockVideos: Video[] = [
  {
    id: 'v_001',
    title: '一件T恤的7种穿法，夏日清爽不重样！',
    description: '森马爆款短视频演示内容，展示夏日、基础款、穿搭教程风格。#森马 #夏日',
    douyin_id: 'dy_712345678',
    thumbnail_url: thumbnails[0],
    play_count: 5200000,
    like_count: 320000,
    comment_count: 15000,
    share_count: 28000,
    publish_time: '2023-06-15T10:00:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 45, tags: ['夏日', '基础款', '穿搭教程'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_002',
    title: '情侣出街怎么穿？回头率100%的秘密',
    description: '森马爆款短视频演示内容，展示情侣穿搭、高级感、街拍风格。#森马 #情侣穿搭',
    douyin_id: 'dy_712345679',
    thumbnail_url: thumbnails[1],
    play_count: 3800000,
    like_count: 250000,
    comment_count: 12000,
    share_count: 45000,
    publish_time: '2023-08-20T18:30:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 38, tags: ['情侣穿搭', '高级感', '街拍'], bgm: '热门流行BGM', region: '华南' }
  },
  {
    id: 'v_003',
    title: '降温警告！这款羽绒服轻薄又保暖，绝了',
    description: '森马爆款短视频演示内容，展示冬季穿搭、羽绒服、测评风格。#森马 #冬季穿搭',
    douyin_id: 'dy_712345680',
    thumbnail_url: thumbnails[2],
    play_count: 8900000,
    like_count: 650000,
    comment_count: 32000,
    share_count: 120000,
    publish_time: '2023-11-10T12:00:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 55, tags: ['冬季穿搭', '羽绒服', '测评'], bgm: '热门流行BGM', region: '华北' }
  },
  {
    id: 'v_004',
    title: '早八人通勤穿搭，5分钟出门的秘密',
    description: '森马爆款短视频演示内容，展示职场、极简、通勤风格。#森马 #职场',
    douyin_id: 'dy_712345681',
    thumbnail_url: thumbnails[3],
    play_count: 2100000,
    like_count: 150000,
    comment_count: 8000,
    share_count: 12000,
    publish_time: '2023-09-05T07:30:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 30, tags: ['职场', '极简', '通勤'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_005',
    title: '开学季战袍已就位！学长学姐都在穿什么？',
    description: '森马爆款短视频演示内容，展示校园、开学季、青春风格。#森马 #校园',
    douyin_id: 'dy_712345682',
    thumbnail_url: thumbnails[4],
    play_count: 4500000,
    like_count: 280000,
    comment_count: 18000,
    share_count: 22000,
    publish_time: '2023-08-25T17:00:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 42, tags: ['校园', '开学季', '青春'], bgm: '热门流行BGM', region: '西南' }
  },
  {
    id: 'v_006',
    title: '微胖女生怎么穿？这套森马穿搭太显瘦了！',
    description: '森马爆款短视频演示内容，展示微胖穿搭、显瘦、日常风格。#森马 #微胖穿搭',
    douyin_id: 'dy_712345683',
    thumbnail_url: thumbnails[5],
    play_count: 6700000,
    like_count: 410000,
    comment_count: 23000,
    share_count: 56000,
    publish_time: '2023-07-12T14:20:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 48, tags: ['微胖穿搭', '显瘦', '日常'], bgm: '热门流行BGM', region: '华北' }
  },
  {
    id: 'v_007',
    title: '周末露营穿什么？山系穿搭指南',
    description: '森马爆款短视频演示内容，展示山系穿搭、露营、周末风格。#森马 #山系穿搭',
    douyin_id: 'dy_712345684',
    thumbnail_url: thumbnails[6],
    play_count: 1800000,
    like_count: 120000,
    comment_count: 6000,
    share_count: 15000,
    publish_time: '2023-05-01T09:00:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 35, tags: ['山系穿搭', '露营', '周末'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_008',
    title: '告别路人感！男生衣橱必备的3件单品',
    description: '森马爆款短视频演示内容，展示男生穿搭、必备单品、帅气风格。#森马 #男生穿搭',
    douyin_id: 'dy_712345685',
    thumbnail_url: thumbnails[7],
    play_count: 3200000,
    like_count: 210000,
    comment_count: 14000,
    share_count: 31000,
    publish_time: '2023-06-28T16:45:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 50, tags: ['男生穿搭', '必备单品', '帅气'], bgm: '热门流行BGM', region: '华南' }
  },
  {
    id: 'v_009',
    title: '小个子女生必看！这套搭配让你秒变165',
    description: '森马爆款短视频演示内容，展示小个子、显高、甜美风格。#森马 #小个子',
    douyin_id: 'dy_712345686',
    thumbnail_url: thumbnails[8],
    play_count: 5500000,
    like_count: 380000,
    comment_count: 19000,
    share_count: 42000,
    publish_time: '2023-04-15T11:30:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 40, tags: ['小个子', '显高', '甜美'], bgm: '热门流行BGM', region: '西南' }
  },
  {
    id: 'v_010',
    title: '秋季风衣怎么选？森马新款上身实测',
    description: '森马爆款短视频演示内容，展示秋季穿搭、风衣、气质风格。#森马 #秋季穿搭',
    douyin_id: 'dy_712345687',
    thumbnail_url: thumbnails[9],
    play_count: 4100000,
    like_count: 290000,
    comment_count: 16000,
    share_count: 35000,
    publish_time: '2023-09-20T20:15:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 52, tags: ['秋季穿搭', '风衣', '气质'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_011',
    title: '运动也要美美的！瑜伽跑步两不误的运动服',
    description: '森马爆款短视频演示内容，展示运动风、活力、舒适风格。#森马 #运动风',
    douyin_id: 'dy_712345688',
    thumbnail_url: thumbnails[10],
    play_count: 2500000,
    like_count: 180000,
    comment_count: 9000,
    share_count: 18000,
    publish_time: '2023-05-18T08:20:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 33, tags: ['运动风', '活力', '舒适'], bgm: '热门流行BGM', region: '华南' }
  },
  {
    id: 'v_012',
    title: '春节回家见长辈，这么穿乖巧又讨喜',
    description: '森马爆款短视频演示内容，展示春节穿搭、长辈最爱、乖巧风格。#森马 #春节穿搭',
    douyin_id: 'dy_712345689',
    thumbnail_url: thumbnails[11],
    play_count: 7200000,
    like_count: 520000,
    comment_count: 28000,
    share_count: 85000,
    publish_time: '2024-01-10T13:10:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 46, tags: ['春节穿搭', '长辈最爱', '乖巧'], bgm: '热门流行BGM', region: '华北' }
  },
  {
    id: 'v_013',
    title: '职场新人第一套西装，平价又高级',
    description: '森马爆款短视频演示内容，展示职场穿搭、西装、干练风格。#森马 #职场穿搭',
    douyin_id: 'dy_712345690',
    thumbnail_url: thumbnails[12],
    play_count: 3600000,
    like_count: 240000,
    comment_count: 11000,
    share_count: 27000,
    publish_time: '2023-07-05T19:40:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 39, tags: ['职场穿搭', '西装', '干练'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_014',
    title: '懒人福音！套装出门，连思考搭配都省了',
    description: '森马爆款短视频演示内容，展示懒人穿搭、套装、省时风格。#森马 #懒人穿搭',
    douyin_id: 'dy_712345691',
    thumbnail_url: thumbnails[13],
    play_count: 4800000,
    like_count: 310000,
    comment_count: 17000,
    share_count: 39000,
    publish_time: '2023-08-10T15:50:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 28, tags: ['懒人穿搭', '套装', '省时'], bgm: '热门流行BGM', region: '西南' }
  },
  {
    id: 'v_015',
    title: '阳光大男孩的穿搭秘籍，校园男神都在穿',
    description: '森马爆款短视频演示内容，展示阳光男孩、校园风、清新风格。#森马 #阳光男孩',
    douyin_id: 'dy_712345692',
    thumbnail_url: thumbnails[14],
    play_count: 2900000,
    like_count: 190000,
    comment_count: 10000,
    share_count: 21000,
    publish_time: '2023-09-12T10:30:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 44, tags: ['阳光男孩', '校园风', '清新'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_016',
    title: '去海边度假怎么穿？森马度假风系列太绝了',
    description: '森马爆款短视频演示内容，展示度假风、海边、浪漫风格。#森马 #度假风',
    douyin_id: 'dy_712345693',
    thumbnail_url: thumbnails[15],
    play_count: 3400000,
    like_count: 220000,
    comment_count: 13000,
    share_count: 26000,
    publish_time: '2023-06-05T08:45:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 41, tags: ['度假风', '海边', '浪漫'], bgm: '热门流行BGM', region: '华南' }
  },
  {
    id: 'v_017',
    title: '街头酷盖必备！这套工装搭配回头率爆表',
    description: '森马爆款短视频演示内容，展示街头风、工装、酷炫风格。#森马 #街头风',
    douyin_id: 'dy_712345694',
    thumbnail_url: thumbnails[16],
    play_count: 2700000,
    like_count: 170000,
    comment_count: 8000,
    share_count: 19000,
    publish_time: '2023-10-18T17:20:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 37, tags: ['街头风', '工装', '酷炫'], bgm: '热门流行BGM', region: '西南' }
  },
  {
    id: 'v_018',
    title: '面试怎么穿不出错？HR最爱的得体穿搭',
    description: '森马爆款短视频演示内容，展示面试穿搭、得体、专业风格。#森马 #面试穿搭',
    douyin_id: 'dy_712345695',
    thumbnail_url: thumbnails[17],
    play_count: 5100000,
    like_count: 360000,
    comment_count: 21000,
    share_count: 48000,
    publish_time: '2023-03-25T14:10:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 47, tags: ['面试穿搭', '得体', '专业'], bgm: '热门流行BGM', region: '华北' }
  },
  {
    id: 'v_019',
    title: '冬日里的那一抹亮色，打破沉闷的彩色毛衣',
    description: '森马爆款短视频演示内容，展示彩色毛衣、冬日亮色、吸睛风格。#森马 #彩色毛衣',
    douyin_id: 'dy_712345696',
    thumbnail_url: thumbnails[18],
    play_count: 4300000,
    like_count: 270000,
    comment_count: 15000,
    share_count: 33000,
    publish_time: '2023-12-05T11:55:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 43, tags: ['彩色毛衣', '冬日亮色', '吸睛'], bgm: '热门流行BGM', region: '华东' }
  },
  {
    id: 'v_020',
    title: '一条牛仔裤的N种可能，百搭神器就是它',
    description: '森马爆款短视频演示内容，展示牛仔裤、百搭、经典风格。#森马 #牛仔裤',
    douyin_id: 'dy_712345697',
    thumbnail_url: thumbnails[18],
    play_count: 6200000,
    like_count: 450000,
    comment_count: 26000,
    share_count: 61000,
    publish_time: '2023-05-30T16:00:00Z',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    metadata: { duration: 49, tags: ['牛仔裤', '百搭', '经典'], bgm: '热门流行BGM', region: '华南' }
  }
];

export const mockAnalyses: Record<string, Analysis> = {
  'v_001': {
    id: 'a_001',
    video_id: 'v_001',
    frame_analysis: {
      color_scheme: ['#FFFFFF', '#87CEEB', '#F5DEB3'],
      main_elements: ['模特', '基础款T恤', '衣柜', '阳光'],
      scene_changes: 8,
      pacing: '快节奏，前5秒快速切换3个场景'
    },
    script_analysis: {
      hook: '"一件白T到底能穿出多少种花样？今天教你7种不重样穿法！"',
      body: '详细展示从周一到周日的7种搭配方式，强调衣服的百搭性和舒适度。使用"塞衣角"、"叠穿"等实用技巧。',
      cta: '"点赞收藏，明天出门照着穿！你最喜欢哪一套？评论区告诉我~"',
      keywords: ['基础款', '不重样', '百搭', '技巧', '夏日']
    },
    success_factors: [
      '前3秒强吸引：抛出痛点（不会搭配），提供解决方案（7种穿法）',
      '高信息密度：45秒内展示7套搭配，节奏紧凑',
      '实用性极强：教学属性强，引发高收藏和分享率',
      '视觉清爽：冷色调背景，符合夏日清凉定位'
    ],
    ai_summary: '该视频成功抓住了用户"夏季穿搭单调"的痛点，通过高频场景切换和极具实用性的"一衣多穿"技巧，获得了极高的完播率和收藏率。建议在后续内容中继续沿用"数字+痛点+解决方案"的标题公式，并保持紧凑的剪辑节奏。'
  },
  'v_003': {
    id: 'a_003',
    video_id: 'v_003',
    frame_analysis: {
      color_scheme: ['#000000', '#FF4500', '#FFFFFF'],
      main_elements: ['雪地', '模特', '羽绒服细节', '温度计'],
      scene_changes: 5,
      pacing: '中等节奏，重点展示产品细节和防风防雪测试'
    },
    script_analysis: {
      hook: '"零下10度怎么穿才不显臃肿？这件羽绒服简直是过冬战袍！"',
      body: '现场测试防风防泼水效果，展示充绒量和内里细节，对比普通羽绒服的显胖程度。',
      cta: '"左下角小黄车，赶紧给你的冬天安排上！"',
      keywords: ['降温', '显瘦', '保暖', '极光羽绒服', '战袍']
    },
    success_factors: [
      '痛点营销：解决冬季保暖与显瘦的矛盾需求',
      '视觉冲击力：在雪地等极端场景下进行测试，增加说服力',
      '产品卖点具象化：通过温度计和泼水测试，直观展示产品功能',
      '情绪渲染：使用"降温警告"等词汇制造紧迫感'
    ],
    ai_summary: '这是一条非常典型的强带货属性爆款视频。通过直观的"暴力测试"和鲜明的场景对比，极大地增强了产品的信任背书。互动率虽略低于纯内容向视频，但转化率极高。建议在冬季营销节点前，批量产出此类具有强背书和直观测试的评测类视频。'
  }
};

export const getMockAnalysis = (videoId: string): Analysis => {
  return mockAnalyses[videoId] || {
    id: 'a_mock_' + videoId,
    video_id: videoId,
    frame_analysis: {
      color_scheme: ['#FF6B35', '#F5F5F5', '#333333'],
      main_elements: ['模特展示', '产品特写', '场景切换'],
      scene_changes: Math.floor(Math.random() * 5) + 3,
      pacing: '节奏适中，卡点准确，视觉过渡自然'
    },
    script_analysis: {
      hook: '"你绝对想不到，这件衣服竟然能穿出这种效果..."',
      body: '展示衣服细节，介绍穿搭场景和搭配建议，突出面料和剪裁优势。',
      cta: '"喜欢的话记得点赞关注，每天解锁新穿搭！"',
      keywords: ['穿搭', '时尚', '森马', '百搭']
    },
    success_factors: [
      '画面精美，符合森马品牌年轻化调性',
      'BGM选择贴合目标受众喜好，卡点舒适',
      '模特表现力强，场景代入感好'
    ],
    ai_summary: '该视频整体表现稳定，符合品牌一贯的调性。前3秒留存率较好，建议在评论区增加互动话题，进一步提升互动率和系统推荐权重。'
  };
};
