/**
 * GameCharacterControllerV3 관련 DTO 타입 정의
 *
 * 백엔드 소스:
 * - maple.expectation.external.dto.v2.TotalExpectationResponse
 * - maple.expectation.external.dto.v2.EquipmentResponse
 *
 * @description Single Responsibility Principle - 게임 캐릭터 관련 타입만 정의
 */

// ============================================
// TotalExpectationResponse (기대값 계산 결과)
// ============================================

/**
 * 기대값 계산 결과 응답 DTO
 *
 * 백엔드 소스: maple.expectation.external.dto.v2.TotalExpectationResponse
 */
export interface TotalExpectationResponse {
  /** 캐릭터 닉네임 */
  userIgn: string;
  /** 총 기대 비용 (메소) */
  totalCost: number;
  /** 총 기대 비용 텍스트 (예: "5,300억") */
  totalCostText?: string;
  /** 각 아이템별 상세 기대값 */
  items: ItemExpectation[];
}

/**
 * 아이템별 기대값 상세 정보
 *
 * 백엔드 소스: maple.expectation.external.dto.v2.TotalExpectationResponse.ItemExpectation
 */
export interface ItemExpectation {
  /** 부위 (예: "모자") */
  part: string;
  /** 아이템 이름 (예: "에테르넬...") */
  itemName: string;
  /** 잠재 옵션 (예: "STR 12% | 9% | 9%") */
  potential?: string;
  /** 이 아이템 기대 비용 */
  expectedCost: number;
  /** 기대 비용 텍스트 (예: "80억") */
  expectedCostText?: string;
  /** 기대 횟수 */
  expectedCount: number;
}

// ============================================
// EquipmentResponse (장비 데이터)
// ============================================

/**
 * 장비 데이터 응답 DTO
 *
 * 백엔드 소스: maple.expectation.external.dto.v2.EquipmentResponse
 */
export interface EquipmentResponse {
  /** 조회 날짜 */
  date: string;
  /** 캐릭터 성별 */
  character_gender: string;
  /** 캐릭터 직업 */
  character_class: string;
  /** 현재 프리셋 번호 */
  preset_no: number | null;
  /** 메인 장비 리스트 */
  item_equipment: ItemEquipment[];
  /** 프리셋 1 장비 */
  item_equipment_preset_1?: ItemEquipment[];
  /** 프리셋 2 장비 */
  item_equipment_preset_2?: ItemEquipment[];
  /** 프리셋 3 장비 */
  item_equipment_preset_3?: ItemEquipment[];
  /** 드래곤 장비 (에반) */
  dragon_equipment?: ItemEquipment[];
  /** 메카닉 장비 */
  mechanic_equipment?: ItemEquipment[];
  /** 칭호 정보 */
  title?: Title;
}

/**
 * 개별 장비 아이템 정보
 *
 * 백엔드 소스: maple.expectation.external.dto.v2.EquipmentResponse.ItemEquipment
 */
export interface ItemEquipment {
  /** 장착 부위 (모자, 상의 등) */
  item_equipment_part: string;
  /** 장착 슬롯 */
  item_equipment_slot: string;
  /** 아이템 이름 */
  item_name: string;
  /** 아이템 아이콘 URL */
  item_icon: string;
  /** 아이템 설명 */
  item_description?: string;
  /** 외형 이름 */
  item_shape_name?: string;
  /** 외형 아이콘 URL */
  item_shape_icon?: string;
  /** 아이템 성별 */
  item_gender?: string;

  // 옵션 정보들
  /** 최종 옵션 */
  item_total_option: ItemOption;
  /** 기본 옵션 */
  item_base_option: ItemOption;
  /** 추가 옵션 (추옵) */
  item_add_option?: ItemOption;
  /** 주문서 옵션 */
  item_etc_option?: ItemOption;
  /** 스타포스 옵션 */
  item_starforce_option?: ItemOption;
  /** 익셉셔널 옵션 */
  item_exceptional_option?: ItemOption;

  // 잠재능력 (윗잠)
  /** 잠재능력 등급 */
  potential_option_grade?: string;
  /** 잠재능력 1줄 */
  potential_option_1?: string;
  /** 잠재능력 2줄 */
  potential_option_2?: string;
  /** 잠재능력 3줄 */
  potential_option_3?: string;

  // 에디셔널 (아랫잠)
  /** 에디셔널 등급 */
  additional_potential_option_grade?: string;
  /** 에디셔널 1줄 */
  additional_potential_option_1?: string;
  /** 에디셔널 2줄 */
  additional_potential_option_2?: string;
  /** 에디셔널 3줄 */
  additional_potential_option_3?: string;

  // 강화 정보
  /** 착용 레벨 감소 */
  equipment_level_increase?: string;
  /** 성장 경험치 */
  growth_exp?: string;
  /** 성장 레벨 */
  growth_level?: string;
  /** 주문서 업그레이드 횟수 */
  scroll_upgrade?: string;
  /** 가위 사용 가능 횟수 */
  cuttable_count?: string;
  /** 황금 망치 적용 여부 */
  golden_hammer_flag?: string;
  /** 복구 가능 횟수 */
  scroll_resilience_count?: string;
  /** 업그레이드 가능 횟수 */
  scroll_upgradeable_count?: string;
  /** 소울 이름 */
  soul_name?: string;
  /** 소울 옵션 */
  soul_option?: string;
  /** 스타포스 강화 수치 */
  starforce?: string;
  /** 스타포스 스크롤 적용 여부 */
  starforce_scroll_flag?: string;
  /** 특수 반지 레벨 (시드링 등) */
  special_ring_level?: string;
  /** 만료일 */
  date_expire?: string;
}

/**
 * 아이템 옵션 수치
 *
 * 백엔드 소스: maple.expectation.external.dto.v2.EquipmentResponse.ItemOption
 */
export interface ItemOption {
  str?: string;
  dex?: string;
  int?: string;
  luk?: string;
  max_hp?: string;
  max_mp?: string;
  attack_power?: string;
  magic_power?: string;
  armor?: string;
  speed?: string;
  jump?: string;
  boss_damage?: string;
  ignore_monster_armor?: string;
  all_stat?: string;
  damage?: string;
  equipment_level_decrease?: string;
  max_hp_rate?: string;
  max_mp_rate?: string;
  base_equipment_level?: string;
  exceptional_upgrade?: string;
}

/**
 * 칭호 정보
 *
 * 백엔드 소스: maple.expectation.external.dto.v2.EquipmentResponse.Title
 */
export interface Title {
  /** 칭호 이름 */
  title_name: string;
  /** 칭호 아이콘 URL */
  title_icon: string;
  /** 칭호 설명 */
  title_description?: string;
  /** 만료일 */
  date_expire?: string;
  /** 옵션 만료일 */
  date_option_expire?: string;
}
