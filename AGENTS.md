# 个人博客项目

## 项目概述

基于 Next.js 16 + React 19 + TypeScript 5 构建的个人博客系统，支持文章分类和全文搜索功能。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4

## 目录结构

```
src/
├── app/                      # 页面路由
│   ├── api/articles/route.ts # 文章 API 接口
│   ├── article/[slug]/       # 文章详情页
│   ├── category/[slug]/      # 分类页面
│   ├── search/               # 搜索页面
│   ├── layout.tsx            # 全局布局
│   └── page.tsx              # 首页
├── components/               # 组件
│   ├── Header.tsx            # 导航头部
│   ├── Footer.tsx            # 页脚
│   ├── ArticleCard.tsx       # 文章卡片
│   ├── SearchSection.tsx     # 搜索组件
│   └── ui/                   # shadcn/ui 组件库
└── lib/
    ├── blog.ts               # 博客数据层
    └── utils.ts              # 工具函数
```

## 核心功能

### 1. 文章分类

- 4 个分类：技术(tech)、设计(design)、生活(life)、AI(ai)
- 分类页面展示同分类文章
- 分类标签可点击跳转

### 2. 全文搜索

- 支持标题、摘要、内容、标签搜索
- 实时搜索反馈
- URL 参数同步支持 (`?q=关键词`)

### 3. 文章详情

- Markdown 内容渲染
- 代码高亮样式
- 作者信息展示
- 相关文章推荐
- 标签导航

## API 接口

| 接口 | 方法 | 参数 | 说明 |
|------|------|------|------|
| `/api/articles` | GET | - | 获取所有文章 |
| `/api/articles?action=search&q=关键词` | GET | q | 搜索文章 |
| `/api/articles?action=category&category=slug` | GET | category | 按分类获取文章 |
| `/api/articles?action=article&slug=slug` | GET | slug | 获取单篇文章 |

## 开发命令

```bash
pnpm install    # 安装依赖
pnpm dev       # 开发环境 (端口 5000)
pnpm build     # 生产构建
pnpm start     # 生产环境
```

## 数据结构

```typescript
interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;  // Markdown 格式
  category: Category;
  tags: string[];
  author: Author;
  publishedAt: string;
  readingTime: number;
  featured?: boolean;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}
```
