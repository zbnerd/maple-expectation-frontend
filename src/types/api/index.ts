/**
 * API 타입 모듈 진입점
 *
 * @description Interface Segregation Principle - 필요한 타입만 선택적으로 import 가능
 */

// 공통 타입
export type {
  ApiResponse,
  ErrorInfo,
  ApiErrorType,
} from './common';

export { ApiError } from './common';

// 게임 캐릭터 관련 타입
export type {
  TotalExpectationResponse,
  ItemExpectation,
  EquipmentResponse,
  ItemEquipment,
  ItemOption,
  Title,
} from './gameCharacter';

// V4 API 타입
export type {
  EquipmentExpectationResponseV4,
  PresetExpectation,
  ItemExpectationV4,
  CostBreakdownDto,
  LikeStatusResponse,
  LikeToggleResponse,
  CharacterInfoResponse,
  LoginRequest,
  LoginResponse,
  UserInfoResponse,
} from './gameCharacterV4';
