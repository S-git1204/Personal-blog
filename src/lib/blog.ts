export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: Category;
  tags: string[];
  author: Author;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  featured?: boolean;
}

export interface Author {
  name: string;
  avatar?: string;
  bio?: string;
}

// 文章分类
export const categories: Category[] = [
  {
    id: 'tech',
    name: '技术',
    slug: 'tech',
    description: '编程开发相关的技术文章',
    color: 'bg-blue-500',
  },
  {
    id: 'design',
    name: '设计',
    slug: 'design',
    description: 'UI/UX 设计相关话题',
    color: 'bg-pink-500',
  },
  {
    id: 'life',
    name: '生活',
    slug: 'life',
    description: '生活感悟与随想',
    color: 'bg-green-500',
  },
  {
    id: 'ai',
    name: 'AI',
    slug: 'ai',
    description: '人工智能与技术趋势',
    color: 'bg-purple-500',
  },
];

// 示例文章数据
export const articles: Article[] = [
  {
    id: '1',
    title: 'TypeScript 5.0 带来的新特性',
    slug: 'typescript-50-new-features',
    excerpt: 'TypeScript 5.0 引入了众多新特性，包括装饰器、const 类型参数、速率限制提升等，让代码更加简洁高效。',
    content: `
# TypeScript 5.0 带来的新特性

TypeScript 5.0 是一个重要的版本更新，带来了许多令人兴奋的新特性。本文将详细介绍这些新特性及其使用方法。

## 装饰器 (Decorators)

装饰器是 TypeScript 5.0 最重要的新特性之一。它们提供了一种声明式的方式来修改类和类的成员。

\`\`\`typescript
function logged(originalFn: Function) {
  return function (...args: any[]) {
    console.log(\`Calling \${originalFn.name} with \${JSON.stringify(args)}\`);
    return originalFn.apply(this, args);
  };
}

class MyClass {
  @logged
  greet(name: string) {
    return \`Hello, \${name}!\`;
  }
}
\`\`\`

## const 类型参数

现在可以在泛型中使用 \`const\` 来推断最具体的字面量类型：

\`\`\`typescript
function fn<T extends string>(value: T) {
  // T 现在会保留具体的字面量类型
}

fn("hello"); // T = "hello"
\`\`\`

## 速率限制提升

TypeScript 5.0 对类型检查性能进行了显著优化，使得大型项目的编译速度更快。

## 总结

TypeScript 5.0 为开发者带来了更强大的类型系统和更好的性能。建议尽快升级体验这些新特性。
    `,
    category: categories[0],
    tags: ['TypeScript', 'JavaScript', '前端开发'],
    author: {
      name: '张三',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangSan',
      bio: '全栈开发者，热爱开源技术',
    },
    publishedAt: '2024-03-15',
    updatedAt: '2024-03-15',
    readingTime: 8,
    featured: true,
  },
  {
    id: '2',
    title: 'React Server Components 完全指南',
    slug: 'react-server-components-guide',
    excerpt: '深入理解 React Server Components 的概念、原理和使用场景，以及它如何改变前端开发方式。',
    content: `
# React Server Components 完全指南

React Server Components (RSC) 是 React 18 引入的重大特性，它重新定义了我们构建 React 应用的方式。

## 什么是 Server Components?

Server Components 是一种在服务器上运行的 React 组件，它们可以：
- 直接访问数据库和文件系统
- 不向客户端 bundle 添加任何 JavaScript
- 支持流式传输和 Suspense

## 使用示例

\`\`\`typescript
// app/posts/page.tsx (Server Component)
async function PostsPage() {
  const posts = await db.posts.findMany();
  
  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
\`\`\`

## 客户端组件 vs 服务端组件

| 特性 | Server Components | Client Components |
|------|-------------------|-------------------|
| 执行环境 | 服务器 | 浏览器 |
| 访问数据库 | ✅ | ❌ |
| 使用 hooks | ❌ | ✅ |
| 添加交互 | ❌ | ✅ |

## 最佳实践

1. 默认使用 Server Components
2. 仅在需要交互时添加 \`'use client'\`
3. 合理组织组件树结构
    `,
    category: categories[0],
    tags: ['React', 'Next.js', '前端开发'],
    author: {
      name: '李四',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LiSi',
      bio: 'React 专家，专注于现代前端架构',
    },
    publishedAt: '2024-03-10',
    updatedAt: '2024-03-12',
    readingTime: 12,
    featured: true,
  },
  {
    id: '3',
    title: 'Tailwind CSS v4 新特性抢先看',
    slug: 'tailwind-css-v4-preview',
    excerpt: 'Tailwind CSS v4 带来性能提升和新的功能，让我们一起探索这些激动人心的变化。',
    content: `
# Tailwind CSS v4 新特性抢先看

Tailwind CSS v4 正在开发中，本文将带你抢先了解这些令人期待的新特性。

## 性能优化

v4 版本重点优化了构建性能：
- 编译速度提升 50%
- 生成的 CSS 体积更小
- 更好的 Source Maps 支持

## 新的配色系统

v4 引入了更灵活的配色方案：

\`\`\`css
@theme {
  --color-primary: #3b82f6;
  --color-secondary: #8b5cf6;
}
\`\`\`

## 容器查询

原生支持容器查询，无需额外配置：

\`\`\`html
<div class="@container">
  <div class="@md:block">
    响应式内容
  </div>
</div>
\`\`\`

## 改进的暗色模式

更直观的暗色模式支持：

\`\`\`html
<div class="dark:bg-gray-900">
  暗色模式内容
</div>
\`\`\`
    `,
    category: categories[0],
    tags: ['Tailwind CSS', 'CSS', '前端开发'],
    author: {
      name: '王五',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=WangWu',
      bio: '前端工程师，CSS 爱好者',
    },
    publishedAt: '2024-03-08',
    updatedAt: '2024-03-08',
    readingTime: 6,
  },
  {
    id: '4',
    title: 'UI设计的7个黄金法则',
    slug: '7-golden-rules-ui-design',
    excerpt: '设计优秀的用户界面需要遵循一些基本原则，本文总结了在实际项目中验证过的7个黄金法则。',
    content: `
# UI设计的7个黄金法则

作为设计师，我们总是在寻找更好的方法来提升用户体验。以下是我在多年实践中总结出的7个黄金法则。

## 1. 一致性原则

保持界面元素的一致性，让用户建立稳定的认知模型。

## 2. 反馈机制

每个操作都需要及时、清晰的反馈，让用户知道系统正在做什么。

## 3. 容错设计

设计时要考虑用户可能犯的错误，提供优雅的恢复方式。

## 4. 层次分明

通过视觉层次引导用户注意力的焦点。

## 5. 简洁至上

删除不必要的元素，每个元素都应有其存在的理由。

## 6. 可访问性

确保设计对所有用户都是可用的，包括残障人士。

## 7. 用户测试

始终通过真实用户测试来验证设计决策。
    `,
    category: categories[1],
    tags: ['UI设计', 'UX设计', '设计原则'],
    author: {
      name: '小红',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoHong',
      bio: 'UI/UX设计师，热爱创造美好的数字体验',
    },
    publishedAt: '2024-03-05',
    updatedAt: '2024-03-05',
    readingTime: 7,
  },
  {
    id: '5',
    title: '远程工作的这一年',
    slug: 'remote-work-one-year',
    excerpt: '从传统办公室到完全远程工作，这一年我学到了什么？分享一些实用的经验和思考。',
    content: `
# 远程工作的这一年

去年这个时候，我开始全职远程工作。一年过去了，想和大家分享一些真实的感受和经验。

## 优势

### 时间自由
不再需要通勤，每天可以多出2-3小时用于工作或个人发展。

### 工作环境
可以完全定制自己的工作空间，找到最舒适的工作状态。

### 地理自由
可以在任何有网络的地方工作，这种自由度真的很棒。

## 挑战

### 沟通
异步沟通需要更清晰的表达和文档习惯。

### 自律
没有固定的上班时间，需要更强的自我管理能力。

### 社交
缺少办公室的社交氛围，需要主动维护人际关系。

## 实用建议

1. 设定固定的工作时间和休息时间
2. 创建专门的工作空间
3. 使用合适的协作工具
4. 定期与同事进行视频会议
5. 保持线下社交活动
    `,
    category: categories[2],
    tags: ['远程工作', '工作生活平衡', '个人成长'],
    author: {
      name: '小明',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoMing',
      bio: '自由职业者，探索工作与生活的平衡',
    },
    publishedAt: '2024-02-28',
    updatedAt: '2024-02-28',
    readingTime: 5,
  },
  {
    id: '6',
    title: 'AI 时代的编程学习之道',
    slug: 'programming-learning-ai-era',
    excerpt: '在 AI 工具日益强大的今天，我们该如何重新定义编程学习？分享一些思考和策略。',
    content: `
# AI 时代的编程学习之道

ChatGPT、Copilot 等 AI 工具的兴起，正在深刻改变编程的学习和工作方式。

## AI 改变了什么？

### 代码生成
AI 可以根据描述生成完整的功能代码。

### 学习方式
遇到问题时，AI 可以即时提供解释和示例。

### 开发效率
AI 辅助编程大大提升了开发效率。

## 我们该如何应对？

### 1. 理解核心原理
不要只学习框架和工具的使用，要深入理解底层原理。

### 2. 培养问题思维
学会清晰描述问题，这是与 AI 有效协作的关键。

### 3. 保持批判思维
AI 的输出不一定正确，需要有能力验证和纠错。

### 4. 专注于创造力
将更多精力放在创造性问题上，而非重复性工作。

## 结论

AI 是强大的工具，但核心的编程思维和问题解决能力仍然需要扎实培养。学会与 AI 协作，将成为新时代开发者的必备技能。
    `,
    category: categories[3],
    tags: ['AI', '编程学习', 'Copilot', 'ChatGPT'],
    author: {
      name: '老王',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LaoWang',
      bio: '技术布道者，关注 AI 与软件开发',
    },
    publishedAt: '2024-02-20',
    updatedAt: '2024-02-22',
    readingTime: 9,
    featured: true,
  },
  {
    id: '7',
    title: 'Next.js App Router 最佳实践',
    slug: 'nextjs-app-router-best-practices',
    excerpt: '深入探讨 Next.js App Router 的架构设计和实战最佳实践，帮助你构建更优质的现代 Web 应用。',
    content: `
# Next.js App Router 最佳实践

Next.js 13+ 引入的 App Router 是一个全新的路由系统，带来了许多强大的功能。

## 目录结构

\`\`\`
app/
├── layout.tsx        # 根布局
├── page.tsx          # 首页
├── about/
│   └── page.tsx      # 关于页
├── posts/
│   ├── page.tsx      # 文章列表
│   └── [slug]/
│       └── page.tsx  # 文章详情
\`\`\`

## 服务端组件优先

默认情况下，App Router 中的所有组件都是服务端组件。这带来更好的性能和更小的客户端 bundle。

## 数据获取

\`\`\`typescript
async function getData() {
  const res = await fetch('https://api.example.com/data');
  return res.json();
}

export default async function Page() {
  const data = await getData();
  return <div>{data.content}</div>;
}
\`\`\`

## 最佳实践总结

1. 优先使用服务端组件
2. 合理使用 \`'use client'\` 指令
3. 利用流式渲染提升用户体验
4. 正确实现错误边界和加载状态
5. 使用 \`generateStaticParams\` 实现静态生成
    `,
    category: categories[0],
    tags: ['Next.js', 'React', '前端架构'],
    author: {
      name: '张三',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangSan',
      bio: '全栈开发者，热爱开源技术',
    },
    publishedAt: '2024-02-15',
    updatedAt: '2024-02-15',
    readingTime: 10,
  },
  {
    id: '8',
    title: '从零开始搭建设计系统',
    slug: 'building-design-system-from-scratch',
    excerpt: '设计系统是现代产品开发的重要组成部分。本文将带你从零开始构建一个完整的设计系统。',
    content: `
# 从零开始搭建设计系统

设计系统不仅仅是组件库，更是一套完整的设计语言和开发规范。

## 为什么需要设计系统？

1. **一致性** - 确保产品在不同端和团队间保持一致的体验
2. **效率** - 减少重复工作，加快开发速度
3. **可扩展性** - 便于团队扩展和维护

## 设计系统的组成

### 1. 设计原则
定义产品的核心价值观和设计理念。

### 2. 设计令牌
颜色、字体、间距等基础变量的抽象。

### 3. 组件库
可复用的 UI 组件，如按钮、输入框、卡片等。

### 4. 模式库
常见的交互模式和页面模板。

## 实施步骤

1. 审计现有设计，找出共同模式
2. 定义设计令牌和命名规范
3. 开发核心组件
4. 编写文档和使用指南
5. 建立发布和维护流程

## 推荐工具

- Figma - 设计协作
- Storybook - 组件文档
- Chromatic - 视觉回归测试
    `,
    category: categories[1],
    tags: ['设计系统', 'UI设计', '组件库'],
    author: {
      name: '小红',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoHong',
      bio: 'UI/UX设计师，热爱创造美好的数字体验',
    },
    publishedAt: '2024-02-10',
    updatedAt: '2024-02-10',
    readingTime: 11,
  },
];

