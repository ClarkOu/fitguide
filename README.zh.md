# FitGuide

[English](README.md) | 中文

移动端优先的健身动作讲解 Web 应用。30 个经典动作 × 标准演示视频 × AI 生成内容，从数据到视频全流程自动化。

---

## 功能

- **动作库** — 30 个动作，按运动模式分类（深蹲/髋铰链/推/拉/核心），含肌肉图、要点、常见错误、组数方案
- **侧面 / 正面双角度视频** — 慢动作循环演示，由 Seedance 2.0 文生视频 API 批量生成
- **训练计划** — 4 套预设方案（3天全身 / 4天上下肢 / 3天PPL / 2天极简），支持选择并追踪进度
- **今日训练** — 按当前计划展示当天动作，支持逐项打卡
- **历史记录** — 打卡日历视图
- **用户认证** — 邮箱登录，数据存储于 Supabase

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | 纯 HTML / CSS / JS，无框架 |
| 托管 | Cloudflare Pages |
| 用户数据 | Supabase（Auth + PostgreSQL） |
| 视频存储 | Cloudflare R2 |
| 埋点分析 | Cloudflare Workers + Analytics Engine |
| 视频生成 | Seedance 2.0（火山引擎 ARK API） |

---

## 项目结构

```
public/
├── index.html          # 动作库首页
├── exercise.html       # 动作详情页（?id= 或 #exercise-id）
├── plans.html          # 训练计划页
├── today.html          # 今日训练页
├── history.html        # 历史打卡页
├── auth.html           # 登录 / 注册页
├── css/style.css
├── js/
│   ├── data.js         # 数据加载 + 常量
│   ├── exercise.js     # 动作详情逻辑
│   ├── plans.js        # 训练计划逻辑
│   ├── today.js        # 今日训练逻辑
│   ├── history.js      # 历史记录逻辑
│   ├── index.js        # 首页逻辑
│   └── auth.js         # Supabase 认证
├── data/
│   ├── exercises.json  # 30 个动作数据（含 _prompts 字段）
│   └── plans.json      # 4 套训练计划
└── videos/
    └── {exercise-id}/
        ├── {exercise-id}-side.mp4
        └── {exercise-id}-front.mp4

scripts/
├── inject-prompts.js   # 向 exercises.json 批量写入 Seedance prompt
├── generate-videos.js  # 调用 Seedance API 批量生成视频
└── upload-videos.js    # 下载视频并上传至 Cloudflare R2

workers/
└── track.js            # 埋点 Worker（/api/track）

supabase/
└── schema.sql          # 数据库表结构
```

---

## 本地开发

```bash
# 安装依赖（仅 wrangler）
npm install

# 启动本地服务器（任意静态服务均可）
npx serve public --listen 3456
```

访问 `http://localhost:3456`

动作详情页使用 hash 路由：
```
http://localhost:3456/exercise.html#squat-bodyweight
```

---

## 视频生成流程

exercises.json 中每个动作含 `_prompts.side` 和 `_prompts.front` 字段，驱动三步自动化流水线：

### Step 1：注入 Prompt（已完成）

```bash
node scripts/inject-prompts.js
```

### Step 2：生成视频

需要火山引擎 ARK 平台的 Seedance 2.0 API Key。

```bash
SEEDANCE_API_KEY=your_key node scripts/generate-videos.js
```

输出：`scripts/video-results.json`（各动作的临时 CDN URL）

每个视频生成约 2-5 分钟，60 个视频默认并发 3 个，总时长约 3 小时。支持断点续传（`START_INDEX=N`）。

### Step 3：上传到 R2 并回写路径

需要 Cloudflare R2 凭据。

```bash
CF_ACCOUNT_ID=xxx \
CF_R2_TOKEN=xxx \
R2_BUCKET=fitguide-videos \
R2_PUBLIC_URL=https://pub-xxxx.r2.dev \
node scripts/upload-videos.js
```

完成后自动将永久 URL 写回 `exercises.json` 的 `videos.side` / `videos.front` 字段。

### 手动放置视频（本地测试）

直接将视频文件命名后放入对应目录：

```
public/videos/{exercise-id}/{exercise-id}-side.mp4
public/videos/{exercise-id}/{exercise-id}-front.mp4
```

---

## 部署

### Cloudflare Pages（前端）

```bash
npm run deploy:pages
```

或在 Cloudflare Dashboard 连接此 GitHub 仓库，设置：
- 构建命令：（留空）
- 发布目录：`public`

### Cloudflare Workers（埋点）

修改 `wrangler.toml` 中的域名后：

```bash
npm run deploy:worker
```

### Supabase

1. 创建项目，在 SQL Editor 中执行 `supabase/schema.sql`
2. 将 `public/js/auth.js` 中的占位符替换为真实凭据：

```js
const SUPABASE_URL  = 'https://YOUR_PROJECT.supabase.co'
const SUPABASE_ANON = 'YOUR_ANON_KEY'
```

---

## 视频风格规范

所有视频统一风格，便于批量生成时保持一致：

- **背景**：纯白 / 浅灰影棚
- **演示方式**：慢动作无缝循环
- **人物**：性别中性，深灰色运动服
- **比例**：9:16 竖版
- **画质**：4K
