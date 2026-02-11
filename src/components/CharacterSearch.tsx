/**
 * 캐릭터 검색 테스트 컴포넌트
 *
 * @description 장비 및 기대값 조회 기능 테스트용 컴포넌트
 */

'use client';

import { useState, type FormEvent } from 'react';
import { useCharacterData, gameCharacterKeys } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';

/**
 * 캐릭터 검색 및 결과 표시 컴포넌트
 */
export function CharacterSearch() {
  const [inputValue, setInputValue] = useState('');
  const [userIgn, setUserIgn] = useState('');
  const queryClient = useQueryClient();

  const { equipment, expectation, isLoading, isError, error } = useCharacterData(userIgn);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setUserIgn(inputValue.trim());
    }
  };

  const handleRefresh = () => {
    if (userIgn) {
      queryClient.invalidateQueries({ queryKey: gameCharacterKeys.all });
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>MapleExpectation 테스트</h1>

      {/* 검색 폼 */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="캐릭터 닉네임 입력"
          style={{
            padding: '8px 12px',
            fontSize: '16px',
            marginRight: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
        <button
          type="submit"
          disabled={isLoading}
          style={{
            padding: '8px 16px',
            fontSize: '16px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          {isLoading ? '조회 중...' : '조회'}
        </button>
        {userIgn && (
          <button
            type="button"
            onClick={handleRefresh}
            style={{
              padding: '8px 16px',
              fontSize: '16px',
              marginLeft: '8px',
              cursor: 'pointer',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            새로고침
          </button>
        )}
      </form>

      {/* 에러 표시 */}
      {isError && error && (
        <div
          style={{
            padding: '12px',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            borderRadius: '4px',
            marginBottom: '20px',
          }}
        >
          <strong>에러:</strong> {error.getUserMessage()}
          {error.isRetryable() && (
            <span style={{ marginLeft: '8px', fontSize: '12px' }}>
              (자동 재시도 중...)
            </span>
          )}
        </div>
      )}

      {/* 로딩 상태 */}
      {isLoading && (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <p>데이터를 불러오는 중...</p>
        </div>
      )}

      {/* 결과 표시 */}
      {!isLoading && userIgn && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* 장비 정보 */}
          <div
            style={{
              padding: '16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
            }}
          >
            <h2>장비 정보</h2>
            {equipment.data ? (
              <>
                <p><strong>직업:</strong> {equipment.data.character_class}</p>
                <p><strong>조회일:</strong> {equipment.data.date}</p>
                <h3>장착 아이템 ({equipment.data.item_equipment?.length || 0}개)</h3>
                <ul style={{ maxHeight: '300px', overflow: 'auto', padding: '0 16px' }}>
                  {equipment.data.item_equipment?.map((item, index) => (
                    <li key={`${item.item_equipment_slot}-${index}`} style={{ marginBottom: '8px' }}>
                      <strong>{item.item_equipment_part}</strong>: {item.item_name}
                      {item.starforce && ` (★${item.starforce})`}
                      {item.potential_option_grade && (
                        <span style={{
                          marginLeft: '8px',
                          fontSize: '12px',
                          color: getPotentialColor(item.potential_option_grade)
                        }}>
                          [{item.potential_option_grade}]
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p>장비 데이터 없음</p>
            )}
          </div>

          {/* 기대값 정보 */}
          <div
            style={{
              padding: '16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
            }}
          >
            <h2>기대값 정보</h2>
            {expectation.data ? (
              <>
                <p>
                  <strong>총 기대 비용:</strong>{' '}
                  <span style={{ fontSize: '24px', color: '#28a745' }}>
                    {expectation.data.totalCostText?.replace(/원/g, '메소') || `${expectation.data.totalCost.toLocaleString()} 메소`}
                  </span>
                </p>
                <h3>아이템별 기대값</h3>
                <ul style={{ maxHeight: '300px', overflow: 'auto', padding: '0 16px' }}>
                  {expectation.data.items?.map((item, index) => (
                    <li key={`${item.part}-${index}`} style={{ marginBottom: '8px' }}>
                      <strong>{item.part}</strong>: {item.itemName}
                      <br />
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        기대 비용: {item.expectedCostText?.replace(/원/g, '메소') || `${item.expectedCost.toLocaleString()}`}
                        {' | '}기대 횟수: {item.expectedCount.toLocaleString()}회
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p>기대값 데이터 없음</p>
            )}
          </div>
        </div>
      )}

      {/* 쿼리 상태 디버그 */}
      {userIgn && (
        <div
          style={{
            marginTop: '20px',
            padding: '12px',
            backgroundColor: '#f8f9fa',
            borderRadius: '4px',
            fontSize: '12px',
          }}
        >
          <strong>쿼리 상태:</strong>
          <br />
          장비: {equipment.status} | isFetching: {String(equipment.isFetching)}
          <br />
          기대값: {expectation.status} | isFetching: {String(expectation.isFetching)}
        </div>
      )}
    </div>
  );
}

/**
 * 잠재능력 등급별 색상
 */
function getPotentialColor(grade: string): string {
  switch (grade) {
    case '레전드리':
      return '#00ff00';
    case '유니크':
      return '#ffcc00';
    case '에픽':
      return '#cc00ff';
    case '레어':
      return '#66ccff';
    default:
      return '#999';
  }
}

export default CharacterSearch;
