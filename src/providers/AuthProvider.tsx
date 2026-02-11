'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { login as loginApi, logout as logoutApi, getMe } from '@/lib/api';
import type { LoginRequest, UserInfoResponse } from '@/types/api';

interface AuthContextType {
  isLoggedIn: boolean;
  isLoading: boolean;
  user: UserInfoResponse | null;
  userIgn: string | null;
  login: (request: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'maple_access_token';
const USER_IGN_KEY = 'maple_user_ign';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserInfoResponse | null>(null);
  const [userIgn, setUserIgn] = useState<string | null>(null);

  // 초기 로드 시 토큰 확인
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const savedUserIgn = localStorage.getItem(USER_IGN_KEY);

    if (token) {
      setIsLoggedIn(true);
      setUserIgn(savedUserIgn);
      // 사용자 정보 조회
      getMe()
        .then(setUser)
        .catch(() => {
          // 토큰 만료 등의 이유로 실패 시 로그아웃 처리
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_IGN_KEY);
          setIsLoggedIn(false);
          setUserIgn(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (request: LoginRequest) => {
    const response = await loginApi(request);
    console.log('Login response:', response);

    if (!response.accessToken) {
      console.error('No accessToken in response!', response);
      throw new Error('로그인 응답에 토큰이 없습니다');
    }

    localStorage.setItem(TOKEN_KEY, response.accessToken);
    localStorage.setItem(USER_IGN_KEY, request.userIgn);
    console.log('Token saved:', localStorage.getItem(TOKEN_KEY));

    setIsLoggedIn(true);
    setUserIgn(request.userIgn);

    // 사용자 정보 조회
    try {
      const userInfo = await getMe();
      setUser(userInfo);
    } catch {
      // 무시
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch {
      // 무시
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_IGN_KEY);
      setIsLoggedIn(false);
      setUser(null);
      setUserIgn(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        isLoading,
        user,
        userIgn,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

/**
 * 저장된 토큰 가져오기 (API 클라이언트에서 사용)
 */
export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}
