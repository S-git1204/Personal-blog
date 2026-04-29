import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArticleCard } from '@/components/ArticleCard';
import { Badge } from '@/components/ui/badge';
import { getArticlesByCategory, getCategoryBySlug, getCategories } from '@/lib/blog';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  
  if (!category) {
    return { title: '分类未找到' };
  }

  return {
    title: `${category.name} - 文章分类`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  
  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(slug);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Category Header */}
        <section className="py-12 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-4">
              <div className={`h-14 w-14 rounded-xl ${category.color} flex items-center justify-center`}>
                <span className="text-2xl font-bold text-white">{category.name[0]}</span>
              </div>
              <div>
                <Badge variant="secondary" className={`${category.color} mb-2`}>
                  分类
                </Badge>
                <h1 className="text-3xl font-bold">{category.name}</h1>
              </div>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl">
              {category.description}
            </p>
            <div className="mt-4">
              <span className="text-muted-foreground">
                共 {articles.length} 篇文章
              </span>
            </div>
          </div>
        </section>

        {/* Articles */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">该分类下暂无文章</p>
                <Link href="/" className="text-primary hover:underline mt-4 inline-block">
                  返回首页
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Other Categories */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-bold mb-6">其他分类</h2>
            <div className="flex flex-wrap gap-2">
              {getCategories()
                .filter((c) => c.slug !== slug)
                .map((c) => (
                  <Link key={c.id} href={`/category/${c.slug}`}>
                    <Badge
                      variant="outline"
                      className={`${c.color} cursor-pointer hover:opacity-80 transition-opacity`}
                    >
                      {c.name}
                    </Badge>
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
