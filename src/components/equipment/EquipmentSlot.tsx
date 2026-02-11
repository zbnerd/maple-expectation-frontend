'use client';

import { useState } from 'react';
import type { ItemExpectationV4 } from '@/types/api';

/**
 * 비용을 한글 단위로 포맷
 * - 조 단위가 있으면 억까지만
 * - 억/만 단위면 만까지
 */
function formatCost(cost: number): string {
  if (cost === 0) return '0';

  const 조 = Math.floor(cost / 1_0000_0000_0000);
  const 억 = Math.floor((cost % 1_0000_0000_0000) / 1_0000_0000);
  const 만 = Math.floor((cost % 1_0000_0000) / 1_0000);

  const parts: string[] = [];

  if (조 > 0) {
    parts.push(`${조}조`);
    if (억 > 0) parts.push(`${억}억`);
    // 조 단위가 있으면 억까지만
  } else if (억 > 0) {
    parts.push(`${억}억`);
    if (만 > 0) parts.push(`${만}만`);
  } else if (만 > 0) {
    parts.push(`${만}만`);
  } else {
    return Math.round(cost).toLocaleString();
  }

  return parts.join(' ');
}

interface EquipmentSlotProps {
  item: ItemExpectationV4 | undefined;
  slotName: string;
  top: number;
  left: number;
}

export function EquipmentSlot({ item, slotName, top, left }: EquipmentSlotProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  const getGradeClass = (grade?: string): string => {
    switch (grade) {
      case '레전드리':
        return 'legendary';
      case '유니크':
        return 'unique';
      case '에픽':
        return 'epic';
      case '레어':
        return 'rare';
      default:
        return '';
    }
  };

  const gradeClass = item ? getGradeClass(item.potentialGrade) : '';

  return (
    <div
      className={`equipment-slot ${item ? 'has-item' : ''} ${gradeClass}`}
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        width: '44px',
        height: '44px',
      }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {item ? (
        <>
          {/* 아이템 아이콘 */}
          {item.itemIcon ? (
            <img
              src={item.itemIcon}
              alt={item.itemName}
              className="w-10 h-10 object-contain"
              loading="lazy"
            />
          ) : (
            <div className="w-10 h-10 flex items-center justify-center text-xs text-gray-500">
              {slotName.slice(0, 2)}
            </div>
          )}

          {/* 스타포스 표시 */}
          {item.targetStar > 0 && (
            <span className={`absolute -top-1 -right-1 text-xs font-bold bg-black/60 px-1 rounded ${item.noljang ? 'text-blue-400' : 'text-yellow-400'}`}>
              {item.targetStar}★
            </span>
          )}

          {/* 툴팁 */}
          {showTooltip && (
            <div className="tooltip -top-2 left-full ml-2" style={{ whiteSpace: 'normal', minWidth: '250px' }}>
              <div className="font-bold text-white mb-2">{item.itemName}</div>
              <div className="text-xs space-y-1">
                <p className="text-gray-400">Lv.{item.itemLevel} | {item.targetStar}★</p>

                {/* 잠재능력 */}
                {item.blackCubeExpectation && (
                  <div className="mt-2 pt-2 border-t border-gray-600">
                    <p className={`font-medium ${getGradeColor(item.potentialGrade)}`}>
                      잠재능력 ({item.potentialGrade})
                    </p>
                    {item.blackCubeExpectation.potential.split(' | ').map((opt, idx) => (
                      <p key={idx} className="text-gray-300">• {opt}</p>
                    ))}
                  </div>
                )}

                {/* 에디셔널 잠재능력 */}
                {item.additionalCubeExpectation && (
                  <div className="mt-2 pt-2 border-t border-gray-600">
                    <p className={`font-medium ${getGradeColor(item.additionalPotentialGrade)}`}>
                      에디셔널 ({item.additionalPotentialGrade})
                    </p>
                    {item.additionalCubeExpectation.potential.split(' | ').map((opt, idx) => (
                      <p key={idx} className="text-gray-300">• {opt}</p>
                    ))}
                  </div>
                )}

                {item.noljang && (
                  <div className="mt-2 pt-2 border-t border-gray-600">
                    <span className="inline-block px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded font-medium">
                      놀라운 장비강화 주문서 적용
                    </span>
                  </div>
                )}

                {/* 기대값 */}
                <div className="border-t border-gray-600 pt-2 mt-2 space-y-1">
                  {item.blackCubeExpectation && (
                    <p className="text-gray-300">잠재: {formatCost(item.blackCubeExpectation.expectedCost)}</p>
                  )}
                  {item.additionalCubeExpectation && (
                    <p className="text-gray-300">에디: {formatCost(item.additionalCubeExpectation.expectedCost)}</p>
                  )}
                  {item.starforceExpectation && (
                    <>
                      <p className="text-gray-300">스타포스 (파괴방지 X): {formatCost(item.starforceExpectation.costWithoutDestroyPrevention)}</p>
                      <p className="text-gray-300">스타포스 (파괴방지 O): {formatCost(item.starforceExpectation.costWithDestroyPrevention)}</p>
                    </>
                  )}
                  {(() => {
                    const cubeCost = (item.blackCubeExpectation?.expectedCost ?? 0) + (item.additionalCubeExpectation?.expectedCost ?? 0);
                    const starforceCost = item.starforceExpectation
                      ? Math.min(item.starforceExpectation.costWithoutDestroyPrevention, item.starforceExpectation.costWithDestroyPrevention)
                      : 0;
                    return (
                      <p className="font-medium" style={{ color: '#FFD700' }}>
                        총 기대값: {formatCost(cubeCost + starforceCost)}
                      </p>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <span className="text-xs text-gray-600">{slotName}</span>
      )}
    </div>
  );
}

function getGradeColor(grade: string): string {
  switch (grade) {
    case '레전드리':
      return 'text-potential-legendary';
    case '유니크':
      return 'text-potential-unique';
    case '에픽':
      return 'text-potential-epic';
    case '레어':
      return 'text-potential-rare';
    default:
      return 'text-gray-400';
  }
}

export default EquipmentSlot;
