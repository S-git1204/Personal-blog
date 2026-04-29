import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: {
    default: '我的博客',
    template: '%s | 我的博客',
  },
  description:
    '分享技术、设计与生活的个人博客。记录成长，传递价值。',
  keywords: [
    '博客',
    '技术博客',
    '前端开发',
    '设计',
    '生活感悟',
    'AI',
  ],
  authors: [{ name: '博客作者' }],
  openGraph: {
    title: '我的博客',
    description: '分享技术、设计与生活的个人博客',
    siteName: '我的博客',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen bg-background">
        {isDev && <Inspector />}
        {children}
        <Toaster />
      </body>
    </html>
  );
}
