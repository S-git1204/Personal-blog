import { Suspense } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SearchSection } from '@/components/SearchSection';

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">搜索文章</h1>
            <p className="text-muted-foreground">
              输入关键词搜索文章标题、内容或标签
            </p>
          </div>
          
          <Suspense fallback={<div>加载中...</div>}>
            <SearchSection />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
