import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-primary-foreground font-bold">B</span>
            </div>
            <span className="text-xl font-bold">我的博客</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center px-4 py-16">
          <h1 className="text-9xl font-bold text-muted-foreground/20">404</h1>
          <h2 className="text-2xl font-bold mb-4">页面未找到</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            抱歉，您访问的页面不存在。可能已被删除或地址有误。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/">
              <Button>
                <Home className="h-4 w-4 mr-2" />
                返回首页
              </Button>
            </Link>
            <Link href="/search">
              <Button variant="outline">
                <Search className="h-4 w-4 mr-2" />
                搜索文章
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
