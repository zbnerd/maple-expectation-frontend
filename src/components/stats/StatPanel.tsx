'use client';

import type { EquipmentExpectationResponseV4 } from '@/types/api';
import { LikeButton } from '@/components/ui';
import { Coins, Sparkles, Box, Zap } from 'lucide-react';

interface StatPanelProps {
  userIgn: string;
  data: EquipmentExpectationResponseV4;
}

export function StatPanel({ userIgn, data }: StatPanelProps) {
  // 현재 프리셋 (maxPresetNo)
  const currentPreset = data.presets.find(p => p.presetNo === data.maxPresetNo);
  const breakdown = currentPreset?.costBreakdown ?? data.totalCostBreakdown;

  return (
    <aside className="glass-dark rounded-xl p-6">
      {/* 총 기대값 */}
      <div className="text-center mb-6">
        <p className="text-gray-400 text-sm mb-1">총 기대값</p>
        <p className="text-2xl md:text-3xl font-bold text-maple-gold">
          {data.totalCostText?.replace(/원/g, '메소')}
        </p>
      </div>

      {/* 좋아요 */}
      <div className="flex justify-center mb-6">
        <LikeButton userIgn={userIgn} />
      </div>

      {/* 비용 세분화 */}
      <div className="border-t border-gray-700 pt-6">
        <h3 className="text-sm font-medium text-gray-400 mb-4">비용 세분화</h3>
        <div className="space-y-3">
          <CostItem
            icon={<Box size={16} />}
            label="잠재능력 재설정"
            value={breakdown.blackCubeCost}
            color="text-purple-400"
          />
          <CostItem
            icon={<Box size={16} />}
            label="레드큐브"
            value={breakdown.redCubeCost}
            color="text-red-400"
          />
          <CostItem
            icon={<Sparkles size={16} />}
            label="에디큐브/에디 잠재 재설정"
            value={breakdown.additionalCubeCost}
            color="text-green-400"
          />
          <CostItem
            icon={<Zap size={16} />}
            label="스타포스"
            value={breakdown.starforceCost}
            color="text-yellow-400"
          />
        </div>
      </div>

      {/* 아이템 수 */}
      <div className="border-t border-gray-700 mt-6 pt-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400 flex items-center gap-2">
            <Coins size={16} />
            장비 개수
          </span>
          <span className="text-white font-medium">
            {currentPreset?.items.length ?? 0}개
          </span>
        </div>
      </div>
    </aside>
  );
}

interface CostItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

function CostItem({ icon, label, value, color }: CostItemProps) {
  // BigDecimal string을 읽기 쉬운 형태로 변환
  const formatCost = (costStr: string): string => {
    const num = parseFloat(costStr);
    if (isNaN(num) || num === 0) return '0';

    const 조 = Math.floor(num / 1_0000_0000_0000);
    const 억 = Math.floor((num % 1_0000_0000_0000) / 1_0000_0000);
    const 만 = Math.floor((num % 1_0000_0000) / 1_0000);

    const parts: string[] = [];
    if (조 > 0) parts.push(`${조}조`);
    if (억 > 0) parts.push(`${억}억`);
    if (만 > 0 && 조 === 0) parts.push(`${만}만`);

    return parts.length > 0 ? parts.join(' ') : Math.round(num).toLocaleString();
  };

  return (
    <div className="flex items-center justify-between">
      <span className={`flex items-center gap-2 text-sm ${color}`}>
        {icon}
        {label}
      </span>
      <span className="text-white text-sm font-medium">
        {formatCost(value)}
      </span>
    </div>
  );
}

export default StatPanel;
