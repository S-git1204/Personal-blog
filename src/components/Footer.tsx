import Link from 'next/link';
import { PenSquare } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <PenSquare className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold">我的博客</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              分享技术、设计与生活的个人博客。
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">分类</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/category/tech" className="hover:text-foreground transition-colors">
                  技术
                </Link>
              </li>
              <li>
                <Link href="/category/design" className="hover:text-foreground transition-colors">
                  设计
                </Link>
              </li>
              <li>
                <Link href="/category/life" className="hover:text-foreground transition-colors">
                  生活
                </Link>
              </li>
              <li>
                <Link href="/category/ai" className="hover:text-foreground transition-colors">
                  AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">链接</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-foreground transition-colors">
                  搜索
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold mb-4">关于</h3>
            <p className="text-sm text-muted-foreground">
              这是一个使用 Next.js 构建的现代化博客系统，支持文章分类和全文搜索功能。
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} 我的博客. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
