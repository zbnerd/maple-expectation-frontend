/**
 * Auth API 서비스
 *
 * @description 인증 관련 API (로그인, 로그아웃, 사용자 정보)
 */

import { apiClient } from './client';
import type {
  LoginRequest,
  LoginResponse,
  UserInfoResponse,
} from '@/types/api';

/**
 * Auth API 엔드포인트
 */
const ENDPOINTS = {
  login: '/auth/login',
  logout: '/auth/logout',
  me: '/auth/me',
} as const;

/**
 * 로그인
 *
 * POST /auth/login
 *
 * @param request 로그인 요청 (apiKey, userIgn)
 * @returns 로그인 응답 (accessToken, expiresIn, role)
 */
export async function login(request: LoginRequest): Promise<LoginResponse> {
  const response = await apiClient.post<{ success: boolean; data: LoginResponse }>(
    ENDPOINTS.login,
    request
  );

  // ApiResponse 래퍼에서 data 추출
  return response.data.data;
}

/**
 * 로그아웃
 *
 * DELETE /auth/logout
 */
export async function logout(): Promise<void> {
  await apiClient.delete(ENDPOINTS.logout);
}

/**
 * 현재 사용자 정보 조회
 *
 * GET /auth/me
 *
 * @returns 사용자 정보
 */
export async function getMe(): Promise<UserInfoResponse> {
  const response = await apiClient.get<{ success: boolean; data: UserInfoResponse }>(ENDPOINTS.me);

  // ApiResponse 래퍼에서 data 추출
  return response.data.data;
}

export const authApi = {
  login,
  logout,
  getMe,
};

export default authApi;
