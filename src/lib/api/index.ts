/**
 * API 모듈 진입점
 *
 * @description Interface Segregation Principle - 필요한 것만 선택적으로 import 가능
 */

// API 클라이언트
export { apiClient, streamingApiClient, createCustomApiClient } from './client';

// 에러 핸들러
export { handleAxiosError, extractApiError } from './errorHandler';
export type { ErrorHandler } from './errorHandler';

// GameCharacter API (V3)
export {
  gameCharacterApi,
  getEquipment,
  getExpectation,
} from './gameCharacterApi';
export type { IGameCharacterApi } from './gameCharacterApi';

// GameCharacter API (V4)
export {
  gameCharacterApiV4,
  getCharacterInfo,
  getExpectationV4,
  postLike,
  getLikeStatus,
} from './gameCharacterApiV4';
export type { IGameCharacterApiV4 } from './gameCharacterApiV4';

// Auth API
export { authApi, login, logout, getMe } from './authApi';
