'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { LoginButton } from '@/components';

export default function HomePage() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setIsLoading(true);
      router.push(`/character/${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: 'url(/images/background-image.png)',
      }}
    >
      {/* 배경 오버레이 */}
      <div className="absolute inset-0 bg-black/50" />

      {/* 우측 상단 로그인 버튼 */}
      <div className="absolute top-4 right-4 z-20">
        <LoginButton />
      </div>

      {/* 글래스모피즘 카드 */}
      <div className="relative z-10 glass rounded-2xl p-8 md:p-12 max-w-md w-full mx-4 text-center">
        {/* 로고 영역 */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            <span className="text-maple-gold">Maple</span>Expectation
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            메이플스토리 장비 기대값 계산기
          </p>
        </div>

        {/* 검색 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="캐릭터 닉네임 입력"
              className="w-full pr-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-maple-gold focus:ring-1 focus:ring-maple-gold transition-all"
              style={{ paddingLeft: '2.5rem' }}
              disabled={isLoading}
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="w-full py-3 px-6 bg-gradient-to-r from-maple-gold to-maple-orange text-black font-bold rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full" />
                검색 중...
              </>
            ) : (
              '검색'
            )}
          </button>
        </form>

        {/* 설명 */}
        <p className="mt-6 text-gray-400 text-xs md:text-sm">
          캐릭터 닉네임을 입력하면 장비 기대값을 확인할 수 있습니다.
        </p>
      </div>
    </main>
  );
}
