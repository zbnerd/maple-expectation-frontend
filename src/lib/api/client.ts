/**
 * Axios API 클라이언트
 *
 * @description
 * - Single Responsibility Principle: HTTP 클라이언트 설정만 담당
 * - Open/Closed Principle: 인터셉터를 통한 확장 가능
 * - Dependency Inversion Principle: 추상화된 에러 핸들러에 의존
 */

import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import type { ApiResponse } from '@/types/api';
import { handleAxiosError, extractApiError } from './errorHandler';

/**
 * API 클라이언트 설정
 */
interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
}

/**
 * 기본 설정
 */
const DEFAULT_CONFIG: ApiClientConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080',
  timeout: 30000, // 30초 (스트리밍 고려)
};

/**
 * Axios 인스턴스 생성
 */
function createApiClient(config: ApiClientConfig = DEFAULT_CONFIG): AxiosInstance {
  const instance = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeout,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  });

  // 요청 인터셉터
  instance.interceptors.request.use(
    (requestConfig: InternalAxiosRequestConfig) => {
      // 인증 토큰 추가 (로그인 API 제외)
      const isAuthEndpoint = requestConfig.url?.startsWith('/auth/login');
      if (typeof window !== 'undefined' && !isAuthEndpoint) {
        const token = localStorage.getItem('maple_access_token');
        if (token) {
          requestConfig.headers.Authorization = `Bearer ${token}`;
        }
      }
      return requestConfig;
    },
    (error) => {
      return Promise.reject(handleAxiosError(error));
    }
  );

  // 응답 인터셉터
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // ApiResponse 형식인 경우 success 필드 검사
      const data = response.data as ApiResponse<unknown>;
      if (data && typeof data.success === 'boolean' && !data.success) {
        const apiError = extractApiError(data);
        if (apiError) {
          return Promise.reject(apiError);
        }
      }
      return response;
    },
    (error) => {
      return Promise.reject(handleAxiosError(error));
    }
  );

  return instance;
}

/**
 * 메인 API 클라이언트 인스턴스
 *
 * @description Singleton Pattern - 하나의 인스턴스만 사용
 */
export const apiClient = createApiClient();

/**
 * 스트리밍 전용 API 클라이언트
 *
 * @description 장비 데이터 스트리밍용 (GZIP 압축 응답 처리)
 */
export const streamingApiClient = createApiClient({
  ...DEFAULT_CONFIG,
  timeout: 60000, // 60초 (대용량 스트리밍 고려)
});

/**
 * API 클라이언트 팩토리
 *
 * @description Factory Pattern - 커스텀 설정으로 클라이언트 생성
 */
export function createCustomApiClient(config: Partial<ApiClientConfig>): AxiosInstance {
  return createApiClient({
    ...DEFAULT_CONFIG,
    ...config,
  });
}

export default apiClient;
