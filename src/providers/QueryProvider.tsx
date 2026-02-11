/**
 * React Query Provider
 *
 * @description QueryClientProvider 래퍼 컴포넌트
 */

'use client';

import { useState, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createQueryClient } from '@/lib/queryClient';

interface QueryProviderProps {
  children: ReactNode;
}

/**
 * QueryProvider 컴포넌트
 *
 * @description
 * - 클라이언트 컴포넌트로 QueryClientProvider를 래핑
 * - 개발 환경에서 ReactQueryDevtools 포함
 *
 * @example
 * ```tsx
 * // app/layout.tsx
 * import { QueryProvider } from '@/providers';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <QueryProvider>{children}</QueryProvider>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 */
export function QueryProvider({ children }: QueryProviderProps) {
  // useState로 QueryClient를 생성하여 SSR 시 클라이언트 간 공유 방지
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}

export default QueryProvider;
