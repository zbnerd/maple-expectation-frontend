'use client';

import { useState } from 'react';
import { X, Key, User, Loader2 } from 'lucide-react';
import { useAuth } from '@/providers';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const { login } = useAuth();
  const [apiKey, setApiKey] = useState('');
  const [userIgn, setUserIgn] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await login({ apiKey, userIgn });
      onClose();
      setApiKey('');
      setUserIgn('');
    } catch (err: unknown) {
      console.error('Login error:', err);
      const errorObj = err as { message?: string; status?: number };
      console.log('Error status:', errorObj.status, 'message:', errorObj.message);
      if (errorObj.status === 401) {
        setError('API Key 또는 캐릭터 닉네임이 올바르지 않습니다.');
      } else if (errorObj.status === 403) {
        setError('해당 캐릭터의 소유자가 아닙니다.');
      } else {
        setError(errorObj.message || '로그인 중 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 배경 오버레이 */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 모달 */}
      <div className="relative glass-dark rounded-xl p-6 w-full max-w-md mx-4">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* 헤더 */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-white">로그인</h2>
          <p className="text-sm text-gray-400 mt-1">
            Nexon API Key와 캐릭터 닉네임으로 로그인하세요
          </p>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* API Key 입력 */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Nexon API Key
            </label>
            <div className="relative">
              <Key
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="API Key를 입력하세요"
                className="w-full bg-black/40 border border-gray-600 rounded-lg py-2 text-white placeholder-gray-500 focus:outline-none focus:border-maple-gold transition-colors"
                style={{ paddingLeft: '2.5rem', paddingRight: '1rem' }}
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              <a
                href="https://openapi.nexon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Nexon Open API
              </a>
              에서 발급받을 수 있습니다
            </p>
          </div>

          {/* 캐릭터 닉네임 입력 */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              캐릭터 닉네임
            </label>
            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={userIgn}
                onChange={(e) => setUserIgn(e.target.value)}
                placeholder="본인 소유 캐릭터 닉네임"
                className="w-full bg-black/40 border border-gray-600 rounded-lg py-2 text-white placeholder-gray-500 focus:outline-none focus:border-maple-gold transition-colors"
                style={{ paddingLeft: '2.5rem', paddingRight: '1rem' }}
                required
              />
            </div>
          </div>

          {/* 에러 메시지 */}
          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          {/* 로그인 버튼 */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 bg-maple-gold text-black font-bold rounded-lg hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                로그인 중...
              </>
            ) : (
              '로그인'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginModal;
