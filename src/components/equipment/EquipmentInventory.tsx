'use client';

import { useState } from 'react';
import type { EquipmentExpectationResponseV4, ItemExpectationV4 } from '@/types/api';
import { EquipmentSlot } from './EquipmentSlot';

interface EquipmentInventoryProps {
  data: EquipmentExpectationResponseV4;
}

/**
 * 장비 슬롯 설정 (Absolute Positioning)
 * 기준점: top: 62px, left: 29px / 간격: 56px
 */
const BASE_TOP = 62;
const BASE_LEFT = 29;
const GAP = 49;

const SLOT_CONFIG = [
  // [1열] 반지 4개 + 포켓 (순서: 4, 3, 2, 1)
  { id: 'ring4', part: '반지4', top: BASE_TOP, left: BASE_LEFT },
  { id: 'ring3', part: '반지3', top: BASE_TOP + GAP, left: BASE_LEFT },
  { id: 'ring2', part: '반지2', top: BASE_TOP + GAP * 2, left: BASE_LEFT },
  { id: 'ring1', part: '반지1', top: BASE_TOP + GAP * 3, left: BASE_LEFT },
  { id: 'pocket', part: '포켓 아이템', top: BASE_TOP + GAP * 4, left: BASE_LEFT },

  // [2열] 펜던트 2개 + 무기 + 벨트
  { id: 'pendant1', part: '펜던트', top: BASE_TOP + GAP, left: BASE_LEFT + GAP },
  { id: 'pendant2', part: '펜던트2', top: BASE_TOP + GAP * 2, left: BASE_LEFT + GAP },
  { id: 'weapon', part: '무기', top: BASE_TOP + GAP * 3, left: BASE_LEFT + GAP },
  { id: 'belt', part: '벨트', top: BASE_TOP + GAP * 4, left: BASE_LEFT + GAP },

  // [3열] 모자 ~ 신발 (가운데 줄)
  { id: 'cap', part: '모자', top: BASE_TOP, left: BASE_LEFT + GAP * 2 },
  { id: 'forehead', part: '얼굴장식', top: BASE_TOP + GAP, left: BASE_LEFT + GAP * 2 },
  { id: 'eyeAcc', part: '눈장식', top: BASE_TOP + GAP * 2, left: BASE_LEFT + GAP * 2 },
  { id: 'top', part: '상의', top: BASE_TOP + GAP * 3, left: BASE_LEFT + GAP * 2 },
  { id: 'bottom', part: '하의', top: BASE_TOP + GAP * 4, left: BASE_LEFT + GAP * 2 },
  { id: 'shoes', part: '신발', top: 309, left: 127 },

  // [4열] 귀고리 ~ 심장
  { id: 'earAcc', part: '귀고리', top: BASE_TOP + GAP * 2, left: BASE_LEFT + GAP * 3 },
  { id: 'shoulder', part: '어깨장식', top: BASE_TOP + GAP * 3, left: BASE_LEFT + GAP * 3 },
  { id: 'gloves', part: '장갑', top: BASE_TOP + GAP * 4, left: BASE_LEFT + GAP * 3 },
  { id: 'heart', part: '기계 심장', top: 309, left: BASE_LEFT + GAP * 4 },

  // [5열] 엠블렘 ~ 망토
  { id: 'emblem', part: '엠블렘', top: BASE_TOP, left: BASE_LEFT + GAP * 4 },
  { id: 'badge', part: '뱃지', top: BASE_TOP + GAP, left: BASE_LEFT + GAP * 4 },
  { id: 'medal', part: '훈장', top: BASE_TOP + GAP * 2, left: BASE_LEFT + GAP * 4 },
  { id: 'subWeapon', part: '보조무기', top: BASE_TOP + GAP * 3, left: BASE_LEFT + GAP * 4 },
  { id: 'cape', part: '망토', top: BASE_TOP + GAP * 4, left: BASE_LEFT + GAP * 4 },
] as const;

/**
 * 아이템 파트명을 슬롯 ID에 매핑 (중복 방지)
 */
