/**
 * V4 API 타입 정의
 *
 * @description 장비 기대값 V4 API 응답 타입
 */

/**
 * V4 기대값 응답 타입
 */
export interface EquipmentExpectationResponseV4 {
  userIgn: string;
  calculatedAt: string;
  fromCache: boolean;
  totalExpectedCost: string;       // BigDecimal → string
  totalCostText: string;           // "12조 3456억"
  totalCostBreakdown: CostBreakdownDto;
  maxPresetNo: number;             // 최대 기대값 프리셋 번호 (기본값으로 사용)
  presets: PresetExpectation[];
}

/**
 * 프리셋별 기대값
 */
export interface PresetExpectation {
  presetNo: number;
  totalExpectedCost: string;
  totalCostText: string;
  costBreakdown: CostBreakdownDto;
  items: ItemExpectationV4[];
}

/**
 * 아이템별 기대값 (V4)
 */
export interface ItemExpectationV4 {
  itemName: string;
  itemIcon: string;
  itemPart: string;
  itemLevel: number;
  expectedCost: number;
  expectedCostText: string;
  costBreakdown: {
    blackCubeCost: number;
    redCubeCost: number;
    additionalCubeCost: number;
    starforceCost: number;
  };
  enhancePath: string;
  potentialGrade?: string;
  additionalPotentialGrade?: string;
  currentStar: number;
  targetStar: number;
  // 블랙큐브 (잠재) 기대값
  blackCubeExpectation?: {
    expectedCost: number;
    expectedCostText: string;
    expectedTrials: number;
    currentGrade: string;
    targetGrade: string;
    potential: string; // "옵션1 | 옵션2 | 옵션3"
  };
  // 에디셔널큐브 기대값
  additionalCubeExpectation?: {
    expectedCost: number;
    expectedCostText: string;
    expectedTrials: number;
    currentGrade: string;
    targetGrade: string;
    potential: string; // "옵션1 | 옵션2 | 옵션3"
  };
  // 스타포스 기대값
  starforceExpectation?: {
    currentStar: number;
    targetStar: number;
    costWithoutDestroyPrevention: number;
    costWithoutDestroyPreventionText: string;
    expectedDestroyCountWithout: number;
    costWithDestroyPrevention: number;
    costWithDestroyPreventionText: string;
    expectedDestroyCountWith: number;
    noljang: boolean;
  };
  noljang: boolean;
}

/**
 * 비용 세분화 DTO
 */
export interface CostBreakdownDto {
  blackCubeCost: string;
  redCubeCost: string;
  additionalCubeCost: string;
  starforceCost: string;
}

/**
 * 좋아요 상태 응답
 */
export interface LikeStatusResponse {
  liked: boolean;
  likeCount?: number;
}

/**
 * 좋아요 토글 응답
 */
export interface LikeToggleResponse {
  liked: boolean;
  likeCount: number;
}

/**
 * V1 캐릭터 정보 응답
 */
export interface CharacterInfoResponse {
  userIgn: string;
  ocid: string;
  likeCount: number;
  worldName: string;
  characterClass: string;
  characterImage: string;
}

/**
 * 로그인 요청
 */
export interface LoginRequest {
  apiKey: string;
  userIgn: string;
}

/**
 * 로그인 응답
 */
export interface LoginResponse {
  accessToken: string;
  expiresIn: number;
  role: string;
}

/**
 * 현재 사용자 정보 응답
 */
export interface UserInfoResponse {
  sessionId: string;
  fingerprint: string;
  role: string;
  characterCount: number;
}
