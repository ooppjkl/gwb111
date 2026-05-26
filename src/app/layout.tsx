import '@/styles/globals.css';
import type { ReactNode } from 'react';

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>快点生活 - 同城生活服务平台</title>
      </head>
      <body className="bg-background min-h-screen">
        <div className="max-w-lg mx-auto bg-white min-h-screen relative">
          {children}
        </div>
      </body>
    </html>
  );
}