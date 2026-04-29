import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import type { Article } from '@/lib/blog';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  if (featured) {
    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="grid md:grid-cols-2">
          {/* Image */}
          {article.coverImage && (
            <div className="relative h-64 md:h-auto">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          {/* Content */}
          <div className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className={article.category.color}>
                  {article.category.name}
                </Badge>
                <span className="text-xs text-muted-foreground">精选</span>
              </div>
              <Link href={`/article/${article.slug}`} className="hover:underline">
                <h2 className="text-2xl font-bold line-clamp-2">{article.title}</h2>
              </Link>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground line-clamp-3">{article.excerpt}</p>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {article.author.name}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formattedDate}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {article.readingTime} 分钟
                </div>
              </div>
            </CardFooter>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className={article.category.color}>
            {article.category.name}
          </Badge>
        </div>
        <Link href={`/article/${article.slug}`} className="hover:underline">
          <h3 className="text-xl font-bold line-clamp-2">{article.title}</h3>
        </Link>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground line-clamp-3">{article.excerpt}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {article.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            {article.author.name}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {article.readingTime} 分钟
          </div>
        </div>
        <Link
          href={`/article/${article.slug}`}
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          阅读全文
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
