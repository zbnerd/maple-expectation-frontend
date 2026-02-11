/**
 * API 에러 처리 모듈
 *
 * @description Single Responsibility Principle - 에러 처리 로직만 담당
 */

import type { AxiosError } from 'axios';
import { ApiError, type ApiErrorType, type ApiResponse } from '@/types/api';

/**
 * 에러 처리 전략 인터페이스
 *
 * @description Open/Closed Principle - 새로운 에러 처리 전략 추가 가능
 */
export interface ErrorHandler {
  canHandle(error: AxiosError): boolean;
  handle(error: AxiosError): ApiError;
}

/**
 * HTTP 상태 코드로 에러 타입 결정
 */
function getErrorTypeFromStatus(status: number | undefined): ApiErrorType {
  if (!status) return 'NETWORK';

  switch (status) {
    case 429:
      return 'RATE_LIMIT';
    case 503:
      return 'CIRCUIT_BREAKER';
    default:
      if (status >= 400 && status < 500) return 'CLIENT';
      if (status >= 500) return 'SERVER';
      return 'UNKNOWN';
  }
}

/**
 * Rate Limit 에러 핸들러 (429)
 */
class RateLimitErrorHandler implements ErrorHandler {
  canHandle(error: AxiosError): boolean {
    return error.response?.status === 429;
  }

  handle(error: AxiosError): ApiError {
    const data = error.response?.data as ApiResponse<unknown> | undefined;
    return new ApiError(
      'RATE_LIMIT',
      429,
      data?.error?.code ?? 'RATE_LIMIT',
      data?.error?.message ?? '요청이 너무 많습니다.',
      new Date().toISOString()
    );
  }
}

/**
 * Circuit Breaker 에러 핸들러 (503)
 */
class CircuitBreakerErrorHandler implements ErrorHandler {
  canHandle(error: AxiosError): boolean {
    return error.response?.status === 503;
  }

  handle(error: AxiosError): ApiError {
    const data = error.response?.data as ApiResponse<unknown> | undefined;
    return new ApiError(
      'CIRCUIT_BREAKER',
      503,
      data?.error?.code ?? 'SERVICE_UNAVAILABLE',
      data?.error?.message ?? '서비스가 일시적으로 불안정합니다.',
      new Date().toISOString()
    );
  }
}

/**
 * 네트워크 에러 핸들러
 */
class NetworkErrorHandler implements ErrorHandler {
  canHandle(error: AxiosError): boolean {
    return !error.response && error.code === 'ERR_NETWORK';
  }

  handle(): ApiError {
    return new ApiError(
      'NETWORK',
      null,
      'NETWORK_ERROR',
      '네트워크 연결을 확인해주세요.',
      new Date().toISOString()
    );
  }
}

/**
 * 기본 에러 핸들러 (다른 핸들러가 처리하지 못한 경우)
 */
class DefaultErrorHandler implements ErrorHandler {
  canHandle(): boolean {
    return true; // 항상 처리 가능 (fallback)
  }

  handle(error: AxiosError): ApiError {
    const status = error.response?.status;
    const data = error.response?.data as ApiResponse<unknown> | undefined;
    const errorType = getErrorTypeFromStatus(status);

    return new ApiError(
      errorType,
      status ?? null,
      data?.error?.code ?? 'UNKNOWN_ERROR',
      data?.error?.message ?? error.message ?? '알 수 없는 오류가 발생했습니다.',
      new Date().toISOString()
    );
  }
}

/**
 * 에러 핸들러 체인
 *
 * @description Chain of Responsibility Pattern - 에러를 순차적으로 처리
 */
const errorHandlers: ErrorHandler[] = [
  new RateLimitErrorHandler(),
  new CircuitBreakerErrorHandler(),
  new NetworkErrorHandler(),
  new DefaultErrorHandler(), // 항상 마지막
];

/**
 * Axios 에러를 ApiError로 변환
 *
 * @param error Axios 에러
 * @returns ApiError 인스턴스
 */
export function handleAxiosError(error: AxiosError): ApiError {
  for (const handler of errorHandlers) {
    if (handler.canHandle(error)) {
      return handler.handle(error);
    }
  }

  // 이론적으로 도달 불가 (DefaultErrorHandler가 항상 처리)
  return new ApiError(
    'UNKNOWN',
    null,
    'UNKNOWN_ERROR',
    '알 수 없는 오류가 발생했습니다.',
    new Date().toISOString()
  );
}

/**
 * ApiResponse에서 에러 추출
 *
 * @param response API 응답
 * @returns ApiError 또는 null
 */
export function extractApiError<T>(response: ApiResponse<T>): ApiError | null {
  if (response.success || !response.error) {
    return null;
  }

  return new ApiError(
    'CLIENT',
    null,
    response.error.code,
    response.error.message,
    new Date().toISOString()
  );
}
