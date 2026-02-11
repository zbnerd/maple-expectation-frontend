import type { Metadata } from 'next';
import { QueryProvider, AuthProvider } from '@/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'MapleExpectation',
  description: '메이플스토리 장비 기대값 계산기',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-maple-darker">
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
