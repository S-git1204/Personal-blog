import { NextResponse } from 'next/server';
import { searchArticles, getArticles, getArticlesByCategory, getArticleBySlug } from '@/lib/blog';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category');
  const slug = searchParams.get('slug');

  try {
    // 搜索文章
    if (action === 'search') {
      const results = searchArticles(query);
      return NextResponse.json({ success: true, data: results });
    }

    // 获取分类文章
    if (action === 'category' && category) {
      const results = getArticlesByCategory(category);
      return NextResponse.json({ success: true, data: results });
    }

    // 获取单篇文章
    if (action === 'article' && slug) {
      const article = getArticleBySlug(slug);
      if (!article) {
        return NextResponse.json({ success: false, error: 'Article not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: article });
    }

    // 默认返回所有文章
    const results = getArticles();
    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
