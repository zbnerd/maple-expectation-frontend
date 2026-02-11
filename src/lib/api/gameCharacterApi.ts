/**
 * GameCharacterControllerV3 API 서비스
 *
 * 백엔드 소스: maple.expectation.controller.GameCharacterControllerV3
 *
 * @description
 * - Single Responsibility Principle: 게임 캐릭터 API 호출만 담당
 * - Interface Segregation Principle: 필요한 메서드만 노출
 * - Dependency Inversion Principle: apiClient 추상화에 의존
 */

import { apiClient, streamingApiClient } from './client';
import type {
  TotalExpectationResponse,
  EquipmentResponse,
} from '@/types/api';

/**
 * API 엔드포인트 상수
 */
const ENDPOINTS = {
  BASE: '/api/v3/characters',
  equipment: (userIgn: string) => `${ENDPOINTS.BASE}/${encodeURIComponent(userIgn)}/equipment`,
  expectation: (userIgn: string) => `${ENDPOINTS.BASE}/${encodeURIComponent(userIgn)}/expectation`,
} as const;

/**
 * 게임 캐릭터 API 인터페이스
 *
 * @description Interface Segregation Principle - 명확한 계약 정의
 */
export interface IGameCharacterApi {
  getEquipment(userIgn: string): Promise<EquipmentResponse>;
  getExpectation(userIgn: string): Promise<TotalExpectationResponse>;
}

/**
 * 장비 데이터 조회 (스트리밍 + GZIP)
 *
 * GET /api/v3/characters/{userIgn}/equipment
 *
 * @param userIgn 캐릭터 닉네임
 * @returns 장비 데이터
 * @throws ApiError 요청 실패 시
 */
export async function getEquipment(userIgn: string): Promise<EquipmentResponse> {
  const response = await streamingApiClient.get<EquipmentResponse>(
    ENDPOINTS.equipment(userIgn),
    {
      // GZIP 응답 자동 처리 (axios가 자동 디코딩)
      responseType: 'json',
    }
  );

  return response.data;
}

/**
 * 장비 기대값 조회 (비동기)
 *
 * GET /api/v3/characters/{userIgn}/expectation
 *
 * @param userIgn 캐릭터 닉네임
 * @returns 기대값 계산 결과
 * @throws ApiError 요청 실패 시
 */
export async function getExpectation(userIgn: string): Promise<TotalExpectationResponse> {
  const response = await apiClient.get<TotalExpectationResponse>(
    ENDPOINTS.expectation(userIgn)
  );

  return response.data;
}

/**
 * GameCharacter API 객체
 *
 * @description Facade Pattern - 관련 API를 하나의 객체로 그룹화
 */
export const gameCharacterApi: IGameCharacterApi = {
  getEquipment,
  getExpectation,
};

export default gameCharacterApi;
