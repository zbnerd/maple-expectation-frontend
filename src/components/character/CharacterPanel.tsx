'use client';

import type { EquipmentExpectationResponseV4 } from '@/types/api';
import { useCharacterInfo } from '@/hooks/api';

interface CharacterPanelProps {
  userIgn: string;
  data: EquipmentExpectationResponseV4;
}

export function CharacterPanel({ userIgn, data }: CharacterPanelProps) {
  const { data: characterInfo, isLoading } = useCharacterInfo(userIgn);

  return (
    <aside className="glass-dark rounded-xl p-6">
      {/* 캐릭터 이미지 */}
      <div className="w-full aspect-square bg-black/40 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
        {isLoading ? (
          <div className="text-gray-500 text-center">
            <div className="animate-pulse">로딩중...</div>
          </div>
        ) : characterInfo?.characterImage ? (
          <img
            src={characterInfo.characterImage}
            alt={userIgn}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-gray-500 text-center">
            <div className="text-6xl mb-2">👤</div>
            <p className="text-sm">캐릭터 이미지</p>
          </div>
        )}
      </div>

      {/* 캐릭터 정보 */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">{userIgn}</h2>
        {characterInfo && (
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded">
              {characterInfo.worldName}
            </span>
            <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded">
              {characterInfo.characterClass}
            </span>
          </div>
        )}
        <div className="space-y-2 text-sm text-gray-400">
          <p>
            <span className="text-gray-500">조회일:</span>{' '}
            {new Date(data.calculatedAt).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
          {data.fromCache && (
            <p className="text-xs text-maple-gold">
              * 캐시된 데이터입니다
            </p>
          )}
        </div>
      </div>

      {/* 프리셋 정보 */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <h3 className="text-sm font-medium text-gray-400 mb-3">프리셋 정보</h3>
        <div className="space-y-2">
          {data.presets.map((preset) => (
            <div
              key={preset.presetNo}
              className={`p-3 rounded-lg ${
                preset.presetNo === data.maxPresetNo
                  ? 'bg-maple-gold/10 border border-maple-gold/30'
                  : 'bg-black/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">
                  프리셋 {preset.presetNo}
                  {preset.presetNo === data.maxPresetNo && (
                    <span className="ml-2 text-xs text-maple-gold">(최대)</span>
                  )}
                </span>
                <span className="text-sm font-medium text-white">
                  {preset.totalCostText?.replace(/원/g, '메소')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default CharacterPanel;
