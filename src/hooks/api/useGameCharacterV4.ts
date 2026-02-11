/**
 * GameCharacter API V4 React Query 훅
 *
 * @description
 * - V4 기대값 조회 훅
 * - V2 좋아요 훅 (낙관적 업데이트)
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query';
import { getCharacterInfo, getExpectationV4, postLike, getLikeStatus } from '@/lib/api';
import type {
  CharacterInfoResponse,
  EquipmentExpectationResponseV4,
  LikeStatusResponse,
  LikeToggleResponse,
  ApiError,
} from '@/types/api';

/**
 * Query Key 팩토리 (V4)
 */
export const gameCharacterKeysV4 = {
  all: ['gameCharacterV4'] as const,
  info: (userIgn: string) => [...gameCharacterKeysV4.all, 'info', userIgn] as const,
  expectation: (userIgn: string) => [...gameCharacterKeysV4.all, 'expectation', userIgn] as const,
  likeStatus: (userIgn: string) => [...gameCharacterKeysV4.all, 'likeStatus', userIgn] as const,
} as const;

/**
 * 캐릭터 정보 조회 훅
 *
 * GET /api/v1/characters/{userIgn}
 *
 * @param userIgn 캐릭터 닉네임
 * @param options React Query 옵션
 * @returns UseQueryResult
 */
export function useCharacterInfo(
  userIgn: string,
  options?: Omit<
    UseQueryOptions<CharacterInfoResponse, ApiError>,
    'queryKey' | 'queryFn'
  >
): UseQueryResult<CharacterInfoResponse, ApiError> {
  return useQuery({
    queryKey: gameCharacterKeysV4.info(userIgn),
    queryFn: () => getCharacterInfo(userIgn),
    enabled: !!userIgn,
    staleTime: 5 * 60 * 1000, // 5분
    gcTime: 10 * 60 * 1000,   // 10분
    ...options,
  });
}

/**
 * V4 기대값 조회 훅
 *
 * GET /api/v4/characters/{userIgn}/expectation
 *
 * @param userIgn 캐릭터 닉네임
 * @param options React Query 옵션
 * @returns UseQueryResult
 */
export function useExpectationV4(
  userIgn: string,
  options?: Omit<
    UseQueryOptions<EquipmentExpectationResponseV4, ApiError>,
    'queryKey' | 'queryFn'
  >
): UseQueryResult<EquipmentExpectationResponseV4, ApiError> {
  return useQuery({
    queryKey: gameCharacterKeysV4.expectation(userIgn),
    queryFn: () => getExpectationV4(userIgn),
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
 * 좋아요 상태 조회 훅
 *
 * GET /api/v2/characters/{userIgn}/like/status
 *
 * @param userIgn 캐릭터 닉네임
 * @param options React Query 옵션
 * @returns UseQueryResult
 */
export function useLikeStatus(
  userIgn: string,
  options?: Omit<
    UseQueryOptions<LikeStatusResponse, ApiError>,
    'queryKey' | 'queryFn'
  >
): UseQueryResult<LikeStatusResponse, ApiError> {
  return useQuery({
    queryKey: gameCharacterKeysV4.likeStatus(userIgn),
    queryFn: () => getLikeStatus(userIgn),
    enabled: !!userIgn,
    staleTime: 1 * 60 * 1000, // 1분
    gcTime: 5 * 60 * 1000,    // 5분
    ...options,
  });
}

/**
 * 좋아요 토글 mutation 훅
 *
 * POST /api/v2/characters/{userIgn}/like
 *
 * - 2xx 성공 시에만 좋아요 반영
 * - 401 에러 시 로그인 필요 메시지 표시 (컴포넌트에서 처리)
 *
 * @param userIgn 캐릭터 닉네임
 * @returns UseMutationResult
 */
export function useLikeMutation(
  userIgn: string
): UseMutationResult<LikeToggleResponse, ApiError, void, void> {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => postLike(userIgn),
    // 성공 시에만 캐시 무효화하여 새로운 상태 반영
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: gameCharacterKeysV4.likeStatus(userIgn),
      });
    },
    // 에러는 컴포넌트에서 처리 (401 등)
  });
}
