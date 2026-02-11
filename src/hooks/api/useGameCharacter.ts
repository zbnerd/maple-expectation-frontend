/**
 * GameCharacter API React Query 훅
 *
 * @description
 * - Single Responsibility: 각 훅이 하나의 API 호출만 담당
 * - Open/Closed: UseQueryOptions를 통해 동작 확장 가능
 * - Dependency Inversion: gameCharacterApi 추상화에 의존
 */

import {
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
} from '@tanstack/react-query';
import { getEquipment, getExpectation } from '@/lib/api';
import type {
  EquipmentResponse,
  TotalExpectationResponse,
  ApiError,
} from '@/types/api';

/**
 * Query Key 팩토리
 *
 * @description 일관된 캐시 키 관리를 위한 팩토리 패턴
 */
export const gameCharacterKeys = {
  all: ['gameCharacter'] as const,
  equipment: (userIgn: string) => [...gameCharacterKeys.all, 'equipment', userIgn] as const,
  expectation: (userIgn: string) => [...gameCharacterKeys.all, 'expectation', userIgn] as const,
} as const;

/**
 * 장비 데이터 조회 훅
 *
 * GET /api/v3/characters/{userIgn}/equipment
 *
 * @param userIgn 캐릭터 닉네임
 * @param options React Query 옵션
 * @returns UseQueryResult
 *
 * @example
 * ```tsx
 * const { data, isLoading, error } = useEquipment('닉네임');
 *
 * if (isLoading) return <Spinner />;
 * if (error) return <ErrorMessage error={error} />;
 * return <EquipmentList items={data.item_equipment} />;
 * ```
 */
export function useEquipment(
  userIgn: string,
  options?: Omit<
    UseQueryOptions<EquipmentResponse, ApiError>,
    'queryKey' | 'queryFn'
  >
): UseQueryResult<EquipmentResponse, ApiError> {
  return useQuery({
    queryKey: gameCharacterKeys.equipment(userIgn),
    queryFn: () => getEquipment(userIgn),
    enabled: !!userIgn,
    staleTime: 5 * 60 * 1000, // 5분
    gcTime: 10 * 60 * 1000,   // 10분 (구 cacheTime)
    retry: (failureCount, error) => {
      // 재시도 가능한 에러만 재시도 (최대 3회)
      if (error.isRetryable?.() && failureCount < 3) {
        return true;
      }
      return false;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    ...options,
  });
}

/**
 * 기대값 조회 훅
 *
 * GET /api/v3/characters/{userIgn}/expectation
 *
 * @param userIgn 캐릭터 닉네임
 * @param options React Query 옵션
 * @returns UseQueryResult
 *
 * @example
 * ```tsx
 * const { data, isLoading, error } = useExpectation('닉네임');
 *
 * if (isLoading) return <Spinner />;
 * if (error) return <ErrorMessage error={error} />;
 * return <ExpectationSummary totalCost={data.totalCostText} />;
 * ```
 */
export function useExpectation(
  userIgn: string,
  options?: Omit<
    UseQueryOptions<TotalExpectationResponse, ApiError>,
    'queryKey' | 'queryFn'
  >
): UseQueryResult<TotalExpectationResponse, ApiError> {
  return useQuery({
    queryKey: gameCharacterKeys.expectation(userIgn),
    queryFn: () => getExpectation(userIgn),
    enabled: !!userIgn,
    staleTime: 5 * 60 * 1000, // 5분
    gcTime: 10 * 60 * 1000,   // 10분
    retry: (failureCount, error) => {
      if (error.isRetryable?.() && failureCount < 3) {
        return true;
      }
      return false;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    ...options,
  });
}

/**
 * 장비 + 기대값 동시 조회 훅
 *
 * @description 두 API를 병렬로 호출하여 성능 최적화
 *
 * @param userIgn 캐릭터 닉네임
 * @returns 장비와 기대값 쿼리 결과
 *
 * @example
 * ```tsx
 * const { equipment, expectation, isLoading } = useCharacterData('닉네임');
 *
 * if (isLoading) return <Spinner />;
 * return (
 *   <>
 *     <EquipmentList items={equipment.data?.item_equipment} />
 *     <ExpectationSummary data={expectation.data} />
 *   </>
 * );
 * ```
 */
export function useCharacterData(userIgn: string) {
  const equipment = useEquipment(userIgn);
  const expectation = useExpectation(userIgn);

  return {
    equipment,
    expectation,
    isLoading: equipment.isLoading || expectation.isLoading,
    isError: equipment.isError || expectation.isError,
    error: equipment.error || expectation.error,
  };
}
