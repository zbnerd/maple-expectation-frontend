'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useExpectationV4, gameCharacterKeysV4 } from '@/hooks/api';
import { useQueryClient } from '@tanstack/react-query';
import { getExpectationV4 } from '@/lib/api';
import { CharacterPanel } from '@/components/character';
import { EquipmentInventory } from '@/components/equipment';
import { StatPanel } from '@/components/stats';
import { LoginButton } from '@/components';

interface PageProps {
  params: Promise<{ userIgn: string }>;
}

export default function CharacterDashboardPage({ params }: PageProps) {
  const { userIgn } = use(params);
  const decodedUserIgn = decodeURIComponent(userIgn);
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error, isFetching } = useExpectationV4(decodedUserIgn);

  const handleRefresh = async () => {
    // force=true로 캐시 무시하고 강제 재계산
    await queryClient.fetchQuery({
      queryKey: gameCharacterKeysV4.expectation(decodedUserIgn),
      queryFn: () => getExpectationV4(decodedUserIgn, true),
    });
  };

  const handleBack = () => {
    router.push('/');
  };

  // 로딩 상태
  if (isLoading) {
    return (
      <main className="min-h-screen bg-maple-darker p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
            <div className="text-center">
              <div className="animate-spin h-12 w-12 border-4 border-maple-gold border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray-300 text-lg">
                <span className="text-maple-gold font-bold">{decodedUserIgn}</span> 님의 데이터를 불러오는 중...
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // 에러 상태
  if (isError) {
    return (
      <main className="min-h-screen bg-maple-darker flex items-center justify-center">
        <div className="glass rounded-xl p-8 text-center max-w-md mx-4">
          <div className="text-red-400 text-6xl mb-4">!</div>
          <h2 className="text-xl font-bold text-white mb-2">데이터를 불러올 수 없습니다</h2>
          <p className="text-gray-400 mb-6">
            {error?.getUserMessage?.() || '캐릭터 정보를 찾을 수 없습니다.'}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={handleBack}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={18} />
              돌아가기
            </button>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-maple-gold text-black font-bold rounded-lg hover:opacity-90 transition-colors flex items-center gap-2"
            >
              <RefreshCw size={18} />
              재시도
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <main className="min-h-screen bg-maple-darker p-4 md:p-8 flex flex-col items-center justify-center">
      <div style={{ width: '100%', maxWidth: '1100px' }}>
        {/* 헤더 */}
        <header className="flex items-center justify-between mb-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span>뒤로</span>
          </button>

          <div className="flex items-center gap-4">
            {isFetching && (
              <span className="text-gray-400 text-sm flex items-center gap-2">
                <RefreshCw size={14} className="animate-spin" />
                업데이트 중...
              </span>
            )}
            <button
              onClick={handleRefresh}
              disabled={isFetching}
              className="p-2 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
              title="새로고침"
            >
              <RefreshCw size={20} className={isFetching ? 'animate-spin' : ''} />
            </button>
            <LoginButton />
          </div>
        </header>

        {/* 3단 레이아웃 */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-6">
          {/* 왼쪽: 캐릭터 정보 */}
          <CharacterPanel userIgn={decodedUserIgn} data={data} />

          {/* 중앙: 장비창 */}
          <EquipmentInventory data={data} />

          {/* 오른쪽: 통계/좋아요 */}
          <StatPanel userIgn={decodedUserIgn} data={data} />
        </div>
      </div>
    </main>
  );
}
