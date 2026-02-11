/**
 * GameCharacter API V4 서비스
 *
 * @description
 * - V4 API: 기대값 조회 (프리셋 포함)
 * - V2 API: 좋아요 기능
 */

import { apiClient } from './client';
import type {
  EquipmentExpectationResponseV4,
  LikeStatusResponse,
  LikeToggleResponse,
  CharacterInfoResponse,
} from '@/types/api';

/**
 * V1 API 엔드포인트 (캐릭터 정보)
 */
const ENDPOINTS_V1 = {
  BASE: '/api/v1/characters',
  info: (userIgn: string) => `${ENDPOINTS_V1.BASE}/${encodeURIComponent(userIgn)}`,
} as const;

/**
 * V4 API 엔드포인트
 */
const ENDPOINTS_V4 = {
  BASE: '/api/v4/characters',
  expectation: (userIgn: string) => `${ENDPOINTS_V4.BASE}/${encodeURIComponent(userIgn)}/expectation`,
} as const;

/**
 * V2 API 엔드포인트 (좋아요)
 */
const ENDPOINTS_V2 = {
  BASE: '/api/v2/characters',
  like: (userIgn: string) => `${ENDPOINTS_V2.BASE}/${encodeURIComponent(userIgn)}/like`,
  likeStatus: (userIgn: string) => `${ENDPOINTS_V2.BASE}/${encodeURIComponent(userIgn)}/like/status`,
} as const;

/**
 * V4 API 인터페이스
 */
export interface IGameCharacterApiV4 {
  getCharacterInfo(userIgn: string): Promise<CharacterInfoResponse>;
  getExpectationV4(userIgn: string): Promise<EquipmentExpectationResponseV4>;
  postLike(userIgn: string): Promise<LikeToggleResponse>;
  getLikeStatus(userIgn: string): Promise<LikeStatusResponse>;
}

/**
 * 캐릭터 정보 조회 (V1)
 *
 * GET /api/v1/characters/{userIgn}
 *
 * @param userIgn 캐릭터 닉네임
 * @returns 캐릭터 정보 (이미지, 서버, 직업 등)
 */
export async function getCharacterInfo(userIgn: string): Promise<CharacterInfoResponse> {
  const response = await apiClient.get<CharacterInfoResponse>(
    ENDPOINTS_V1.info(userIgn)
  );

  return response.data;
}

/**
 * 장비 기대값 조회 (V4)
 *
 * GET /api/v4/characters/{userIgn}/expectation
 *
 * @param userIgn 캐릭터 닉네임
 * @param force 캐시 무시하고 강제 재계산 여부
 * @returns V4 기대값 응답 (프리셋 포함)
 */
export async function getExpectationV4(userIgn: string, force: boolean = false): Promise<EquipmentExpectationResponseV4> {
  const response = await apiClient.get<EquipmentExpectationResponseV4>(
    ENDPOINTS_V4.expectation(userIgn),
    { params: { force } }
  );

  return response.data;
}

/**
 * 좋아요 토글
 *
 * POST /api/v2/characters/{userIgn}/like
 *
 * @param userIgn 캐릭터 닉네임
 * @returns 좋아요 토글 결과
 */
export async function postLike(userIgn: string): Promise<LikeToggleResponse> {
  const response = await apiClient.post<{ success: boolean; data: LikeToggleResponse }>(
    ENDPOINTS_V2.like(userIgn)
  );

  return response.data.data;
}

/**
 * 좋아요 상태 조회
 *
 * GET /api/v2/characters/{userIgn}/like/status
 *
 * @param userIgn 캐릭터 닉네임
 * @returns 좋아요 상태
 */
export async function getLikeStatus(userIgn: string): Promise<LikeStatusResponse> {
  const response = await apiClient.get<{ success: boolean; data: LikeStatusResponse }>(
    ENDPOINTS_V2.likeStatus(userIgn)
  );

  return response.data.data;
}

/**
 * GameCharacter API V4 객체
 */
export const gameCharacterApiV4: IGameCharacterApiV4 = {
  getCharacterInfo,
  getExpectationV4,
  postLike,
  getLikeStatus,
};

export default gameCharacterApiV4;