// 获取所有分类
export function getCategories(): Category[] {
  return categories;
}

// 根据 slug 获取分类
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

// 获取所有文章
export function getArticles(): Article[] {
  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

// 获取精选文章
export function getFeaturedArticles(): Article[] {
  return articles.filter((a) => a.featured);
}

// 根据 slug 获取文章
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

// 根据分类获取文章
export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles
    .filter((a) => a.category.slug === categorySlug)
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

// 搜索文章（支持标题、摘要、内容、标签）
export function searchArticles(query: string): Article[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  return articles.filter((article) => {
    const titleMatch = article.title.toLowerCase().includes(lowerQuery);
    const excerptMatch = article.excerpt.toLowerCase().includes(lowerQuery);
    const contentMatch = article.content.toLowerCase().includes(lowerQuery);
    const tagMatch = article.tags.some((tag) =>
      tag.toLowerCase().includes(lowerQuery)
    );
    const categoryMatch = article.category.name.toLowerCase().includes(lowerQuery);

    return titleMatch || excerptMatch || contentMatch || tagMatch || categoryMatch;
  });
}

// 获取相关文章（同一分类的其他文章）
export function getRelatedArticles(articleId: string, limit = 3): Article[] {
  const article = getArticleBySlug(articleId);
  if (!article) return [];

  return articles
    .filter((a) => a.id !== articleId && a.category.id === article.category.id)
    .slice(0, limit);
}

// 获取所有标签
export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  articles.forEach((article) => {
    article.tags.forEach((tag) => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}
