/**
 * React Query 클라이언트 설정
 *
 * @description
 * - Single Responsibility: QueryClient 설정만 담당
 * - Open/Closed: 기본 옵션을 확장하여 사용 가능
 */

import { QueryClient, type DefaultOptions } from '@tanstack/react-query';
import { ApiError } from '@/types/api';

/**
 * 기본 쿼리 옵션
 */
const defaultQueryOptions: DefaultOptions['queries'] = {
  staleTime: 5 * 60 * 1000,      // 5분
  gcTime: 10 * 60 * 1000,        // 10분 (구 cacheTime)
  refetchOnWindowFocus: false,   // 윈도우 포커스 시 자동 리페치 비활성화
  refetchOnReconnect: true,      // 네트워크 재연결 시 리페치
  retry: (failureCount, error) => {
    // ApiError인 경우 재시도 가능 여부 확인
    if (error instanceof ApiError && error.isRetryable() && failureCount < 3) {
      return true;
    }
    // 일반 에러는 재시도 안 함
    return false;
  },
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
};

/**
 * 기본 뮤테이션 옵션
 */
const defaultMutationOptions: DefaultOptions['mutations'] = {
  retry: false, // 뮤테이션은 기본적으로 재시도하지 않음
};

/**
 * QueryClient 인스턴스 생성
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: defaultQueryOptions,
      mutations: defaultMutationOptions,
    },
  });
}

/**
 * 싱글톤 QueryClient (SSR이 아닌 경우 사용)
 */
let browserQueryClient: QueryClient | undefined;

/**
 * QueryClient 가져오기
 *
 * @description 브라우저에서는 싱글톤, SSR에서는 매번 새로 생성
 */
export function getQueryClient(): QueryClient {
  // 서버 사이드에서는 항상 새로 생성
  if (typeof window === 'undefined') {
    return createQueryClient();
  }

  // 클라이언트 사이드에서는 싱글톤 사용
  if (!browserQueryClient) {
    browserQueryClient = createQueryClient();
  }
  return browserQueryClient;
}
