/**
 * API 공통 타입 정의
 *
 * 백엔드 소스: maple.expectation.global.response.ApiResponse
 *
 * @description Single Responsibility Principle - API 공통 응답 포맷만 정의
 */

/**
 * API 공통 응답 포맷
 *
 * @template T 응답 데이터 타입
 */
export interface ApiResponse<T> {
  /** 성공 여부 */
  success: boolean;
  /** 응답 데이터 (성공 시) */
  data: T | null;
  /** 에러 정보 (실패 시) */
  error: ErrorInfo | null;
}

/**
 * 에러 정보
 *
 * 백엔드 소스: maple.expectation.global.response.ApiResponse.ErrorInfo
 */
export interface ErrorInfo {
  /** 에러 코드 */
  code: string;
  /** 에러 메시지 */
  message: string;
}

/**
 * API 에러 타입 (프론트엔드 구분용)
 */
export type ApiErrorType =
  | 'RATE_LIMIT'      // 429 - 요청 제한
  | 'CIRCUIT_BREAKER' // 503 - 서킷 브레이커 오픈
  | 'NETWORK'         // 네트워크 오류
  | 'SERVER'          // 5xx 서버 오류
  | 'CLIENT'          // 4xx 클라이언트 오류
  | 'UNKNOWN';        // 알 수 없는 오류

/**
 * 커스텀 API 에러 클래스
 *
 * @description Liskov Substitution Principle - Error 클래스를 확장하여 호환성 유지
 */
export class ApiError extends Error {
  constructor(
    public readonly type: ApiErrorType,
    public readonly status: number | null,
    public readonly code: string,
    message: string,
    public readonly timestamp?: string
  ) {
    super(message);
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  /**
   * 재시도 가능한 에러인지 확인
   */
  isRetryable(): boolean {
    return (
      this.type === 'RATE_LIMIT' ||
      this.type === 'CIRCUIT_BREAKER' ||
      this.type === 'NETWORK'
    );
  }

  /**
   * 사용자에게 보여줄 한국어 메시지
   */
  getUserMessage(): string {
    switch (this.type) {
      case 'RATE_LIMIT':
        return '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.';
      case 'CIRCUIT_BREAKER':
        return '서버가 일시적으로 불안정합니다. 잠시 후 다시 시도해주세요.';
      case 'NETWORK':
        return '네트워크 연결을 확인해주세요.';
      case 'SERVER':
        return '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
      case 'CLIENT':
        return this.message || '요청을 처리할 수 없습니다.';
      default:
        return '알 수 없는 오류가 발생했습니다.';
    }
  }
}
