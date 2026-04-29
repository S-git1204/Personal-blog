import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArticleCard } from '@/components/ArticleCard';
import { Badge } from '@/components/ui/badge';
import { getArticles, getFeaturedArticles, getCategories } from '@/lib/blog';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const articles = getArticles();
  const featuredArticles = getFeaturedArticles();
  const categories = getCategories();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              欢迎来到我的博客
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              分享技术心得、设计灵感与生活感悟。记录成长，传递价值。
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Badge
                  key={category.id}
                  variant="secondary"
                  className={`${category.color} cursor-pointer hover:opacity-80 transition-opacity`}
                >
                  <Link href={`/category/${category.slug}`}>{category.name}</Link>
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="flex items-center gap-2 mb-8">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">精选文章</h2>
              </div>
              <div className="grid gap-6">
                {featuredArticles.slice(0, 2).map((article) => (
                  <ArticleCard key={article.id} article={article} featured />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Articles */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">最新文章</h2>
              <Link
                href="/search"
                className="flex items-center gap-1 text-primary hover:underline"
              >
                查看全部
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* Categories Overview */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">浏览分类</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="group p-6 rounded-lg border bg-card hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${category.color} text-white mb-3`}>
                    <span className="text-lg font-bold">{category.name[0]}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