function findItemForSlot(
  items: ItemExpectationV4[],
  slotPart: string,
  usedIndices: Set<number>
): ItemExpectationV4 | undefined {
  const normalize = (s: string) => s.toLowerCase().replace(/\s/g, '');

  for (let i = 0; i < items.length; i++) {
    if (usedIndices.has(i)) continue;

    const item = items[i];
    const part = normalize(item.itemPart);
    const target = normalize(slotPart);

    if (part === target) {
      usedIndices.add(i);
      return item;
    }
  }

  const mappings: Record<string, string[]> = {
    '모자': ['모자', '캡', 'hat', 'cap'],
    '상의': ['상의', '탑', 'top', '한벌옷', '전신'],
    '하의': ['하의', '바지', 'bottom', 'pants'],
    '신발': ['신발', '슈즈', 'shoes'],
    '장갑': ['장갑', '글러브', 'gloves'],
    '망토': ['망토', '케이프', 'cape'],
    '무기': ['무기', 'weapon'],
    '보조무기': ['보조무기', 'secondary', 'sub', '포스실드'],
    '펜던트': ['펜던트'],
    '펜던트2': ['펜던트2'],
    '반지1': ['반지1'],
    '반지2': ['반지2'],
    '반지3': ['반지3'],
    '반지4': ['반지4'],
    '벨트': ['벨트', 'belt'],
    '어깨장식': ['어깨장식', '어깨', 'shoulder'],
    '얼굴장식': ['얼굴장식', '얼굴', 'face'],
    '눈장식': ['눈장식', '눈', 'eye'],
    '귀고리': ['귀고리', 'earring', 'ear'],
    '엠블렘': ['엠블렘', 'emblem'],
    '뱃지': ['뱃지', 'badge'],
    '훈장': ['훈장', 'medal'],
    '포켓 아이템': ['포켓', 'pocket'],
    '기계 심장': ['기계심장', '심장', 'heart'],
  };

  const targetMappings = mappings[slotPart];
  if (!targetMappings) return undefined;

  for (let i = 0; i < items.length; i++) {
    if (usedIndices.has(i)) continue;

    const item = items[i];
    const part = normalize(item.itemPart);

    const matched = targetMappings.some((m) => {
      const mNorm = normalize(m);
      return part === mNorm || part.includes(mNorm);
    });

    if (matched) {
      usedIndices.add(i);
      return item;
    }
  }

  return undefined;
}

export function EquipmentInventory({ data }: EquipmentInventoryProps) {
  const [selectedPreset, setSelectedPreset] = useState(data.maxPresetNo);

  const currentPreset = data.presets.find((p) => p.presetNo === selectedPreset);
  const items = currentPreset?.items ?? [];

  const usedIndices = new Set<number>();

  return (
    <div className="glass-dark rounded-xl p-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">장비창</h2>

        {/* 프리셋 토글 */}
        <div className="flex gap-2">
          {data.presets.map((preset) => (
            <button
              key={preset.presetNo}
              onClick={() => setSelectedPreset(preset.presetNo)}
              className={`preset-btn ${
                selectedPreset === preset.presetNo ? 'active' : ''
              }`}
            >
              {preset.presetNo}
              {preset.presetNo === data.maxPresetNo && (
                <span className="ml-1 text-xs">★</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 현재 프리셋 기대값 */}
      <div className="text-center mb-4 pb-4 border-b border-gray-700">
        <p className="text-sm text-gray-400">프리셋 {selectedPreset} 기대값</p>
        <p className="text-2xl font-bold" style={{ color: '#FFD700' }}>
          {(currentPreset?.totalCostText ?? data.totalCostText)?.replace(/원/g, '메소')}
        </p>
      </div>

      {/* 장비창 (Absolute Positioning) */}
      <div className="flex justify-center">
        <div
          className="relative"
          style={{
            width: '302px',
            height: '400px',
            backgroundImage: 'url(/images/equipment_bg.png)',
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
        {SLOT_CONFIG.map((slot) => {
          const item = findItemForSlot(items, slot.part, usedIndices);
          return (
            <EquipmentSlot
              key={slot.id}
              item={item}
              slotName={slot.part}
              top={slot.top}
              left={slot.left}
            />
          );
        })}
        </div>
      </div>

      {/* 아이템 목록 */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <h3 className="text-sm font-medium text-gray-400 mb-3">
          장비 목록 ({items.length}개)
        </h3>
        <div className="max-h-48 overflow-y-auto space-y-2">
          {items
            .sort((a, b) => Number(b.expectedCost) - Number(a.expectedCost))
            .map((item, index) => (
              <div
                key={`${item.itemPart}-${index}`}
                className="flex items-center justify-between p-2 bg-black/20 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  {item.itemIcon && (
                    <img
                      src={item.itemIcon}
                      alt={item.itemName}
                      className="w-8 h-8 object-contain"
                    />
                  )}
                  <div>
                    <p className="text-sm text-white">{item.itemName}</p>
                    <p className="text-xs text-gray-500">{item.itemPart}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium" style={{ color: '#FFD700' }}>
                    {item.expectedCostText?.replace(/원/g, '메소')}
                  </p>
                  <p className={`text-xs ${item.noljang ? 'text-blue-400' : 'text-yellow-400'}`}>
                    {item.targetStar}★
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default EquipmentInventory;
